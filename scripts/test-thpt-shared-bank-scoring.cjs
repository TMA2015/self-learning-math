const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const values=new Map();
const location={pathname:"/self-learning-math/thpt-preview/chuyen-de/cd01/luyen-tap/"};
const ctx=vm.createContext({window:{},location,localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)}});
for(const f of ["learner-evidence-v1.js","thpt-golden-runtime-v1.js"])vm.runInContext(fs.readFileSync("docs/assets/javascripts/"+f,"utf8"),ctx);
const g=ctx.window.THPT_GOLDEN_RUNTIME,w=ctx.window.RoadmapLearnerEvidence,k=w.storageKey;
const item=(id,type,key)=>({item_id:id,content_version:"v1",exercise_type:"INTERACTIVE",skill_ids:["SKILL-X"],options:["A","B","C"].map(id=>({id,text:id})),interaction:{type,scoring_rule:"EXACT_OPTION_SET",correct_option_ids:key,auto_grade:false}});
const a=item("THPT-TOP01-A01","SINGLE_CHOICE",["A"]),b=item("THPT-TOP01-A02","MULTIPLE_CHOICE",["A","C"]);
assert.equal(g.scoreChoice(a,["A"]),true);
assert.equal(g.scoreChoice(a,["C"]),false);
assert.equal(g.scoreChoice(b,["C","A"]),true);
assert.equal(g.scoreChoice(b,["A"]),false);
assert.equal(g.scoreChoice(b,["A","B","C"]),false);
for(const response of [[],["A","A"],["D"],["A","B"]])assert.throws(()=>g.scoreChoice(a,response));
assert.throws(()=>g.scoreChoice({...a,exercise_type:"WRITTEN"},["A"]));
values.set(k,JSON.stringify({questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}},observed_signals:[]}));
const practice={mode:"practice",submissionId:"thpt-practice-000001",items:[a],responses:{[a.item_id]:["B"]}};
assert.equal(g.submitTopicChoices(practice).correct,0);
assert.equal(g.submitTopicChoices(practice).duplicate,true);
assert.equal(w.load().questions[a.item_id].attempted,1);
assert.equal(g.submitTopicChoices({...practice,responses:{[a.item_id]:["C"]}}).save_error,"SUBMISSION_ID_CONFLICT");
assert.equal(w.load().questions[a.item_id].attempted,1);
const retry={...practice,submissionId:"thpt-practice-000002",responses:{[a.item_id]:["A"]},assistance:{[a.item_id]:{hintsUsed:1,fullSolutionViewed:true}}};
assert.equal(g.submitTopicChoices(retry).correct,1);
assert.equal(w.load().questions[a.item_id].correct_after_full_solution,1);
assert.equal(w.load().tags["SKILL-X"].attempted,2);
location.pathname="/self-learning-math/thpt-preview/chuyen-de/cd01/tu-kiem-tra/";
const end={mode:"selfcheck",submissionId:"thpt-selfcheck-00001",items:[a,b],responses:{[a.item_id]:["A"],[b.item_id]:["C","A"]}};
const before=values.get(k);
assert.throws(()=>g.submitTopicChoices({...end,responses:{[a.item_id]:["A"]}}));
assert.equal(values.get(k),before);
assert.throws(()=>g.submitTopicChoices({...end,items:[a,a]}));
assert.equal(values.get(k),before);
assert.equal(g.submitTopicChoices(end).correct,2);
assert.equal(g.submitTopicChoices(end).duplicate,true);
assert.equal(w.load().questions[a.item_id].attempted,3);
assert.equal(w.load().questions[b.item_id].attempted,1);
assert.equal(w.load().tags["SKILL-X"].attempted,4);
assert.equal(w.load().questions.OLD.correct,3);
assert.equal(w.load().thpt_submission_receipts[end.submissionId].items[1].version,"v1");
// A stale ordinary session must not erase the just-written Topic counts.
w.recordAnswer({question:{id:"OLD",tags:{skill:"OLD"}},correct:true,stats:{questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}}}});
assert.equal(w.load().questions.OLD.attempted,6);
assert.equal(w.load().questions[a.item_id].attempted,3);
assert.equal(w.load().thpt_submission_receipts[end.submissionId].items.length,2);
location.pathname="/self-learning-math/thpt-preview/sgk/lop-12/chuong-i/tu-kiem-tra-chuong/";
assert.throws(()=>g.submitTopicChoices(end));
assert.throws(()=>g.publicOnly());
values.set(k,"{broken");
location.pathname="/self-learning-math/thpt-preview/chuyen-de/cd01/luyen-tap/";
const broken=g.submitTopicChoices({...practice,submissionId:"thpt-practice-000003"});
assert.equal(broken.saved,false);assert.equal(values.get(k),"{broken");
// SGK pilot API is gated by the actual route and generated public projection.
// Staging alone never enables it. Existing Topic and protected guards remain.
values.set(k,JSON.stringify({questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}},observed_signals:[]}));
const sgkA=item("THPT-G10-B01-C01","SINGLE_CHOICE",["A"]),sgkB=item("THPT-G10-CHI-RD1-02","MULTIPLE_CHOICE",["A","C"]);
const prefix="SGK:G10:CHI:",core=prefix+"B01:CORE",endCollection=prefix+"SELF_CHECK";
const place=(q,collection,order,mode)=>({item_id:q.item_id,collection,order,role:mode==="selfcheck"?"SGK_PUBLIC_SELF_CHECK":"SGK_CORE",candidate_use:mode==="selfcheck"?{mode:"INTERACTIVE_SELF_CHECK",reveal:"AFTER_WHOLE_SUBMISSION",hints_before_submission:false}:{mode:"INTERACTIVE_PRACTICE"}});
let bank={schema:"slm-thpt-shared-exercise-projection-v1",status:"SGK_CANDIDATE_NOT_PUBLIC",grade:10,chapter:"CHI",source_route:"docs/thpt-preview/sgk/chuong-i/luyen-tap.md",items:{[sgkA.item_id]:sgkA},placements:{[core]:[place(sgkA,core,1,"practice")],[prefix+"B01:PRACTICE"]:[],[prefix+"B02:CORE"]:[],[prefix+"B02:PRACTICE"]:[]}};
ctx.document={getElementById:id=>id==="slm-sgk-public-bank"?{textContent:JSON.stringify(bank)}:null};
location.pathname="/self-learning-math/thpt-preview/sgk/chuong-i/luyen-tap/";
const sp={mode:"practice",collection:core,submissionId:"thpt-sgk-practice-00001",responses:{[sgkA.item_id]:["B"]}};
let beforeSgk=values.get(k);
assert.throws(()=>g.submitSgkChoices(sp));assert.equal(values.get(k),beforeSgk);
bank.status="SGK_PUBLIC_BANK";
assert.throws(()=>g.submitSgkChoices({...sp,collection:prefix+"B01:PRACTICE"}));
assert.throws(()=>g.submitSgkChoices({...sp,responses:{[sgkB.item_id]:["A","C"]}}));
assert.equal(values.get(k),beforeSgk);
assert.equal(g.submitSgkChoices(sp).correct,0);
assert.equal(g.submitSgkChoices(sp).duplicate,true);
assert.equal(g.submitSgkChoices({...sp,submissionId:"thpt-sgk-practice-00002",responses:{[sgkA.item_id]:["A"]},assistance:{[sgkA.item_id]:{hintsUsed:1,fullSolutionViewed:true}}}).correct,1);
assert.equal(w.load().questions[sgkA.item_id].attempted,2);
assert.equal(w.load().questions[sgkA.item_id].correct_after_full_solution,1);
const se={mode:"selfcheck",collection:endCollection,submissionId:"thpt-sgk-selfcheck-00001",responses:{[sgkA.item_id]:["A"],[sgkB.item_id]:["C","A"]}};
bank={...bank,source_route:"docs/thpt-preview/sgk/chuong-i/tu-kiem-tra-chuong.md",items:{[sgkA.item_id]:sgkA,[sgkB.item_id]:sgkB},placements:{[endCollection]:[place(sgkA,endCollection,1,"selfcheck"),place(sgkB,endCollection,2,"selfcheck")]}};
beforeSgk=values.get(k);
for(const path of ["/thpt-preview/sgk/lop-12/chuong-i/tu-kiem-tra-chuong/","/thpt-preview/sgk/chuong-ii/tu-kiem-tra-chuong/","/thpt-preview/sgk/chuong-i/final-submit/","/thpt-preview/sgk/chuong-i/readiness/","/thpt-preview/chuyen-de/cd01/tu-kiem-tra/"]){
 location.pathname=path;assert.throws(()=>g.submitSgkChoices(se));assert.equal(values.get(k),beforeSgk);
}
location.pathname="/self-learning-math/thpt-preview/sgk/chuong-i/tu-kiem-tra-chuong/";
assert.throws(()=>g.publicOnly());assert.throws(()=>g.submitTopicChoices(end));
assert.throws(()=>g.submitSgkChoices({...se,responses:{[sgkA.item_id]:["A"]}}));
assert.throws(()=>g.submitSgkChoices({...se,assistance:{[sgkA.item_id]:{hintsUsed:1}}}));
assert.equal(values.get(k),beforeSgk);
assert.equal(g.submitSgkChoices(se).correct,2);
assert.equal(g.submitSgkChoices(se).duplicate,true);
assert.equal(w.load().questions[sgkA.item_id].attempted,3);
assert.equal(w.load().questions[sgkB.item_id].attempted,1);
assert.equal(w.load().questions.OLD.correct,3);
console.log("PASS exact-option scoring, whole submit, retry/assisted evidence, dedup, preserved counters and protected routes; staged SGK route-bound scorer");

