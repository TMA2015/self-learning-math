#!/usr/bin/env node
"use strict";
// SLM current-product QA. Select from actual diff, never from batch/PR IDs.
// An unimplemented or protected scope is HOLD, not a successful skipped test.
const assert=require("node:assert/strict"),fs=require("node:fs"),cp=require("node:child_process"),path=require("node:path");
const root=path.resolve(__dirname,"..");
// Existing learner guide URLs are presentation, not authoring or learner data.
const THCS_GUIDES=new Set(["docs/roadmap/index.md","docs/ai/index.md",
 "docs/huong-dan/lo-trinh-tu-hoc.md","docs/huong-dan/phuong-phap-tu-hoc-va-danh-gia.md",
 "docs/huong-dan/nguyen-tac-hoc-moi-chuyen-de.md","docs/huong-dan/quy-tac-chuyen-chuyen-de.md"]);
// Exact learner-facing entry pages. Content, protected assessment and storage paths remain closed.
const ENTRY_COPY=new Set(["docs/thpt-preview/huong-dan.md","docs/thpt-preview/home.md",
 "docs/thcs/index.md","docs/luyen-tap/index.md","docs/thpt-preview/thu-vien/index.md",
 "docs/thpt-preview/sgk/lop-11/bo-sung/index.md","docs/thpt-preview/sgk/lop-12/index.md",
 "docs/thpt-preview/sgk/lop-12/bo-sung/index.md"]);
const UI=new Set([
 ...THCS_GUIDES,...ENTRY_COPY,
 "docs/kien-thuc/index.md","docs/hoc-theo-lop/index.md",
 "docs/hoc-theo-lop/on-tap-tong-hop-lop-6.md","docs/assets/javascripts/class-mixed-g6-pilot-v1.js",
 "docs/assets/javascripts/class-learning-v1.js","docs/assets/javascripts/route-module-loader-v2.js",
 "docs/assets/javascripts/floating-ai-tutor-v1.js","docs/assets/javascripts/written-exercise-library-v1.js",
 "docs/assets/javascripts/local-progress-backup-ui-v1.js",
 "docs/assets/javascripts/thpt-r3-catalog-v1.js","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js",
 "docs/assets/javascripts/thpt-r4-preview.js","docs/assets/javascripts/thpt-g12-golden-formative-modal-v1.js",
 "docs/assets/javascripts/thpt-g11-supplement-p99-p109-r00.js",
 "docs/assets/stylesheets/thpt-r3-catalog-v1.css","docs/assets/stylesheets/thpt-topic01-release-v1.css","hooks/topic_markdown_fixes.py","hooks/sgk_golden_first_paint.py",
 "scripts/assemble-thpt-site.cjs","scripts/build-thpt-shared-exercise-projection.py",
 "docs/assets/javascripts/sticky-nav-v1.js","docs/assets/stylesheets/site-design-system.css"
]);
const META=new Set(["README.md","AGENTS.md","governance/SLM_TECHNICAL_STANDARD.md","governance/SLM_TRANSITION.md","governance/SLM_PROJECT_INSTRUCTIONS.md","governance/SLM_CONTENT_STANDARD.md","governance/TOAN_THCS_MASTER_PLAN.md"]);
// Retire only exact, verified non-site checkpoints. Never exempt an
// arbitrary Markdown file, a source receipt, or adding/restoring these paths.
const RETIRED_META=new Set([
 "review-packets/project-housekeeping/END_OF_DAY_TRIAGE_20260930.md",
 "prototypes/thpt/CHECKPOINT_2026-10-27_R4_REQUIREMENTS_AND_NEXT_STEPS.md",
 "prototypes/thpt/CHECKPOINT_2026-10-28_G10_CHVII_CHVIII_EXERCISE_BANK_v0.1.md",
 "prototypes/thpt/CHECKPOINT_2026-10-29_ROOT_SELECTOR_UI_DELTA_A_DRAFT_v0.1.md"
]);
const ACTIVE=new Set([".github/workflows/qa-pr.yml",".github/workflows/thpt-scoped-release-qa.yml",".github/workflows/deploy.yml"]);
const QA=new Set(["scripts/qa-current-product.cjs","scripts/test-thpt-q18-release-test-router.cjs","scripts/test-math-actions-isolation-r1.js","scripts/test-math-learner-nav-library-r2-browser.py","scripts/test-thpt-r4-preview-browser.js","scripts/test-sgk-ui-components.cjs","scripts/test-floating-ai-tutor-v1.js","scripts/test-b1-save-failure-r2-browser.py",...ACTIVE]);
// Separate protected progress scope. The writer and shared scoring runtime
// must never be accepted as presentation-only, or piggyback on topic releases.
const progressReader=new Set(["docs/tien-do-hoc-tap/index.md","docs/assets/javascripts/math-progress-dashboard-v1.js"]);
const progressWriter=new Set(["docs/assets/javascripts/learner-evidence-v1.js","docs/assets/javascripts/thpt-golden-runtime-v1.js"]);
const progressTests=new Set(["scripts/test-math-progress-backup-v1.js","scripts/test-math-progress-backup-v1-browser.py",
 "scripts/test-math-learner-nav-library-r2-browser.py","scripts/test-sgk-ui-components.cjs"]);
const progressSupport=new Set(["docs/assets/stylesheets/thpt-r3-catalog-v1.css","hooks/topic_markdown_fixes.py","scripts/assemble-thpt-site.cjs","scripts/qa-current-product.cjs"]);
const progressPath=p=>progressReader.has(p)||progressWriter.has(p)||progressTests.has(p)||progressSupport.has(p);
// Canonical THCS Topic public inputs, not a batch allowlist. Shared
// topic adapters retain all current learner and data-protection tests.
const TOPICS=["01-ban-do-chuong-trinh","02-so-va-phep-tinh","03-ti-le-ti-le-thuc","04-bieu-thuc-dai-so","05-7-hang-dang-thuc","06-phan-tich-da-thuc","07-phan-thuc-dai-so","08-phuong-trinh-bat-phuong-trinh","09-he-phuong-trinh","10-ham-so-do-thi","11-can-thuc","12-phuong-trinh-bac-hai-viete","13-goc-va-duong-thang","14-tam-giac","15-duong-dong-quy","16-tu-giac","17-thales-dong-dang","18-he-thuc-luong","19-duong-tron","20-hinh-hoc-tong-hop","21-thong-ke","22-dai-luong-dac-trung","23-xac-suat","24-bai-toan-thuc-te","25-tong-hop-on-thi-10"];
const topicAdapters=new Set(["hooks/entrance10_links_r20.py","docs/assets/javascripts/anchor-library-v1.js","docs/assets/javascripts/anchor-topic-related-v1.js","docs/assets/javascripts/assessment-engine-v1.js","docs/assets/javascripts/knowledge-ui-v1.js","docs/assets/javascripts/practice-engine-v2.js","docs/assets/javascripts/practice-role-consolidation-pilot-v2.js","docs/assets/javascripts/topic-workspace-v1.js","docs/assets/javascripts/written-self-check-v1.js"]);
const topicQA=new Set(["scripts/test-math-knowledge-entrance10-r20.js","scripts/test-math-knowledge-entrance10-r20-browser.py"]);
const bankRoot="docs/assets/data/practice/";
const topicVersion=slug=>({"02":"v4","03":"v4","04":"v6","21":"v2"}[slug.slice(0,2)]||"v1");
const topicManifest=slug=>slug+"-"+topicVersion(slug)+".manifest.json";
function topicInput(status,p){
 if(status==="M"&&(topicAdapters.has(p)||TOPICS.some(s=>p==="docs/kien-thuc/"+s+"/index.md")))return true;
 if(["A","M"].includes(status)&&p.startsWith(bankRoot)){
  const name=p.slice(bankRoot.length);
  return TOPICS.slice(1).some(s=>name===topicManifest(s)?status==="M":name.startsWith(s+"-")&&/^[a-z0-9-]+\.json$/.test(name)&&!name.includes(".manifest."));
 }
 return status==="M"&&/^docs\/assets\/(?:(?:geometry|infographics|modeling|probability|review|statistics)\/(?:0[1-9]|1[0-9]|2[0-5])\/[a-z0-9-]+|diagrams\/practice\/(?:0[1-9]|1[0-9]|2[0-5])\/[A-Za-z0-9_-]+)\.svg$/.test(p);
}
const retiredWorkflow=p=>/^\.github\/workflows\/[^/]+\.ya?ml$/.test(p)&&!ACTIVE.has(p);
// A formative projection is a content feature, not shared UI. Accept only
// this exact footprint, with the existing full source/build/data gates plus
// the reviewed-selection lock and actual class-review browser assertions.
const CLASS_REVIEW_ADD=new Set(["scripts/build-thcs-class-review.py","prototypes/thcs/review-1227/selection.json"]);
const CLASS_REVIEW_MOD=new Set(["hooks/topic_markdown_fixes.py","docs/hoc-theo-lop/index.md",
 "docs/assets/javascripts/class-mixed-g6-pilot-v1.js","scripts/qa-current-product.cjs","scripts/test-sgk-ui-components.cjs"]);
// Only edits to the prose of published THCS lesson pages. Role, route,
// assessment and data changes never ride in this profile.
const SGK_DIR="prototypes/thcs/content-drafts/";
const READY_DIR="prototypes/thpt/release-queue/ready/";
const HANDOFF_DIR="prototypes/thpt/release-handoffs/";
const QA_DRIVER="scripts/qa-current-product.cjs";
const lessonSrc=/^prototypes\/thcs\/content-drafts\/THCS_G([6-9])_CH([IVX]+)_B(\d{2})_CANONICAL\.md$/;
function sgkLessons(rows){
 return rows.flatMap(([,file])=>{const m=lessonSrc.exec(file);return m?[{file,grade:m[1],chapter:m[2],lesson:Number(m[3]),
   route:"hoc-theo-lop/lop-"+m[1]+"/chuong-"+m[2].toLowerCase()+"/bai-"+Number(m[3])+"/"}]:[];});
}
function sgkFootprint(rows,lessons){
 const files=new Set(rows.map(([,f])=>f));
 if(files.size!==rows.length||rows.some(([s])=>s!=="M"))return false;
 const allow=new Set(lessons.map(x=>x.file));
 for(const {grade,chapter} of lessons){
  const prefix="G"+grade+"-SGK-CH"+chapter+"-";
  for(const [dir,suffix] of [[READY_DIR,/^B\d{2}-B\d{2}\.md$/],[HANDOFF_DIR,/^B\d{2}-B\d{2}_HANDOFF_V2_\d{8}\.md$/]]){
   const stem=dir+prefix;
   const matches=[...files].filter(f=>f.startsWith(stem)&&suffix.test(f.slice(stem.length)));
   if(matches.length!==1)return false;
   allow.add(matches[0]);
  }
  allow.add(SGK_DIR+"THCS_G"+grade+"_CH"+chapter+"_AUTHOR_SELF_QA.md");
  // Item payloads sometimes cite the changed lesson blob; validate the
  // whole object against the base, allowing only these proven hash updates.
  const pins=SGK_DIR+"THCS_G"+grade+"_CH"+chapter+"_ITEMS.json";
  if(files.has(pins))allow.add(pins);
 }
 return files.size===allow.size&&[...files].every(f=>allow.has(f));
}
// Supplement is a distinct authoring footprint, not the SHARED_UI fast path.
const SUPP_DOC_ROOT="docs/thpt-preview/sgk/";
const SUPP_NEW_PAGES=["bo-sung/index","bo-sung/tai-chinh","bo-sung/mang-xa-hoi","bo-sung/hinh-hoc","bo-sung/uoc-tinh-quan-the","on-tap-cuoi-nam/index","on-tap-cuoi-nam/tu-luan"].map(p=>SUPP_DOC_ROOT+"lop-10/"+p+".md");
const SUPP_SOURCE="prototypes/thpt/content-drafts/G10_SGK_SUPPLEMENTS_R01_CANONICAL_20261218.md";
const SUPP_NEW=new Set([...SUPP_NEW_PAGES,SUPP_SOURCE,
 "prototypes/thpt/review-packets/G10_SGK_SUPPLEMENTS_R01_REVIEW_20261218.md",
 ...["G10-SGK-EXP-R01","G10-SGK-YEAREND-REVIEW-R01"].flatMap(id=>[READY_DIR+id+".md",HANDOFF_DIR+id+"_HANDOFF_V2_20261218.md"])
]);
const SUPP_CURRENT=new Set([SUPP_DOC_ROOT+"index.md",...["lop-11/bo-sung/index","lop-11/bo-sung/on-tap-cuoi-nam","lop-12/bo-sung/index","lop-12/on-tap-cuoi-nam/index"].map(p=>SUPP_DOC_ROOT+p+".md"),
 "docs/assets/javascripts/thpt-r3-catalog-v1.js","mkdocs.yml","mkdocs.thpt-preview.yml","scripts/test-sgk-ui-components.cjs","scripts/test-thpt-q18-release-test-router.cjs",QA_DRIVER,"prototypes/thpt/release-queue/REGISTER.md"
]);
const SUPP_POLISH_IMAGE="docs/assets/images/thpt/g12-on-tap-tich-phan-co-dau.svg";
const SUPP_POLISH_BANK="docs/assets/data/thpt-g11-supplement-p99-p109-public-r00.json";
const SUPP_POLISH_STATIONS=SUPP_DOC_ROOT+"lop-12/on-tap-cuoi-nam/tram-on-tap.md";
const SUPP_POLISH=new Set([SUPP_POLISH_IMAGE,SUPP_POLISH_BANK,SUPP_POLISH_STATIONS,
 ...["trai-nghiem-1","trai-nghiem-2"].map(slug=>SUPP_DOC_ROOT+"lop-12/bo-sung/"+slug+".md"),
 ...SUPP_NEW_PAGES.filter(p=>/bo-sung\/(?!index)/.test(p)),
 SUPP_DOC_ROOT+"lop-11/bo-sung/index.md",
 "docs/assets/javascripts/thpt-g11-supplement-p99-p109-r00.js","docs/assets/javascripts/thpt-r3-catalog-v1.js",
 "docs/assets/stylesheets/thpt-r3-catalog-v1.css","scripts/test-sgk-ui-components.cjs",
 "scripts/test-thpt-g11-supplement-release-source.cjs","scripts/test-thpt-q18-release-test-router.cjs",QA_DRIVER]);
