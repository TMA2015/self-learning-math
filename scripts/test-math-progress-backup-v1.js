#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const Core=require("../docs/assets/javascripts/local-progress-backup-v1.js");
const Dashboard=require("../docs/assets/javascripts/math-progress-dashboard-v1.js");

class MemoryStorage {
  constructor(initial={}){this.map=new Map(Object.entries(initial));this.failKey=null;}
  getItem(k){return this.map.has(k)?this.map.get(k):null;}
  setItem(k,v){if(this.failKey===k)throw Error("simulated_quota_error");this.map.set(k,String(v));}
  removeItem(k){this.map.delete(k);}
}
const json=o=>JSON.stringify(o);
const samples={
  "toan-thcs-practice-v1":json({questions:{"Q-01":{attempted:2,correct:1},"Q-02":{attempted:1,correct:1}},tags:{"NUM-ORDER":{attempted:3,correct:2}}}),
  "toan-thcs-class-mixed-quiz-v1":json({schema:"math-class-mixed-history-v1",version:1,attempts:[
    {attempt_id:"G6-QA-001",grade:6,role:"formative_class_mixed_not_readiness",form_version:"1.2.0",
     source_ids:["NUM02MICRO_004","NUM02MICRO_006","RAT03MICRO_001"],answer_indices:[1,0,0],
     correct:2,total:3,started_at:"2026-10-21T00:00:00.000Z",submitted_at:"2026-10-21T00:05:00.000Z"}]}),
  "toan-thcs-assessment-v1":json({assessments:{"A-01":{attempts:[{submitted_at:"2026-10-11T10:00:00Z",correct:3,total:5}]}}}),
  "toan-thcs-taxonomy-v2-evidence-v1":json({schema:"taxonomy-v2-evidence-store-v1",recent_events:[],seen_questions:{},independent_units:{"unit01":{family_id:"NUM-ORDER",correct:true}}}),
  "toan-thcs-canonical-evidence-v2":json({schema:"canonical-skill-evidence-store-v2",recent_events:[],seen_questions:{},independent_units:{}}),
  "toan-thcs-remediation-v1":json({events:[]}),
  "roadmap:exam-history-v1":json([]),
  "roadmap.home.style.v1":"playful",
  "roadmap.ui.focus.v1":"1"
};
(async()=>{
  const original=new MemoryStorage(samples);
  const backup=await Core.buildBackup(original,()=> "2026-10-11T12:00:00.000Z");
  assert.equal(backup.schema,"self-learning-math-local-backup-v1");
  assert.equal(backup.app,"self-learning-math");
  assert.equal(Object.keys(backup.entries).length,Object.keys(samples).length);
  await Core.validateBackup(JSON.parse(JSON.stringify(backup)));
  const migrated=new MemoryStorage();
  const plan=Core.planRestore(backup,migrated);
  assert.equal(plan.add.length,Object.keys(samples).length);
  assert.equal(plan.replace.length,0);
  assert.equal(Core.applyRestore(backup,migrated).written,Object.keys(samples).length);
  assert.deepEqual(Object.fromEntries(migrated.map),samples);

  // Adding to a device with existing work does not overwrite history.
  const existing=new MemoryStorage({...samples,"toan-thcs-practice-v1":json({questions:{existing:{attempted:7,correct:7}},tags:{}})});
  const old=existing.getItem("toan-thcs-practice-v1");
  const skipped=Core.applyRestore(backup,existing,"missing");
  assert.equal(skipped.written,0);
  assert.deepEqual(skipped.conflicts,["toan-thcs-practice-v1"]);
  assert.equal(skipped.identical.length,Object.keys(samples).length-1);
  assert.equal(existing.getItem("toan-thcs-practice-v1"),old);
  assert.equal(Core.planRestore(backup,existing,"replace").replace.length,1);
  assert.throws(()=>Core.applyRestore(backup,existing,"replace",false),/Phải sao lưu/);
  const beforeOverwrite=await Core.buildBackup(existing);
  await Core.validateBackup(beforeOverwrite);
  assert.equal(Core.applyRestore(backup,existing,"replace",true).written,1);
  assert.equal(existing.getItem("toan-thcs-practice-v1"),samples["toan-thcs-practice-v1"]);

  // Tampering and unexpected keys cannot reach the write stage.
  const tampered=JSON.parse(JSON.stringify(backup));
  tampered.entries["toan-thcs-practice-v1"]=json({questions:{"HACK":{}},tags:{}});
  await assert.rejects(()=>Core.validateBackup(tampered),/SHA-256/);
  const alien=JSON.parse(JSON.stringify(backup));alien.entries["unapproved-key"]="{}";
  await assert.rejects(()=>Core.validateBackup(alien),/không được hỗ trợ/);
  // New formative class-composite evidence must back up intact without
  // entering historical Practice or independent Readiness buckets.
  assert(Core.KEYS.includes("toan-thcs-class-mixed-quiz-v1"));
  assert.equal(backup.entries["toan-thcs-class-mixed-quiz-v1"],samples["toan-thcs-class-mixed-quiz-v1"]);
  assert.equal(migrated.getItem("toan-thcs-class-mixed-quiz-v1"),samples["toan-thcs-class-mixed-quiz-v1"]);
  const malformedMixed=new MemoryStorage({...samples,
    "toan-thcs-class-mixed-quiz-v1":json({schema:"math-class-mixed-history-v1",version:1,attempts:[{grade:9}]})});
  await assert.rejects(()=>Core.buildBackup(malformedMixed),/Ôn tập tổng hợp lớp 6/);
  assert.equal(malformedMixed.getItem("toan-thcs-assessment-v1"),samples["toan-thcs-assessment-v1"]);
  const malformed=new MemoryStorage({...samples,"toan-thcs-assessment-v1":"{broken"});
  await assert.rejects(()=>Core.buildBackup(malformed),/Không đọc được/);

  // Storage quota errors: no silent partial restore when already-written keys can be rolled back.
  const fail=new MemoryStorage();
  fail.failKey="toan-thcs-assessment-v1";
  assert.throws(()=>Core.applyRestore(backup,fail),/Đã hoàn nguyên/);
  assert.equal(fail.map.size,0);

  const d=Dashboard.summarize(new MemoryStorage(samples));
  assert.equal(d.practice.attempted,3);
  assert.equal(d.practice.correct,2);
  assert.equal(d.practice.unique_questions,2);
  assert.equal(d.readiness.submitted,1);
  assert.equal(d.independent,undefined,"dashboard must not duplicate the Practice Skill counter");
  assert.equal(d.source_states.taxonomy,undefined,"dashboard must not load dormant Taxonomy evidence");
  assert.equal(Dashboard.summarize(new MemoryStorage()).practice.attempted,0);
  assert.equal(Dashboard.summarize(new MemoryStorage()).source_states.practice,"empty");
  assert.equal(Dashboard.summarize(new MemoryStorage()).source_states.readiness,"empty");
  // No source-lane migration or weekly activity inferred from cumulative legacy counters.
  assert.equal(Dashboard.summarize(migrated).practice.attempted,3);
  assert.equal(migrated.getItem("toan-thcs-practice-v1"),samples["toan-thcs-practice-v1"]);
  assert.equal(Dashboard.summarize(malformed).source_states.readiness,"invalid");

  // Execute the production writer using real storage contract semantics.
  const vm=require("node:vm");
  const key="toan-thcs-practice-v1",slug="02-so-va-phep-tinh",id="THCS-G6-CHI-B06-C01";
  const questions={[id]:{attempted:5,correct:3}};
  const store=new MemoryStorage({[key]:json({questions,tags:{}})});
  const ctx={location:{pathname:"/self-learning-math/kien-thuc/"+slug+"/bai-tap/"}};
  const q={id,content_version:"v1",tags:{skill:["s"]}};
  const route="../kien-thuc/"+slug+"/";
  const item={item_id:id,content_version:"v1",exercise_type:"INTERACTIVE",skill_ids:["s"]};
  ctx.THPT_GOLDEN_RUNTIME={sgkRouteContract:()=>({grade:6,chapter:"CHI",lessons:[6],prefix:"SGK:G6:CHI:",path:"source",collections:["test"]})};
  const doc={getElementById:()=>({textContent:json({schema:"slm-thpt-shared-exercise-projection-v1",grade:6,chapter:"CHI",source_route:"source",status:"SGK_PUBLIC_BANK",items:{[id]:item},placements:{test:[{item_id:id}]}})})};
  vm.runInNewContext(fs.readFileSync("docs/assets/javascripts/learner-evidence-v1.js","utf8"),{window:ctx,localStorage:store,document:doc});
  const writer=ctx.RoadmapLearnerEvidence;
  const stale=writer.load();
  assert.equal(writer.recordAnswer({question:q,correct:false}).saved,true);
  assert.equal(writer.recordAnswer({question:q,correct:true,stats:stale}).saved,true);
  ctx.location.pathname="/hoc-theo-lop/lop-6/chuong-i/bai-6/";
  const submission={submissionId:"thpt-sgk-g6-chi-test-123456",entries:[{question:q,correct:true,selected:["A"]}],scope:"SGK:G6:CHI",activity:"practice"};
  assert.equal(writer.recordTHPTSubmission(submission).saved,true);
  assert.equal(writer.recordTHPTSubmission(submission).duplicate,true);
  assert.equal(writer.recordTHPTSubmission({...submission,submissionId:"thpt-sgk-g6-chi-test-checked",activity:"selfcheck"}).saved,true);
  const final=JSON.parse(store.getItem(key));
  assert.equal(final.questions[id].attempted,9);
  assert.equal(final.questions[id].correct,6);
  assert.equal(final.thcs_topic_progress[slug].attempted,2);
  assert.equal(final.thcs_topic_progress[slug].latest_wrong.question_id,id);
  assert.equal(final.thcs_topic_progress[slug].latest_wrong.part,"practice");
  assert.equal(Object.keys(final.thpt_submission_receipts).length,2);
  const index={schema:"slm-thcs-progress-read-v1",chapters:[{grade:6,chapter:"CHI",title:"Tập hợp",lessons:[{number:6,title:"Bài 6",route:"../bai-6/",items:[{id,version:"v1",skills:["s"]}]} ]}],self_checks:{"6:CHI":{[id]:"v1"}},topics:[{slug,title:"Số và phép tính",route,group:"Nền tảng"}]};
  const sgk=Dashboard.summarizeSgk(store,index), topic=Dashboard.summarizeTopics(store,index);
  assert.deepEqual([sgk.right,sgk.attempts,sgk.selfChecks.length,topic.right,topic.attempts],[1,1,1,1,2]);
  assert.equal(topic.latestWrong.route,route+"bai-tap/");
  const snapshot=store.getItem(key);
  const portable=await Core.validateBackup(await Core.buildBackup(store));
  const copy=new MemoryStorage();
  await Core.applyRestore(portable,copy);
  assert.equal(copy.getItem(key),snapshot);
  store.failKey=key;
  assert.equal(writer.recordAnswer({question:q,correct:false}).saved,false);
  assert.equal(store.getItem(key),snapshot);
  store.failKey=null;
  store.setItem(key,"{legacy-corrupt");
  assert.equal(writer.recordAnswer({question:q,correct:false}).saved,false);
  assert.equal(store.getItem(key),"{legacy-corrupt");
  console.log("PASS: journey attribution on a shared ID, retake, old snapshot safety, separate self-check, byte-for-byte backup and failed/corrupt write.");

  const page=fs.readFileSync("docs/tien-do-hoc-tap/index.md","utf8");
  const nav=fs.readFileSync("mkdocs.yml","utf8");
  assert.ok(page.includes('data-thcs-journey-read="progress"'));
  assert.ok(page.includes("data-math-progress-backup"));
  assert.ok(page.includes('<h2 id="math-progress-backup-title">Sao lưu và khôi phục tiến độ</h2>'));
  assert.ok(!page.includes("## Tiếp tục học"));
  assert.ok(!page.includes("[**Học theo lớp"));
  assert.ok(nav.includes("Tiến độ học tập: tien-do-hoc-tap/index.md"));
  assert.ok(!fs.readFileSync("docs/assets/javascripts/math-progress-dashboard-v1.js","utf8").includes("setItem("));
  console.log("PASS: versioned SHA-256 backup, allowlist, cross-device restore, conflict preview/replace gate, corruption reject and quota rollback.");
  console.log("PASS: dashboard reads one Practice counter and separate Readiness without writing or regrading.");
})().catch(e=>{console.error(e);process.exitCode=1;});