// Before browser QA, exercise the actual projected records through the actual
// route contract, ID generator, scorer and evidence writer, not invented IDs.
// Optional input is the affected candidate file list from the existing scope.
if(process.argv.length>2){
 const source=fs.readFileSync("docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","utf8");
 const generators=source.split("\n").filter(line=>line.startsWith("const bankSubmissionId="));
 assert.equal(generators.length,1,"actual submission-ID generator");
 ctx.sgkActive=()=>true;ctx.bankTopic="CD01";
 ctx.crypto=require("node:crypto").webcrypto;
 vm.runInContext(generators[0],ctx);
 let checked=0,routes=0;
 for(const path of process.argv.slice(2)){
  bank=JSON.parse(fs.readFileSync(path,"utf8"));
  assert.equal(bank.status,"SGK_CANDIDATE_NOT_PUBLIC",path);
  bank.status="SGK_PUBLIC_BANK";
  location.pathname="/self-learning-math/"+bank.source_route.replace(/^docs\//,"").replace(/\.md$/,"/");
  const contract=g.sgkRouteContract();assert(contract,path);
  ctx.sgkRoute=contract;
  if(contract.written)continue;
  routes++;
  values.set(k,JSON.stringify({questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}},observed_signals:[]}));
  const submit=(collection,responses,expected,extra={})=>{
   const submissionId=vm.runInContext("bankSubmissionId()",ctx);
   const input={mode:contract.mode,collection,submissionId,responses,...extra};
   const result=g.submitSgkChoices(input);
   assert.equal(result.saved,true,path+" "+Object.keys(responses).join(",")+" "+result.save_error+" "+submissionId);
   assert.equal(result.correct,expected,path);
   const saved=values.get(k);
   assert.equal(g.submitSgkChoices(input).duplicate,true,path);
   assert.equal(values.get(k),saved,path);
   assert.equal(w.load().questions.OLD.correct,3);
   return result;
  };
  for(const [collection,rows] of Object.entries(bank.placements)){
   const interactive=rows.filter(p=>bank.items[p.item_id].exercise_type==="INTERACTIVE");
   const answers=p=>bank.items[p.item_id].interaction.correct_option_ids;
   const wrong=p=>{const q=bank.items[p.item_id],key=answers(p),o=q.options.find(o=>!key.includes(o.id));return o?[o.id]:key.slice(0,1)};
   if(contract.mode==="selfcheck"){
    assert.equal(interactive.length,rows.length,path);
    const responses=Object.fromEntries(rows.map(p=>[p.item_id,answers(p)]));
    const extra=contract.supplement==="YEAR"?{completedWritten:JSON.parse(fs.readFileSync("docs/assets/data/thpt-g12-yearend-public-r00.json","utf8")).items.filter(q=>q.role==="WRITTEN").map(q=>q.item_id)}:{};
    const incomplete={...responses};delete incomplete[rows[0].item_id];const old=values.get(k);
    assert.throws(()=>g.submitSgkChoices({mode:"selfcheck",collection,submissionId:vm.runInContext("bankSubmissionId()",ctx),responses:incomplete,...extra}));
    if(extra.completedWritten)assert.throws(()=>g.submitSgkChoices({mode:"selfcheck",collection,submissionId:vm.runInContext("bankSubmissionId()",ctx),responses}));
    assert.equal(values.get(k),old);
    const mixed={...responses,[rows[0].item_id]:wrong(rows[0])};assert.notEqual(JSON.stringify(mixed[rows[0].item_id]),JSON.stringify(responses[rows[0].item_id]),path);
    submit(collection,mixed,rows.length-1,extra);submit(collection,responses,rows.length,extra);
    for(const p of rows)assert.equal(w.load().questions[p.item_id].attempted,2,p.item_id);
   }else for(const p of interactive){
    assert.notEqual(JSON.stringify(wrong(p)),JSON.stringify(answers(p)),p.item_id);
    submit(collection,{[p.item_id]:wrong(p)},0);
    submit(collection,{[p.item_id]:answers(p)},1,{assistance:{[p.item_id]:{hintsUsed:1,fullSolutionViewed:true}}});
    assert.equal(w.load().questions[p.item_id].attempted,2,p.item_id);
    assert.equal(w.load().questions[p.item_id].correct_after_full_solution,1,p.item_id);
   }
   checked+=interactive.length;
  }
 }
 assert(routes>0&&checked>0,"no affected interactive candidates");
 console.log("PASS real affected projection submission contract: "+routes+" routes / "+checked+" interactive placements, correct/wrong, receipts, assistance, whole-submit and prior data");
}