function supplementPolish(rows){
 return rows.length===SUPP_POLISH.size&&new Set(rows.map(([,p])=>p)).size===rows.length&&
  rows.every(([m,p])=>SUPP_POLISH.has(p)&&m===(p===SUPP_POLISH_IMAGE?"A":"M"));
}
function supplementFootprint(rows){
 return rows.length===SUPP_NEW.size+SUPP_CURRENT.size&&new Set(rows.map(r=>r[1])).size===rows.length&&rows.every(([m,p])=>m==="A"?SUPP_NEW.has(p):m==="M"&&SUPP_CURRENT.has(p));
}
// Exact reviewed supplement redo. No ordinary SGK lesson, scoring bank,
// data writer, workflow or progress file can enter through this footprint.
// This only selects the existing THPT_SGK_SUPPLEMENTS gates.
const SUPP_REDO_ADD=new Set([
 "lop-10/on-tap-cuoi-nam/kien-thuc.md",
 "lop-10/on-tap-cuoi-nam/tu-kiem-tra.md",
 "lop-11/bo-sung/cang-mat-ngoai.md",
 "lop-11/bo-sung/tai-chinh-tich-luy.md",
 "lop-12/bo-sung/do-gang-tay.md",
 "lop-12/bo-sung/khao-sat-do-thi.md",
 "lop-12/bo-sung/tong-ba-vecto.md",
].map(p=>SUPP_DOC_ROOT+p));
const SUPP_REDO_MOD=new Set([
 ...[
 "lop-10/bo-sung/hinh-hoc.md",
 "lop-10/bo-sung/mang-xa-hoi.md",
 "lop-10/bo-sung/tai-chinh.md",
 "lop-10/bo-sung/uoc-tinh-quan-the.md",
 "lop-10/on-tap-cuoi-nam/index.md",
 "lop-11/bo-sung/index.md",
 "lop-11/bo-sung/luyen-tap-on-tap-cuoi-nam.md",
 "lop-11/bo-sung/luyen-tap-trai-nghiem.md",
 "lop-11/bo-sung/luyen-tap.md",
 "lop-11/bo-sung/trai-nghiem-e01.md",
 "lop-11/bo-sung/trai-nghiem-e02.md",
 "lop-11/bo-sung/tu-kiem-tra-trai-nghiem.md",
 "lop-11/bo-sung/tu-kiem-tra.md",
 "lop-12/bo-sung/index.md",
 "lop-12/bo-sung/luyen-tap-trai-nghiem.md",
 "lop-12/bo-sung/tu-kiem-tra-trai-nghiem.md",
 "lop-12/on-tap-cuoi-nam/luyen-tap.md",
 "lop-12/on-tap-cuoi-nam/tram-on-tap.md",
 "lop-12/on-tap-cuoi-nam/tu-kiem-tra.md",
 ].map(p=>SUPP_DOC_ROOT+p),
 "docs/assets/javascripts/thpt-g11-supplement-p99-p109-r00.js",
 "docs/assets/javascripts/thpt-g12-exp01-exp02-r01.js",
 "docs/assets/javascripts/thpt-g12-yearend-r00.js",
 "docs/assets/javascripts/thpt-golden-runtime-v1.js",
 "docs/assets/javascripts/thpt-r3-catalog-v1.js",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js",
 "hooks/topic_markdown_fixes.py",
 "mkdocs.thpt-preview.yml",
 "mkdocs.yml",
 "prototypes/thpt/shared-items/exercise-bank/placements/sgk-g10.json",
 "scripts/assemble-thpt-site.cjs",
 "scripts/build-thpt-shared-exercise-projection.py",
 "scripts/qa-thpt-exercise-release.cjs",
 "scripts/test-thpt-q18-release-test-router.cjs",
 QA_DRIVER
]);
function supplementRedo(rows){
 return rows.length===SUPP_REDO_ADD.size+SUPP_REDO_MOD.size&&
  new Set(rows.map(([,p])=>p)).size===rows.length&&
  rows.every(([m,p])=>m==="A"?SUPP_REDO_ADD.has(p):m==="M"&&SUPP_REDO_MOD.has(p));
}
// Exact Owner-approved R5 scope. Unknown/missing paths still HOLD.
const r5Approval=require("./sgk-r5-approved.json");
const r5Marker="prototypes/thpt/shared-items/exercise-bank/items/sgk-six-chapters-r5.json";
function exactR5(rows){
 const expected=new Map(r5Approval.footprint);
 return rows.length===expected.size&&new Set(rows.map(([,p])=>p)).size===expected.size&&rows.every(([s,p])=>expected.get(p)===s);
}
// Exact read-side repair: route only this jointly authorized progress/copy delta.
const R5_PROGRESS_FILES=new Set(["README.md","docs/index.md","docs/thpt-preview/tien-do.md",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","hooks/topic_markdown_fixes.py",
 "scripts/test-sgk-ui-components.cjs","scripts/test-thpt-q18-release-test-router.cjs",QA_DRIVER]);
