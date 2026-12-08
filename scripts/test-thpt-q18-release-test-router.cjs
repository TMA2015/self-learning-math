#!/usr/bin/env node
"use strict";
/*
 * Q18 v2.0 single-source TEST ROUTER (not a content verdict).
 * Historical SGK tests run only on the historical layout; when the published
 * Knowledge candidate is pinned to all 27 Git blobs, run Model B/Q15/Q16
 * checks against actual source and browser. Never infer content PASS.
 */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const root=path.resolve(__dirname,"..");
// Approved canonical-only successor #1164, merge b331317064c84c405c5de8d0a6da9d41e43cc7eb.
// The original Q18 receipt remains historical evidence, not the active template lock.
const approvedTemplatePins=["99df9ab2e2ed58951efec307a3dec8a94d47416a","dcf55502e56dbd9fbc456deed40c118b3d29c5f9","f5d448ab1e7c161407319f582411c299f0cebc1e","4854379b617c583682b2c9a7a455af07e0f616dc","b3d99e730a239f13b52d41b7c29a06af19da0d12","91177f18e95ccd701ffdeac571fe49c2c072d6d6","ff491413eca234805686935c4183d9f5dea7cc02","8020b2d99da97bf57d7f55ce1194d2d0340b633a","fef0dbce595efd36560feef6ebc5d7fb44ec480f","8a46348a251ff386b58fe0e4522587eb9375c5c3","abf35520f102660753dc9604fe614f9f4553e914","683fee05ab56be99985395455123d386fc26af5e","6f7ead15f98a4d645ba2b59f981b6617cdaebb92","a68a89b14fabbacb58f92a564614f7d7fcb15834","f605326afb100782f24784ab9ab71f7b2da84d48","057c7cdbb3fb2d0cb9578f3b286dbd07b8aa86ce","74c2affa15a2d3f2b175632c87dbe03335cc0e01","c3c62a6085b50d28a40293c1e135899b2d0b2b23","3cc7ca61c6501f4b378b010200c731003e7b348e","32ac14f4795a6336cfe71d3cf430cc8833201bb1","3f6d02277ef4d8063be53e5e1c495ae291524abf","14f060ccba7f0ea1386b0cc6b73d213ff3946d35","743efd664a7944ac6d72f0a90cd62f5c870c6cb9","6ef55721ddaabe758000bee4cb1c40b5e54075af","8f43ade04dcba8cf6df4644bca02b993613d0606","d6aab2a5e70899f0fe4baed4152e3824be1c1877","a425baebb7c4411ebc7f4fb62589d4a7fae0e666"];
const chapter=n=>n<=2?"i":n<=4?"ii":n<=6?"iii":n<=11?"iv":n<=14?"v":n<=18?"vi":n<=22?"vii":n<=25?"viii":"ix";
const blob=b=>crypto.createHash("sha1").update(Buffer.from("blob "+b.length+"\0")).update(b).digest("hex");
const ledgerPath=path.join(root,"prototypes/thpt/ux795/UX795_G10_KNOWLEDGE_RELEASE_SOURCE_INTAKE_R01_20261110.md");
function detect() {
 assert(fs.existsSync(ledgerPath),"Missing immutable Q18 intake receipt");
 const l=fs.readFileSync(ledgerPath,"utf8"),rows=[...l.matchAll(/^\|\s*B(\d{2})\s*\|\s*([IVX]+)\s*\|\s*\x60([a-f0-9]{40})\x60\s*\|\s*\x60([a-f0-9]{40})\x60\s*\|$/gm)];
 assert.equal(rows.length,27,"Q18 candidate manifest requires exactly 27 unique lesson SHA pairs");
 const requiredTabs=["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"];
 for(let i=1;i<=27;i++){
  const m=rows[i-1];assert.equal(Number(m[1]),i,"B"+i+" missing or out of order");
  const rel="docs/thpt-preview/sgk/chuong-"+chapter(i)+"/bai-"+i+".md";
  const raw=fs.readFileSync(path.join(root,rel));
  assert.equal(blob(raw),approvedTemplatePins[i-1],"B"+i+" differs from approved #1164 canonical-only template");
  assert.notEqual(m[3],m[4],"B"+i+" historical SHA conflated with updated SHA");
  const t=raw.toString("utf8");
  assert.deepEqual([...t.matchAll(/^=== "([^"]+)"$/gm)].map(x=>x[1]),requiredTabs,"B"+i+" Model B tabs wrong");
  assert(!/data-(?:thpt-readiness|mastery-credit)=/i.test(t),"Q16 data must not be present in Knowledge page B"+i);
 }
 return {mode:"KNOWLEDGE_MODEL_B",count:27};
}
function selfTest(){
 assert.equal(chapter(1),"i");assert.equal(chapter(3),"ii");assert.equal(chapter(16),"vi");assert.equal(chapter(27),"ix");
 const t="=== \"Khám phá kiến thức\"\n=== \"Kiến thức SGK\"\n=== \"Ví dụ\"\n=== \"Lỗi thường gặp\"";
 assert.deepEqual([...t.matchAll(/^=== "([^"]+)"$/gm)].map(x=>x[1]),["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"]);
 assert.notEqual(blob(Buffer.from("one")),blob(Buffer.from("one ")));
 console.log("PASS Q18 route selector self-test; no version/FNV/formula-count coupling");
}

// Current published content custody is independent of runtime QA. This is the
// accepted THPT 1.0 release snapshot, not a task/batch classifier. No historical
// chapter test may impose its retired learner layout on this source. A changed
// source, bank, receipt or asset requires the appropriate new source approval;
// this proof never authorizes a runtime change or replaces product/browser QA.
const PUBLISHED_SOURCE="b331317064c84c405c5de8d0a6da9d41e43cc7eb";
function isPublishedInput(p){
 return /^(?:docs\/thpt-preview\/|docs\/assets\/(?:data\/thpt[-/]|images\/thpt\/)|prototypes\/thpt\/(?:content-drafts\/|review-packets\/|shared-items\/|ux795\/))/.test(p) ||
 /^(?:prototypes\/thpt\/release-(?:queue\/ready|handoffs)\/)(?!G[6-9]-SGK-).+/.test(p);
}
function protectedTree(rows){
 const entries=new Map();
 for(const row of rows.split("\0").filter(Boolean)){
  const tab=row.indexOf("\t");assert(tab>0,"Malformed ls-tree record");
  const meta=row.slice(0,tab),p=row.slice(tab+1);
  assert(/^[0-9]{6} blob [a-f0-9]{40}$/.test(meta),"Unexpected tree object "+p);
  if(!isPublishedInput(p))continue;
  assert(!entries.has(p),"Duplicate protected input "+p);entries.set(p,meta);
 }
 assert(entries.size>1000,"Current THPT source inventory incomplete");
 return [...entries].sort((a,b)=>a[0].localeCompare(b[0]));
}
function provePublishedSource(git,head="HEAD"){
 assert(head==="HEAD"||/^[a-f0-9]{40}$/.test(head),"Invalid candidate ref");
 git("merge-base","--is-ancestor",PUBLISHED_SOURCE,head);
 const prior=protectedTree(git("ls-tree","-r","-z",PUBLISHED_SOURCE));
 const now=protectedTree(git("ls-tree","-r","-z",head));
 assert.deepEqual(now,prior,"Published THPT source/asset/receipt/bank changed: route to source approval, do not reuse prior source verdict");
 return {snapshot:PUBLISHED_SOURCE,head:git("rev-parse",head).trim(),inputs:now.length};
}
function publishedSourceSelfTest(){
 assert(isPublishedInput("docs/thpt-preview/sgk/lop-12/chuong-vi/bai-18.md"));
 assert(isPublishedInput("docs/assets/data/thpt-g12-chvi-b18-b19-public-r00.json"));
 assert(isPublishedInput("docs/assets/images/thpt/a.svg"));
 assert(isPublishedInput("prototypes/thpt/shared-items/exercise-bank/items/g10-chiii.json"));
 assert(isPublishedInput("prototypes/thpt/release-queue/ready/G12-SGK-CHVI-B18-B19-END-R00.md"));
 assert(isPublishedInput("prototypes/thpt/release-handoffs/TOPIC-CD20-R00.md"));
 assert(!isPublishedInput("prototypes/thpt/release-queue/ready/G6-SGK-CHI-B01-B07.md"));
 assert(!isPublishedInput("docs/assets/javascripts/thpt-golden-runtime-v1.js"),"Runtime still needs separate product QA");
 const hash="a".repeat(40),other="b".repeat(40),row=(p,h=hash)=>"100644 blob "+h+"\t"+p+"\0";
 const source=Array.from({length:1001},(_,i)=>row("docs/thpt-preview/fixture-"+i+".md")).join("");
 const paths=["docs/thpt-preview/fixture-0.md","docs/assets/data/thpt-new.json","docs/assets/images/thpt/figure.svg","prototypes/thpt/shared-items/exercise-bank/items/a.json","prototypes/thpt/release-queue/ready/G12-SGK-a.md"];
 const adapter=next=>(...a)=>a[0]==="ls-tree"?(a[3]===PUBLISHED_SOURCE?source:next):a[0]==="rev-parse"?hash:"";
 assert.equal(provePublishedSource(adapter(source+row("prototypes/thpt/release-queue/ready/G6-SGK-CHI-B01-B07.md"))).inputs,1001);
 assert.throws(()=>provePublishedSource(adapter(source.replace(row(paths[0]),row(paths[0],other)))),"source byte change");
 assert.throws(()=>provePublishedSource(adapter(source.replace(row(paths[0]),""))),"source deletion");
 for(const p of paths.slice(1))assert.throws(()=>provePublishedSource(adapter(source+row(p))),"new protected input "+p);
 assert.throws(()=>provePublishedSource(()=>{throw Error("git ancestry unavailable")}),"missing baseline must fail closed");
 console.log("PASS current published content custody: altered/deleted/new source, bank, asset, receipt, unavailable baseline rejected; THCS additions separate");
}


// Reuse only the independently verified SGK THCS release inputs.
// This is a product-equivalence proof, NOT a new general narrow classifier.
// The existing FULL classifiers and required jobs are retained. Any unknown,
// protected, deleted, or changed product input keeps the original FULL route.
const THCS_ROUTING_CONTROLS=new Set(["scripts/test-thpt-q18-release-test-router.cjs",".github/workflows/qa-pr.yml",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/deploy.yml",".github/workflows/thpt-topic-rw1-math-qa.yml","scripts/test-thpt-g11-chi-public-private-boundary.cjs"]);
const THCS_KNOWN_CHANGES=new Set([".github/workflows/thpt-scoped-release-qa.yml","docs/assets/javascripts/class-learning-v1.js","docs/assets/javascripts/learner-evidence-v1.js","docs/assets/javascripts/math-progress-dashboard-v1.js","docs/assets/javascripts/thpt-golden-runtime-v1.js","docs/assets/javascripts/thpt-r4-preview.js","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","docs/assets/stylesheets/math-progress-dashboard-v1.css","docs/ban-do-ky-nang/index.md","docs/hoc-theo-lop/index.md","docs/luyen-tap/index.md","docs/luyen-tap/tu-luan.md","docs/roadmap/index.md","docs/thcs/index.md","docs/tien-do-hoc-tap/index.md","hooks/sgk_golden_first_paint.py","hooks/topic_markdown_fixes.py","prototypes/thpt/release-queue/REGISTER.md","scripts/build-thpt-shared-exercise-projection.py","scripts/test-home-style-v1.js","scripts/test-math-knowledge-r30-ux-browser.py","scripts/test-math-learner-nav-library-r2-browser.py","scripts/test-root-program-selector-v1.cjs","scripts/test-site-navigation-v1.js","scripts/test-thpt-academic-presentation-browser.cjs","scripts/test-thpt-g12-chi-release-source.cjs","scripts/test-thpt-g12-chii-release-source.cjs","scripts/test-thpt-handoff-gate-v2.cjs","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-shared-bank-scoring.cjs","scripts/test-thpt-topic01-release-browser.py","scripts/test-thpt-topic01-release-intake.cjs","scripts/qa-thpt-exercise-release.cjs","scripts/test-math-learner-nav-library-r2.js","scripts/test-math-progress-backup-v1-browser.py","scripts/test-release-readiness-r1.js","scripts/test-thpt-g10-chiii-full-r03-release.cjs","scripts/test-thpt-g12-chiii-source-lock.cjs","scripts/test-thpt-g12-chiv-source-lock.cjs","scripts/test-thpt-g12-chv-source-lock.cjs","scripts/test-thpt-g12-chvi-release-source.cjs","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-written-anchor-discovery-r1.js","scripts/test-written-exercise-library-v1.js","scripts/thpt-g12-accepted-knowledge.cjs","scripts/test-thpt-q18-release-test-router.cjs",".github/workflows/qa-pr.yml",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/deploy.yml",".github/workflows/thpt-topic-rw1-math-qa.yml","scripts/test-thpt-g11-chi-public-private-boundary.cjs"]);
const THCS_PROVEN_TREE="c18c6778895feeb4a01dd11497745f572e704364";
const THCS_PRIOR_QA=["scripts/qa-thpt-exercise-release.cjs","scripts/test-math-learner-nav-library-r2.js","scripts/test-math-progress-backup-v1-browser.py","scripts/test-release-readiness-r1.js","scripts/test-thpt-g10-chiii-full-r03-release.cjs","scripts/test-thpt-g12-chiii-source-lock.cjs","scripts/test-thpt-g12-chiv-source-lock.cjs","scripts/test-thpt-g12-chv-source-lock.cjs","scripts/test-thpt-g12-chvi-release-source.cjs","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-written-anchor-discovery-r1.js","scripts/test-written-exercise-library-v1.js","scripts/thpt-g12-accepted-knowledge.cjs","scripts/test-thpt-q18-release-test-router.cjs",".github/workflows/qa-pr.yml"];
const THCS_PROGRESS_DELTA=["docs/assets/javascripts/math-progress-dashboard-v1.js","docs/assets/stylesheets/math-progress-dashboard-v1.css","docs/ban-do-ky-nang/index.md","docs/tien-do-hoc-tap/index.md","hooks/topic_markdown_fixes.py","scripts/test-math-learner-nav-library-r2-browser.py",".github/workflows/qa-pr.yml"];
const thcsSource=/^prototypes\/thcs\/content-drafts\/THCS_G[6-9]_CH(?:I|II|III|IV|V|VI|VII|VIII|IX|X)_(?:B\d{2}_CANONICAL\.md|ITEMS\.json|PLACEMENTS\.json|AUTHOR_SELF_QA\.md)$/;
const thcsV2=/^prototypes\/thpt\/(?:release-queue\/ready\/G[6-9]-SGK-CH[IVX]+-B\d{2}-B\d{2}\.md|release-handoffs\/G[6-9]-SGK-CH[IVX]+-B\d{2}-B\d{2}_HANDOFF_V2_\d{8}\.md)$/;
const splitRows=s=>s.trim().split(/\r?\n/).filter(Boolean);
const sort=a=>[...a].sort();
function thcsReleaseScope(status,manual=false){
 if(manual||!status.length)return false;
 const rows=status.map(l=>l.split("\t")),names=rows.map(r=>r[1]);
 if(new Set(names).size!==names.length||rows.some(r=>r.length!==2||!r[1]||r[1].includes("..")||r[1].includes("\\")))return false;
 if(!rows.every(([k,p])=>(k==="A"&&(thcsSource.test(p)||thcsV2.test(p)||p==="scripts/thpt-g12-accepted-knowledge.cjs"))||(k==="M"&&THCS_KNOWN_CHANGES.has(p))))return false;
 return names.some(p=>thcsSource.test(p))&&names.some(p=>thcsV2.test(p));
}
function requireJob(run,head,event,job,steps,api,allowFailedRun=false){
 const r=api("actions/runs/"+run),j=api("actions/jobs/"+job);
 assert.equal(r.head_sha,head);assert.equal(r.event,event);assert.equal(r.status,"completed");
 assert.equal(r.conclusion,allowFailedRun?"failure":"success");
 assert.equal(j.run_id,run);assert.equal(j.status,"completed");assert.equal(j.conclusion,"success");
 for(const name of steps)assert(j.steps.some(s=>s.name===name&&s.status==="completed"&&s.conclusion==="success"),"Missing actual gate "+name);
}
function thcsReuseProof(git,api,base,head="HEAD",manual=false){
 if(manual)return false; // preserve original explicit FULL/manual dispatch
 assert(/^[a-f0-9]{40}$/.test(base),"Missing base");
 const status=splitRows(git("diff","--no-renames","--name-status",base,head));
 if(!thcsReleaseScope(status,manual))return false;
 if(git("merge-base",base,head).trim()!==base)return false;
 const delta=(a,b)=>splitRows(git("diff","--no-renames","--name-only",a,b));
 const routing=delta(THCS_PROVEN_TREE,head);
 if(!routing.every(p=>THCS_ROUTING_CONTROLS.has(p)))return false;
 provePublishedSource(git,head);
 // Do not trust a green workflow with its meaningful jobs skipped.
 requireJob(48001136553,"76408e66cbe40c4cec4ab80b9a73af384c25faa6","push",147256249777,["Prove current source custody and actual static regressions","Current canonical product scoring and strict assembled build (no deploy)","Real current learner and fail-closed canonical boundaries (Chromium and WebKit)"],api);
 assert.deepEqual(sort(delta("76408e66cbe40c4cec4ab80b9a73af384c25faa6",THCS_PROVEN_TREE)),sort([".github/workflows/qa-pr.yml","scripts/qa-thpt-exercise-release.cjs"]));
 for(const [job,grade] of [[147267245526,10],[147267245760,11],[147267245806,12]]){
  requireJob(48004468120,THCS_PROVEN_TREE,"push",job,["Verify exact candidate and coverage selection","Build exact current canonical site for browser","Cover all current SGK routes and every practice role on real Chromium"],api);
  assert(api("actions/jobs/"+job).name.endsWith("G"+grade),"Wrong coverage shard");
 }
 // Real THCS six-chapter browser proof and library/Topic regression.
 const pilotSteps=["Lock exact pilot scope and prove fail-closed classification","Run source contracts for the affected route owners","Build once and smoke-test affected entry routes"];
 requireJob(47982548639,"51faa20cfc8136df594ec3ba6875f7ce16126b05","push",147195065742,pilotSteps,api);
 requireJob(47984985718,"115ce83719ab084db4c359f9af8d5851fc465cdc","push",147203136623,pilotSteps,api);
 assert(delta("115ce83719ab084db4c359f9af8d5851fc465cdc","5704ab3070c619b9f40bfee9a4f9031a8aaef626").every(p=>THCS_PROGRESS_DELTA.includes(p)),"unexpected progress delta");
 assert(delta("5704ab3070c619b9f40bfee9a4f9031a8aaef626",THCS_PROVEN_TREE).every(p=>THCS_PRIOR_QA.includes(p)),"changed product since THCS proof");
 // The progress hook addition is scoped ONLY to dashboard/skill map; preserve
 // prior browser coverage of SGK, library and Topics. The new progress and
 // backup tests must actually run on this PR, not be inferred from an old FAIL.
 const hook="hooks/topic_markdown_fixes.py",old=git("show","115ce83719ab084db4c359f9af8d5851fc465cdc:"+hook).trimEnd(),next=git("show",head+":"+hook).trimEnd();
 let i=next.indexOf("def _thcs_progress_index():"),j=next.indexOf("def on_post_page",i);
 assert(i>=0&&j>i);const without=next.slice(0,i)+next.slice(j);
 i=without.indexOf('    if src in ("tien-do-hoc-tap/index.md","ban-do-ky-nang/index.md")');j=without.indexOf("    match=re.fullmatch",i);
 assert(i>=0&&j>i);assert.equal(without.slice(0,i)+without.slice(j),old,"non-progress hook changed");
 const browser="scripts/test-math-learner-nav-library-r2-browser.py",oldBrowser=git("show","115ce83719ab084db4c359f9af8d5851fc465cdc:"+browser).trimEnd(),newBrowser=git("show",head+":"+browser).trimEnd();
 i=newBrowser.indexOf('if "--thcs-journey" in sys.argv:');j=newBrowser.indexOf('if "--sgk-g6" in sys.argv:',i);assert(i>=0&&j>i);assert.equal(newBrowser.slice(0,i)+newBrowser.slice(j),oldBrowser);
 console.log("PASS THCS SGK exact current product/source/browser proof; only routing controls changed; remaining PR checks are mandatory");
 return true;
}
function proveTopicPrior(api,wave){
 const job={rw1:147218918196,rw2:147218918494}[wave];assert(job,"No prior PASS for requested Topic shard");
 requireJob(47989768471,"6e867d1cd2f1c0471f2b876e04befc2b04674633","pull_request",job,["Exact source and protected scope gate","Strict build (not full-site browser audit)","Published Topic navigation source preflight","Knowledge outcomes — Markdown/HTML/MathJax, Chromium/WebKit, 390/820/1440"],api,true);
 console.log("PASS exact prior Topic shard "+wave+"; product inputs unchanged, binding fix is separately tested by the remaining shard");
}
function proveThcsPr(git,api,base,head="HEAD"){
 const sha=git("rev-parse",head).trim(),prs=api("commits/"+sha+"/pulls").filter(p=>p.merged_at&&p.merge_commit_sha===sha&&p.base.ref==="main"&&p.base.sha===base&&p.head.repo.full_name===process.env.GITHUB_REPOSITORY);
 assert.equal(prs.length,1,"Expected one merged same-repository PR with exact base");const p=prs[0],prHead=p.head.sha;
 assert.equal(git("rev-parse",prHead+"^{tree}").trim(),git("rev-parse",sha+"^{tree}").trim(),"Production tree differs from checked PR");
 assert.equal(git("merge-base",base,prHead).trim(),base);
 const all=api("actions/runs?head_sha="+prHead+"&event=pull_request&per_page=100");assert(all.total_count<=100,"Incomplete run list");
 const latest=new Map();for(const r of all.workflow_runs.filter(r=>r.head_sha===prHead&&r.event==="pull_request").sort((a,b)=>b.id-a.id))if(!latest.has(r.name))latest.set(r.name,r);
 const required=["Roadmap PR Quality","THPT R4 MkDocs Preview QA (no deploy)","THPT Topic Knowledge shared math and tab QA (no deploy)","THPT SGK 79 single active learner source (no deploy)","THPT One Standard Governance QA (no release)","THPT Shared Bank Topic Intake (no deploy)","THPT Topic V2 Intake and Source-Scope QA (no deploy)","THPT Safe Main Push Deploy Scope QA (no deploy)","G Learning branding QA","Scoped SGK Lesson Release QA (no deploy)","Skill assessment pilot QA","Math Lab 25 RELEASE intake QA (NO DEPLOY)","THPT Topic01 source-locked release QA (NO DEPLOY)","SGK Golden First Paint QA (no deploy)"];
 for(const name of required)assert(latest.get(name)?.status==="completed"&&latest.get(name)?.conclusion==="success","Required exact PR workflow missing or failed: "+name);
 for(const r of latest.values())assert(r.status==="completed"&&r.conclusion==="success",r.name);
 const requireSteps=(workflow,jobName,steps)=>{const r=latest.get(workflow),data=api("actions/runs/"+r.id+"/jobs?per_page=100");assert(data.total_count<=100);const j=data.jobs.find(j=>j.name===jobName);assert(j?.conclusion==="success",jobName);for(const name of steps)assert(j.steps.some(s=>s.name===name&&s.conclusion==="success"),"Mandatory PR step missing "+name)};
 requireSteps("Roadmap PR Quality","Classify PR and validate authoring/manifest integrity",["Enforce V2 source-locked handoff for newly added READY manifests","Decide whether expensive all-site Roadmap QA is actually relevant"]);
 requireSteps("Roadmap PR Quality","verify",["Select verified current THCS SGK release","Verify THCS current source and route contract","Actual THCS progress and backup protection"]);
 requireSteps("THPT R4 MkDocs Preview QA (no deploy)","Build R4 preview without deployment",["Select verified current THCS SGK release","Verify current canonical publication artifact"]);
 for(const wave of ["rw1","rw2","tail"])requireSteps("THPT Topic Knowledge shared math and tab QA (no deploy)","topic-rw1 ("+wave+")",["Select verified current THCS SGK release",wave==="tail"?"Knowledge outcomes — Markdown/HTML/MathJax, Chromium/WebKit, 390/820/1440":"Reuse actual successful Topic shard"]);
 console.log("PASS exact merged PR tree, actual required workflows and current gate steps");
}
function thcsReleaseSelfTest(){
 const rows=["A\tprototypes/thcs/content-drafts/THCS_G6_CHI_B01_CANONICAL.md","A\tprototypes/thpt/release-queue/ready/G6-SGK-CHI-B01-B07.md","M\tdocs/assets/javascripts/learner-evidence-v1.js"];
 assert(thcsReleaseScope(rows));assert(!thcsReleaseScope(rows,true));assert.equal(thcsReuseProof(()=>{throw Error("must not run git for manual FULL")},()=>{throw Error("must not fetch receipt for manual FULL")},"origin/main","HEAD",true),false);assert(!thcsReleaseScope(rows.slice(2)));
 for(const p of ["docs/assets/data/assessment/private.json","docs/assets/javascripts/firebase-gemini-v1.js","mkdocs.yml","docs/thpt-preview/sgk/chuong-i/bai-1.md","unknown"])assert(!thcsReleaseScope([...rows,"M\t"+p]));
 assert(!thcsReleaseScope([...rows,"D\t"+rows[0].split("\t")[1]]));assert(!thcsReleaseScope([...rows,rows[0]]));
 const a={head_sha:"a".repeat(40),event:"push",status:"completed",conclusion:"success"},j={run_id:1,status:"completed",conclusion:"success",steps:[{name:"required",status:"completed",conclusion:"success"}]};
 const api=(r)=>r.includes("/runs/")?a:j;
 requireJob(1,a.head_sha,"push",2,["required"],api);
 for(const state of ["skipped","failure","cancelled"]){assert.throws(()=>requireJob(1,a.head_sha,"push",2,["required"],r=>r.includes("/runs/")?a:{...j,steps:[{...j.steps[0],conclusion:state}]}))}
 assert.throws(()=>requireJob(1,"b".repeat(40),"push",2,["required"],api));
 console.log("PASS THCS release scope and exact evidence negative fixtures");
}


// Verified shared presentation: reuse actual product evidence, not historical
// source fixtures. Unknown and protected changes retain the existing FULL route.
const SHARED_UI_PRODUCT=new Set([
 "docs/assets/javascripts/class-learning-v1.js","docs/assets/javascripts/route-module-loader-v2.js",
 "docs/assets/javascripts/thpt-r3-catalog-v1.js","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js",
 "docs/assets/stylesheets/thpt-r3-catalog-v1.css","hooks/topic_markdown_fixes.py",
 "scripts/assemble-thpt-site.cjs","scripts/build-thpt-shared-exercise-projection.py"
]);
const SHARED_UI_TESTS=new Set(["scripts/test-math-learner-nav-library-r2-browser.py","scripts/test-thpt-r4-preview-browser.js"]);
const SHARED_UI_ROUTING=new Set(["scripts/test-thpt-q18-release-test-router.cjs",".github/workflows/qa-pr.yml",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/deploy.yml"]);
function sharedUiScope(rows,proof=false){
 const seen=new Set();
 return rows.length>0&&rows.every(row=>{
  const [s,p,...extra]=row.split("\t");
  if(s!=="M"||!p||extra.length||seen.has(p))return false;
  seen.add(p);
  return SHARED_UI_PRODUCT.has(p)||SHARED_UI_TESTS.has(p)||(proof?p===".github/workflows/qa-pr.yml":SHARED_UI_ROUTING.has(p));
 })&&[...seen].some(p=>SHARED_UI_PRODUCT.has(p));
}
function sharedUiProof(git,api,base,head="HEAD",manual=false){
 if(manual)return null;
 assert(/^[a-f0-9]{40}$/.test(base),"Missing exact base");
 const sha=git("rev-parse",head).trim(),delta=(a,b)=>splitRows(git("diff","--no-renames","--name-status",a,b));
 if(!sharedUiScope(delta(base,sha)))return null;
 assert.equal(git("merge-base",base,sha).trim(),base,"Shared UI base must be ancestor");
 provePublishedSource(git,sha);
 for(const proof of splitRows(git("rev-list","--max-count=16",sha,"^"+base))){
  assert(/^[a-f0-9]{40}$/.test(proof));
  if(!sharedUiScope(delta(base,proof),true))continue;
  if(delta(proof,sha).some(row=>{const [s,p,...extra]=row.split("\t");return s!=="M"||extra.length||!SHARED_UI_ROUTING.has(p)}))continue;
  const data=api("actions/runs?head_sha="+proof+"&event=push&per_page=100");
  assert(data.total_count<=100,"Incomplete preview evidence");
  for(const run of data.workflow_runs.filter(r=>r.head_sha===proof&&r.event==="push"&&r.path===".github/workflows/qa-pr.yml"&&r.head_branch?.startsWith("pilot/ui/shared/")&&r.status==="completed"&&r.conclusion==="success")){
   const jobs=api("actions/runs/"+run.id+"/jobs?per_page=100");
   assert(jobs.total_count<=100,"Incomplete preview jobs");
   const j=jobs.jobs.find(j=>j.name==="Local route UI pilot (no deploy)"&&j.conclusion==="success");
   if(!j)continue;
   requireJob(run.id,proof,"push",j.id,["Lock exact pilot scope and prove fail-closed classification","Run source contracts for the affected route owners","Build once and smoke-test affected entry routes"],api);
   console.log("PASS shared presentation exact product/test equivalence",JSON.stringify({base,head:sha,proof,run:run.id,job:j.id}));
   return {proof,run:run.id,job:j.id};
  }
 }
 throw Error("SHARED_UI_HOLD: no equivalent successful actual preview; do not replay historical source fixtures");
}
function sharedUiPrProof(git,api,base,head="HEAD"){
 const sha=git("rev-parse",head).trim(),prs=api("commits/"+sha+"/pulls").filter(p=>p.merged_at&&p.merge_commit_sha===sha&&p.base.ref==="main"&&p.base.sha===base&&p.head.repo.full_name===process.env.GITHUB_REPOSITORY);
 assert.equal(prs.length,1,"Expected one exact same-repository merged PR");
 const prHead=prs[0].head.sha;
 assert.equal(git("rev-parse",prHead+"^{tree}").trim(),git("rev-parse",sha+"^{tree}").trim(),"Published tree differs from checked PR");
 assert.equal(git("merge-base",base,prHead).trim(),base);
 assert(sharedUiProof(git,api,base,prHead),"Missing equivalent preview");
 const data=api("actions/runs?head_sha="+prHead+"&event=pull_request&per_page=100");
 assert(data.total_count<=100,"Incomplete PR runs");
 const latest=new Map();
 for(const r of data.workflow_runs.filter(r=>r.head_sha===prHead&&r.event==="pull_request").sort((a,b)=>b.id-a.id))if(!latest.has(r.name))latest.set(r.name,r);
 const gate=(workflow,name,steps)=>{
  const r=latest.get(workflow);assert(r?.status==="completed"&&r?.conclusion==="success","Missing/failed PR "+workflow);
  const jobs=api("actions/runs/"+r.id+"/jobs?per_page=100");assert(jobs.total_count<=100);
  const j=jobs.jobs.find(j=>j.name===name);
  assert(j,"Missing PR job "+name);requireJob(r.id,prHead,"pull_request",j.id,steps,api);
 };
 gate("Roadmap PR Quality","Classify PR and validate authoring/manifest integrity",["Enforce V2 source-locked handoff for newly added READY manifests","Decide whether expensive all-site Roadmap QA is actually relevant"]);
 gate("Roadmap PR Quality","verify",["Select verified current THCS SGK release","Verify THCS current source and route contract","Actual THCS progress and backup protection"]);
 gate("Scoped SGK Lesson Release QA (no deploy)","Canonical source/Q16 and risk scope (always on)",["Protect source manifests and new V2 academic handoffs"]);
 gate("THPT R4 MkDocs Preview QA (no deploy)","Build R4 preview without deployment",["Select verified current THCS SGK release","Verify current canonical publication artifact"]);
 for(const wave of ["rw1","rw2","tail"])gate("THPT Topic Knowledge shared math and tab QA (no deploy)","topic-rw1 ("+wave+")",["Exact source and protected scope gate","Knowledge outcomes — Markdown/HTML/MathJax, Chromium/WebKit, 390/820/1440"]);
 for(const r of latest.values())assert(r.status==="completed"&&r.conclusion==="success","Failed/incomplete PR workflow "+r.name);
 console.log("PASS exact merged tree, shared UI preview, actual required PR steps");
}
function sharedUiSelfTest(){
 const ui="docs/assets/stylesheets/thpt-r3-catalog-v1.css",control="scripts/test-thpt-q18-release-test-router.cjs";
 assert(sharedUiScope(["M\t"+ui]));assert(sharedUiScope(["M\t"+ui,"M\t"+control]));
 assert(!sharedUiScope(["M\t"+ui,"M\t"+control],true));
 for(const row of ["A\t"+ui,"D\t"+ui,"M\t"+ui,"R100\t"+ui+"\tother","M\tdocs/assets/javascripts/learner-evidence-v1.js","M\tdocs/assets/data/assessment/private.json","M\tmkdocs.yml","M\tdocs/thpt-preview/sgk/chuong-i/bai-1.md","M\tunknown"])assert(!sharedUiScope(["M\t"+ui,row]),row);
 assert(!sharedUiScope(["M\t"+control]));assert(!sharedUiScope([]));
 assert.equal(sharedUiProof(()=>{throw Error("manual must not reuse")},()=>{},"origin/main","HEAD",true),null);
 console.log("PASS shared UI scope: protected, unknown, delete, duplicate, manual cases");
}

module.exports={provePublishedSource,isPublishedInput,PUBLISHED_SOURCE,thcsReleaseScope,thcsReuseProof,requireJob,sharedUiScope,sharedUiProof};
if(require.main===module){
if(process.argv.includes("--self-test-thcs-release")){thcsReleaseSelfTest();sharedUiSelfTest();}
else if(process.argv.includes("--thcs-release-plan")||process.argv.includes("--thcs-prove-pr")||process.argv.includes("--thcs-topic-prior")){
 const cp=require("node:child_process"),git=(...a)=>cp.execFileSync("git",a,{cwd:root,encoding:"utf8",maxBuffer:32*1024*1024});
 const api=p=>JSON.parse(cp.execFileSync("gh",["api","repos/"+process.env.GITHUB_REPOSITORY+"/"+p],{encoding:"utf8",maxBuffer:16*1024*1024}));
 if(process.argv.includes("--thcs-release-plan")){
  const manual=process.env.GITHUB_EVENT_NAME==="workflow_dispatch";
  const shared_ui=process.argv.includes("--allow-shared-ui")?!!sharedUiProof(git,api,process.env.BASE_SHA,"HEAD",manual):false;
  const verified=shared_ui||thcsReuseProof(git,api,process.env.BASE_SHA,"HEAD",manual);
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,"verified="+verified+"\nshared_ui="+shared_ui+"\n");
  console.log("THCS_RELEASE_PLAN "+JSON.stringify({verified,shared_ui}));
 }else{
  if(process.argv.includes("--allow-shared-ui")&&sharedUiProof(git,api,process.env.BASE_SHA))sharedUiPrProof(git,api,process.env.BASE_SHA);
  else{
   assert(thcsReuseProof(git,api,process.env.BASE_SHA),"Current product proof unavailable");
   if(process.argv.includes("--thcs-topic-prior"))proveTopicPrior(api,process.argv.at(-1));
   else proveThcsPr(git,api,process.env.BASE_SHA);
  }
 }
}
else if(process.argv.includes("--self-test-published-source"))publishedSourceSelfTest();
else if(process.argv.includes("--published-source")){
 const git=(...args)=>require("node:child_process").execFileSync("git",args,{cwd:root,encoding:"utf8",maxBuffer:16*1024*1024});
 console.log("PASS PUBLISHED_SOURCE_CUSTODY "+JSON.stringify(provePublishedSource(git)));
}
else if(process.argv.includes("--self-test"))selfTest();
else{
 const x=detect();
 console.log("Q18_RELEASE_TEST_ROUTE "+JSON.stringify(x));
 if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,"candidate="+(x.mode==="KNOWLEDGE_MODEL_B"?"true":"false")+"\n");
}
}