if(process.env.SLM_THCS_G6_PROJECTION){
 // Same production scorer and evidence writer; actual generated route payloads,
 // not synthetic question keys. Tests do not write to a real learner account.
 const chapters=JSON.parse(fs.readFileSync(process.env.SLM_THCS_G6_PROJECTION,"utf8"));
 for(const [profile,all] of Object.entries(chapters)){
 const grade=all["luyen-tap"].grade,chapter=all["luyen-tap"].chapter,roman=chapter.slice(2).toLowerCase(),root="/hoc-theo-lop/lop-"+grade+"/chuong-"+roman+"/";
 const store=new Map(),loc={pathname:root+"luyen-tap/"};
 let projection=null,serial=0;
 const browser={window:{},location:loc,document:{getElementById:id=>id==="slm-sgk-public-bank"&&projection?{textContent:JSON.stringify(projection)}:null},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)}};
 for(const f of ["learner-evidence-v1.js","practice-rich-answer-v1.js","thpt-golden-runtime-v1.js"])vm.runInNewContext(fs.readFileSync("docs/assets/javascripts/"+f,"utf8"),browser);
 const rt=browser.window.THPT_GOLDEN_RUNTIME,writer=browser.window.RoadmapLearnerEvidence,storage=writer.storageKey;
 const attempt=()=> "thpt-sgk-g6-chi-test-"+String(++serial).padStart(8,"0");
 const use=part=>{projection=all[part];loc.pathname=root+part+"/";const c=rt.sgkRouteContract();assert(c&&c.chapter===chapter);return c};
 const key=q=>q.interaction.type==="NUMERIC_INPUT"?[q.answer_key]:q.interaction.correct_option_ids;
 const noWrite=fn=>{const before=store.get(storage);assert.throws(fn);assert.equal(store.get(storage),before)};
 store.set(storage,JSON.stringify({questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}},observed_signals:[]}));
 const practiceContract=use("luyen-tap");let n=0;
 const lessonNumbers=Object.keys(all).filter(k=>/^bai-\d+$/.test(k)).map(k=>Number(k.slice(4))).sort((a,b)=>a-b);
 assert.equal(JSON.stringify(practiceContract.lessons),JSON.stringify(lessonNumbers));
 assert.equal(rt.sgkRouteContract(root+"bai-99/"),null);
 assert.equal(rt.sgkRouteContract(root+"bai-"+(lessonNumbers.at(-1)+1)+"/"),null);
 for(const [collection,rows] of Object.entries(projection.placements))for(const row of rows){
  const q=projection.items[row.item_id],correct=key(q),wrong=q.interaction.type==="NUMERIC_INPUT"?["19"]:q.options.filter(o=>!correct.includes(o.id)).slice(0,1).map(o=>o.id);
  const before=writer.load(),input={mode:"practice",collection,submissionId:attempt(),responses:{[q.item_id]:correct}};
  const hit=rt.submitSgkChoices(input);assert(hit.saved&&hit.correct===1,q.item_id);
  assert(rt.submitSgkChoices(input).duplicate,q.item_id);
  const miss=rt.submitSgkChoices({...input,submissionId:attempt(),responses:{[q.item_id]:wrong}});assert(miss.saved&&miss.correct===0,q.item_id);
  assert.equal(writer.load().questions[q.item_id].attempted,2,q.item_id);
  if(q.evidence_role==="LESSON_LOCAL_CORE_FORMATIVE"){
   assert.equal(q.skill_ids.length,0);assert.deepEqual(writer.load().tags,before.tags,"lesson-local evidence must not create a Mastery skill");
  }
  if(q.interaction.type==="NUMERIC_INPUT")noWrite(()=>rt.submitSgkChoices({...input,submissionId:attempt(),responses:{[q.item_id]:["18x"]}}));
  n++;
 }
 assert.equal(n,Object.keys(projection.items).length);
 assert.equal(writer.load().questions.OLD.attempted,5);
 for(const lesson of lessonNumbers){
  const c=use("bai-"+lesson),row=projection.placements[c.collections[0]][0],q=projection.items[row.item_id];
  assert(rt.submitSgkChoices({mode:"practice",collection:c.collections[0],submissionId:attempt(),responses:{[q.item_id]:key(q)}}).saved);
 }
 const end=use("tu-kiem-tra-chuong"),collection=end.collections[0],responses=Object.fromEntries(Object.entries(projection.items).map(([id,q])=>[id,key(q)]));
 const input={mode:"selfcheck",collection,submissionId:attempt(),responses},incomplete={...responses};delete incomplete[Object.keys(incomplete)[0]];
 noWrite(()=>rt.submitSgkChoices({...input,responses:incomplete}));
 noWrite(()=>rt.submitSgkChoices({...input,assistance:{[Object.keys(responses)[0]]:{hintsUsed:1}}}));
 noWrite(()=>rt.submitSgkChoices({...input,mode:"practice"}));
 assert.equal(rt.submitSgkChoices(input).correct,Object.keys(responses).length);
 assert(rt.submitSgkChoices(input).duplicate);
 noWrite(()=>rt.submitTopicChoices(input));noWrite(()=>rt.publicOnly());
 loc.pathname="/kien-thuc/02-so-va-phep-tinh/core/";noWrite(()=>rt.submitSgkChoices(input));
 const prior=store.get(storage);assert.equal(writer.recordTHPTSubmission({scope:"SGK:G"+grade+":"+chapter,submissionId:attempt(),entries:[]}).saved,false);assert.equal(store.get(storage),prior);
 use("tu-kiem-tra-chuong");projection={...projection,chapter:roman==="i"?"CHII":"CHI"};noWrite(()=>rt.submitSgkChoices({...input,submissionId:attempt()}));
 console.log("PASS THCS G"+grade+" "+chapter+" exact generated route projection: "+n+" formative, "+lessonNumbers.length+" applications, "+Object.keys(responses).length+" whole-submit; old evidence, lesson-local no skill escalation, numeric, dedup, route mismatch and protected guards.");
 }
}