const MATH_LAB_R11 = new Map([
 ...["docs/assets/javascripts/math-lab-library-v1.js","docs/thcs/index.md",
    "docs/thpt-preview/math-lab/index.md","hooks/math_lab_full_page.py",
    "scripts/test-sgk-ui-components.cjs","scripts/test-thpt-q18-release-test-router.cjs",QA_DRIVER].map(p=>[p,"M"]),
 ...["scripts/math-lab-thcs-r11.json","scripts/test-math-lab-thcs-r11.py",
    ...[..."ABC"].flatMap(g=>Array.from({length:12},(_,n)=>
      "docs/assets/math-lab/models/thcs/"+g+String(n+1).padStart(2,"0")+".html"))].map(p=>[p,"A"])
]);
// Exact integrated Logic G2 footprint: shared gateway plus isolated signed
// full-page learning route. All SHARED_UI gates remain mandatory.
const LOGIC_G2=new Map([
 ...["docs/index.md","docs/assets/javascripts/thpt-r4-preview.js","docs/assets/stylesheets/thpt-r4-preview.css","mkdocs.yml","scripts/test-thpt-r4-preview-browser.js",QA_DRIVER].map(f=>[f,"M"]),
 ...["docs/logic/index.md","hooks/logic_full_page.py","prototypes/logic/SLM-Logic-G2-Pilot.html","scripts/test-logic-g2-integration.py"].map(f=>[f,"A"])
]);
// Approved Logic G3 replaces only the signed runtime source plus its existing
// full-page hook and integration checks. Preserve every SHARED_UI release gate.
const LOGIC_G3=new Map([
 ["prototypes/logic/SLM-Logic-G2-Pilot.html","D"],
 ["prototypes/logic/SLM-Logic-G3-Candidate.html","A"],
 ...["hooks/logic_full_page.py","scripts/test-logic-g2-integration.py",QA_DRIVER].map(f=>[f,"M"])
]);
// Models R1 is a signed UI-only delta on the existing isolated G3 source.
const LOGIC_MODELS_R1=new Map([
 ...["prototypes/logic/SLM-Logic-G3-Candidate.html","hooks/logic_full_page.py","scripts/test-logic-g2-integration.py",QA_DRIVER].map(f=>[f,"M"])
]);
// This is an academic-PASS Written append, not a change to scoring or Mastery.
const WRITTEN_R2=require("./thcs-written-r2-approved.json");
const WRITTEN_R2_FOOTPRINT=new Map([
 ...["docs/assets/data/written-exercises/written-exercise-library-v1.json",
 "docs/assets/javascripts/thpt-r3-catalog-v1.js","docs/assets/javascripts/written-exercise-library-v1.js",
 "scripts/assemble-thpt-site.cjs","scripts/test-sgk-ui-components.cjs","scripts/test-math-learner-nav-library-r2-browser.py","scripts/test-written-3p2-hints-v1.js",QA_DRIVER].map(f=>[f,"M"]),
 ...["scripts/thcs-written-r2-approved.json","scripts/test-thcs-written-r2.py",WRITTEN_R2.source,WRITTEN_R2.review,WRITTEN_R2.handoff,WRITTEN_R2.b07_delta.source,WRITTEN_R2.b07_delta.review,...Object.keys(WRITTEN_R2.figures)].map(f=>[f,"A"])
]);
function classify(rows){
 if(rows.some(([,f])=>f.startsWith("docs/logic/")||f.startsWith("prototypes/logic/")||f==="hooks/logic_full_page.py"||f==="scripts/test-logic-g2-integration.py")){
  const exact=rows.length===LOGIC_G2.size&&new Set(rows.map(([,f])=>f)).size===rows.length&&rows.every(([status,f])=>LOGIC_G2.get(f)===status);
  const exactG3=rows.length===LOGIC_G3.size&&new Set(rows.map(([,f])=>f)).size===rows.length&&rows.every(([status,f])=>LOGIC_G3.get(f)===status);
  const exactModels=rows.length===LOGIC_MODELS_R1.size&&new Set(rows.map(([,f])=>f)).size===rows.length&&rows.every(([status,f])=>LOGIC_MODELS_R1.get(f)===status);
  if(exactModels)return {scope:"SHARED_UI",deploy:true,logicModelsR1:true};
  if(exactG3)return {scope:"SHARED_UI",deploy:true,logicG3:true};
  return exact?{scope:"SHARED_UI",deploy:true,logicG2:true}:{scope:"HOLD_SOURCE",deploy:false,reason:"Logic requires exact signed isolated integration footprint"};
 }

 if(rows.some(([,f])=>f==="scripts/thcs-written-r2-approved.json"||f.startsWith("review-packets/thcs-written-r2/")||f.startsWith("docs/assets/geometry/written-library/r2-"))){
  const exact=rows.length===WRITTEN_R2_FOOTPRINT.size&&new Set(rows.map(([,f])=>f)).size===rows.length&&rows.every(([status,f])=>WRITTEN_R2_FOOTPRINT.get(f)===status);
  return exact?{scope:"SHARED_UI",deploy:true,writtenR2:true}:{scope:"HOLD_SOURCE",deploy:false,reason:"R2 needs exact reviewed Written/placement footprint"};
 }
 if(rows.some(([,f])=>f==="scripts/math-lab-thcs-r11.json"||f.startsWith("docs/assets/math-lab/models/thcs/")||f==="hooks/math_lab_full_page.py")){
  const exact=rows.length===MATH_LAB_R11.size&&new Set(rows.map(([,f])=>f)).size===rows.length&&
   rows.every(([status,f])=>MATH_LAB_R11.get(f)===status);
  return exact?{scope:"SHARED_UI",deploy:true,mathLabR11:true}:
   {scope:"HOLD_SOURCE",deploy:false,reason:"Math Lab R1.1 requires the exact isolated catalog/36-model footprint"};
 }

 if(rows.some(([,f])=>f==="docs/thpt-preview/tien-do.md")){
  const exact=rows.length===R5_PROGRESS_FILES.size&&new Set(rows.map(([,f])=>f)).size===rows.length&&
   rows.every(([status,f])=>status==="M"&&R5_PROGRESS_FILES.has(f));
  return exact?{scope:"LEARNER_PROGRESS",deploy:true,r5Progress:true}:
   {scope:"HOLD",deploy:false,reason:"R5 progress requires the exact read-side and copy footprint"};
 }
 if(rows.some(([,f])=>f===r5Marker||f==="scripts/sgk-r5-approved.json"))return exactR5(rows)?
  {scope:"THPT_SGK_SUPPLEMENTS",deploy:true,r5:true}:{scope:"HOLD_SOURCE",deploy:false,reason:"incomplete or unrelated R5 handoff"};
 const seen=new Set();let ui=false,controls=false,topic=false;
 if(!rows.length)return {scope:"METADATA",deploy:false};
 if(rows.some(([,p])=>SUPP_REDO_ADD.has(p)))return supplementRedo(rows)?
  {scope:"THPT_SGK_SUPPLEMENTS",deploy:true}:{scope:"HOLD_SOURCE",deploy:false,reason:"incomplete or unrelated reviewed supplement redo"};
 if(rows.some(([,f])=>f===SUPP_POLISH_BANK||f===SUPP_POLISH_STATIONS||f===SUPP_POLISH_IMAGE))return supplementPolish(rows)?
  {scope:"THPT_SGK_SUPPLEMENTS",deploy:true}:{scope:"HOLD_SOURCE",deploy:false,reason:"incomplete supplement knowledge/UI delta"};
 if(rows.some(([,f])=>SUPP_NEW.has(f)))return supplementFootprint(rows)?
  {scope:"THPT_SGK_SUPPLEMENTS",deploy:true}:{scope:"HOLD_SOURCE",deploy:false,reason:"incomplete signed SGK supplement or unrelated paths"};

 const lessons=sgkLessons(rows);
 if(lessons.length)return sgkFootprint(rows,lessons)?{scope:"THCS_SGK_KNOWLEDGE",deploy:true}:
   {scope:"HOLD_SOURCE",deploy:false,reason:"SGK Knowledge needs exact existing source, receipt, READY and handoff only"};
 if(rows.some(([,f])=>CLASS_REVIEW_ADD.has(f))){
  const tags=new Set(rows.map(([,f])=>f));
  const allNew=[...CLASS_REVIEW_ADD].every(f=>tags.has(f));
  const product=["hooks/topic_markdown_fixes.py","docs/hoc-theo-lop/index.md","docs/assets/javascripts/class-mixed-g6-pilot-v1.js","scripts/test-sgk-ui-components.cjs"];
  if(allNew&&product.every(f=>tags.has(f))&&tags.size===rows.length&&rows.every(([status,f])=>
    CLASS_REVIEW_ADD.has(f)?(status==="A"||status==="M"):CLASS_REVIEW_MOD.has(f)&&status==="M"))return {scope:"CLASS_REVIEW",deploy:true};
  return {scope:"HOLD_SOURCE",deploy:false,reason:"class review footprint"};
 }
 if(rows.some(([,p])=>progressReader.has(p))){
  for(const [status,p] of rows){
   if(status!=="M"||!progressPath(p)||seen.has(p))return {scope:"HOLD",deploy:false,reason:p||"invalid progress diff"};
   seen.add(p);
  }
  return {scope:"LEARNER_PROGRESS",deploy:true};
 }
 for(const [status,p] of rows){
  if(!p||seen.has(p)||!["A","M","D"].includes(status))return {scope:"HOLD",deploy:false,reason:"unknown status or duplicate"};
  seen.add(p);
  if(META.has(p)&&status==="M")continue;
  if(RETIRED_META.has(p)&&status==="D")continue;
  if(topicInput(status,p)){topic=true;continue;}
  if((topicQA.has(p)||progressTests.has(p))&&status==="M"){controls=true;continue;}
  if(UI.has(p)&&status==="M"){ui=true;continue;}
  if(QA.has(p)&&(status==="M"||status==="A"&&["scripts/qa-current-product.cjs","scripts/test-sgk-ui-components.cjs"].includes(p))){controls=true;continue;}
  if(retiredWorkflow(p)&&status==="D"){controls=true;continue;}
  // Source is not academic re-review. V2 and a compatible current product
  // projection/affected-route profile must be wired before release.
  if(/^(?:prototypes\/(?:thcs|thpt)\/|docs\/thpt-preview\/|docs\/hoc-theo-lop\/)/.test(p))return {scope:"HOLD_SOURCE",deploy:false,reason:p};
  return {scope:"HOLD",deploy:false,reason:p};
 }
 return {scope:topic?"THCS_TOPIC":ui?"SHARED_UI":controls?"QA_CONTROL":"METADATA",deploy:topic||ui};
}
function git(...args){return cp.execFileSync("git",args,{cwd:root,encoding:"utf8",maxBuffer:64*1024*1024}).trimEnd()}
function run(cmd,args,env=process.env){
 const label=[cmd,...args].filter(a=>String(a).length<200).join(" "),started=Date.now();
 console.log("QA_BEGIN "+label);
 try{cp.execFileSync(cmd,args,{cwd:root,stdio:"inherit",env});console.log("QA_END PASS "+(Date.now()-started)+"ms "+label);}
 catch(e){console.error("QA_END FAIL "+(Date.now()-started)+"ms "+label);throw e;}
}
function plan(base,head="HEAD"){
 assert(/^[a-f0-9]{40}$/.test(base||""),"Missing exact base");
 const sha=git("rev-parse",head).trim();git("merge-base","--is-ancestor",base,sha);
 const fields=git("diff","--no-renames","--name-status","-z",base,sha).split("\0");if(fields.at(-1)==="")fields.pop();
 assert(fields.length%2===0,"Malformed diff");
 const rows=[];for(let i=0;i<fields.length;i+=2)rows.push([fields[i],fields[i+1]]);
 const p=classify(rows);assert(!p.scope.startsWith("HOLD"),"QA HOLD: "+JSON.stringify(p));
 console.log("CURRENT_QA_PLAN "+JSON.stringify({base,head:sha,...p,rows}));
 return {...p,base,head:sha,rows};
}
function checkWorkflowInventory(){
 const files=fs.readdirSync(path.join(root,".github/workflows")).filter(x=>/\.ya?ml$/.test(x)).map(x=>".github/workflows/"+x).sort();
 assert.deepEqual(files,[...ACTIVE].sort(),"Only current product workflows may be active");
}
function selfTest(){
 const logic=[...LOGIC_G2].map(([f,status])=>[status,f]);
 assert.deepEqual(classify(logic),{scope:"SHARED_UI",deploy:true,logicG2:true});
 for(const [i,[,f]] of logic.entries()){
  // Removing the only identifying path can never happen; all four are required.
  assert.equal(classify(logic.filter((_,j)=>i!==j)).scope,"HOLD_SOURCE",f);
  assert.equal(classify(logic.map((row,j)=>i===j?["D",f]:row)).scope,"HOLD_SOURCE",f);
 }
 for(const extra of [["M","docs/assets/javascripts/learner-evidence-v1.js"],["M","docs/hoc-theo-lop/lop-6/chuong-i/bai-1.md"],logic[0]])assert.equal(classify([...logic,extra]).scope,"HOLD_SOURCE");

 const logicG3=[...LOGIC_G3].map(([f,status])=>[status,f]);
 assert.deepEqual(classify(logicG3),{scope:"SHARED_UI",deploy:true,logicG3:true});
 for(const [i,[status,f]] of logicG3.entries()){
  assert.equal(classify(logicG3.filter((_,j)=>i!==j)).scope,"HOLD_SOURCE",f);
  assert.equal(classify(logicG3.map((row,j)=>i===j?[status==="M"?"D":"M",f]:row)).scope,"HOLD_SOURCE",f);
 }
 for(const extra of [["M","docs/assets/javascripts/learner-evidence-v1.js"],["M","docs/hoc-theo-lop/lop-6/chuong-i/bai-1.md"],logicG3[0]])assert.equal(classify([...logicG3,extra]).scope,"HOLD_SOURCE");

 const logicModels=[...LOGIC_MODELS_R1].map(([f,status])=>[status,f]);
 assert.deepEqual(classify(logicModels),{scope:"SHARED_UI",deploy:true,logicModelsR1:true});
 for(const [i,[,f]] of logicModels.entries()){
  assert.equal(classify(logicModels.filter((_,j)=>i!==j)).scope,"HOLD_SOURCE",f);
  assert.equal(classify(logicModels.map((row,j)=>i===j?["D",f]:row)).scope,"HOLD_SOURCE",f);
 }
 for(const extra of [["M","docs/assets/javascripts/learner-evidence-v1.js"],["M","docs/hoc-theo-lop/lop-6/chuong-i/bai-1.md"],logicModels[0]])assert.equal(classify([...logicModels,extra]).scope,"HOLD_SOURCE");

 const writtenR2=[...WRITTEN_R2_FOOTPRINT].map(([f,s])=>[s,f]);
 assert.deepEqual(classify(writtenR2),{scope:"SHARED_UI",deploy:true,writtenR2:true});
 assert.equal(classify(writtenR2.slice(1)).scope,"HOLD_SOURCE");
 assert.equal(classify([...writtenR2,["M","docs/assets/javascripts/learner-evidence-v1.js"]]).scope,"HOLD_SOURCE");

 const r5Progress=[...R5_PROGRESS_FILES].map(f=>["M",f]);
 const labR11=[...MATH_LAB_R11].map(([f,action])=>[action,f]);
 assert.deepEqual(classify(labR11),{scope:"SHARED_UI",deploy:true,mathLabR11:true});
 for(const [n,[,f]] of labR11.entries()){
  assert(classify(labR11.filter((_,i)=>i!==n)).scope.startsWith("HOLD"),f);
  assert(classify(labR11.map((row,i)=>i===n?["D",f]:row)).scope.startsWith("HOLD"),f);
 }
 for(const extra of [["M","docs/assets/math-lab/models/SLM-TOP01-TRUTH-01.html"],["M","docs/assets/javascripts/learner-evidence-v1.js"],labR11[0]])
  assert(classify([...labR11,extra]).scope.startsWith("HOLD"),extra[1]);
 assert.deepEqual(classify(r5Progress),{scope:"LEARNER_PROGRESS",deploy:true,r5Progress:true});
 for(let i=0;i<r5Progress.length;i++){
  assert.notEqual(classify(r5Progress.filter((_,j)=>i!==j)).r5Progress,true);
  assert.equal(classify(r5Progress.map((r,j)=>i===j?["A",r[1]]:r)).scope,"HOLD");
 }
 for(const f of [...progressWriter,r5Marker,"docs/thpt-preview/sgk/lop-11/bo-sung/ly-thuyet.md"]){
  assert(classify([...r5Progress,["M",f]]).scope.startsWith("HOLD"),f);
 }
 assert.equal(classify([...r5Progress,r5Progress[0]]).scope,"HOLD");
 const r5=r5Approval.footprint.map(([f,s])=>[s,f]);
 assert.deepEqual(classify(r5),{scope:"THPT_SGK_SUPPLEMENTS",deploy:true,r5:true});
 for(const [i,row] of r5.entries()){
  assert.equal(classify(r5.filter((_,j)=>i!==j)).scope,"HOLD_SOURCE",row[1]);
  assert.equal(classify(r5.map((r,j)=>i===j?["D",r[1]]:r)).scope,"HOLD_SOURCE",row[1]);
 }
 assert.equal(classify([...r5,["M","docs/hoc-theo-lop/lop-6/chuong-i/bai-1.md"]]).scope,"HOLD_SOURCE");
 assert.equal(classify([...r5,r5[0]]).scope,"HOLD_SOURCE");
 const supplement=[...[...SUPP_NEW].map(p=>["A",p]),...[...SUPP_CURRENT].map(p=>["M",p])];
 assert.deepEqual(classify(supplement),{scope:"THPT_SGK_SUPPLEMENTS",deploy:true});
 const polish=[...SUPP_POLISH].map(p=>[p===SUPP_POLISH_IMAGE?"A":"M",p]);
 assert.deepEqual(classify(polish),{scope:"THPT_SGK_SUPPLEMENTS",deploy:true});
 assert(classify(polish.slice(0,-1)).scope.startsWith("HOLD"));
 assert(classify([...polish,["M","docs/thpt-preview/sgk/lop-12/chuong-vi/bai-18.md"]]).scope.startsWith("HOLD"));
 assert.equal(classify(supplement.slice(1)).scope,"HOLD_SOURCE");
 assert.equal(classify([...supplement,["M","docs/assets/javascripts/thpt-golden-runtime-v1.js"]]).scope,"HOLD_SOURCE");
 assert.equal(classify([...supplement,["M",QA_DRIVER]]).scope,"HOLD_SOURCE");

 const redo=[...[...SUPP_REDO_ADD].map(p=>["A",p]),...[...SUPP_REDO_MOD].map(p=>["M",p])];
 assert.deepEqual(classify(redo),{scope:"THPT_SGK_SUPPLEMENTS",deploy:true});
 for(let i=0;i<redo.length;i++){
  assert.equal(classify(redo.filter((_,j)=>i!==j)).scope,"HOLD_SOURCE","Missing "+redo[i][1]);
  assert.equal(classify(redo.map((r,j)=>i===j?[r[0]==="A"?"M":"D",r[1]]:r)).scope,"HOLD_SOURCE","Wrong status "+redo[i][1]);
 }
 for(const extra of [
  ["M","docs/thpt-preview/sgk/lop-12/chuong-vi/bai-18.md"],
  ["M","docs/assets/javascripts/learner-evidence-v1.js"],
  ["M","docs/assets/data/assessment/private.json"],
  ["M",".github/workflows/deploy.yml"],
  ["M",SUPP_POLISH_BANK],redo[0]
 ])assert.equal(classify([...redo,extra]).scope,"HOLD_SOURCE","Unrelated or duplicate "+extra[1]);

 const ui=[["M","docs/assets/stylesheets/thpt-r3-catalog-v1.css"]];
 assert.deepEqual(classify([["M","AGENTS.md"]]),{scope:"METADATA",deploy:false});
 const retired=[...RETIRED_META].map(f=>["D",f]);
 const cleanup=[["M","README.md"],["M","governance/SLM_TRANSITION.md"],...retired];
 assert.deepEqual(classify(cleanup),{scope:"METADATA",deploy:false});
 assert.deepEqual(classify([...cleanup,["M",QA_DRIVER]]),{scope:"QA_CONTROL",deploy:false});
 for(const f of RETIRED_META)for(const status of ["A","M"])assert(classify([[status,f]]).scope.startsWith("HOLD"),f);
 for(const status of ["A","D"])assert(classify([[status,"README.md"]]).scope.startsWith("HOLD"));
 for(const row of [["D","docs/index.md"],["M","docs/assets/javascripts/learner-evidence-v1.js"],["M","docs/assets/data/written-exercises/written-exercise-library-v1.json"],["D","prototypes/thpt/shared-items/exercise-bank/items/cd01.json"],["D","prototypes/thpt/unknown-checkpoint.md"],["D","review-packets/unknown.md"],retired[0]])assert(classify([...cleanup,row]).scope.startsWith("HOLD"),row.join(" "));

 assert.deepEqual(classify(ui),{scope:"SHARED_UI",deploy:true});
 assert.deepEqual(classify([["M","docs/assets/stylesheets/thpt-topic01-release-v1.css"]]),{scope:"SHARED_UI",deploy:true});
 for(const status of ["A","D"])assert.equal(classify([[status,"docs/assets/stylesheets/thpt-topic01-release-v1.css"]]).scope,"HOLD");
 assert.deepEqual(classify([["M","docs/kien-thuc/index.md"]]),{scope:"SHARED_UI",deploy:true});
 for(const status of ["A","D"])assert.equal(classify([[status,"docs/kien-thuc/index.md"]]).scope,"HOLD");
 const sgkCatalog=[["M","docs/hoc-theo-lop/index.md"]];
 assert.deepEqual(classify(sgkCatalog),{scope:"SHARED_UI",deploy:true});
 assert.deepEqual(classify([...sgkCatalog,["M","scripts/qa-current-product.cjs"]]),{scope:"SHARED_UI",deploy:true});
 for(const status of ["A","D"])assert.equal(classify([[status,sgkCatalog[0][1]]]).scope,"HOLD_SOURCE");
 const classReview=[...[...CLASS_REVIEW_ADD].map(f=>["A",f]),...[...CLASS_REVIEW_MOD].map(f=>["M",f])];
 assert.deepEqual(classify(classReview),{scope:"CLASS_REVIEW",deploy:true});
 for(const f of ["docs/assets/data/assessment/private.json","docs/assets/data/class-mixed/g6-pilot-v1.json","docs/assets/javascripts/learner-evidence-v1.js"])
  assert.equal(classify([...classReview,["M",f]]).scope,"HOLD_SOURCE");
 assert.equal(classify(classReview.filter(([,f])=>f!=="scripts/test-sgk-ui-components.cjs")).scope,"HOLD_SOURCE");
 const mixedReview=["docs/hoc-theo-lop/on-tap-tong-hop-lop-6.md","docs/assets/javascripts/class-mixed-g6-pilot-v1.js"];
 for(const f of mixedReview){assert.deepEqual(classify([["M",f]]),{scope:"SHARED_UI",deploy:true});for(const status of ["A","D"])assert(classify([[status,f]]).scope.startsWith("HOLD"));}
 const mixedRows=[...sgkCatalog,...mixedReview.map(f=>["M",f]),["M","scripts/test-sgk-ui-components.cjs"],["M","scripts/qa-current-product.cjs"]];
 assert.deepEqual(classify(mixedRows),{scope:"SHARED_UI",deploy:true});
 for(const row of [["M","docs/assets/data/class-mixed/g6-pilot-v1.json"],["M","docs/assets/data/assessment/private.json"],["M","docs/assets/javascripts/learner-evidence-v1.js"],["M","docs/hoc-theo-lop/lop-6/chuong-i/bai-1.md"],["M","mkdocs.yml"],mixedRows[0]])assert(classify([...mixedRows,row]).scope.startsWith("HOLD"));
 assert.equal(classify([["M","docs/hoc-theo-lop/lop-6/chuong-i/bai-1.md"]]).scope,"HOLD_SOURCE");
 for(const row of [["M","docs/assets/data/assessment/private.json"],["M","docs/assets/javascripts/learner-evidence-v1.js"],["M","mkdocs.yml"],sgkCatalog[0]])assert.equal(classify([...sgkCatalog,row]).scope,"HOLD");
 assert.deepEqual(classify([["M","docs/assets/javascripts/written-exercise-library-v1.js"]]),{scope:"SHARED_UI",deploy:true});
 const backupUI="docs/assets/javascripts/local-progress-backup-ui-v1.js";
 assert.deepEqual(classify([["M",backupUI]]),{scope:"SHARED_UI",deploy:true});
 for(const status of ["A","D"])assert.equal(classify([[status,backupUI]]).scope,"HOLD");
 for(const f of ["docs/assets/javascripts/local-progress-backup-v1.js","docs/assets/javascripts/learner-evidence-v1.js","docs/assets/data/assessment/private.json","unknown"])assert.equal(classify([["M",backupUI],["M",f]]).scope,"HOLD");
 assert.deepEqual(classify([["M","docs/assets/javascripts/thpt-g11-supplement-p99-p109-r00.js"]]),{scope:"SHARED_UI",deploy:true});
 assert.equal(classify([["D","docs/assets/javascripts/written-exercise-library-v1.js"]]).scope,"HOLD");
 assert.equal(classify([["A","docs/assets/javascripts/written-exercise-library-v1.js"]]).scope,"HOLD");
 assert.equal(classify([["M",".github/workflows/qa-pr.yml"]]).scope,"QA_CONTROL");
 assert.deepEqual(classify([["M","scripts/test-b1-save-failure-r2-browser.py"]]),{scope:"QA_CONTROL",deploy:false});
 for(const status of ["A","D"])assert.equal(classify([[status,"scripts/test-b1-save-failure-r2-browser.py"]]).scope,"HOLD");
 assert.equal(classify([["M","docs/assets/javascripts/sticky-nav-v1.js"],["M","docs/assets/stylesheets/site-design-system.css"],["A","scripts/test-sgk-ui-components.cjs"]]).scope,"SHARED_UI");
 assert.equal(classify([...ui,["D",".github/workflows/obsolete-example.yml"]]).scope,"SHARED_UI");
 for(const row of [["D",ui[0][1]],["A","unknown"],["M","docs/assets/javascripts/learner-evidence-v1.js"],["M","docs/assets/data/assessment/private.json"],["M","docs/assets/javascripts/thpt-golden-runtime-v1.js"],["M","mkdocs.yml"],["M","scripts/guard-w9-candidate-publication-r1.js"],ui[0]])assert.equal(classify([...ui,row]).scope,"HOLD");
 assert.equal(classify([["A","prototypes/thcs/content-drafts/new.md"]]).scope,"HOLD_SOURCE");
 assert.equal(classify([["M","docs/thpt-preview/sgk/chuong-i/bai-1.md"]]).scope,"HOLD_SOURCE");
 const topic=[["M","docs/kien-thuc/10-ham-so-do-thi/index.md"],["M",bankRoot+topicManifest(TOPICS[9])],["A",bankRoot+TOPICS[9]+"-supplement-v1.json"]];
 assert.deepEqual(classify([...topic,...ui]),{scope:"THCS_TOPIC",deploy:true});
 assert.deepEqual(classify([...topic,["M",backupUI]]),{scope:"THCS_TOPIC",deploy:true});
 assert.deepEqual(classify([...topic,["M","docs/assets/stylesheets/thpt-topic01-release-v1.css"]]),{scope:"THCS_TOPIC",deploy:true});
 for(const row of [["D",topic[0][1]],["M","docs/kien-thuc/99-unknown/index.md"],["A",bankRoot+"unknown-v1.json"],["M",bankRoot+"10-ham-so-do-thi-v99.manifest.json"],["M","docs/assets/data/assessment/private.json"],["M","docs/assets/javascripts/learner-evidence-v1.js"],["M","docs/assets/javascripts/thpt-golden-runtime-v1.js"],["A","docs/assets/geometry/13/unknown.svg"],["M","docs/assets/data/written-exercises/written-exercise-library-v1.json"]])assert(classify([...topic,row]).scope.startsWith("HOLD"),row.join(" "));
 const owned=[...progressReader].map(p=>["M",p]);
 const progress=[...owned,...[...progressWriter,...progressTests,...progressSupport].map(p=>["M",p])];
 assert.deepEqual(classify(progress),{scope:"LEARNER_PROGRESS",deploy:true});
 assert.deepEqual(classify(owned),{scope:"LEARNER_PROGRESS",deploy:true});
 for(const f of progressWriter)assert.equal(classify([["M",f]]).scope,"HOLD");
 for(const row of [["A","docs/assets/javascripts/learner-evidence-v1.js"],["D","docs/tien-do-hoc-tap/index.md"],
   ["M","docs/assets/data/assessment/private.json"],["M","docs/assets/javascripts/local-progress-backup-v1.js"],
   ["M","docs/assets/javascripts/assessment-engine-v1.js"],["M","docs/ban-do-ky-nang/index.md"],["M","mkdocs.yml"],
   ["M",".github/workflows/deploy.yml"],["M","unknown"],topic[0],owned[0]])
  assert.equal(classify([...progress,row]).scope,"HOLD","Protected progress must fail closed: "+row.join(" "));
 const guides=[...THCS_GUIDES].map(f=>["M",f]);
 assert.deepEqual(classify(guides),{scope:"SHARED_UI",deploy:true});
 for(const f of THCS_GUIDES)for(const status of ["A","D"])assert.equal(classify([[status,f]]).scope,"HOLD");
 for(const extra of ["docs/huong-dan/unknown.md","docs/huong-dan/index.md","docs/assets/javascripts/learner-evidence-v1.js","docs/assets/data/assessment/private.json"])
  assert.equal(classify([...guides,["M",extra]]).scope,"HOLD");
 const g6=[
  ["M",SGK_DIR+"THCS_G6_CHI_B03_CANONICAL.md"],
  ["M",SGK_DIR+"THCS_G6_CHI_AUTHOR_SELF_QA.md"],
  ["M",READY_DIR+"G6-SGK-CHI-B01-B07.md"],
  ["M",HANDOFF_DIR+"G6-SGK-CHI-B01-B07_HANDOFF_V2_20261206.md"]
 ];
 assert.deepEqual(classify(g6),{scope:"THCS_SGK_KNOWLEDGE",deploy:true});
 assert.deepEqual(classify([...g6,["M",SGK_DIR+"THCS_G6_CHI_ITEMS.json"]]),{scope:"THCS_SGK_KNOWLEDGE",deploy:true});
 const pins=[{item_id:"a",source:{path:"lesson",blob:"base"},answer_key:"A"},{item_id:"b",source:{path:"unrelated",blob:"old"},answer_key:"B"}];
 const blobs=new Map([["lesson",["base","candidate"]]]);
 const expected=expectedSgkPins(pins,blobs);
 assert.deepEqual(expected,[{...pins[0],source:{path:"lesson",blob:"candidate"}},pins[1]]);
 for(const extra of [{answer_key:"B"},{content_version:"2"},{source:{path:"lesson",blob:"wrong"}}])
  assert.throws(()=>assert.deepEqual([{...expected[0],...extra},expected[1]],expected));
 assert.throws(()=>expectedSgkPins([{...pins[0],source:{path:"lesson",blob:"wrong"}}],blobs));
 for(let i=1;i<g6.length;i++)assert.equal(classify(g6.filter((_,n)=>n!==i)).scope,"HOLD_SOURCE");
 for(const extra of [g6[0],["M",QA_DRIVER],["M",SGK_DIR+"THCS_G7_CHI_ITEMS.json"],["M",SGK_DIR+"THCS_G6_CHI_PLACEMENTS.json"],
   ["M",READY_DIR+"G6-SGK-CHI-extra-B01-B07.md"],["M",READY_DIR+"G6-SGK-CHI-B08-B09.md"],["M",READY_DIR+"G6-SGK-CHII-B08-B12.md"],["M","docs/assets/data/assessment/private.json"]])
  assert.equal(classify([...g6,extra]).scope,"HOLD_SOURCE");
 assert.equal(classify([["A",g6[0][1]],...g6.slice(1)]).scope,"HOLD_SOURCE");
 console.log("PASS SGK Knowledge footprint: exact existing bundle only");
 console.log("PASS QA plan metadata, shared UI, THCS topic, control and fail-closed source/protected/unknown/delete/duplicate");
}
// Validate the actual current bank contract and preserve historical source
// identity, key indexes and rich answer rules. This is not academic approval.
function topicSource(base,rows){
 const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
 const before=p=>JSON.parse(git("show",base+":"+p));
 const referenced=new Set(),globalIds=new Set(),priorIds=new Set();
 let total=0,added=0;
 const mutable=new Set(["question","options","explanation"]);
 for(const slug of TOPICS.slice(1)){
  const p=bankRoot+topicManifest(slug),m=read(p),old=before(p);
  referenced.add(p);
  assert.equal(m.schema,"practice-bank-manifest-v1");assert.equal(m.topic.id,slug);
  for(const k of Object.keys(old))if(!["sources","question_count","skill_labels","skill_groups","practice_levels"].includes(k))assert.deepEqual(m[k],old[k],p+" identity "+k);
  assert.deepEqual(m.sources.slice(0,old.sources.length),old.sources,p+" historical sources");
  for(const [k,v] of Object.entries(old.skill_labels))assert.equal(m.skill_labels[k],v,p+" historical skill");
  // Group names and membership are presentation metadata: regrouping is
  // allowed, but it must not orphan a historical skill or change an item.
  assert.equal(new Set(m.skill_groups.map(g=>g.id)).size,m.skill_groups.length,p+" duplicate group");
  for(const g of old.skill_groups)assert(m.skill_groups.some(n=>n.id===g.id),p+" removed group ID "+g.id);
  const grouped=new Set(m.skill_groups.flatMap(g=>{assert(typeof g.label==="string"&&g.label.trim()&&Array.isArray(g.skills)&&g.skills.length,p+" invalid group "+g.id);for(const s of g.skills)assert(m.skill_labels[s],p+" unknown grouped skill "+s);return g.skills;}));
  for(const g of old.skill_groups)for(const s of g.skills)assert(grouped.has(s),p+" orphaned skill "+s);
  assert.equal(new Set(m.sources).size,m.sources.length,p+" repeated chunk");
  const all=m.sources.flatMap(name=>{assert(name.startsWith(slug+"-")&&/^[a-z0-9-]+\.json$/.test(name),name);referenced.add(bankRoot+name);const c=read(bankRoot+name);assert(Array.isArray(c.questions),name);return c.questions;});
  const previous=old.sources.flatMap(name=>before(bankRoot+name).questions),byId=new Map(all.map(q=>[q.id,q]));
  assert.equal(previous.length,old.question_count,p+" baseline count");assert.equal(all.length,m.question_count,p+" count");assert.equal(byId.size,all.length,p+" repeated ID");
  for(const q of previous){assert(!priorIds.has(q.id),q.id+" duplicate prior ID");priorIds.add(q.id);const n=byId.get(q.id);assert(n,q.id+" removed");
   for(const k of new Set([...Object.keys(q),...Object.keys(n)]))if(!mutable.has(k))assert.deepEqual(n[k],q[k],q.id+" changed protected field "+k);
   if(q.response_type)assert.deepEqual(n.options,q.options,q.id+" rich answer options");
  }
  const prior=new Set(previous.map(q=>q.id));
  const levelNames=["22","24","25"].includes(slug.slice(0,2))?["basic","apply","combine","advanced"]:["core","apply","combine","advanced"];
  assert.deepEqual(Object.keys(m.practice_levels).sort(),levelNames.slice().sort(),p+" levels");
  const levels=Object.values(m.practice_levels).flat();assert.equal(levels.length,all.length);assert.equal(new Set(levels).size,all.length);assert.deepEqual(new Set(levels),new Set(byId.keys()));
  const core=m.practice_levels.core||[],coreSkills=new Set(core.length?read("docs/assets/data/curriculum/topic"+slug.slice(0,2)+"-learning-workspace.json").cards.filter(c=>c.layer==="KNTT-Core").flatMap(c=>c.skills):[]);
  assert(m.practice_levels[levelNames[0]].length,p+" empty first level");
  for(const q of all){
   assert(q.id&&!globalIds.has(q.id),q.id+" duplicate global ID");globalIds.add(q.id);
   const skills=Array.isArray(q.tags?.skill)?q.tags.skill:[q.tags?.skill].filter(Boolean);
   if(core.includes(q.id))assert(skills.length&&skills.every(s=>coreSkills.has(s)),q.id+" outside Core");
   if(!q.response_type)assert(Array.isArray(q.options)&&q.options.length>=2&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,q.id+" invalid MCQ");
   if(!prior.has(q.id)){assert(!q.response_type&&skills.length&&skills.every(s=>m.skill_labels[s])&&q.explanation,q.id+" unbound new item");assert(q.auto_readiness_credit!==true,q.id+" forbidden readiness credit");added++;}
  }
  total+=all.length;
 }
 for(const [status,p] of rows)if(p.startsWith(bankRoot))assert(referenced.has(p),p+" not an active canonical bank input");
 console.log("PASS THCS topic bank custody",TOPICS.length-1,total,added,"new IDs; unchanged historical keys, source identity and Core boundary");
}
function topicArtifact(){
 const read=p=>fs.readFileSync(path.join(root,p));
 const dedicatedPilot=new Set(TOPICS.map(s=>s.slice(0,2))),ordinaryIds=new Set();
 // Semantic witnesses are from the public whole-submit payload, not
 // a count or label. Keep this independent from the hook's routing map.
 const supplemental={
  "08":[["8","vii","B26-P02"],["9","ii","B06-P04"]],
  "09":[["9","i","B03-P01"]],
  "10":[["8","vii","B29-P02","B29-P04"]],
  "12":[["9","vi","B21-P01"]],
  "18":[["8","ix","B36-P02"]],
  "23":[["9","viii","B25-P02","B26-P01","B26-P05"]]
 };
 const paper=new Set(["01:tu-kiem-tra","22:tu-kiem-tra","24:tu-kiem-tra","25:tu-kiem-tra","02:tu-kiem-tra-tu-luan","03:tu-kiem-tra-tu-luan","21:tu-kiem-tra-tu-luan","23:tu-kiem-tra-tu-luan"]);
 for(const slug of TOPICS){
  const id=slug.slice(0,2),prefix="site/kien-thuc/"+slug+"/";
  const html=read(prefix+"index.html").toString("utf8");
  assert(html.includes('data-thcs-cd-golden-start="'+id+'"')&&html.includes('data-thcs-cd-golden-end="'+id+'"'),slug+" missing Golden knowledge");
  for(const part of ["bai-tap","tu-kiem-tra"]){
   const html=read(prefix+part+"/index.html").toString("utf8");
   assert(html.includes('data-thcs-cd-golden-page="'+id+':'+part+'"'),slug+" "+part+" missing Golden navigation");
   if(part==="bai-tap"&&id!=="01")assert(html.includes(topicManifest(slug)),slug+" wrong practice bank");
   if(part==="tu-kiem-tra"){
    const block=html.match(/<section data-slm-topic-supplemental-check="(\d\d)">([\s\S]*?)<\/section>/u);
    const targets=supplemental[id];
    assert.equal(Boolean(block),Boolean(targets),slug+" supplemental scope");
    if(targets){
     assert.equal(block[1],id);
     assert.equal((html.match(/data-readiness-check-v1=/g)||[]).length,1,slug+" original assessment retained");
     assert.match(block[2],/cả chương SGK[\s\S]*kết quả được tính riêng/u);
     assert.equal((block[2].match(/<a href=/g)||[]).length,targets.length,slug+" exact supplemental links");
     for(const [grade,chapter,...witnesses] of targets){
      const route="hoc-theo-lop/lop-"+grade+"/chuong-"+chapter+"/tu-kiem-tra-chuong/";
      assert(block[2].includes('href="../../../'+route+'"'),slug+" missing right chapter "+route);
      const dest=read("site/"+route+"index.html").toString("utf8");
      const model=JSON.parse(dest.match(/<script type="application\/json" id="slm-sgk-public-bank">([\s\S]*?)<\/script>/u)[1]);
      const placed=new Set(Object.values(model.placements).flat().map(row=>row.item_id));
      for(const suffix of witnesses)assert(placed.has("THCS-G"+grade+"-CH"+chapter.toUpperCase()+"-"+suffix),slug+" missing self-check content "+suffix);
     }
    }
   }
   if(part==="tu-kiem-tra"&&!paper.has(id+":"+part)){
    const title=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
    assert(title&&title[1].includes("Tự kiểm tra")&&!title[1].includes("Core Readiness"),slug+" learner-facing self-check title");
    if(!["10","19"].includes(id))assert(title[0].includes('id="core-readiness-check-'),slug+" lost historical title anchor");
   }
  }
  if(dedicatedPilot.has(id)){
   assert(html.includes('data-slm-r3-thcs="1"'),slug+" missing Golden Knowledge shell");
   const practice=read(prefix+"bai-tap/index.html").toString("utf8"),written=read(prefix+"tu-luan/index.html").toString("utf8");
   assert(written.includes('data-thcs-cd-golden-page="'+id+':tu-luan"')&&written.includes('id="slm-r3-lower-topic-projection"'),slug+" missing dedicated Written");
   assert(practice.includes('id="slm-r3-lower-topic-written-alias"')&&!practice.includes('data-slm-lower-topic-written="1"')&&!practice.includes('id="slm-r3-lower-topic-projection"'),slug+" Written remains in Practice");
   const payload=JSON.parse(written.match(/<script type="application\/json" id="slm-r3-lower-topic-projection">([\s\S]*?)<\/script>/)[1]);
   assert(payload.dedicated===true&&payload.topic===id&&Array.isArray(payload.items)&&payload.items.every(q=>q.role==="written"&&!q.model&&(q.primaryTopic===id||WRITTEN_R2.entries.some(e=>e.id===q.id&&e.topics.slice(1).includes("CT"+id)))),slug+" Written role boundary");
   assert.equal(new Set(payload.items.map(q=>q.id)).size,payload.items.length,slug+" duplicate Written identity");
   assert.equal(payload.items.length===0,["01","22","25"].includes(id),slug+" empty Written boundary");
   for(const q of payload.items){if(q.primaryTopic!==id)continue;assert(!ordinaryIds.has(q.id),"Duplicate primary Written "+q.id);ordinaryIds.add(q.id);}
  }
  for(const part of ["tu-kiem-tra","tu-kiem-tra-tu-luan"])if(paper.has(id+":"+part)){
   const html=read(prefix+part+"/index.html").toString("utf8");
   assert(html.includes('data-slm-paper-final="1"')&&html.includes("<template data-slm-paper-final-content>")&&html.includes("data-slm-paper-final-submit"),slug+" "+part+" paper boundary");
  }
  if(id!=="01"){const mf=topicManifest(slug),manifest=JSON.parse(read(bankRoot+mf));
   for(const name of [mf,...manifest.sources])assert(read(bankRoot+name).equals(read("site/assets/data/practice/"+name)),name+" artifact source mismatch");
  }
 }
 assert.equal(ordinaryIds.size,250+WRITTEN_R2.entries.length,"Exact ordinary Written coverage");
 assert(WRITTEN_R2.entries.every(e=>ordinaryIds.has(e.id)),"R2 primary Written coverage");
 const chapterRoutes=fs.readdirSync(path.join(root,"site/hoc-theo-lop")).filter(n=>/^lop-[6-9]$/.test(n)).flatMap(g=>fs.readdirSync(path.join(root,"site/hoc-theo-lop",g)).filter(n=>/^chuong-[ivx]+$/.test(n)&&fs.existsSync(path.join(root,"site/hoc-theo-lop",g,n,"tu-luan/index.html"))).map(c=>g+"/"+c));
 assert.equal(chapterRoutes.length,39,"All SGK Written pages");
 for(const route of chapterRoutes){const html=read("site/hoc-theo-lop/"+route+"/tu-luan/index.html").toString("utf8");const data=JSON.parse(html.match(/<script type="application\/json" id="slm-r3-lower-chapter-projection">([\s\S]*?)<\/script>/)[1]);assert(data.dedicated&&data.dedicatedTopics.length===25,route+" dedicated Written");assert(data.items.filter(q=>q.role==="written").every(q=>ordinaryIds.has(q.id)),route+" canonical Written");}
 console.log("PASS Golden THCS topic publication: 100 routes, 39 dedicated chapter Written pages, "+ordinaryIds.size+" ordinary Written IDs, 8 paper boundaries, 24 exact active public banks");
}
function expectedSgkPins(items,blobs){
 return items.map(q=>{
  if(!blobs.has(q.source?.path))return q;
  const [before,after]=blobs.get(q.source.path);
  assert.equal(q.source.blob,before,"Unexpected prior SGK item source "+q.item_id);
  return {...q,source:{...q.source,blob:after}};
 });
}
function sgkBlobReplacements(p,lessons){
 return new Map(lessons.map(({file})=>[file,[git("rev-parse",p.base+":"+file),git("rev-parse",p.head+":"+file)]]));
}
function checkSgkKnowledgeSource(p){
 const rows=new Set(p.rows.map(([,f])=>f)), read=(ref,f)=>git("show",ref+":"+f);
 const field=(src,k)=>{const matches=[...src.matchAll(new RegExp("^"+k+": (.+)$","gm"))];
   assert.equal(matches.length,1,"Duplicate/missing SGK "+k);return matches[0][1].trim();};
 const lessons=sgkLessons(p.rows), blobs=sgkBlobReplacements(p,lessons), chapters=new Map();
 for(const {file,grade,chapter,lesson} of lessons){
  const stem=READY_DIR+"G"+grade+"-SGK-CH"+chapter+"-";
  const packets=[...rows].filter(f=>f.startsWith(stem)&&f.endsWith(".md"));
  assert.equal(packets.length,1);const ready=packets[0],previous=read(p.base,ready),current=read(p.head,ready);
  const range=/B(\d{2})-B(\d{2})\.md$/.exec(ready);
  assert(lesson>=Number(range[1])&&lesson<=Number(range[2]),"Lesson outside registered packet "+file);
  const handoff=field(previous,"AUTHOR_HANDOFF");
  assert.equal(field(current,"AUTHOR_HANDOFF"),handoff,"Existing handoff identity changed");
  assert(rows.has(handoff),"Existing registered handoff must accompany SGK changes");
  const prefix=SGK_DIR+"THCS_G"+grade+"_CH"+chapter;
  const index=prefix+"_AUTHOR_SELF_QA.md";
  chapters.set(prefix+"_ITEMS.json",field(current,"SOURCE_COMMIT"));
  assert.equal(field(current,"ACADEMIC_SOURCE_PATH"),index);
  assert.equal(field(current,"HANDOFF_PROTOCOL"),"THPT-TWO-LANE-V2");
  const src=field(current,"SOURCE_COMMIT");
  assert(/^[a-f0-9]{40}$/.test(src),"Missing exact SGK source commit");
  git("merge-base","--is-ancestor",src,p.head);
  for(const f of [file,index])assert.equal(git("rev-parse",src+":"+f),git("rev-parse",p.head+":"+f),"SGK reviewed blob drift "+f);
  // These selectors affect long-lived anchors and tab routing, not prose.
  const shape=content=>content.split("\n").filter(l=>/^\s*(?:#{1,6}\s|===\s)/.test(l)).map(l=>l.trim());
  assert.deepEqual(shape(read(p.head,file)),shape(read(p.base,file)),"SGK heading/tab identity changed "+file);
 }
 for(const [file,src] of chapters){
  const old=JSON.parse(read(p.base,file)),cur=JSON.parse(read(p.head,file));
  assert.deepEqual(cur,expectedSgkPins(old,blobs),"SGK item change other than exact provenance re-pin "+file);
  if(rows.has(file))assert.equal(git("rev-parse",src+":"+file),git("rev-parse",p.head+":"+file),"SGK snapshot item blob mismatch "+file);
 }
 console.log("PASS SGK Knowledge item content, keys, versions and rules unchanged");
 console.log("PASS SGK Knowledge exact reviewed blobs and stable headings: "+lessons.map(x=>x.route).join(" "));
}
function checkSgkKnowledgeArtifact(p){
 const prior=git("rev-parse","origin/gh-pages");
 for(const {route} of sgkLessons(p.rows)){
  const name=route+"index.html",after=fs.readFileSync(path.join(root,"site",name),"utf8"),before=git("show",prior+":"+name);
  assert(after.includes('data-slm-r3-thcs="1"'),"Golden SGK shell missing "+route);
  const article=s=>s.match(/<article\b[^>]*class="[^"]*md-content__inner[^"]*"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  const old=article(before),cur=article(after);
  assert(old&&cur&&old!==cur,"Published lesson content did not change "+route);
  const anchors=s=>[...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  const ids=new Set(anchors(cur));for(const id of anchors(old))assert(ids.has(id),"SGK published anchor removed "+route+"#"+id);
 }
 console.log("PASS changed SGK Knowledge renders with existing published anchors");
}
async function sgkKnowledgeBrowser(p){
 const pw=require("playwright"),url="http://127.0.0.1:8765/";
 for(const engine of ["chromium","webkit"]){
  const b=await pw[engine].launch({headless:true});
  try{
   for(const width of [390,1440]){
    const c=await b.newContext({viewport:{width,height:900},serviceWorkers:"block"});
    try{
     await c.route("**/*",r=>{const u=new URL(r.request().url());if(u.origin==="http://127.0.0.1:8765")return r.continue();
      if(u.href.includes("/npm/mathjax@")&&u.pathname.includes("/es5/")){const f=path.join(root,"node_modules/mathjax/es5",u.pathname.split("/es5/")[1]);if(fs.existsSync(f))return r.fulfill({path:f});}
      return r.abort();});
     const page=await c.newPage();
     for(const {route} of sgkLessons(p.rows)){
      assert((await page.goto(url+route,{waitUntil:"domcontentloaded"}))?.ok(),route);
      const set=page.locator("article .tabbed-set").first();
      const tabs=set.locator(":scope > .tabbed-labels > label");
      const content=set.locator(":scope > .tabbed-content > .tabbed-block");
      assert.equal(await tabs.count(),4,route);
      assert.equal(await content.count(),4,route);
      for(let i=0;i<4;i++){
       await tabs.nth(i).click();
       await content.nth(i).waitFor({state:"visible",timeout:4000});
       assert((await content.nth(i).innerText()).trim(),route+" empty visible tab "+i);
      }
      console.log("PASS SGK Knowledge changed route and four tabs",engine,width,route);
     }
    }finally{await c.close();}
   }
  }finally{await b.close();}
 }
}
const supplementSourceCheck=String.raw`import hashlib,re,subprocess,pathlib
read=lambda p:pathlib.Path(p).read_text()
catalog=pathlib.Path("docs/thpt-preview/sgk")
source=read("prototypes/thpt/content-drafts/G10_SGK_SUPPLEMENTS_R01_CANONICAL_20261218.md")
learner,index=source.split("\n<!-- Source custody:",1)
learner=learner.encode()
blob=subprocess.run(["git","hash-object","--stdin"],input=learner,capture_output=True,check=True).stdout.decode().strip()
receipt=read("prototypes/thpt/review-packets/G10_SGK_SUPPLEMENTS_R01_REVIEW_20261218.md")
assert "REVIEWED_LEARNER_BLOB: "+blob in receipt
assert "REVIEWED_LEARNER_SHA256: "+hashlib.sha256(learner).hexdigest() in receipt
xp,ye=learner.decode().split("# B. ",1)
entry=re.split(r"^## [1-4]\. (.*)$",xp,flags=re.M)
assert len(entry[1::2])==4
for slug,title,text in zip(["tai-chinh","mang-xa-hoi","hinh-hoc","uoc-tinh-quan-the"],entry[1::2],entry[2::2]):
    page=read(catalog/("lop-10/bo-sung/"+slug+".md"))
    assert page.splitlines()[0]=="# Toán 10 · "+title
    question,answer=re.split(r"\*\*Tự đối chiếu(?: sau khi làm)?:\*\* ",text.strip(),maxsplit=1)
    if slug=="tai-chinh" and '??? question "Đối chiếu"' in page:
        question=question.replace("Không dùng bảng này","Không dùng mô hình này")
    assert question.strip() in page
    reveal=re.split(r'^\?\?\? (?:note "Đối chiếu kết quả"|question "Đối chiếu")$',page,maxsplit=1,flags=re.M)[1]
    assert "\n".join(row.removeprefix("    ") for row in reveal.splitlines()).strip()==answer.strip()
parts=re.split(r"^## ÔN-[0-9]{2} · (.*)$",ye,flags=re.M)
page=read(catalog/"lop-10/on-tap-cuoi-nam/tu-luan.md")
norm=lambda text:"\n".join(l.strip() for l in text.splitlines() if l.strip())
assert len(parts[1::2])==9 and len(re.findall(r"^## ",page,re.M))==9
for title,body in zip(parts[1::2],parts[2::2]):
    extract=re.search(r"^## "+re.escape(title)+r"\n([\s\S]*?)(?=\n## |\Z)",page,re.M)
    assert extract and norm(body)==norm(extract[1].replace('??? note "Lời giải và tiêu chí tự chấm"',''))
print("PASS 13 signed THPT supplement units exact in learner Markdown; source and receipt locked")
`;
function source(base,head){
 const p=plan(base,head);checkWorkflowInventory();
 if(p.logicG2||p.logicG3||p.logicModelsR1)run("python3",["scripts/test-logic-g2-integration.py","source"]);
 if(p.writtenR2){assert.equal(base,WRITTEN_R2.baseline);run("python3",["scripts/test-thcs-written-r2.py","source"]);run("node",["scripts/test-written-3p2-hints-v1.js"]);}
 if(p.scope==="THCS_SGK_KNOWLEDGE")checkSgkKnowledgeSource(p);
 if(p.scope==="THPT_SGK_SUPPLEMENTS"){
  run("python3",["-c",supplementSourceCheck]);
  if(p.r5){
   assert.equal(base,r5Approval.baseline,"R5 requires the approved source baseline");
   const root="prototypes/thpt/shared-items/exercise-bank/";
   for(const f of ["placements/sgk-g10.json","placements/sgk-g11.json","placements/sgk-g12.json","written-references.json"]){
    const before=JSON.parse(git("show",base+":"+root+f)),after=JSON.parse(git("show",p.head+":"+root+f));
    assert.deepEqual(after.slice(0,before.length),before,"Published registry prefix: "+f);
    assert(after.length>before.length);
    if(f.startsWith("placements/"))assert(after.slice(before.length).every(row=>/^SGK:G1[012]:R5_(?:YEAR|EXP):/.test(row.collection)));
   }
   const existing=new Set(JSON.parse(git("show",p.head+":"+r5Marker)).flatMap(q=>q.skill_ids.filter(t=>!t.includes("-R5-"))));
   assert(existing.size>0);
   const special=JSON.parse(git("show",p.head+":"+r5Marker)).flatMap(q=>q.skill_ids.filter(t=>t.includes("-R5-")).map(tag=>[q.item_id,tag]));
   assert.deepEqual(special,r5Approval.localSkills,"Only the approved 5 scoped tags on 7 new items");
  }
  if(p.rows.some(([,f])=>f===SUPP_POLISH_BANK)){
   const before=JSON.parse(git("show",base+":"+SUPP_POLISH_BANK)),after=JSON.parse(git("show",head+":"+SUPP_POLISH_BANK));
   const strip=bank=>({...bank,experience:bank.experience.map(({ped,...row})=>row),year:bank.year.map(({ped,...row})=>row)});
   assert.deepEqual(strip(after),strip(before),"Only the G11 knowledge prose/application projection may change");
   for(const kind of ["experience","year"])for(const [i,row] of before[kind].entries())
    for(const key of ["PED1","PED2","PED3","PED4","PED5","PED6"])
     assert.equal(after[kind][i].ped[key],row.ped[key],"Still-open pages with the previous renderer retain their lesson");
   run("node",["scripts/test-thpt-g11-supplement-release-source.cjs"]);
  }
 }
 run("node",["scripts/test-math-actions-isolation-r1.js"]);
 run("node",["scripts/test-thpt-release-queue.cjs"]);
 run("node",["scripts/test-thpt-handoff-gate-v2.cjs","--self-test"]);
 run("node",["scripts/test-thpt-handoff-gate-v2.cjs"],{...process.env,BASE_SHA:base,HEAD_SHA:p.head});
 // Validate the exact accepted source snapshot, including the pinned versions
 // of reviewed presentation pages. This is custody, not academic review.
 run("node",["scripts/test-thpt-q18-release-test-router.cjs","--self-test-published-source"]);
 run("node",["scripts/test-thpt-q18-release-test-router.cjs","--published-source"]);
 if(p.scope==="CLASS_REVIEW")run("python3",["scripts/build-thcs-class-review.py"]);
 if(p.mathLabR11){
  run("node",["scripts/test-math-lab-25-release-intake.cjs"]);
  run("python3",["scripts/test-math-lab-thcs-r11.py","source"]);
 }
 if(p.scope==="LEARNER_PROGRESS")run("node",["scripts/test-math-progress-backup-v1.js"]);
 if(p.scope==="THCS_TOPIC")topicSource(base,p.rows);
 console.log("PASS source custody, current READY manifests and V2 handoffs");
}
const artifactCheck=`import json,os,pathlib,re,subprocess
site=pathlib.Path("site")
old=subprocess.check_output(["git","rev-parse","origin/gh-pages"],text=True).strip()
rx=re.compile(r'<script\\b(?=[^>]*\\bid="(slm-(?:sgk|cd01|topic)-public-bank|slm-(?:thcs|r3)-progress-index)")[^>]*>([\\s\\S]*?)</script>')
def extract(raw):
    pairs=rx.findall(raw)
    assert len(pairs)==len({k for k,v in pairs}), "duplicate public payload"
    return {k:json.loads(v) for k,v in pairs}
prior_routes=[p for p in subprocess.check_output(["git","ls-tree","-r","--name-only",old],text=True).splitlines() if p.endswith("/index.html") or p=="index.html"]
assert prior_routes
for route in prior_routes:
    assert (site/route).is_file(), ("released route removed",route)
old_matches=subprocess.check_output(["git","grep","-l","-E",'id="slm-(sgk|cd01|topic)-public-bank"|id="slm-(thcs|r3)-progress-index"',old,"--","*index.html"],text=True).splitlines()
old_payload_routes={v.split(":",1)[1] for v in old_matches}
sgk_pins=json.loads(os.environ["SLM_SGK_KNOWLEDGE_PINS"])
r5={}
if os.environ.get("SLM_APPROVED_R5")=="1":
    receipt=json.loads(pathlib.Path("scripts/sgk-r5-approved.json").read_text())
    for f in pathlib.Path(os.environ["SLM_QA_DIR"]).glob("sgk-g1*-r5-*-candidate.json"):
        b=json.loads(f.read_text())
        route=b["source_route"][len("docs/"):-3]+"/index.html"
        assert route not in r5 and b["status"]=="SGK_CANDIDATE_NOT_PUBLIC"
        assert route in receipt["routes"]
        b["status"]="SGK_PUBLIC_BANK"
        r5[route]=b
    assert set(r5)==set(receipt["routes"]) and len(r5)==12
    previous_r5={route for route in r5 if route in old_payload_routes}
    assert previous_r5 in ({k for k,v in receipt["routes"].items() if v},set(r5)), "Prior R5 footprint not exact"
r5_progress=os.environ.get("SLM_APPROVED_R5_PROGRESS")=="1"
progress_routes={"thpt-preview/tien-do/index.html","thpt-preview/thu-vien/ban-do-ky-nang/index.html"}
checked_progress={}
def check_r5_progress(before,after):
    # Expected membership comes from the 12 already-published banks, never from
    # the candidate progress index itself. All other payload equality stays intact.
    routes={
        (10,"R5_EXP"):"lop-10/bo-sung/",
        (10,"R5_YEAR"):"lop-10/on-tap-cuoi-nam/",
        (11,"R5_EXP"):"lop-11/bo-sung/",
        (11,"R5_YEAR"):"lop-11/bo-sung/on-tap-cuoi-nam/",
        (12,"R5_EXP"):"lop-12/bo-sung/",
        (12,"R5_YEAR"):"lop-12/on-tap-cuoi-nam/",
    }
    receipt=json.loads(pathlib.Path("scripts/sgk-r5-approved.json").read_text())
    public={}
    for route in receipt["routes"]:
        assert route in old_payload_routes
        bank=extract(subprocess.check_output(["git","show",old+":"+route],text=True))["slm-sgk-public-bank"]
        key=(bank["grade"],bank["chapter"])
        assert key in routes and bank["status"]=="SGK_PUBLIC_BANK"
        public.setdefault(key,set()).update(bank["items"])
    assert set(public)==set(routes) and sum(map(len,public.values()))==175
    assert before.keys()==after.keys()=={"sgk","topic"} and before["topic"]==after["topic"]
    assert len(before["sgk"])==len(after["sgk"])==3
    for g0,g1 in zip(before["sgk"],after["sgk"]):
        grade=g0["grade"]
        assert g0.keys()==g1.keys()=={"grade","chapters"} and grade==g1["grade"]
        old_ch=g0["chapters"]
        new_ch=g1["chapters"]
        bykey={c["key"]:c for c in new_ch}
        assert len(bykey)==len(new_ch)==len(old_ch)+2
        assert [c["key"] for c in new_ch if not c["key"].startswith("R5_")]==[c["key"] for c in old_ch]
        for c in old_ch:
            exp=dict(c)
            if c["key"].startswith("SUPPLEMENT_"):
                successor="R5_"+c["key"].removeprefix("SUPPLEMENT_")
                exp.update(title=c["title"]+" (trước R5)",route="../sgk/"+routes[grade,successor])
            assert bykey[c["key"]]==exp, ("Prior progress changed",grade,c["key"])
        for k in ("R5_EXP","R5_YEAR"):
            leaf=bykey[k]
            assert leaf.keys()=={"key","title","route","ids","lessons","skills"}
            assert leaf["ids"]==sorted(public[grade,k]) and leaf["lessons"]==[]
            assert leaf["route"]=="../sgk/"+routes[grade,k] and (site/("thpt-preview/sgk/"+routes[grade,k]+"index.html")).is_file()
            title="Thực hành trải nghiệm" if k=="R5_EXP" else "Ôn tập cuối năm"
            assert leaf["title"]==title
            for skill in leaf["skills"]:
                assert set(skill["ids"])<=public[grade,k]
    assert sum(len(c["lessons"]) for g in after["sgk"] for c in g["chapters"])==79
year_route="thpt-preview/sgk/lop-10/on-tap-cuoi-nam/tu-kiem-tra/index.html"
new_g10_year=os.environ.get("SLM_APPROVED_G10_YEAR_END")=="1" and year_route not in old_payload_routes
old_chapters={}
reviewed_year=None
seen={}
new_payload_routes=set()
detail_id='id="slm-thcs-progress-details"'
detail_routes=[]
for p in site.rglob("index.html"):
    raw=p.read_text(encoding="utf-8")
    route=p.relative_to(site).as_posix()
    if detail_id in raw: detail_routes.append(route)
    if re.fullmatch(r"(?:hoc-theo-lop/lop-[6-9]|thpt-preview/sgk(?:/lop-1[12])?)/chuong-[ivx]+/bai-\\d+/index\\.html",route):
        assert not re.search(r"<strong\\b[^>]*>\\s*Vận dụng trên giấy[.:]?\\s*</strong>",raw), ("obsolete application label",route)
    cur=extract(raw)
    if not cur: continue
    route=p.relative_to(site).as_posix()
    new_payload_routes.add(route)
    if route in r5:
        assert cur=={"slm-sgk-public-bank":r5[route]}, ("R5 public projection not exact",route)
        assert raw.count('data-slm-bank-profile="SIX_CHAPTERS_R5"')==1
        if route in old_payload_routes:
            prior=extract(subprocess.check_output(["git","show",old+":"+route],text=True))
            if previous_r5==set(r5):
                assert prior==cur, ("Already published R5 payload changed",route)
            else:
                import hashlib
                assert hashlib.sha256(json.dumps(prior,sort_keys=True,separators=(",",":")).encode("ascii")).hexdigest()==receipt["routes"][route], ("R5 transition requires exact prior payload",route)
        seen["slm-sgk-public-bank"]=seen.get("slm-sgk-public-bank",0)+1
        continue
    if new_g10_year and route==year_route:
        assert route not in prior_routes and set(cur)=={"slm-sgk-public-bank"}, "Only the approved new public self-check route"
        reviewed_year=cur["slm-sgk-public-bank"]
        seen["slm-sgk-public-bank"]=seen.get("slm-sgk-public-bank",0)+1
        continue
    before=subprocess.check_output(["git","show",old+":"+route],text=True)
    expected=extract(before)
    # Only apply the proven source hash transition to SGK's existing public
    # item provenance; equality below still compares every other byte of data.
    for item in expected.get("slm-sgk-public-bank",{}).get("items",{}).values():
        source=item.get("source") or {}
        if source.get("path") in sgk_pins:
            released,candidate=sgk_pins[source["path"]]
            assert source.get("blob")==released, ("SGK live/source provenance mismatch",route)
            source["blob"]=candidate
    if r5_progress and route in progress_routes:
        before_index=expected["slm-r3-progress-index"]
        after_index=cur["slm-r3-progress-index"]
        check_r5_progress(before_index,after_index)
        checked_progress[route]=after_index
        expected["slm-r3-progress-index"]=after_index
    assert cur==expected, ("published payload changed",route)
    if new_g10_year and re.fullmatch(r"thpt-preview/sgk/chuong-(?:i|ii|iii|iv|v|vi|vii|viii|ix)/tu-kiem-tra-chuong/index\\.html",route):
        bank=expected["slm-sgk-public-bank"]
        assert bank["grade"]==10 and bank["status"]=="SGK_PUBLIC_BANK"
        for ident,item in bank["items"].items():
            assert ident not in old_chapters, ("Duplicate published chapter ID",ident)
            old_chapters[ident]=item
    for k in cur: seen[k]=seen.get(k,0)+1
if r5_progress:
    assert set(checked_progress)==progress_routes
    assert len({json.dumps(p,sort_keys=True) for p in checked_progress.values()})==1
    print("PASS exact R5 progress: 6 namespaces / 175 Interactive IDs / 79 ordinary lessons; legacy intact")
expected_routes=old_payload_routes|({year_route} if new_g10_year else set())|set(r5)
assert new_payload_routes==expected_routes, ("published payload route inventory changed",sorted(expected_routes-new_payload_routes),sorted(new_payload_routes-expected_routes))
if new_g10_year:
    import hashlib
    assert reviewed_year and reviewed_year["status"]=="SGK_PUBLIC_BANK"
    assert reviewed_year["grade"]==10 and reviewed_year["chapter"]=="YEAR_END"
    assert reviewed_year["source_route"]=="docs/thpt-preview/sgk/lop-10/on-tap-cuoi-nam/tu-kiem-tra.md"
    collection="SGK:G10:YEAR_END:SELF_CHECK"
    assert set(reviewed_year["placements"])=={collection}
    approved_ids=["THPT-G10-CHI-RD1-07", "THPT-G10-CHI-RD1-11", "THPT-G10-CHII-RD1-09", "THPT-G10-CHIII-RD1-04", "THPT-G10-CHIII-RD1-08", "THPT-G10-CHIV-RD1-20", "THPT-G10-CHV-RD1-01", "THPT-G10-CHV-RD1-16", "THPT-G10-B15-R05", "THPT-G10-B16-R02", "THPT-G10-B17-R03", "THPT-G10-B18-R03", "THPT-G10-CHVII-RD1-07", "THPT-G10-CHVII-RD1-15", "THPT-G10-CHVII-RD1-17", "THPT-G10-CHVIII-RD1-06", "THPT-G10-CHVIII-RD1-11", "THPT-G10-CHIX-RD04"]
    rows=reviewed_year["placements"][collection]
    assert [p["item_id"] for p in rows]==approved_ids
    assert set(reviewed_year["items"])==set(approved_ids)
    for row in rows:
        ident=row["item_id"]
        record=reviewed_year["items"][ident]
        assert ident in old_chapters and all(old_chapters[ident].get(k)==v for k,v in record.items()), ("Unapproved new or altered public item",ident)
        assert row["candidate_use"]["reveal"]=="AFTER_WHOLE_SUBMISSION" and not row["candidate_use"]["hints_before_submission"]
    serialized=json.dumps(reviewed_year,sort_keys=True,separators=(",",":")).encode("ascii")
    assert hashlib.sha256(serialized).hexdigest()=="917145e56ab4768e594c846bef3b301a66873bd2eb14fc79dfd4111a62c39989", "Exact reviewed G10 self-check payload"
    print("PASS approved new G10 self-check; original published payloads unchanged")

assert seen.get("slm-sgk-public-bank",0)>=400 and seen.get("slm-topic-public-bank",0)==63
assert seen.get("slm-thcs-progress-index",0)==2
import importlib.util
spec=importlib.util.spec_from_file_location("projection","scripts/build-thpt-shared-exercise-projection.py")
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
profiles=m.thcs_sgk_ready_profiles()
assert profiles==m.thcs_sgk_profiles()==m.thcs_sgk_active_profiles()
assert len(profiles)==39 and sum(len(p["lessons"]) for p in profiles)==151
routes=[]
for p in profiles:
    base=site/"hoc-theo-lop"/f'lop-{p["grade"]}'/f'chuong-{p["roman"]}'
    # The existing practice hub must have exactly one native, non-modal
    # destination for each of the 151 published SGK lessons.
    hub=(base/"luyen-tap/index.html").read_text(encoding="utf-8")
    for n in p["lessons"]:
        lesson=(base/f"bai-{n}/index.html").read_text(encoding="utf-8")
        assert lesson.count(f'href="../luyen-tap/#bai-{n}" data-sgk-lesson-link="practice"')==1, (base,n,"lesson link")
        anchor=f'class="thpt-r4-practice-card" data-thpt-grade="{p["grade"]}" id="bai-{n}" tabindex="-1"'
        assert hub.count(anchor)==1, (base,n,"anchor must be on visible Core card")
        section=hub.split(anchor,1)[1].split('<section class="thpt-r4-practice-lesson"',1)[0]
        for role in ("core","practice"):
            assert section.count(f'data-thpt-open-quiz="b{n}-{role}"')==1, (base,n,role)
    routes.extend([base/"index.html",*[base/f"bai-{n}"/"index.html" for n in p["lessons"]],*[base/part/"index.html" for part in ("luyen-tap","tu-luan","tu-kiem-tra-chuong")]])
assert len(routes)==len(set(routes))==307 and all(p.is_file() for p in routes)
if detail_routes or os.environ.get("SLM_REQUIRE_PROGRESS_DETAILS")=="1":
    assert detail_routes==["tien-do-hoc-tap/index.html"], ("progress details route boundary",detail_routes)
    raw=(site/detail_routes[0]).read_text(encoding="utf-8")
    match=re.findall(r'<script type="application/json" id="slm-thcs-progress-details">([^<]*)</script>',raw)
    assert len(match)==1
    detail=json.loads(match[0])
    assert set(detail)=={"schema","topics","self_checks"} and detail["schema"]=="slm-thcs-progress-details-v1"
    assert len(detail["topics"])==len({r["slug"] for r in detail["topics"]})==25
    for r in detail["topics"]:
        assert set(r)=={"slug","title","group","route"} and all(isinstance(v,str) and v for v in r.values())
        assert re.fullmatch(r"[0-9]{2}-[a-z0-9-]+",r["slug"]) and r["route"]=="../kien-thuc/"+r["slug"]+"/"
        assert (site/"kien-thuc"/r["slug"]/"index.html").is_file()
    checks={}
    for profile in profiles:
        p=site/"hoc-theo-lop"/f'lop-{profile["grade"]}'/f'chuong-{profile["roman"]}'/"tu-kiem-tra-chuong/index.html"
        bank=extract(p.read_text(encoding="utf-8"))["slm-sgk-public-bank"]
        checks[f'{profile["grade"]}:{profile["chapter"]}']={
            row["item_id"]:bank["items"][row["item_id"]]["content_version"]
            for rows in bank["placements"].values() for row in rows}
    assert len(checks)==39 and detail["self_checks"]==checks,"Progress details include only exact current public IDs/versions"
    print("PASS protected progress details: public metadata only, 25 Topic routes, 39 SGK self-checks, no alternate projection")
print("PASS actual 39 chapters/151 lessons/307 routes, all prior routes present, exact public payloads and progress",old,seen)
`;
function build(base,head,dir){
 const p=plan(base,head);assert(p.scope!=="METADATA","No build for metadata");
 assert(process.env.SLM_THCS_CD_GOLDEN_PILOT===undefined||process.env.SLM_THCS_CD_GOLDEN_PILOT==="1","Publication must use Golden THCS Topic");
 run("node",["scripts/qa-thpt-exercise-release.cjs","generate",dir]);
 run("node",["scripts/qa-thpt-exercise-release.cjs","build",dir]);
 run("node",["scripts/test-thpt-g11-chi-public-private-boundary.cjs","--canonical-current"]);
 run("node",["scripts/guard-w9-candidate-publication-r1.js","--release-check"]);
 if(p.scope==="CLASS_REVIEW")run("python3",["scripts/build-thcs-class-review.py","--site"]);
 for(const f of ["thpt-protected-readiness-v1.js","thpt-formative-exposure-v1.js"])assert(!fs.existsSync(path.join(root,"site/assets/javascripts",f)),"Private JS in artifact "+f);
 run("python3",["-c",artifactCheck],{...process.env,SLM_REQUIRE_PROGRESS_DETAILS:p.scope==="LEARNER_PROGRESS"?"1":"0",SLM_APPROVED_G10_YEAR_END:supplementRedo(p.rows)?"1":"0",SLM_APPROVED_R5:p.r5?"1":"0",SLM_APPROVED_R5_PROGRESS:p.r5Progress?"1":"0",SLM_QA_DIR:path.resolve(dir),SLM_SGK_KNOWLEDGE_PINS:JSON.stringify(p.scope==="THCS_SGK_KNOWLEDGE"?Object.fromEntries(sgkBlobReplacements(p,sgkLessons(p.rows))):{})});
 if(p.mathLabR11){
  run("node",["scripts/test-math-lab-25-release-intake.cjs","--built"]);
  run("python3",["scripts/test-math-lab-thcs-r11.py","build"]);
 }
 if(p.logicG2||p.logicG3||p.logicModelsR1)run("python3",["scripts/test-logic-g2-integration.py","build"]);
 topicArtifact();
 if(p.writtenR2)run("python3",["scripts/test-thcs-written-r2.py","build"]);
 if(p.scope==="THCS_SGK_KNOWLEDGE")checkSgkKnowledgeArtifact(p);
 if(p.scope==="THCS_TOPIC"){run("node",["scripts/test-math-knowledge-entrance10-r20.js"]);run("node",["scripts/test-readiness-coverage-post-wave1-r1.js"]);}
 console.log("PASS current assembled product and publication boundary");
}
const lowerProjection=`import importlib.util,json,sys
spec=importlib.util.spec_from_file_location("projection","scripts/build-thpt-shared-exercise-projection.py")
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
profiles=m.thcs_sgk_ready_profiles()
assert len(profiles)==39
with open(sys.argv[1],"w",encoding="utf-8") as f:
    json.dump({str(p["grade"])+":"+p["roman"]:m.build_thcs_sgk(p["grade"],p["roman"])[1] for p in profiles},f,ensure_ascii=False)
`;
async function currentTutor(){
 const {chromium}=require("playwright"),b=await chromium.launch({headless:true,args:["--no-sandbox"]});
 const base="http://127.0.0.1:8765/";
 try{
  for(const width of [390,820,1440]){
   const ctx=await b.newContext({viewport:{width,height:960},serviceWorkers:"block"});
   await ctx.route("**/*",r=>{const u=new URL(r.request().url());if(u.origin==="http://127.0.0.1:8765")return r.continue();if(u.href.includes("/npm/mathjax@")&&u.pathname.includes("/es5/")){const f=path.resolve("node_modules/mathjax/es5",u.pathname.split("/es5/")[1]);if(fs.existsSync(f))return r.fulfill({path:f})}return r.abort()});
   const page=await ctx.newPage();
   const go=async r=>assert((await page.goto(base+r,{waitUntil:"domcontentloaded"}))?.ok(),r);
   for(const route of ["hoc-theo-lop/lop-6/chuong-i/bai-3/","hoc-theo-lop/lop-7/chuong-ii/bai-5/","hoc-theo-lop/lop-8/chuong-i/luyen-tap/","hoc-theo-lop/lop-9/chuong-i/tu-luan/","thpt-preview/sgk/chuong-ii/bai-3/","thpt-preview/sgk/lop-11/chuong-i/bai-1/","thpt-preview/sgk/lop-12/chuong-i/bai-1/","thpt-preview/chuyen-de/cd07/kien-thuc/","kien-thuc/04-bieu-thuc-dai-so/","kien-thuc/04-bieu-thuc-dai-so/core/"]){
    await go(route);const ai=page.locator("[data-floating-ai]");await ai.locator(".floating-ai-launcher").click();
    assert.equal(await ai.count(),1);assert(await ai.locator(".floating-ai-panel").isVisible());
    assert.equal(await ai.locator(".floating-ai-chip").count(),4);
    await ai.locator(".floating-ai-close").click();
   }
   // The actual current modal, not an historical adapter's data attributes.
   for(const route of ["hoc-theo-lop/lop-6/chuong-i/luyen-tap/","thpt-preview/sgk/lop-12/chuong-i/luyen-tap/"]){
    await go(route);await page.locator("[data-slm-practice-tile] button").first().click();
    const dialog=page.locator("dialog[open]"),ai=dialog.locator("[data-floating-ai]");
    await ai.locator(".floating-ai-launcher").click();
    assert(await ai.locator(".floating-ai-panel").isVisible(),"Public modal Tutor");
    if(route.startsWith("hoc-theo-lop/")){
     const stem=dialog.locator("[data-slm-tutor-public-stem]");
     await stem.waitFor();assert((await stem.innerText()).trim(),"Actual public question stem");
     const expected=(await stem.textContent()).replace(/\s+/g," ").trim().slice(0,180);
     assert((await ai.locator(".floating-ai-head small").innerText()).includes(expected),"Tutor must identify the active question stem");
    }
    await ai.locator(".floating-ai-close").click();await page.keyboard.press("Escape");
    assert.equal(await page.locator("[data-floating-ai]").count(),1,"Return same Tutor to page");
   }
   for(const route of ["hoc-theo-lop/lop-6/chuong-i/tu-kiem-tra-chuong/","hoc-theo-lop/lop-7/chuong-i/tu-kiem-tra-chuong/","hoc-theo-lop/lop-8/chuong-i/tu-kiem-tra-chuong/","hoc-theo-lop/lop-9/chuong-i/tu-kiem-tra-chuong/","thpt-preview/sgk/chuong-i/tu-kiem-tra-chuong/","thpt-preview/sgk/lop-11/chuong-i/tu-kiem-tra-chuong/","thpt-preview/sgk/lop-12/chuong-i/tu-kiem-tra-chuong/","thpt-preview/chuyen-de/cd22/tu-kiem-tra/","kien-thuc/04-bieu-thuc-dai-so/tu-kiem-tra/"]){
    await go(route);await page.waitForLoadState("load");
    assert.equal(await page.locator("[data-floating-ai]").count(),0,"Protected route Tutor "+route);
   }
   await ctx.close();console.log("PASS actual current public/protected Tutor routes "+width);
  }
 }finally{await b.close()}
}

async function browser(base,head,dir){
 const p=plan(base,head);assert(p.scope!=="METADATA");
 // Test the affected component contract first. No historical lesson fixture
 // or new workflow is needed for a shared UI change.
 const uiComponents=new Set(["docs/assets/javascripts/local-progress-backup-ui-v1.js","docs/hoc-theo-lop/on-tap-tong-hop-lop-6.md","docs/assets/javascripts/class-mixed-g6-pilot-v1.js","docs/assets/javascripts/written-exercise-library-v1.js","docs/assets/javascripts/sticky-nav-v1.js","docs/assets/stylesheets/site-design-system.css","docs/assets/javascripts/thpt-r3-catalog-v1.js","docs/assets/stylesheets/thpt-r3-catalog-v1.css","docs/assets/stylesheets/thpt-topic01-release-v1.css","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","docs/assets/javascripts/thpt-g11-supplement-p99-p109-r00.js","scripts/assemble-thpt-site.cjs","scripts/test-sgk-ui-components.cjs"]);
 // Run fast contracts and actual data safety before expensive UI regression.
 // Preserve the same gates and exact candidate; no skip based on historic PASS.
 if(p.scope==="THCS_SGK_KNOWLEDGE")await sgkKnowledgeBrowser(p);
 const projection=path.join(dir,"lower-bank.json");
 run("python3",["-c",lowerProjection,projection]);
 run("node",["scripts/test-thpt-shared-bank-scoring.cjs"],{...process.env,SLM_THCS_G6_PROJECTION:projection});
 run("node",["scripts/test-thpt-golden-shared-runtime.cjs"]);
 run("node",["scripts/test-floating-ai-tutor-v1.js"]);
 run("node",["scripts/test-math-progress-backup-v1.js"]);
 run("python3",["scripts/test-b1-save-failure-r2-browser.py"]);
 run("python3",["scripts/test-math-progress-backup-v1-browser.py"]);
 if(p.rows.some(([,f])=>THCS_GUIDES.has(f)))run("python3",["scripts/test-math-learner-nav-library-r2-browser.py","--thcs-guides"]);
 if(p.scope==="THCS_TOPIC")run("python3",["scripts/test-math-knowledge-entrance10-r20-browser.py"]);
 if(p.scope==="LEARNER_PROGRESS")run("python3",["scripts/test-math-learner-nav-library-r2-browser.py","--thcs-journey"]);
 if(p.scope==="LEARNER_PROGRESS"||p.rows.some(([,f])=>uiComponents.has(f)))for(const engine of ["chromium","webkit"])run("node",["scripts/test-sgk-ui-components.cjs",engine],{...process.env,SLM_THPT_EXTENSIONS:p.scope==="THPT_SGK_SUPPLEMENTS"?(p.r5?"R5":"1"):"0"});
 for(const engine of ["chromium","webkit"]){
  run("node",["scripts/test-thpt-r4-preview-browser.js","--thcs-ui"],{...process.env,SLM_UI_ENGINE:engine});
  run("node",["scripts/qa-thpt-exercise-release.cjs","canonical-boundary",engine]);
  if(p.r5)run("python3",["scripts/test-sgk-r5-browser.py",engine,dir]);
  if(p.mathLabR11)run("python3",["scripts/test-math-lab-thcs-r11.py",engine]);
  if(p.logicG2||p.logicG3||p.logicModelsR1)run("python3",["scripts/test-logic-g2-integration.py",engine]);
  if(p.writtenR2)run("python3",["scripts/test-thcs-written-r2.py",engine]);
 }
 // The current product contract is not a historic source-locked batch test.
 // Check actual representative Topic rendering using current assembled site.
 run("python3",["scripts/test-thpt-topic-rw1-math-browser.py","--site","--topics=01,07,22"]);
 await currentTutor();
 if(p.scope!=="LEARNER_PROGRESS")run("python3",["scripts/test-math-learner-nav-library-r2-browser.py","--thcs-journey"]);
 console.log("PASS current learner UI, actual submission and no-write/private/backup protection");
}
function requireStep(j,name){assert(j?.status==="completed"&&j.conclusion==="success","Required job failed/missing");assert(j.steps?.some(s=>s.name===name&&s.status==="completed"&&s.conclusion==="success"),"Required actual step missing "+name)}
function receipt(api,base,head){
 const prs=api("commits/"+head+"/pulls").filter(p=>p.merged_at&&p.merge_commit_sha===head&&p.base.ref==="main"&&p.base.sha===base&&p.head.repo.full_name===process.env.GITHUB_REPOSITORY);
 assert.equal(prs.length,1,"Expected exact merged PR");
 const pr=prs[0],sha=pr.head.sha;
 assert.equal(git("rev-parse",sha+"^{tree}"),git("rev-parse",head+"^{tree}"),"Wrong tested tree");
 assert.equal(git("merge-base",base,sha),base);
 const data=api("actions/runs?head_sha="+sha+"&event=pull_request&per_page=100");assert(data.total_count<=100,"Incomplete runs");
 const check=(file,jobName,steps)=>{
  const r=data.workflow_runs.filter(r=>r.path===".github/workflows/"+file&&r.event==="pull_request"&&r.head_sha===sha).sort((a,b)=>b.id-a.id)[0];
  assert(r?.status==="completed"&&r.conclusion==="success","Required exact PR workflow "+file);
  const jobs=api("actions/runs/"+r.id+"/jobs?per_page=100");assert(jobs.total_count<=100);
  const j=jobs.jobs.find(x=>x.name===jobName);
  for(const s of steps)requireStep(j,s);
 };
 const p=plan(base,head);
 check("qa-pr.yml","Classify PR and validate authoring/manifest integrity",["Current scope and source custody"]);
 check("thpt-scoped-release-qa.yml","Canonical source/Q16 and risk scope (always on)",p.scope==="METADATA"?["Resolve same current QA plan"]:["Resolve same current QA plan","Build and verify actual current product","Exercise actual learner and data-protection flows"]);
 console.log("PASS exact PR source/QA jobs, steps and merged tree",pr.number,sha);
}
function receiptSelfTest(){
 const good={status:"completed",conclusion:"success",steps:[{name:"required",status:"completed",conclusion:"success"}]};requireStep(good,"required");
 for(const s of ["skipped","failure","cancelled"])assert.throws(()=>requireStep({...good,steps:[{...good.steps[0],conclusion:s}]},"required"));
 assert.throws(()=>requireStep(good,"absent"));assert.throws(()=>requireStep({...good,conclusion:"failure"},"required"));console.log("PASS missing/failed/skipped evidence rejected");
}
module.exports={classify};
if(require.main===module){
 const [mode,dir]=process.argv.slice(2),base=process.env.BASE_SHA,head=process.env.HEAD_SHA||"HEAD";
 if(mode==="self-test"){selfTest();receiptSelfTest()}
 else if(mode==="plan"){const p=plan(base,head);if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,"scope="+p.scope+"\ndeploy="+p.deploy+"\n")}
 else if(mode==="source")source(base,head);
 else if(mode==="build")build(base,head,dir);
 else if(mode==="browser")browser(base,head,dir).catch(e=>{console.error(e);process.exitCode=1});
 else if(mode==="receipt"){const api=p=>JSON.parse(cp.execFileSync("gh",["api","repos/"+process.env.GITHUB_REPOSITORY+"/"+p],{encoding:"utf8",maxBuffer:16*1024*1024}));receipt(api,base,git("rev-parse",head));}
 else throw Error("Unknown QA command");
}
