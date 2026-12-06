#!/usr/bin/env node
"use strict";
/*
 * Release QA impact classifier. Scope decides TEST BREADTH, never content/PED PASS.
 * Unknown/mixed paths fail CLOSED to the existing broad Roadmap/R4 risk gate.
 * Full-suite workflows remain available on relevant shared changes/manual run.
 */
const assert=require("node:assert/strict"),fs=require("node:fs");
const {isSlmGovernanceOnly,SLM_GOVERNANCE_DOCS,SLM_RETIRED_GOVERNANCE_DOCS}=require("./test-thpt-push-deploy-scope.cjs");
const LESSON=/^docs\/thpt-preview\/sgk\/(?:(?:lop-11|lop-12)\/)?chuong-(?:i|ii|iii|iv|v|vi|vii|viii|ix)\/bai-[1-9]\d*\.md$/;
const CHAPTER_PAGE=/^docs\/thpt-preview\/sgk\/(?:(?:lop-11|lop-12)\/)?(?:chuong-(?:i|ii|iii|iv|v|vi|vii|viii|ix)\/(?:luyen-tap|tu-kiem-tra-chuong)\.md|chuong-(?:i|ii|iii|iv|v|vi|vii|viii|ix)\.md)$/;
const CANONICAL_PAGE=p=>LESSON.test(p)||CHAPTER_PAGE.test(p);
const RECEIPT=/^prototypes\/thpt\/ux795\/[A-Za-z0-9_.-]+\.md$/;
const SOURCE_TEST=/^scripts\/(?:test-(?:g10-|thpt-g10-|thpt-q18-g10-|ux795-g10-)[A-Za-z0-9_.-]+|thpt-q18-g10-source-receipt)\.cjs$/;
const FIGURE=/^docs\/assets\/images\/thpt\/[A-Za-z0-9_.-]+\.(?:svg|png|jpg|webp)$/i;

// Workflow-only release-routing repairs are CI metadata, not a reason to run
// hundreds of already-unchanged lessons. The scoped B14 browser smoke and
// deploy-scope safety fixtures still run; combined site+workflow edits stay FULL.
const CI_ROUTING_ONLY=new Set([
 ".github/workflows/deploy.yml",
 ".github/workflows/g10-chiv-golden-qa.yml",
 ".github/workflows/g10-chv-golden-preview-qa.yml",
 ".github/workflows/g10-chvi-s1-editorial-golden-qa.yml",
 ".github/workflows/g10-chvii-s1-golden-qa.yml",
 ".github/workflows/ux795-g10-draft-render-qa.yml",
 ".github/workflows/thpt-sgk-canonical-cleanup-qa.yml",
 ".github/workflows/thpt-scoped-release-qa.yml",
 ".github/workflows/thpt-r4-preview-quality.yml",
 ".github/workflows/thpt-deploy-scope-safety-qa.yml",
 ".github/workflows/thpt-topic-rw1-math-qa.yml",
 ".github/workflows/qa-pr.yml",
 "scripts/test-thpt-release-impact.cjs",
 "scripts/test-thpt-scoped-deploy-proof.cjs",
 // Source-locked QA repairs contain NO learner/runtime changes; run their exact
 // source tests plus B14 Chromium smoke, never the THCS-wide browser suite.
 "scripts/test-thpt-ap-vector-knowledge-parity.cjs",
 "scripts/test-thpt-chvi-student-notes.cjs",
 // This changes test semantics only. It MUST NOT be mixed with learner content,
 // and the scoped B14 browser smoke remains mandatory on CI-only PRs.
 "scripts/test-thpt-scoped-lesson-browser.cjs"
]);
const B16_LESSON="docs/thpt-preview/sgk/chuong-vi/bai-16.md";
const B16_ALLOWED=new Set([
 "docs/thpt-preview/sgk/chuong-vi/bai-16.md",
 "docs/thpt-preview/sgk/core/ham-so-bac-hai.md",
 "docs/thpt-preview/thu-vien/tu-luan.md",
 "docs/assets/javascripts/thpt-r4-preview.js",
 "docs/assets/stylesheets/thpt-g10-knowledge-hybrid-l1-v1.css",
 "prototypes/thpt/shared-items/thpt-g10-chvi-reviewed-public-placement-v1.cjs",
 "prototypes/thpt/ux795/G10_CHVI_B16_OWNER_Q18_KNOWLEDGE_ENRICHMENT_R01_20261119.md",
 ".github/workflows/ux795-g10-draft-render-qa.yml",
 ".github/workflows/qa-pr.yml",
 ".github/workflows/thpt-r4-preview-quality.yml",
 "scripts/test-thpt-release-impact.cjs",
 "scripts/test-g10-b15-golden-css-source.cjs",
 "scripts/test-g10-b15-p2-editorial-delta.cjs",
 "scripts/test-g10-chvi-editorial-source.cjs",
 "scripts/test-thpt-chvi-reviewed-formative.cjs",
 "scripts/test-thpt-chvi-reviewed-knowledge-parity.cjs",
 "scripts/test-thpt-r4-preview-browser.js",
 "scripts/test-ux795-g10-chvi-ped-mapping.cjs",
 "scripts/test-ux795-g10-chvi-worked-math.cjs",
 "scripts/test-ux795-g10-postmerge-headings.cjs",
 "scripts/thpt-q18-g10-source-receipt.cjs"
]);
function b16RuntimeIsIsolated(){
 const crypto=require("node:crypto"),filename="docs/assets/javascripts/thpt-r4-preview.js";
 if(!fs.existsSync(filename))return false;
 let s=fs.readFileSync(filename,"utf8");
 const a=s.indexOf(" function initB16CanonicalBank(){"),b=s.indexOf(" function init() {",a+1);
 if(a<0||b<0)return false;
 s=s.slice(0,a)+s.slice(b);
 const edits=[
 ["  initB16CanonicalBank();\n",""],
 ['"b16-practice":["../../core/ham-so-bac-hai/","[data-thpt-practice]"]','"b16-practice":["../../../chuyen-de/ham-so/luyen-tap/","[data-thpt-practice]"]'],
 ["// B16 imports its ONE SGK canonical Core/Practice bank; Topic demos are independent.","// B16 uses the ORIGINAL exercise markup from existing SGK Core/Topic Practice URLs."]
 ];
 for(const [from,to] of edits){if(s.split(from).length!==2)return false;s=s.replace(from,to)}
 const bytes=Buffer.from(s),sha=crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
 // Owner-approved retired-topic launcher now links only to 22 canonical Topics;
 // hash recomputed after stripping the entire B16 adapter and normalizing its legacy link.
 return ["d847e412bbc1bc10e62620965312ae0d327a0907","7142b0311c23bfce8474537e2c80f495b07898b0"].includes(sha);
}
/* W3 CĐ12–15 is an owner-authorized, separately QA-gated Topic-only wave.
 * Explicit original-file allowlist includes ONLY new Topic pages/assets and
 * their navigation/router/test metadata. No shared Golden/SGK/THCS runtime.
 * This is intentionally a single immutable wave, not a generic bypass. */
const W3_EXACT_SCOPE_FILES=new Set([
 ".github/workflows/thpt-topic-w3-golden-release-qa.yml",
 "docs/assets/javascripts/thpt-topic-w3-golden-v1.js",
 "docs/assets/visuals/FIG_G11_CHIV_B10_SHARED_R01.svg",
 "docs/assets/visuals/FIG_G11_CHIV_B11_SHARED_R01.svg",
 "docs/assets/visuals/FIG_G11_CHIV_B12_SHARED_R01.svg",
 "docs/assets/visuals/FIG_G11_CHIV_B13_SHARED_R01.svg",
 "docs/assets/visuals/FIG_G11_CHIV_B14_SHARED_R01.svg",
 "docs/thpt-preview/chuyen-de/cd11/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd11/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd11/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd12/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd12/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd12/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd13/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd13/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd13/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd14/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd14/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd14/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd15/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd15/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd15/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/index.md",
 "mkdocs.thpt-preview.yml",
 "mkdocs.yml",
 "prototypes/thpt/release-queue/W3_CD12_15_SOURCE_INTAKE_20261122.json",
 "scripts/test-thpt-golden-ui-release-boundary.cjs",
 "scripts/test-thpt-r4-search-browser.cjs",
 "scripts/test-thpt-topic-knowledge-tabs-v3.cjs",
 "scripts/test-thpt-topic-w3-golden-browser.py",
 "scripts/test-thpt-topic-w3-source-locked.py",
 "scripts/test-thpt-release-impact.cjs",
 ".github/workflows/deploy.yml",
 ".github/workflows/thpt-deploy-scope-safety-qa.yml"
]);
/* OWNER CĐ06–15 postpublish maintenance: strictly fixed UI/MathJax scope. */
const TOPIC_W2_W3_HOTFIX_FILES=new Set([
 ...["06","07","08","09","10","11","12","13","14","15"].map(n=>"docs/thpt-preview/chuyen-de/cd"+n+"/kien-thuc.md"),
 "docs/assets/javascripts/thpt-topic-w3-golden-v1.js",
 "scripts/test-thpt-topic-w2-golden-browser.py",
 "scripts/test-thpt-topic-w3-golden-browser.py",
 "scripts/test-thpt-release-impact.cjs",
 ".github/workflows/deploy.yml",
 ".github/workflows/thpt-deploy-scope-safety-qa.yml"
]);
function isScopedTopicW2W3Hotfix(files){
 if(files.length!==TOPIC_W2_W3_HOTFIX_FILES.size||
    new Set(files).size!==files.length||
    !files.every(p=>TOPIC_W2_W3_HOTFIX_FILES.has(p)))return false;
 try{
  for(const n of ["06","07","08","09","10","11","12","13","14","15"]){
   const s=fs.readFileSync("docs/thpt-preview/chuyen-de/cd"+n+"/kien-thuc.md","utf8");
   if(!s.includes('topic-w1-source-intro" hidden aria-hidden="true"')||
      s.includes("tự làm Vận dụng trước khi mở Đối chiếu")||
      s.includes("tự thử trước khi mở Đối chiếu"))return false;
  }
  const js=fs.readFileSync("docs/assets/javascripts/thpt-topic-w3-golden-v1.js","utf8");
  return js.includes("recovered-display")&&js.includes("const normalizeRenderedMath");
 }catch{return false}
}

const W3_SOURCE_HEADS={
 "12":"f773f2622c88bd3e3a1e0137613846a83b3e6629",
 "13":"7bd211326e4f644a94e1dfad7868c03e1c415adb",
 "14":"d3c54d3867e6e831d6968a81d9c24d9d6b219363",
 "15":"c1be91f17044d89474d6399308385b4f1fbc7aeb"
};
function isExactW3TopicWave(files){
 if(files.length!==W3_EXACT_SCOPE_FILES.size||new Set(files).size!==files.length||
   !files.every(p=>W3_EXACT_SCOPE_FILES.has(p)))return false;
 const manifestPath="prototypes/thpt/release-queue/W3_CD12_15_SOURCE_INTAKE_20261122.json";
 if(!fs.existsSync(manifestPath))return false;
 try{
  const m=JSON.parse(fs.readFileSync(manifestPath,"utf8"));
  if(m.wave!=="W3"||Object.keys(m.topics||{}).sort().join(",")!=="12,13,14,15")return false;
  return Object.entries(W3_SOURCE_HEADS).every(([n,sha])=>{
   const t=m.topics[n];return t&&t.sourceBlob===sha&&/^[0-9a-f]{40}$/.test(t.q18ReceiptBlob)&&
    t.items>0&&t.replay>0&&t.outcomes>0;
  });
 }catch{return false}
}

/* W5 CĐ19–22: only the exact 38-file source-locked, browser-verified
 * owner-scoped release may use the W5 deploy lane. Unknown/shared/mixed
 * changes fail closed to FULL; no waiver of Q15/Q16/GIT/QA or owner authority. */
const W5_EXACT_SCOPE_FILES=new Set([
 ".github/workflows/deploy.yml",
 ".github/workflows/thpt-deploy-scope-safety-qa.yml",
 ".github/workflows/thpt-topic-w5-golden-release-qa.yml",
 ".github/workflows/thpt-topic-w5-source-intake-qa.yml",
 "docs/assets/images/thpt/FIG-TOP19-B23-ADD-MULTIPLY-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP19-B23-TWO_STAGE_TREE_WHITE_R00.svg",
 "docs/assets/images/thpt/FIG-TOP19-B24-ORDER-GROUP-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP19-B25-PASCAL-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP20-G10-B27_TWO_TOSSES_TREE_WHITE_R00.svg",
 "docs/assets/images/thpt/FIG-TOP20-G11-B28-B29_VENN_WHITE_R00.svg",
 "docs/assets/images/thpt/FIG-TOP21_ROUTE_TREE_3_5_2_5_R01.svg",
 "docs/assets/images/thpt/FIG-TOP21_TOTAL_PROBABILITY_30_70_TREE_WHITE_R01.svg",
 "docs/assets/images/thpt/Temp_STATISTICS_BOX_OUTLIER_R00_20261111.svg",
 "docs/assets/images/thpt/Temp_STATISTICS_GROUPED_FREQ_R00_20261111.svg",
 "docs/assets/javascripts/thpt-topic-w5-golden-v1.js",
 "docs/thpt-preview/chuyen-de/cd18/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd18/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd18/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd19/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd19/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd19/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd20/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd20/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd20/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd21/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd21/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd21/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd22/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd22/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd22/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/index.md",
 "mkdocs.thpt-preview.yml",
 "mkdocs.yml",
 "prototypes/thpt/release-queue/W5_CD19_22_SOURCE_INTAKE_20261123.json",
 "scripts/test-thpt-release-impact.cjs",
 "scripts/test-thpt-topic-w5-golden-browser.py",
 "scripts/test-thpt-topic-w5-source-intake.py",
 "scripts/test-thpt-topic-w5-source-locked.py"
]);
const W5_SOURCE_HEADS={"19":"2faa5d797eb16020d21673c572c443f1cb7acb41","20":"b40b01cfbd89e3fd3cc4fe75adb599f55df2a3d9","21":"e526468f2452221e08070fc96e3a64d42ad5c8f9","22":"7ac79e5ed705a5ce482c3d9c42a4451e659e1109"};
function isExactW5TopicWave(files){
 if(files.length!==W5_EXACT_SCOPE_FILES.size||new Set(files).size!==files.length||
    !files.every(p=>W5_EXACT_SCOPE_FILES.has(p)))return false;
 try{
  const m=JSON.parse(fs.readFileSync("prototypes/thpt/release-queue/W5_CD19_22_SOURCE_INTAKE_20261123.json","utf8"));
  if(m.wave!=="W5"||m.standard!=="SLM-THPT-QUALITY-ONE v3.2.0 Q01–Q18"||
     m.assessment!=="PUBLIC_REPLAY_ONLY / CLIENT_SELF_CHECK_NO_MASTERY; not independent TOPIC_READINESS"||
     Object.keys(m.topics||{}).sort().join(",")!=="19,20,21,22"||
     m.totals?.outcomes!==78||m.totals?.practice!==187||
     m.totals?.q15Canonical!==239||m.totals?.replay!==35||
     m.totals?.sourceSVGCount!==10||m.totals?.plannedPages!==12)return false;
  const js=fs.readFileSync("docs/assets/javascripts/thpt-topic-w5-golden-v1.js","utf8");
  if(!js.includes("PUBLIC_REPLAY_ONLY")||!js.includes('credentials:"omit"')||
     /localStorage|sessionStorage|setDoc\(|sendBeacon|WebSocket\(/.test(js))return false;
  let totalSVG=0;
  for(const [n,source] of Object.entries(W5_SOURCE_HEADS)){
   const t=m.topics[n];if(!t||t.sourceBlob!==source||
      !/^[a-f0-9]{40}$/.test(t.q18ReceiptBlob)||
      !/^[a-f0-9]{40}$/.test(t.readyBlob)||
      !/^[a-f0-9]{40}$/.test(t.authorHead))return false;
   for(const part of ["kien-thuc","luyen-tap","tu-kiem-tra"]){
    const page=fs.readFileSync("docs/thpt-preview/chuyen-de/cd"+n+"/"+part+".md","utf8");
    if(!page.includes("SOURCE_LEARNER_BLOB "+source)||
       !page.includes("Q18_RECEIPT_BLOB "+t.q18ReceiptBlob)||
       !page.includes("thpt-topic-w5-golden-v1.js"))return false;
    if(part==="tu-kiem-tra"&&
       (!page.includes("NO_MASTERY")||!page.includes("Đối chiếu")))return false;
   }
   totalSVG+=t.sourceSVGCount;
  }
  if(totalSVG!==10)return false;
  for(const name of W5_EXACT_SCOPE_FILES)
   if(name.startsWith("docs/assets/images/thpt/")&&!fs.existsSync(name))return false;
  return true;
 }catch{return false}
}

/* Exact owner-approved W5 visual formula + retired-pilot + launcher patch.
 * Any missing/extra source, shared Golden, Auth or RD1 path fails FULL. */
const W5_P1_FILES=new Set([
 ".github/workflows/deploy.yml",
 ".github/workflows/thpt-deploy-scope-safety-qa.yml",
 ".github/workflows/thpt-r4-preview-quality.yml",
 "docs/assets/javascripts/thpt-r4-preview.js",
 "docs/assets/javascripts/thpt-topic-w5-golden-v1.js",
 "docs/thpt-preview/chuyen-de/ham-so/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/ham-so/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/ham-so/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/index.md",
 "mkdocs.thpt-preview.yml",
 "mkdocs.yml",
 "scripts/test-thpt-release-impact.cjs",
 "scripts/test-thpt-topic-w5-golden-browser.py"
]);
/* Owner screenshot follow-up: exactly W5 display-only adapter and its
 * exhaustive Golden browser audit plus this classifier. Do not widen to SGK,
 * THCS, shared Golden, Firebase/Auth or authoring source/receipts. */
const W5_INLINE_AUDIT_FILES=new Set([
 "docs/assets/javascripts/thpt-topic-w5-golden-v1.js",
 "scripts/test-thpt-topic-w5-golden-browser.py",
 "scripts/test-thpt-release-impact.cjs"
]);
function isExactW5InlineAudit(files){
 if(files.length!==W5_INLINE_AUDIT_FILES.size||
   new Set(files).size!==files.length||
   !files.every(f=>W5_INLINE_AUDIT_FILES.has(f))||
   !b16RuntimeIsIsolated())return false;
 try{
  const js=fs.readFileSync("docs/assets/javascripts/thpt-topic-w5-golden-v1.js","utf8");
  const qa=fs.readFileSync("scripts/test-thpt-topic-w5-golden-browser.py","utf8");
  if(!js.includes("const inlineTex=match[0].replace(")||
     !js.includes("const fragments=")||
     !js.includes("PUBLIC_REPLAY_ONLY")||
     !js.includes('credentials:"omit"')||
     /localStorage|sessionStorage|setDoc\(|sendBeacon|WebSocket\(/.test(js)||
     !qa.includes("def audit_visible_math(")||
     !qa.includes("W5_COMPLETE_VISIBLE_MATH_AUDIT")||
     !qa.includes("audit_visible_math(card,")||
     !qa.includes("audit_visible_math(solution,"))return false;
  const manifest=JSON.parse(fs.readFileSync("prototypes/thpt/release-queue/W5_CD19_22_SOURCE_INTAKE_20261123.json","utf8"));
  if(Object.keys(manifest.topics||{}).sort().join(",")!=="19,20,21,22")return false;
  for(const [n,t]of Object.entries(manifest.topics)){
   for(const part of ["kien-thuc","luyen-tap","tu-kiem-tra"]){
    const src=fs.readFileSync("docs/thpt-preview/chuyen-de/cd"+n+"/"+part+".md","utf8");
    if(!src.includes(t.sourceBlob)||!src.includes(t.q18ReceiptBlob))return false;
   }
  }
  return true;
 }catch{return false}
}
function isExactW5P1(files){
 if(files.length!==W5_P1_FILES.size||new Set(files).size!==files.length||
    !files.every(p=>W5_P1_FILES.has(p))||!b16RuntimeIsIsolated())return false;
 try{
  const js=fs.readFileSync("docs/assets/javascripts/thpt-topic-w5-golden-v1.js","utf8");
  const launcher=fs.readFileSync("docs/assets/javascripts/thpt-r4-preview.js","utf8");
  if(!js.includes('if(t.nodeValue.includes("^")||t.nodeValue.includes("[")')||
     !js.includes("recovered-display")||!js.includes('credentials:"omit"')||
     /localStorage|sessionStorage|setDoc\(|sendBeacon/.test(js)||
     (!launcher.includes('["Danh mục 22 Chuyên đề đã phát hành","chuyen-de/"]')&&!launcher.includes('title.textContent="Toán THPT 6+1"'))||
     launcher.includes("Hàm số và đồ thị · MẪU"))return false;
  for(const part of ["kien-thuc","luyen-tap","tu-kiem-tra"]){
   const page=fs.readFileSync("docs/thpt-preview/chuyen-de/ham-so/"+part+".md","utf8");
   if(!page.includes('window.location.replace("../../")')||
      page.includes("data-thpt-practice")||page.includes("data-thpt-readiness"))return false;
  }
  if(fs.readFileSync("docs/thpt-preview/chuyen-de/index.md","utf8").includes('href="ham-so/kien-thuc/"'))return false;
  for(const y of ["mkdocs.yml","mkdocs.thpt-preview.yml"])
   if(fs.readFileSync(y,"utf8").includes("thpt-preview/chuyen-de/ham-so/"))return false;
  return true;
 }catch{return false}
}

/* W4 CĐ16–18: exact 30-path owner-instructed scoped integration.
 * Any unknown/mixed source/runtime/Auth/Firebase/SGK/THCS change fails CLOSED
 * to FULL; this exception never grants Academic/PED PASS or T5 approval. */
const W4_EXACT_SCOPE_FILES=new Set([
 ".github/workflows/deploy.yml",
 ".github/workflows/thpt-deploy-scope-safety-qa.yml",
 ".github/workflows/thpt-topic-w4-golden-release-qa.yml",
 "docs/assets/images/thpt/FIG-TOP18-B14-NORMAL-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP18-B15-LINE-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP18-B15-SKEW-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP18-B16-LINE-PLANE-ANGLE-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP18-B16-TWO-PLANES-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP18-B17-SPHERE-SECTION-WHITE-R00.svg",
 "docs/assets/images/thpt/FIG-TOP18-RADAR-TRAJECTORY-OXYZ-R00.svg",
 "docs/assets/javascripts/thpt-topic-w4-golden-v1.js",
 "docs/thpt-preview/chuyen-de/cd15/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd15/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd15/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd16/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd16/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd16/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd17/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd17/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd17/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/cd18/kien-thuc.md",
 "docs/thpt-preview/chuyen-de/cd18/luyen-tap.md",
 "docs/thpt-preview/chuyen-de/cd18/tu-kiem-tra.md",
 "docs/thpt-preview/chuyen-de/index.md",
 "mkdocs.thpt-preview.yml",
 "mkdocs.yml",
 "prototypes/thpt/release-queue/W4_CD16_18_SOURCE_INTAKE_20261123.json",
 "scripts/test-thpt-release-impact.cjs",
 "scripts/test-thpt-topic-w4-golden-browser.py",
 "scripts/test-thpt-topic-w4-source-locked.py"
]);
const W4_SOURCE_HEADS={
 "16":"1d45c826ca9fc2aa9fc9ef65797620c97d8f8f84",
 "17":"0ef0ad696e97d2549f29c5a22ba675970572a089",
 "18":"d8f30dc5a62b1706e5464e5a7b3b52b15e5bd960"
};
function isExactW4TopicWave(files){
 if(files.length!==W4_EXACT_SCOPE_FILES.size||
    new Set(files).size!==files.length||
    !files.every(p=>W4_EXACT_SCOPE_FILES.has(p)))return false;
 const manifest="prototypes/thpt/release-queue/W4_CD16_18_SOURCE_INTAKE_20261123.json";
 try{
  const m=JSON.parse(fs.readFileSync(manifest,"utf8"));
  if(m.wave!=="W4"||m.standard!=="SLM-THPT-QUALITY-ONE v3.2.0 Q01-Q18"||
     m.assessmentMode!=="PUBLIC_REPLAY_ONLY / CLIENT_SELF_CHECK_NO_MASTERY; independent TOPIC_READINESS not included"||
     Object.keys(m.topics||{}).sort().join(",")!=="16,17,18")return false;
  const total=Object.values(m.topics);
  if(total.reduce((n,t)=>n+t.outcomes,0)!==73||
     total.reduce((n,t)=>n+t.items,0)!==309||
     total.reduce((n,t)=>n+t.replay,0)!==28)return false;
  const js=fs.readFileSync("docs/assets/javascripts/thpt-topic-w4-golden-v1.js","utf8");
  if(!js.includes("PUBLIC_REPLAY_ONLY")||!js.includes('credentials:"omit"')||
     /localStorage|sessionStorage|setDoc\(|sendBeacon|WebSocket\(/.test(js))return false;
  for(const [n,sha] of Object.entries(W4_SOURCE_HEADS)){
    const t=m.topics[n];
    if(!t||t.sourceBlob!==sha||!/^[a-f0-9]{40}$/.test(t.q18ReceiptBlob)||
       !/^[a-f0-9]{40}$/.test(t.authorHead)||
       !Array.isArray(t.svg)||!t.svg.length)return false;
    for(const part of ["kien-thuc","luyen-tap","tu-kiem-tra"]){
      const page=fs.readFileSync("docs/thpt-preview/chuyen-de/cd"+n+"/"+part+".md","utf8");
      if(!page.includes("SOURCE_LEARNER_BLOB "+sha)||
         !page.includes("Q18_RECEIPT_BLOB "+t.q18ReceiptBlob)||
         !page.includes("thpt-topic-w4-golden-v1.js"))return false;
      if(part==="tu-kiem-tra"&&(!page.includes("PUBLIC_REPLAY_ONLY")||
         !page.includes("NO_MASTERY")))return false;
    }
    for(const name of t.svg)if(!fs.existsSync("docs/assets/images/thpt/"+name))return false;
  }
  return true;
 }catch{return false}
}

// One-time post-merge W3 workflow-quote repair: only the original signed
// W3 bundle, exact three-file recovery diff and a comment-only UI touch.
// Shared/SGK/THCS/runtime changes remain FULL, no generic path wildcard.
const W3_RECOVERY_FILES=new Set([
 ".github/workflows/deploy.yml",
 "scripts/test-thpt-release-impact.cjs",
 "docs/assets/javascripts/thpt-topic-w3-golden-v1.js"
]);
function isSignedW3Recovery(files){
 if(files.length!==W3_RECOVERY_FILES.size||
    new Set(files).size!==files.length||
    !files.every(x=>W3_RECOVERY_FILES.has(x)))return false;
 if(!isExactW3TopicWave([...W3_EXACT_SCOPE_FILES]))return false;
 const path="docs/assets/javascripts/thpt-topic-w3-golden-v1.js";
 if(!fs.existsSync(path))return false;
 const marker="/* W3_RELEASE_DEPLOY_RECOVERY_20261122: comment-only scoped asset touch; UI/math/source unchanged. */\n";
 const js=fs.readFileSync(path,"utf8");
 if(!js.startsWith(marker))return false;
 const original=Buffer.from(js.slice(marker.length));
 const crypto=require("node:crypto");
 const sha=crypto.createHash("sha1").update("blob "+original.length+"\0").update(original).digest("hex");
 if(sha!=="f673f2eceec558d89584e0b7f5991feb8613ac9b")return false;
 const manifest=JSON.parse(fs.readFileSync("prototypes/thpt/release-queue/W3_CD12_15_SOURCE_INTAKE_20261122.json","utf8"));
 return Object.entries(manifest.topics).every(([n,rec])=>
  ["kien-thuc","luyen-tap","tu-kiem-tra"].every(part=>{
   const page="docs/thpt-preview/chuyen-de/cd"+n+"/"+part+".md";
   if(!fs.existsSync(page))return false;
   const html=fs.readFileSync(page,"utf8");
   return html.includes(rec.sourceBlob)&&html.includes(rec.q18ReceiptBlob);
  }));
}

/* Full-page Math Lab 25: exactly five UX/QA paths and three deploy-guard paths.
 * Unknown/mixed/shared-runtime/assessment changes fall back to FULL. */
const MATHLAB_FULLPAGE_RELEASE_FILES=new Set([
 ".github/workflows/math-lab-25-release-intake-qa.yml",
 "docs/assets/javascripts/math-lab-library-v1.js",
 "docs/thpt-preview/math-lab/index.md",
 "scripts/test-math-lab-25-browser.py",
 "scripts/test-math-lab-25-release-intake.cjs",
 ".github/workflows/deploy.yml",
 ".github/workflows/thpt-deploy-scope-safety-qa.yml",
 "scripts/test-thpt-release-impact.cjs"
]);
function isExactMathLabFullPage(files){
 if(files.length!==MATHLAB_FULLPAGE_RELEASE_FILES.size ||
    new Set(files).size!==files.length ||
    !files.every(p=>MATHLAB_FULLPAGE_RELEASE_FILES.has(p)))return false;
 try{
  const page=fs.readFileSync("docs/thpt-preview/math-lab/index.md","utf8");
  const js=fs.readFileSync("docs/assets/javascripts/math-lab-library-v1.js","utf8");
  return (page.match(/data-ml-card\b/g)||[]).length===25 &&
    page.includes('href="../../assets/math-lab/models/SLM-TOP01-TRUTH-01.html"') &&
    page.includes('href="../../assets/math-lab/models/SLM-SGK-G11-B04-TRIGEQ.html"') &&
    js.includes("location.replace(expected.href)") &&
    js.includes("mountMathLabShortcut");
 }catch{return false}
}

/* Exact Math Lab postmerge recovery after V2 main-push HEAD_SHA
 * omission: only protected workflow, scope test, and invisible catalog
 * rebuild marker. Unknown/mixed/shared changes still require FULL. */
const MATHLAB_DEPLOY_RECOVERY_FILES=new Set([
 ".github/workflows/deploy.yml",
 "docs/thpt-preview/math-lab/index.md",
 "scripts/test-thpt-release-impact.cjs"
]);
function isMathLabDeployRecovery(files){
 if(files.length!==MATHLAB_DEPLOY_RECOVERY_FILES.size ||
    new Set(files).size!==files.length ||
    !files.every(p=>MATHLAB_DEPLOY_RECOVERY_FILES.has(p)))return false;
 try{
  const catalog=fs.readFileSync("docs/thpt-preview/math-lab/index.md","utf8");
  const workflow=fs.readFileSync(".github/workflows/deploy.yml","utf8");
  const required="      - name: Enforce V2 source/receipt SHA of any new READY packet even when no site deployment\n"+
    "        env:\n"+
    "          BASE_SHA: ${{ github.event.before }}\n"+
    "          HEAD_SHA: ${{ github.sha }}\n"+
    "        run: node scripts/test-thpt-handoff-gate-v2.cjs";
  return catalog.includes("MATHLAB_25_POSTMERGE_DEPLOY_RECOVERY_20261123") &&
    workflow.includes(required) &&
    isExactMathLabFullPage([...MATHLAB_FULLPAGE_RELEASE_FILES]);
 }catch{return false}
}

/* Owner P1 correction to earlier no-frame release: retain ALL authored page
 * guidance/back links at each of 25 contextual top-level model routes.
 * Only exact Math Lab viewer/catalog/hook/QA changes get dedicated 200-case
 * source-locked deploy; any extra/missing/shared path remains FULL. */
const MATHLAB_RESTORE_PAGE_FILES=new Set([
 "hooks/math_lab_full_page.py",
 "mkdocs.yml",
 "docs/thpt-preview/math-lab/index.md",
 "docs/assets/javascripts/math-lab-library-v1.js",
 "scripts/test-math-lab-25-release-intake.cjs",
 "scripts/test-math-lab-25-browser.py",
 ".github/workflows/math-lab-25-release-intake-qa.yml",
 "scripts/test-thpt-release-impact.cjs"
]);
function isMathLabRestorePage(files){
 if(files.length!==MATHLAB_RESTORE_PAGE_FILES.size ||
    new Set(files).size!==files.length ||
    !files.every(p=>MATHLAB_RESTORE_PAGE_FILES.has(p)))return false;
 try{
  const catalog=fs.readFileSync("docs/thpt-preview/math-lab/index.md","utf8");
  const hook=fs.readFileSync("hooks/math_lab_full_page.py","utf8");
  const cfg=fs.readFileSync("mkdocs.yml","utf8");
  const js=fs.readFileSync("docs/assets/javascripts/math-lab-library-v1.js","utf8");
  return (catalog.match(/data-ml-card\b/g)||[]).length===25 &&
    (catalog.match(/href="models\/slm-[a-z0-9-]+\/"/g)||[]).length===25 &&
    catalog.includes('href="models/slm-top01-truth-01/"') &&
    catalog.includes('href="models/slm-sgk-g11-b04-trigeq/"') &&
    cfg.includes("hooks/math_lab_full_page.py") &&
    hook.includes("def on_post_page(") &&
    hook.includes("Math Lab source SHA mismatch") &&
    hook.includes("data-ml-restored-full-page") &&
    hook.includes("#ml-restored-bottom") &&
    !js.includes("location.replace(expected.href)") &&
    js.includes("mountMathLabShortcut");
 }catch{return false}
}

/* 25-model Math Lab learner-visible exponent TYPOGRAPHY fix: only a
 * composed CĐ04 label, never model source blobs, assessment or Golden UI.
 * Require exact four-path patch and all existing 200 browser/source QA. */
const MATHLAB_EXPONENT_DISPLAY_FILES=new Set([
 "hooks/math_lab_full_page.py",
 "scripts/test-math-lab-25-browser.py",
 "scripts/test-math-lab-25-release-intake.cjs",
 "scripts/test-thpt-release-impact.cjs"
]);
function isMathLabExponentDisplay(files){
 if(files.length!==MATHLAB_EXPONENT_DISPLAY_FILES.size ||
    new Set(files).size!==files.length ||
    !files.every(p=>MATHLAB_EXPONENT_DISPLAY_FILES.has(p)))return false;
 try{
  const hook=fs.readFileSync("hooks/math_lab_full_page.py","utf8");
  const browser=fs.readFileSync("scripts/test-math-lab-25-browser.py","utf8");
  const intake=fs.readFileSync("scripts/test-math-lab-25-release-intake.cjs","utf8");
  return hook.includes('if slug == "slm-top04-explog-01":') &&
    hook.includes('bad = "Vẽ y=a^x và y=logₐ(x)"') &&
    hook.includes('good = "Vẽ y=aˣ và y=logₐ(x)"') &&
    hook.includes('model = model.replace(bad, good, 1)') &&
    browser.includes('"CĐ04 exponent visually not raised"') &&
    intake.includes('"CĐ04 composed student intro must raise exponent"');
 }catch{return false}
}

const G11_W1_RELEASE_FILES=new Set([".github/workflows/sgk-golden-first-paint-qa.yml","scripts/test-thpt-academic-presentation-browser.cjs","scripts/test-thpt-sgk-lesson-nav-p2-browser.cjs","scripts/test-sgk-golden-first-paint.cjs","hooks/sgk_golden_first_paint.py","docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md","docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md","docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md","docs/assets/images/thpt/G11_B02_UNIT_CIRCLE_AUTHORING_RESET_20261122.svg","docs/assets/images/thpt/G11_B04_COS_MINUS_HALF_AUTHORING_RESET_20261123.svg","docs/assets/images/thpt/G11_B04_SIN_HALF_AUTHORING_RESET_20261123.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-scoped-release-qa.yml","scripts/test-thpt-scoped-lesson-browser.cjs"]);
function isG11W1Release(files){
 if(files.length!==G11_W1_RELEASE_FILES.size||new Set(files).size!==files.length||!files.every(p=>G11_W1_RELEASE_FILES.has(p)))return false;
 try{return fs.readFileSync("scripts/test-thpt-scoped-deploy-proof.cjs","utf8").includes("SCOPED_G11_W1_SOURCE_PASS")&&fs.readFileSync(".github/workflows/thpt-scoped-release-qa.yml","utf8").includes("Verify #1039 W1 on exact integration HEAD");}catch{return false;}
}

const G11_W1_TAB4_HOTFIX_FILES=new Set(["hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs"]);
function isG11W1Tab4Hotfix(files){
 return files.length===G11_W1_TAB4_HOTFIX_FILES.size&&new Set(files).size===files.length&&files.every(p=>G11_W1_TAB4_HOTFIX_FILES.has(p));
}

const G11_W1_REVIEW_DELTA_FILES=new Set([".github/workflows/sgk-golden-first-paint-qa.yml","docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md","docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md","docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs"]);
function isG11W1ReviewDelta(files){
 return files.length===G11_W1_REVIEW_DELTA_FILES.size&&new Set(files).size===files.length&&files.every(p=>G11_W1_REVIEW_DELTA_FILES.has(p));
}

const G11_W2_LESSONS=["docs/thpt-preview/sgk/lop-11/chuong-ii/bai-5.md","docs/thpt-preview/sgk/lop-11/chuong-ii/bai-6.md","docs/thpt-preview/sgk/lop-11/chuong-ii/bai-7.md","docs/thpt-preview/sgk/lop-11/chuong-iii/bai-8.md","docs/thpt-preview/sgk/lop-11/chuong-iii/bai-9.md"];
const G11_W2_FILES=new Set(["docs/thpt-preview/sgk/lop-11/chuong-ii/bai-5.md","docs/thpt-preview/sgk/lop-11/chuong-ii/bai-6.md","docs/thpt-preview/sgk/lop-11/chuong-ii/bai-7.md","docs/thpt-preview/sgk/lop-11/chuong-iii/bai-8.md","docs/thpt-preview/sgk/lop-11/chuong-iii/bai-9.md","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-sgk-golden-first-paint.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG11W2(files){return files.length===G11_W2_FILES.size&&new Set(files).size===files.length&&files.every(p=>G11_W2_FILES.has(p));}

const G11_W3_LESSONS=["docs/thpt-preview/sgk/lop-11/chuong-iv/bai-10.md","docs/thpt-preview/sgk/lop-11/chuong-iv/bai-11.md","docs/thpt-preview/sgk/lop-11/chuong-iv/bai-12.md","docs/thpt-preview/sgk/lop-11/chuong-iv/bai-13.md","docs/thpt-preview/sgk/lop-11/chuong-iv/bai-14.md"];
const G11_W3_FILES=new Set(["docs/thpt-preview/sgk/lop-11/chuong-iv/bai-10.md","docs/thpt-preview/sgk/lop-11/chuong-iv/bai-11.md","docs/thpt-preview/sgk/lop-11/chuong-iv/bai-12.md","docs/thpt-preview/sgk/lop-11/chuong-iv/bai-13.md","docs/thpt-preview/sgk/lop-11/chuong-iv/bai-14.md","docs/assets/images/thpt/G11_B10_PLANE_MEMBERSHIP_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B10_QUADRILATERAL_PYRAMID_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B11_TWO_PLANES_PARALLEL_LINES_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B12_THREE_LINE_PLANE_POSITIONS_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B13_THALES_THREE_PLANES_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B14_PROJECTION_DEGENERACY_AUTHORING_20261123.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-sgk-golden-first-paint.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG11W3(files){return files.length===G11_W3_FILES.size&&new Set(files).size===files.length&&files.every(p=>G11_W3_FILES.has(p));}

const G11_W4_LESSONS=["docs/thpt-preview/sgk/lop-11/chuong-v/bai-15.md","docs/thpt-preview/sgk/lop-11/chuong-v/bai-16.md","docs/thpt-preview/sgk/lop-11/chuong-v/bai-17.md"];
const G11_W4_FILES=new Set(["docs/thpt-preview/sgk/lop-11/chuong-v/bai-15.md","docs/thpt-preview/sgk/lop-11/chuong-v/bai-16.md","docs/thpt-preview/sgk/lop-11/chuong-v/bai-17.md","docs/assets/images/thpt/G11_B15_GEOMETRIC_PARTIAL_SUMS_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B16_ONE_SIDED_JUMP_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B17_IVT_SIGN_CHANGE_AUTHORING_20261123.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-sgk-golden-first-paint.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG11W4(files){return files.length===G11_W4_FILES.size&&new Set(files).size===files.length&&files.every(p=>G11_W4_FILES.has(p));}

const G11_W5_LESSONS=["docs/thpt-preview/sgk/lop-11/chuong-vi/bai-18.md","docs/thpt-preview/sgk/lop-11/chuong-vi/bai-19.md","docs/thpt-preview/sgk/lop-11/chuong-vi/bai-20.md","docs/thpt-preview/sgk/lop-11/chuong-vi/bai-21.md"];
const G11_W5_FILES=new Set(["docs/thpt-preview/sgk/lop-11/chuong-vi/bai-18.md","docs/thpt-preview/sgk/lop-11/chuong-vi/bai-19.md","docs/thpt-preview/sgk/lop-11/chuong-vi/bai-20.md","docs/thpt-preview/sgk/lop-11/chuong-vi/bai-21.md","docs/assets/images/thpt/G11_B20_DECREASING_EXP_LOG_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B21_EXP_LOG_THRESHOLD_AUTHORING_20261123.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-sgk-golden-first-paint.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG11W5(files){return files.length===G11_W5_FILES.size&&new Set(files).size===files.length&&files.every(p=>G11_W5_FILES.has(p));}

const G12_MATH_HOTFIX_LESSONS=["docs/thpt-preview/sgk/lop-12/chuong-ii/bai-7.md","docs/thpt-preview/sgk/lop-12/chuong-ii/bai-8.md","docs/thpt-preview/sgk/lop-12/chuong-iii/bai-9.md","docs/thpt-preview/sgk/lop-12/chuong-iii/bai-10.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-11.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-12.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-13.md"];
const G12_MATH_HOTFIX_FILES=new Set(["docs/thpt-preview/sgk/lop-12/chuong-ii/bai-7.md","docs/thpt-preview/sgk/lop-12/chuong-ii/bai-8.md","docs/thpt-preview/sgk/lop-12/chuong-iii/bai-9.md","docs/thpt-preview/sgk/lop-12/chuong-iii/bai-10.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-11.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-12.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-13.md","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-sgk-golden-first-paint.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG12MathHotfix(files){return files.length===G12_MATH_HOTFIX_FILES.size&&new Set(files).size===files.length&&files.every(p=>G12_MATH_HOTFIX_FILES.has(p));}
const G12_W13_LESSONS=["docs/thpt-preview/sgk/lop-12/chuong-vi/bai-18.md","docs/thpt-preview/sgk/lop-12/chuong-vi/bai-19.md"];
const G12_W13_FILES=new Set(["docs/thpt-preview/sgk/lop-12/chuong-vi/bai-18.md","docs/thpt-preview/sgk/lop-12/chuong-vi/bai-19.md","docs/assets/images/thpt/G12_B18_TREE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B19_TREE_AUTHORING_20261124.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-sgk-golden-first-paint.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG12W13(files){return files.length===G12_W13_FILES.size&&new Set(files).size===files.length&&files.every(p=>G12_W13_FILES.has(p));}
const G12_W12_LESSONS=["docs/thpt-preview/sgk/lop-12/chuong-v/bai-14.md","docs/thpt-preview/sgk/lop-12/chuong-v/bai-15.md","docs/thpt-preview/sgk/lop-12/chuong-v/bai-16.md","docs/thpt-preview/sgk/lop-12/chuong-v/bai-17.md"];
const G12_W12_FILES=new Set(["docs/thpt-preview/sgk/lop-12/chuong-v/bai-14.md","docs/thpt-preview/sgk/lop-12/chuong-v/bai-15.md","docs/thpt-preview/sgk/lop-12/chuong-v/bai-16.md","docs/thpt-preview/sgk/lop-12/chuong-v/bai-17.md","docs/assets/images/thpt/G12_B14_FIG01_NORMAL_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B14_FIG02_DISTANCE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B15_FIG01_PARAMETER_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B15_FIG02_SKEW_PERP_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B16_FIG01_LINE_ANGLE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B16_FIG02_LINE_PLANE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B16_FIG03_PLANE_ANGLE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B17_SECTION_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B17_GREAT_CIRCLE_AUTHORING_20261124.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-sgk-golden-first-paint.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG12W12(files){return files.length===G12_W12_FILES.size&&new Set(files).size===files.length&&files.every(p=>G12_W12_FILES.has(p));}
const G12_W11_LESSONS=["docs/thpt-preview/sgk/lop-12/chuong-iv/bai-11.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-12.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-13.md"];
const G12_W11_FILES=new Set(["docs/thpt-preview/sgk/lop-12/chuong-iv/bai-11.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-12.md","docs/thpt-preview/sgk/lop-12/chuong-iv/bai-13.md","docs/assets/images/thpt/G12_B11_FIG01_FAMILY_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B12_FIG01_AREA_DERIVATIVE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B12_FIG02_SIGNED_AREA_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B13_FIG01_TWO_CURVES_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B13_FIG02_PYRAMID_SECTION_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B13_FIG03_REVOLUTION_AUTHORING_20261124.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-sgk-golden-first-paint.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG12W11(files){return files.length===G12_W11_FILES.size&&new Set(files).size===files.length&&files.every(p=>G12_W11_FILES.has(p));}
const G12_W10_LESSONS=["docs/thpt-preview/sgk/lop-12/chuong-iii/bai-9.md","docs/thpt-preview/sgk/lop-12/chuong-iii/bai-10.md"];
const G12_W10_FILES=new Set(["docs/thpt-preview/sgk/lop-12/chuong-iii/bai-9.md","docs/thpt-preview/sgk/lop-12/chuong-iii/bai-10.md","docs/assets/images/thpt/FIG-G12-CHIII-B09-QUARTILES-R00.svg","docs/assets/images/thpt/FIG-G12-CHIII-B09-RANGE-IQR-R00.svg","docs/assets/images/thpt/FIG-G12-CHIII-B10-SPREAD-R00.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-sgk-golden-first-paint.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG12W10(files){return files.length===G12_W10_FILES.size&&new Set(files).size===files.length&&files.every(p=>G12_W10_FILES.has(p));}
const G12_W9_LESSONS=["docs/thpt-preview/sgk/lop-12/chuong-ii/bai-6.md","docs/thpt-preview/sgk/lop-12/chuong-ii/bai-7.md","docs/thpt-preview/sgk/lop-12/chuong-ii/bai-8.md"];
const G12_W9_FILES=new Set(["docs/thpt-preview/sgk/lop-12/chuong-ii/bai-6.md","docs/thpt-preview/sgk/lop-12/chuong-ii/bai-7.md","docs/thpt-preview/sgk/lop-12/chuong-ii/bai-8.md","docs/assets/images/thpt/G12_B06_FIG02_TETRA_CENTROID_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B06_FIG03_VECTOR_ANGLE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B07_FIG02_DISPLACEMENT_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B08_FIG02_PYRAMID_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B08_FIG03_ROOF_AUTHORING_20261124.svg","docs/assets/images/thpt/FIG-G12-CHII-B07-R00.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-sgk-golden-first-paint.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG12W9(files){return files.length===G12_W9_FILES.size&&new Set(files).size===files.length&&files.every(p=>G12_W9_FILES.has(p));}
const G12_W8_LESSONS=["docs/thpt-preview/sgk/lop-12/chuong-i/bai-1.md","docs/thpt-preview/sgk/lop-12/chuong-i/bai-2.md","docs/thpt-preview/sgk/lop-12/chuong-i/bai-3.md","docs/thpt-preview/sgk/lop-12/chuong-i/bai-4.md","docs/thpt-preview/sgk/lop-12/chuong-i/bai-5.md"];
const G12_W8_FILES=new Set(["docs/thpt-preview/sgk/lop-12/chuong-i/bai-1.md","docs/thpt-preview/sgk/lop-12/chuong-i/bai-2.md","docs/thpt-preview/sgk/lop-12/chuong-i/bai-3.md","docs/thpt-preview/sgk/lop-12/chuong-i/bai-4.md","docs/thpt-preview/sgk/lop-12/chuong-i/bai-5.md","docs/assets/images/thpt/G12_B01_FIG02_READ_DERIVATIVE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B03_FIG02_OBLIQUE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B04_FIG03_QUADRATIC_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B04_FIG04_CUBIC_MONOTONE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B04_FIG05_OBLIQUE_EXTREMA_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B04_FIG06_OBLIQUE_MONOTONE_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B04_FIG07_CHECK_QUADRATIC_20261124.svg","docs/assets/images/thpt/G12_B04_FIG08_CHECK_CUBIC_20261124.svg","docs/assets/images/thpt/G12_B04_FIG09_CHECK_RATIONAL_20261124.svg","docs/assets/images/thpt/G12_B04_FIG10_CHECK_OBLIQUE_20261124.svg","docs/assets/images/thpt/G12_B05_FIG02_BOX_NET_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B05_FIG03_TRAVEL_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B05_FIG04_POLLUTION_COST_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B05_FIG05_PROFIT_AUTHORING_20261124.svg","docs/assets/images/thpt/G12_B02_FIG01_GLOBAL_MIN_MAX_CLOSED_INTERVAL_R00.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-sgk-golden-first-paint.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG12W8(files){return files.length===G12_W8_FILES.size&&new Set(files).size===files.length&&files.every(p=>G12_W8_FILES.has(p));}
const G11_W7_LESSONS=["docs/thpt-preview/sgk/lop-11/chuong-viii/bai-28.md","docs/thpt-preview/sgk/lop-11/chuong-viii/bai-29.md","docs/thpt-preview/sgk/lop-11/chuong-viii/bai-30.md","docs/thpt-preview/sgk/lop-11/chuong-ix/bai-31.md","docs/thpt-preview/sgk/lop-11/chuong-ix/bai-32.md","docs/thpt-preview/sgk/lop-11/chuong-ix/bai-33.md"];
const G11_W7_FILES=new Set(["docs/thpt-preview/sgk/lop-11/chuong-viii/bai-28.md","docs/thpt-preview/sgk/lop-11/chuong-viii/bai-29.md","docs/thpt-preview/sgk/lop-11/chuong-viii/bai-30.md","docs/thpt-preview/sgk/lop-11/chuong-ix/bai-31.md","docs/thpt-preview/sgk/lop-11/chuong-ix/bai-32.md","docs/thpt-preview/sgk/lop-11/chuong-ix/bai-33.md","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-sgk-golden-first-paint.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG11W7(files){return files.length===G11_W7_FILES.size&&new Set(files).size===files.length&&files.every(p=>G11_W7_FILES.has(p));}
const G11_W6_LESSONS=["docs/thpt-preview/sgk/lop-11/chuong-vii/bai-22.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-23.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-24.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-25.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-26.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-27.md"];
const G11_W6_FILES=new Set(["docs/thpt-preview/sgk/lop-11/chuong-vii/bai-22.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-23.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-24.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-25.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-26.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-27.md","docs/assets/images/thpt/G11_B22_KHEOPS_ANGLE_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B22_SKEW_PERP_RECTANGULAR_BOX_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B23_PARALLEL_PLANES_NORMAL_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B23_PERPENDICULAR_BISECTOR_PLANE_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B24_SABC_PROJECTION_EXAMPLE_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B24_THREE_PERPENDICULAR_LINES_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B25_CUBE_EQUILATERAL_DIAGONALS_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B25_DIHEDRAL_CHAIR_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B25_PERPENDICULAR_PLANES_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B25_REGULAR_PYRAMID_FRUSTUM_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B25_RHOMBUS_PYRAMID_DIHEDRAL_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B25_SPECIAL_PRISMS_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B26_PARALLEL_DISTANCES_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B26_PYRAMID_HEIGHT_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B26_RHOMBUS_PRISM_DISTANCES_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B26_RIGHT_TRIANGULAR_PRISM_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B26_SABC_COMMON_PERPENDICULAR_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B26_SKEW_COMMON_PERPENDICULAR_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B26_SLOPE_CLEARANCE_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B26_SQUARE_PYRAMID_SKEW_DISTANCE_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B27_FRUSTUM_BASKET_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B27_FRUSTUM_SIMILARITY_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B27_PARALLELEPIPED_OBLIQUE_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B27_PRISM_INCLINED_HEIGHT_AUTHORING_20261123.svg","docs/assets/images/thpt/G11_B27_TETRAHEDRON_ORTHOGONAL_AUTHORING_20261123.svg","prototypes/thpt/release-handoffs/SGK_11_12_KNOWLEDGE_UPGRADE_HANDOFF_1039.md","hooks/sgk_golden_first_paint.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-sgk-golden-first-paint.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
function isG11W6(files){return files.length===G11_W6_FILES.size&&new Set(files).size===files.length&&files.every(p=>G11_W6_FILES.has(p));}

const TOPIC_RW1_FILES=new Set(["scripts/test-thpt-topic01-release-intake.cjs","docs/assets/javascripts/math-details-v1.js","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","docs/assets/javascripts/thpt-topic-w1-golden-v1.js","docs/assets/javascripts/thpt-topic-w2-golden-v1.js","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml"]);
function isExactTopicRW1(files){
 if(files.length!==TOPIC_RW1_FILES.size||new Set(files).size!==files.length||!files.every(f=>TOPIC_RW1_FILES.has(f)))return false;
 try{
  const js=fs.readFileSync("docs/assets/javascripts/math-details-v1.js","utf8");
  const qa=fs.readFileSync("scripts/test-thpt-topic-rw1-math-browser.py","utf8");
  const adapter=fs.readFileSync("docs/assets/javascripts/thpt-topic-w2-golden-v1.js","utf8");
  return js.includes("SLMTopicRW1Math")&&js.includes("cd0[1-8]")&&adapter.includes('part==="kien-thuc"&&["06","07","08"].includes(topic)')&&qa.includes("RW1_SCOPE_HOLD")&&qa.includes("formula parity")&&qa.includes("126*6");
 }catch{return false}
}
// #1055 R-W2 only: exact technical path set. The dedicated PR and
// production gates verify actual base-to-head diff, immutable canonical
// sources, byte-identical SGK/THCS renderer prefix and both browser waves.
const SHARED_KNOWLEDGE_MATH_FILES=new Set([".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml","docs/assets/javascripts/math-details-v1.js","docs/assets/javascripts/thpt-topic-w2-golden-v1.js","docs/assets/javascripts/thpt-topic-w3-golden-v1.js","docs/assets/javascripts/thpt-topic-w4-golden-v1.js","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-topic-knowledge-tabs-v3.cjs","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-topic-w2-golden-browser.py","scripts/test-thpt-topic-w3-golden-browser.py","scripts/test-thpt-topic-w4-golden-browser.py","docs/assets/javascripts/thpt-topic-w5-golden-v1.js","scripts/test-thpt-topic-w5-golden-browser.py"]);
function isExactSharedKnowledgeMath(files){
 if(files.length!==SHARED_KNOWLEDGE_MATH_FILES.size||new Set(files).size!==files.length||!files.every(f=>SHARED_KNOWLEDGE_MATH_FILES.has(f)))return false;
 try{
  const helper=fs.readFileSync("docs/assets/javascripts/math-details-v1.js","utf8");
  const qa=fs.readFileSync("scripts/test-thpt-topic-rw1-math-browser.py","utf8");
  const deploy=fs.readFileSync(".github/workflows/deploy.yml","utf8");
  return helper.includes("window.SLMTHPTKnowledgeMath=shared;")&&
    qa.includes("SHARED_MATH_SCOPE_HOLD")&&qa.includes("markdown_inventory(topic)")&&qa.includes("RW2_SIZES")&&
    deploy.includes("deploy-scoped-topic-shared-math:")&&deploy.includes("--shared-candidate-scope")&&deploy.includes("test-thpt-topic-rw1-math-browser.py --rw2")&&deploy.includes("test-thpt-topic-rw1-math-browser.py --tail")&&deploy.includes("scripts/test-thpt-topic-w5-golden-browser.py");
 }catch{return false}
}
// One-time recovery of failed #1110 deploy; no runtime or learner changes.
// Only the exact failed main SHA and these four QA/workflow files qualify.
const SHARED_DEPLOY_RECOVERY_BASE="f9a4b0caef4f860a17d956c0c4d7600dc511c3d2";
const SHARED_DEPLOY_RECOVERY_FILES=new Set(["scripts/test-thpt-release-impact.cjs",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml"]);
const SHARED_APPROVED_HEAD="90cfffe5f3adb09eaf347ac9436c6f9e6d4b8ecd";
function proveSharedDeployRecovery(){
 const cp=require("node:child_process");
 const git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}).trim();
 assert.equal(process.env.BASE_SHA,SHARED_DEPLOY_RECOVERY_BASE,"Recovery base must be exact approved merged SHA");
 assert.equal(git("rev-parse",SHARED_APPROVED_HEAD+"^{tree}"),git("rev-parse",SHARED_DEPLOY_RECOVERY_BASE+"^{tree}"),"Approved PR and merged tree differ");
 const files=git("diff","--no-renames","--name-only",SHARED_APPROVED_HEAD,"HEAD").split("\n").filter(Boolean);
 assert(isExactSharedDeployRecovery(files,process.env.BASE_SHA),"Recovery contains non-QA changes or unexpected files");
 console.log("PASS #1110 exact snapshot preserved: only four QA/workflow paths changed; renderer, content, build inputs and prior browser test code byte-identical");
}
function isExactSharedDeployRecovery(files,base){
 return base===SHARED_DEPLOY_RECOVERY_BASE&&
  files.length===SHARED_DEPLOY_RECOVERY_FILES.size&&new Set(files).size===files.length&&
  files.every(f=>SHARED_DEPLOY_RECOVERY_FILES.has(f))&&
  isExactSharedKnowledgeMath([...SHARED_KNOWLEDGE_MATH_FILES])&&
  fs.readFileSync(".github/workflows/deploy.yml","utf8").includes("OWNER_1110_DEPLOY_RECOVERY_EXACT");
}
const RW3_TAB_FILES=new Set(["docs/assets/javascripts/thpt-topic-w4-golden-v1.js","docs/assets/javascripts/thpt-topic-w5-golden-v1.js","scripts/test-thpt-topic-w4-golden-browser.py","scripts/test-thpt-topic-w5-golden-browser.py","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-topic-w4-golden-release-qa.yml",".github/workflows/thpt-topic-w5-golden-release-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml"]);
function isExactRW3Tabs(files){
 return files.length===RW3_TAB_FILES.size&&new Set(files).size===files.length&&files.every(f=>RW3_TAB_FILES.has(f))&&fs.readFileSync("scripts/test-thpt-topic-rw1-math-browser.py","utf8").includes("RW3_TAB_SCOPE_HOLD");
}
function proveRW3Tabs(){
 const cp=require("node:child_process"), git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"});
 const base=process.env.BASE_SHA;
 assert.equal(base,"0a4a1aa82961e4136a3aa5b0fb783e5b9c3e303a","R-W3 base must be the published snapshot");
 assert(isExactRW3Tabs(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"R-W3 exact scope HOLD");
 let changes=0;
 for(const wave of [4,5]){
  const p="docs/assets/javascripts/thpt-topic-w"+wave+"-golden-v1.js";
  const split=s=>{const m=s.match(/const topicTabNames=(\{[\s\S]*?\n\});/);assert(m,"Missing alias map");return {rest:s.replace(m[0],"ALIAS_DATA"),data:JSON.parse(m[1])};};
  const old=split(git("show",base+":"+p)),now=split(fs.readFileSync(p,"utf8"));
  assert.equal(now.rest,old.rest,"Non-alias JS changed");
  assert.deepEqual(Object.keys(now.data),Object.keys(old.data));
  for(const key of Object.keys(old.data)){
   if(key==="16")assert.deepEqual(now.data[key],old.data[key],"CĐ16 changed");
   const flatten=x=>[...x.modules,...x.subs.flat()];
   const a=flatten(old.data[key]),b=flatten(now.data[key]);
   assert.deepEqual(now.data[key].subs.map(x=>x.length),old.data[key].subs.map(x=>x.length));
   assert.equal(a.length,b.length);
   assert(a.every((v,i)=>v.match(/^\d+(?:\.\d+)?\./)?.[0]===b[i].match(/^\d+(?:\.\d+)?\./)?.[0]),"Tab number/order changed");
   changes+=a.filter((v,i)=>v!==b[i]).length;
  }
 }
 assert.equal(changes,69,"Unexpected alias count");
 console.log("PASS R-W3 69 labels only, all renderer logic, content and protected assessment unchanged");
}
// One-time recovery: #1120 merged, no main-push run and gh-pages still at CĐ01.
const W1_RECOVERY_BASE="8b3ea2e2500f00578a2f9072d08916c545c72f6c";
const W1_RECOVERY_APPROVED="81501e03a0f392812ea84daca7b8249e681a9815";
const W1_RECOVERY_FILES=new Set(["scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/deploy.yml"]);
function isExactW1Recovery(files,base){
 return base===W1_RECOVERY_BASE&&files.length===W1_RECOVERY_FILES.size&&new Set(files).size===files.length&&files.every(p=>W1_RECOVERY_FILES.has(p))&&isExactTopicW1Refresh([...TOPIC_W1_REFRESH_FILES]);
}
function proveW1Recovery(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}).trim();
 assert.equal(process.env.BASE_SHA,W1_RECOVERY_BASE,"Exact merged W1 snapshot required");
 assert.equal(git("rev-parse",W1_RECOVERY_APPROVED+"^{tree}"),git("rev-parse",W1_RECOVERY_BASE+"^{tree}"),"Approved W1 and merged tree differ");
 assert(isExactW1Recovery(git("diff","--no-renames","--name-only",W1_RECOVERY_APPROVED,"HEAD").split("\n").filter(Boolean),process.env.BASE_SHA),"Recovery includes changes outside exact four QA files");
 console.log("PASS W1 unchanged approved tree; only exact four deploy/QA files changed");
}



const W5_REFRESH_FILES=new Set([".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-topic-w5-golden-release-qa.yml",".github/workflows/thpt-topic-w5-source-intake-qa.yml","docs/assets/images/thpt/Temp_STATISTICS_HISTOGRAM_DENSITY_WORK_20261126.svg","docs/assets/javascripts/math-details-v1.js","docs/assets/javascripts/thpt-topic-w5-golden-v1.js","docs/thpt-preview/chuyen-de/cd19/kien-thuc.md","docs/thpt-preview/chuyen-de/cd19/luyen-tap.md","docs/thpt-preview/chuyen-de/cd19/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd20/kien-thuc.md","docs/thpt-preview/chuyen-de/cd20/luyen-tap.md","docs/thpt-preview/chuyen-de/cd20/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd21/kien-thuc.md","docs/thpt-preview/chuyen-de/cd21/luyen-tap.md","docs/thpt-preview/chuyen-de/cd21/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd22/kien-thuc.md","docs/thpt-preview/chuyen-de/cd22/luyen-tap.md","docs/thpt-preview/chuyen-de/cd22/tu-kiem-tra.md","prototypes/thpt/release-queue/W5_CD19_22_SOURCE_INTAKE_20261123.json","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-topic-w5-golden-browser.py","scripts/test-thpt-topic-w5-source-intake.py","scripts/test-thpt-topic-w5-source-locked.py"]);
const W5_REFRESH_BLOBS={"docs/assets/images/thpt/Temp_STATISTICS_HISTOGRAM_DENSITY_WORK_20261126.svg":"a1d78f19563e02942d7c348026efe234146dbb79","docs/assets/javascripts/thpt-topic-w5-golden-v1.js":"994bbc46570663c46c6628801215ed269f2ba54a","docs/thpt-preview/chuyen-de/cd19/kien-thuc.md":"7907480c9321edbae7456a7c81df21748548cc67","docs/thpt-preview/chuyen-de/cd19/luyen-tap.md":"0855b79add3d429a7b12d7af03834c59752561d9","docs/thpt-preview/chuyen-de/cd19/tu-kiem-tra.md":"c641cf021fe8a91dc63a399cbfe64d78dfa2a09a","docs/thpt-preview/chuyen-de/cd20/kien-thuc.md":"025f17ff6479f7d64f826c80d6611c236a2c296e","docs/thpt-preview/chuyen-de/cd20/luyen-tap.md":"8ee2b9add36def644a5c28acd40d8555eea60b9d","docs/thpt-preview/chuyen-de/cd20/tu-kiem-tra.md":"2488f0502a40b8df55ce99a7acadf26865cde8f4","docs/thpt-preview/chuyen-de/cd21/kien-thuc.md":"8394601535835a4e515c9b4637cfed0dfe1af958","docs/thpt-preview/chuyen-de/cd21/luyen-tap.md":"e910d6d4fc08863f5b4eb6b3a6220710acf36345","docs/thpt-preview/chuyen-de/cd21/tu-kiem-tra.md":"cb87ad97971b937b8f8e737d6f1816d31a22f1c2","docs/thpt-preview/chuyen-de/cd22/kien-thuc.md":"cee9ace40f84deb2b4f3f28266a255bed68421ac","docs/thpt-preview/chuyen-de/cd22/luyen-tap.md":"3bfc030418552b1a8cc10a9207590e2aff784eee","docs/thpt-preview/chuyen-de/cd22/tu-kiem-tra.md":"e5081b6e3c9aa6333a7c079eefdf9aff8f2b3970","prototypes/thpt/release-queue/W5_CD19_22_SOURCE_INTAKE_20261123.json":"c61fefda5c934aa3dc38989f9f4672bf4fae8a90","scripts/test-thpt-topic-w5-golden-browser.py":"0ea4852765cad883733b847192d9030e72113328","scripts/test-thpt-topic-w5-source-intake.py":"2c169e40674e34925c7f59bc56d692cc3c029e7b","scripts/test-thpt-topic-w5-source-locked.py":"8c67957aee840fa5108dc005d93981d85ff27568","docs/assets/javascripts/math-details-v1.js":"9fdd31a0d15acd50fe0ed430001e5103c7df143d",".github/workflows/deploy.yml":"052a2121ddfd4b389d5d387d15b6a2e6ea89443d",".github/workflows/thpt-deploy-scope-safety-qa.yml":"b78182655b5360a085891a5a34dc98d7bc57b2c3",".github/workflows/thpt-topic-rw1-math-qa.yml":"b8e0e6997ff879ef3f37f8a5f7c7571a18028d00",".github/workflows/thpt-topic-w5-golden-release-qa.yml":"493acbf9a25a22d6b7977dc34d2fcad0425237eb",".github/workflows/thpt-topic-w5-source-intake-qa.yml":"abf321bfb614e89c5d7bed2ab19c6e5bd775c55f"};
function isExactW5Refresh(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===W5_REFRESH_FILES.size&&new Set(files).size===files.length&&files.every(f=>W5_REFRESH_FILES.has(f))&&Object.entries(W5_REFRESH_BLOBS).every(([p,sha])=>blob(p)===sha);
}
function proveW5Refresh(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert(base&&/^[0-9a-f]{40}$/.test(base),"W5 requires actual base SHA");
 assert.equal(git("rev-parse",base+"^{tree}").trim(),"aa862c09fd26b4988f20c216eba8e29da18c2b65","W5 base must have exact W4 tree; reconcile if changed");
 assert(isExactW5Refresh(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"W5 exact scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js",before=git("show",base+":"+helper),now=fs.readFileSync(helper,"utf8");
 assert(now.includes("cd(?:0[1-9]|1[0-9]|2[0-2])\\/(?:luyen-tap|tu-kiem-tra)")&&now.replace("cd(?:0[1-9]|1[0-9]|2[0-2])\\/(?:luyen-tap|tu-kiem-tra)","cd(?:0[1-9]|1[0-8])\\/(?:luyen-tap|tu-kiem-tra)")===before,"Unrelated shared math behavior changed");
 for(const p of [helper,"docs/assets/javascripts/thpt-topic-w5-golden-v1.js"])cp.execFileSync("node",["--check",p],{stdio:"inherit"});
 console.log("PASS exact W5 signed projections; W4 tree preserved");
}

const W4_REFRESH_FILES=new Set([".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-topic-w4-golden-release-qa.yml",".github/workflows/thpt-topic-w5-golden-release-qa.yml","docs/assets/data/thpt-g12-chii-b06-b08-public-r00.json","docs/assets/data/thpt-g12-chv-b14-b17-public-r01.json","docs/assets/javascripts/math-details-v1.js","docs/assets/javascripts/thpt-topic-w4-golden-v1.js","docs/thpt-preview/chuyen-de/cd16/kien-thuc.md","docs/thpt-preview/chuyen-de/cd16/luyen-tap.md","docs/thpt-preview/chuyen-de/cd16/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd17/kien-thuc.md","docs/thpt-preview/chuyen-de/cd17/luyen-tap.md","docs/thpt-preview/chuyen-de/cd17/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd18/kien-thuc.md","docs/thpt-preview/chuyen-de/cd18/luyen-tap.md","docs/thpt-preview/chuyen-de/cd18/tu-kiem-tra.md","prototypes/thpt/release-queue/W4_CD16_18_SOURCE_INTAKE_20261123.json","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-topic-w4-golden-browser.py","scripts/test-thpt-topic-w4-shared-owner-delta.py","scripts/test-thpt-topic-w4-source-locked.py"]);
const W4_REFRESH_BLOBS={"docs/assets/javascripts/thpt-topic-w4-golden-v1.js":"92a851f36f457356ed7266c9d23578a4a4d0d7dc","docs/thpt-preview/chuyen-de/cd16/kien-thuc.md":"543ecfabcf425fc7d8f476eca4f06134bba8fec8","docs/thpt-preview/chuyen-de/cd16/luyen-tap.md":"e474b4fb5ef7f6d4cd3347a2c2175001c8beaf15","docs/thpt-preview/chuyen-de/cd16/tu-kiem-tra.md":"0f0403f23eca705b907e205733786706a94c5a3c","docs/thpt-preview/chuyen-de/cd17/kien-thuc.md":"51cd07a5903f338732822b4d67082709efee04bf","docs/thpt-preview/chuyen-de/cd17/luyen-tap.md":"152f74ee481d5c9bbe23a168bb57f03a73be892c","docs/thpt-preview/chuyen-de/cd17/tu-kiem-tra.md":"f1ad9835cb203c07718ce4cc37e7adb76fd219d3","docs/thpt-preview/chuyen-de/cd18/kien-thuc.md":"a53ea677c5a69118e6965cc68a68162b3dc4166b","docs/thpt-preview/chuyen-de/cd18/luyen-tap.md":"09175d2fd967205e4498e886a0bf422d1aac8449","docs/thpt-preview/chuyen-de/cd18/tu-kiem-tra.md":"0923b36a797d53e51e2fa2a6e603557307a4e7e5","scripts/test-thpt-topic-w4-source-locked.py":"99a26f7009b57dd8ccc11a059bbe8d8728fc7caa","scripts/test-thpt-topic-w4-golden-browser.py":"91d96ce344f4c56b63f7597801ad86f89cd85d4e","docs/assets/data/thpt-g12-chii-b06-b08-public-r00.json":"7291de1c6afd270dc5b3da3c01d8b9c660b00e85","docs/assets/data/thpt-g12-chv-b14-b17-public-r01.json":"0570aed17f04537aa5c1047c56d3bf18b91a25dd","docs/assets/javascripts/math-details-v1.js":"0a817a09fb9111a0d6f45fa340caeeede28f9687","prototypes/thpt/release-queue/W4_CD16_18_SOURCE_INTAKE_20261123.json":"63488123ec85341b4c232a0897932763f596fd3e","scripts/test-thpt-topic-w4-shared-owner-delta.py":"be77a01fa8d7d1ae0a5f9d96e3979e6aa6731ce0",".github/workflows/deploy.yml":"266e857d3ff431c7a82046fc361ef3b8b5991b8d",".github/workflows/thpt-deploy-scope-safety-qa.yml":"d5f523aca3d49234a8c60927e33abb4dc2c9bb34",".github/workflows/thpt-topic-rw1-math-qa.yml":"738cacf0f7a48e56a08350b36689ffca8f8a3c02",".github/workflows/thpt-topic-w4-golden-release-qa.yml":"e9019fef20459693444266276e217391eb1ea7a2",".github/workflows/thpt-topic-w5-golden-release-qa.yml":"fdfd8f3256ab6cdb4e75015b43451c93c45718b2"};
function isExactW4Refresh(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===W4_REFRESH_FILES.size&&new Set(files).size===files.length&&files.every(f=>W4_REFRESH_FILES.has(f))&&Object.entries(W4_REFRESH_BLOBS).every(([p,sha])=>blob(p)===sha);
}
function proveW4Refresh(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert(base&&/^[0-9a-f]{40}$/.test(base),"W4 requires actual base SHA");
 assert.equal(git("rev-parse",base+"^{tree}").trim(),"854ca224634dbfe394f6637c45ef0d2e8a4c79e3","W4 base must have exact W3b candidate tree; reconcile after merge if changed");
 assert(isExactW4Refresh(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"W4 exact scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js",before=git("show",base+":"+helper),now=fs.readFileSync(helper,"utf8");
 assert(now.includes("cd(?:0[1-9]|1[0-8])\\/(?:luyen-tap|tu-kiem-tra)")&&now.replace("cd(?:0[1-9]|1[0-8])\\/(?:luyen-tap|tu-kiem-tra)","cd(?:0[1-9]|1[0-5])\\/(?:luyen-tap|tu-kiem-tra)")===before,"Unrelated shared math behavior changed");
 for(const p of [helper,"docs/assets/javascripts/thpt-topic-w4-golden-v1.js"])cp.execFileSync("node",["--check",p],{stdio:"inherit"});
 console.log("PASS exact W4 signed projections + two owner-approved public SGK deltas; W3b preserved");
}

const W3B_REFRESH_FILES=new Set([".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-topic-w3-golden-release-qa.yml","docs/assets/javascripts/math-details-v1.js","docs/assets/javascripts/thpt-topic-w3-golden-v1.js","docs/thpt-preview/chuyen-de/cd15/kien-thuc.md","docs/thpt-preview/chuyen-de/cd15/luyen-tap.md","docs/thpt-preview/chuyen-de/cd15/tu-kiem-tra.md","prototypes/thpt/release-queue/W3_CD12_15_SOURCE_INTAKE_20261122.json","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-topic-w3-golden-browser.py","scripts/test-thpt-topic-w3-source-locked.py"]);
const W3B_REFRESH_BLOBS={"docs/thpt-preview/chuyen-de/cd15/kien-thuc.md":"421e83b1229e4b2a5fc5a0193a864956da277273","docs/thpt-preview/chuyen-de/cd15/luyen-tap.md":"1cf97880db7acbab45da1ed71fbd1baaeb40c57e","docs/thpt-preview/chuyen-de/cd15/tu-kiem-tra.md":"692a495977ddcc2d450ab7ddd514a64b3b510751","docs/assets/javascripts/thpt-topic-w3-golden-v1.js":"6b437fbf873704d2a39534d1ae16815b5e6e8414","scripts/test-thpt-topic-w3-source-locked.py":"0da3153bac79971ac22d27f8198f2cc671d281d4","scripts/test-thpt-topic-rw1-math-browser.py":"1f6cda997d0142f505ab2dfcb82b84ac7e17623a","scripts/test-thpt-topic-w3-golden-browser.py":"bc06b9f0013006a97388675cc25688b534b4ae43","docs/assets/javascripts/math-details-v1.js":"8026a1042d086d1f3bf33d272b47dc1cac8d8c33","prototypes/thpt/release-queue/W3_CD12_15_SOURCE_INTAKE_20261122.json":"0c6692dc125c8cf536216a447362e898b3cbe0cc",".github/workflows/deploy.yml":"a42ac809706fecad42d95d43055ac8a11c5a2fbd",".github/workflows/thpt-deploy-scope-safety-qa.yml":"c10fec855d2e4dae5d23a05ce26034206e056684",".github/workflows/thpt-topic-rw1-math-qa.yml":"6501b3b352186ff99abfb0ba8eabe1ca7e183fda",".github/workflows/thpt-topic-w3-golden-release-qa.yml":"f4d766f98c583871c364c50667975ba93f393210"};
function isExactW3bRefresh(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===W3B_REFRESH_FILES.size&&new Set(files).size===files.length&&files.every(f=>W3B_REFRESH_FILES.has(f))&&Object.entries(W3B_REFRESH_BLOBS).every(([p,sha])=>blob(p)===sha);
}
function proveW3bRefresh(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert(base&&/^[0-9a-f]{40}$/.test(base),"W3b requires actual base SHA");
 assert.equal(git("rev-parse",base+"^{tree}").trim(),"649394713367fc9cfd6f780a83dc05a2b3d7f214","W3b base must have exact W3a candidate tree; reconcile after merge if changed");
 assert(isExactW3bRefresh(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"W3b exact scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js",before=git("show",base+":"+helper),now=fs.readFileSync(helper,"utf8");
 assert(now.includes("cd(?:0[1-9]|1[0-5])\\/(?:luyen-tap|tu-kiem-tra)")&&now.replace("cd(?:0[1-9]|1[0-5])\\/(?:luyen-tap|tu-kiem-tra)","cd(?:0[1-9]|1[0-4])\\/(?:luyen-tap|tu-kiem-tra)")===before,"Unrelated shared math behavior changed");
 for(const p of [helper,"docs/assets/javascripts/thpt-topic-w3-golden-v1.js"])cp.execFileSync("node",["--check",p],{stdio:"inherit"});
 console.log("PASS exact W3b signed projections and public route-only MathJax; W3a tree preserved");
}

const W3A_REFRESH_FILES=new Set([".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-topic-w3-golden-release-qa.yml","docs/assets/images/thpt/THPT_TOPIC13_COMMON_ORIGIN_ANGLE.svg","docs/assets/images/thpt/THPT_TOPIC14_HYPERBOLA_ASYMPTOTES.svg","docs/assets/javascripts/math-details-v1.js","docs/assets/javascripts/thpt-topic-w3-golden-v1.js","docs/thpt-preview/chuyen-de/cd12/kien-thuc.md","docs/thpt-preview/chuyen-de/cd12/luyen-tap.md","docs/thpt-preview/chuyen-de/cd12/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd13/kien-thuc.md","docs/thpt-preview/chuyen-de/cd13/luyen-tap.md","docs/thpt-preview/chuyen-de/cd13/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd14/kien-thuc.md","docs/thpt-preview/chuyen-de/cd14/luyen-tap.md","docs/thpt-preview/chuyen-de/cd14/tu-kiem-tra.md","prototypes/thpt/release-queue/W3_CD12_15_SOURCE_INTAKE_20261122.json","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-topic-w3-golden-browser.py","scripts/test-thpt-topic-w3-source-locked.py"]);
const W3A_REFRESH_BLOBS={"docs/assets/images/thpt/THPT_TOPIC13_COMMON_ORIGIN_ANGLE.svg":"03f008e587226f0492ec217373d090cd7cc0d79b","docs/assets/images/thpt/THPT_TOPIC14_HYPERBOLA_ASYMPTOTES.svg":"d83a92eda12499dd39226c3eff07a410e51da224","docs/assets/javascripts/math-details-v1.js":"aec7efb316d7a5db0cb20148f9036f0288c62028","docs/assets/javascripts/thpt-topic-w3-golden-v1.js":"10b2a96f6d7df0877be83824f55a3fb8df721191","docs/thpt-preview/chuyen-de/cd12/kien-thuc.md":"a0d6f0e8ef170967d2ea5a0e16890adfb1737069","docs/thpt-preview/chuyen-de/cd12/luyen-tap.md":"863ded30338e1a9a6504abe6970dcbe1b5327118","docs/thpt-preview/chuyen-de/cd12/tu-kiem-tra.md":"02b87d4cab138c8b466a6877d3efa83886a30c05","docs/thpt-preview/chuyen-de/cd13/kien-thuc.md":"5d6ba7da26babad34a0db12b4eecef3eb19d6f92","docs/thpt-preview/chuyen-de/cd13/luyen-tap.md":"cf37f9a7ae39e2019b633ea59279fc88c348cbc2","docs/thpt-preview/chuyen-de/cd13/tu-kiem-tra.md":"c6ccf44ba0b7603617f22521485533bd43d9bf09","docs/thpt-preview/chuyen-de/cd14/kien-thuc.md":"c2c320822aec0099a328ace612ae1fba24d437f9","docs/thpt-preview/chuyen-de/cd14/luyen-tap.md":"bfcfffc86b2717057d13f87643129482c39cf158","docs/thpt-preview/chuyen-de/cd14/tu-kiem-tra.md":"9c7b79a2a8cbc9f74cad922e98aca421323c8c89","prototypes/thpt/release-queue/W3_CD12_15_SOURCE_INTAKE_20261122.json":"87f4b23de51958c107502e634dfe9e2a85310dd0","scripts/test-thpt-topic-w3-golden-browser.py":"f58ded2893f9c9b6919693dbb690bf311ce03537","scripts/test-thpt-topic-w3-source-locked.py":"b0c2cb4cb098d9fe383cf064e7109902a47cba37","scripts/test-thpt-topic-rw1-math-browser.py":"02bb8d6fb914f79844752ad0c29ddf7d3f3ab5d8"};
function isExactW3aRefresh(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===W3A_REFRESH_FILES.size&&new Set(files).size===files.length&&files.every(f=>W3A_REFRESH_FILES.has(f))&&Object.entries(W3A_REFRESH_BLOBS).every(([p,sha])=>blob(p)===sha);
}
function proveW3aRefresh(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert.equal(base,"88544cd12ed343ecb00ca6a549cc7123b11a7251","W3a base must be exact W2b merge");
 assert(isExactW3aRefresh(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"W3a exact scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js",adapter="docs/assets/javascripts/thpt-topic-w3-golden-v1.js",before=git("show",base+":"+helper),now=fs.readFileSync(helper,"utf8");
 assert(now.includes("cd(?:0[1-9]|1[0-4])\\/(?:luyen-tap|tu-kiem-tra)")&&now.replace("cd(?:0[1-9]|1[0-4])\\/(?:luyen-tap|tu-kiem-tra)","cd(?:0[1-9]|1[01])\\/(?:luyen-tap|tu-kiem-tra)")===before,"Unrelated shared math behavior changed");
 for(const p of [helper,adapter])cp.execFileSync("node",["--check",p],{stdio:"inherit"});
 console.log("PASS exact W3a signed projections and figures, public route-only MathJax, W2b unchanged");
}
const W2B_REFRESH_FILES=new Set(["docs/assets/javascripts/math-details-v1.js","docs/assets/javascripts/thpt-topic-w2-golden-v1.js","docs/assets/visuals/THPT_TOPIC10_ASYMPTOTE_READING_R01.svg","docs/thpt-preview/chuyen-de/cd09/kien-thuc.md","docs/thpt-preview/chuyen-de/cd09/luyen-tap.md","docs/thpt-preview/chuyen-de/cd09/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd10/kien-thuc.md","docs/thpt-preview/chuyen-de/cd10/luyen-tap.md","docs/thpt-preview/chuyen-de/cd10/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd11/kien-thuc.md","docs/thpt-preview/chuyen-de/cd11/luyen-tap.md","docs/thpt-preview/chuyen-de/cd11/tu-kiem-tra.md","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-topic-w2-golden-browser.py","scripts/test-thpt-topic-w2-source-locked.py","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-w2-golden-release-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml"]);
const W2B_REFRESH_BLOBS={"docs/assets/javascripts/math-details-v1.js":"60001a8569412a9846581624e245a70a578c4f2a","docs/assets/javascripts/thpt-topic-w2-golden-v1.js":"57e4a6a6c3fe5299dc018f896073d61a49923da5","docs/assets/visuals/THPT_TOPIC10_ASYMPTOTE_READING_R01.svg":"fd95665e72fb029bf5182643ea3888f19bb9732b","docs/thpt-preview/chuyen-de/cd09/kien-thuc.md":"c91e3fb51ec7157dc7d3c7d6e806554f848b8a89","docs/thpt-preview/chuyen-de/cd09/luyen-tap.md":"47e3e3c39601142ef9cc76bc271656343e7055e8","docs/thpt-preview/chuyen-de/cd09/tu-kiem-tra.md":"64787e7baa81ed6e3b0a74b03d4fc84e1596eaeb","docs/thpt-preview/chuyen-de/cd10/kien-thuc.md":"edcb8a492bb24126fcd40393e5afde07c7b35961","docs/thpt-preview/chuyen-de/cd10/luyen-tap.md":"c56dda1c4d405906870407fa6940062682f9fdd2","docs/thpt-preview/chuyen-de/cd10/tu-kiem-tra.md":"1025ee30cce22294257b3f04f90df9f7cd23fc51","docs/thpt-preview/chuyen-de/cd11/kien-thuc.md":"4f6b2e3a5e9dfb137626f02a58a4eeedb487a1a1","docs/thpt-preview/chuyen-de/cd11/luyen-tap.md":"62b40d0a392d670d4e2b8cfd7e5a6f9568852ac9","docs/thpt-preview/chuyen-de/cd11/tu-kiem-tra.md":"cd45183dffbd60c04d8c75cf0e55d8c2ac21efbe","scripts/test-thpt-topic-rw1-math-browser.py":"2bb6602bb255926bc52e5611d1dbc5520f3be8d9","scripts/test-thpt-topic-w2-golden-browser.py":"dc5337609bd46e96a5b8f35cda82b706bcca8dd2","scripts/test-thpt-topic-w2-source-locked.py":"00019a07f39a9d734c23a835c4426f1941e3bdff"};
function isExactW2bRefresh(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===W2B_REFRESH_FILES.size&&new Set(files).size===files.length&&files.every(f=>W2B_REFRESH_FILES.has(f))&&Object.entries(W2B_REFRESH_BLOBS).every(([p,sha])=>blob(p)===sha);
}
function proveW2bRefresh(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert.equal(base,"63cd3f3eafff6c2f013c15405903006cef14165c","W2b base must be exact W2a merge");
 assert(isExactW2bRefresh(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"W2b exact scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js",adapter="docs/assets/javascripts/thpt-topic-w2-golden-v1.js",before=git("show",base+":"+helper),now=fs.readFileSync(helper,"utf8");
 assert(now.includes("cd(?:0[1-9]|1[01])\\/(?:luyen-tap|tu-kiem-tra)")&&now.replace("cd(?:0[1-9]|1[01])\\/(?:luyen-tap|tu-kiem-tra)","cd0[1-8]\\/(?:luyen-tap|tu-kiem-tra)")===before,"Unrelated shared math behavior changed");
 const j=fs.readFileSync(adapter,"utf8");
 assert(j.includes('["06","07","08","09","10","11"].includes(topic)')&&j.replace('["06","07","08","09","10","11"].includes(topic)','["06","07","08"].includes(topic)')===git("show",base+":"+adapter),"W2a or other adapter behavior changed");
 cp.execFileSync("node",["--check",adapter],{stdio:"inherit"});
 cp.execFileSync("node",["--check",helper],{stdio:"inherit"});
 console.log("PASS exact W2b nine projections and signed figure; public route-only MathJax, W2a unchanged");
}
const W2A_REFRESH_FILES=new Set(["docs/assets/javascripts/math-details-v1.js","docs/assets/javascripts/thpt-topic-w2-golden-v1.js","docs/assets/visuals/THPT_TOPIC06_COS_PHASE_COMPARISON_R01.svg","docs/assets/visuals/THPT_TOPIC06_COT_ASYMPTOTES_R01.svg","docs/assets/visuals/THPT_TOPIC06_TAN_ASYMPTOTES_R01.svg","docs/assets/visuals/THPT_TOPIC07_AP_VS_GP_GROWTH_R01.svg","docs/thpt-preview/chuyen-de/cd06/kien-thuc.md","docs/thpt-preview/chuyen-de/cd06/luyen-tap.md","docs/thpt-preview/chuyen-de/cd06/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd07/kien-thuc.md","docs/thpt-preview/chuyen-de/cd07/luyen-tap.md","docs/thpt-preview/chuyen-de/cd07/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd08/kien-thuc.md","docs/thpt-preview/chuyen-de/cd08/luyen-tap.md","docs/thpt-preview/chuyen-de/cd08/tu-kiem-tra.md","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-topic-w2-golden-browser.py","scripts/test-thpt-topic-w2-source-locked.py","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-w2-golden-release-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml"]);
const W2A_REFRESH_BLOBS={"docs/assets/javascripts/math-details-v1.js":"2f465a36312fe662ada47631fc51f7ca42ced7b1","docs/assets/javascripts/thpt-topic-w2-golden-v1.js":"2b67a81dbef1d79eaeed1360698724b851ca3241","docs/assets/visuals/THPT_TOPIC06_COS_PHASE_COMPARISON_R01.svg":"c8734ab09037afc437aa48344178a975bc23bf87","docs/assets/visuals/THPT_TOPIC06_COT_ASYMPTOTES_R01.svg":"eac15f15e82e2e33cde3e09b07ced3c6455728b5","docs/assets/visuals/THPT_TOPIC06_TAN_ASYMPTOTES_R01.svg":"76edbe0917c90d9f67f82cfd91f1fd28784f2e53","docs/assets/visuals/THPT_TOPIC07_AP_VS_GP_GROWTH_R01.svg":"e3be79f17eadcd26d36b99f28dc0df8f4158addb","docs/thpt-preview/chuyen-de/cd06/kien-thuc.md":"e290dcfeb4c98721d46add0a777967dbfc1950aa","docs/thpt-preview/chuyen-de/cd06/luyen-tap.md":"b929c3a9fec06dc3ef374272d9ba1fb00dab01b5","docs/thpt-preview/chuyen-de/cd06/tu-kiem-tra.md":"70f606e59e42dd88f6f985c924f8f10bd9f48504","docs/thpt-preview/chuyen-de/cd07/kien-thuc.md":"4e08635870d886fec6dbc6a7b70c31d46cdadae9","docs/thpt-preview/chuyen-de/cd07/luyen-tap.md":"de9c5d7c617448d267584a983e48789bcd5ae720","docs/thpt-preview/chuyen-de/cd07/tu-kiem-tra.md":"931625da273d3190b3feaa6e63d1e2820f3810a3","docs/thpt-preview/chuyen-de/cd08/kien-thuc.md":"af2a6603fc2db415b511ac8f7f32db1c7f570fad","docs/thpt-preview/chuyen-de/cd08/luyen-tap.md":"45af28531465c49521b6af7e4695a650223d5d84","docs/thpt-preview/chuyen-de/cd08/tu-kiem-tra.md":"0ff6692b1a27927778ae69255721823b35240aee","scripts/test-thpt-topic-rw1-math-browser.py":"402e4df22b41b29f894d5912600edd06e571074c","scripts/test-thpt-topic-w2-golden-browser.py":"8190f0634ee307349242afcc40fde0dfb766c502","scripts/test-thpt-topic-w2-source-locked.py":"6f7172a042278627aa5828d4413cb3fc9cfd486e"};
function isExactW2aRefresh(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===W2A_REFRESH_FILES.size&&new Set(files).size===files.length&&files.every(f=>W2A_REFRESH_FILES.has(f))&&Object.entries(W2A_REFRESH_BLOBS).every(([p,sha])=>blob(p)===sha);
}
function proveW2aRefresh(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert.equal(base,"67f11247ed669d4b1fb88085e780c079e926e09d","W2a base must be exact W1 recovery");
 assert(isExactW2aRefresh(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"W2a exact scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js",before=git("show",base+":"+helper),now=fs.readFileSync(helper,"utf8");
 assert(now.includes("cd0[1-8]\\/(?:luyen-tap|tu-kiem-tra)")&&now.replace("cd0[1-8]\\/(?:luyen-tap|tu-kiem-tra)","cd0[1-5]\\/(?:luyen-tap|tu-kiem-tra)")===before,"Unrelated shared math behavior changed");
 cp.execFileSync("node",["--check","docs/assets/javascripts/thpt-topic-w2-golden-v1.js"],{stdio:"inherit"});
 cp.execFileSync("node",["--check",helper],{stdio:"inherit"});
 console.log("PASS exact W2a nine projections, signed figures and public route-only MathJax; W1 and other sources/protected data unchanged");
}
const TOPIC_W1_REFRESH_FILES=new Set(["docs/assets/visuals/THPT_TOPIC03_RADICAL_DOMAIN_NUMBERLINE_R01.svg","docs/thpt-preview/chuyen-de/cd02/kien-thuc.md","docs/thpt-preview/chuyen-de/cd02/luyen-tap.md","docs/thpt-preview/chuyen-de/cd02/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd03/kien-thuc.md","docs/thpt-preview/chuyen-de/cd03/luyen-tap.md","docs/thpt-preview/chuyen-de/cd03/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd04/kien-thuc.md","docs/thpt-preview/chuyen-de/cd04/luyen-tap.md","docs/thpt-preview/chuyen-de/cd04/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd05/kien-thuc.md","docs/thpt-preview/chuyen-de/cd05/luyen-tap.md","docs/thpt-preview/chuyen-de/cd05/tu-kiem-tra.md","scripts/test-thpt-topic-w1-source-locked.py","docs/assets/javascripts/thpt-topic-w1-golden-v1.js","docs/assets/javascripts/math-details-v1.js","scripts/test-thpt-topic-w1-golden-browser.py","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-w1-golden-release-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml"]);
const TOPIC_W1_REFRESH_BLOBS={"docs/assets/visuals/THPT_TOPIC03_RADICAL_DOMAIN_NUMBERLINE_R01.svg":"78689938988f1a4e097aebbade89c85be0ab8b79","docs/thpt-preview/chuyen-de/cd02/kien-thuc.md":"fa291bb9c8dd4c2a47a5904e369cbd9fb6ca8ec8","docs/thpt-preview/chuyen-de/cd02/luyen-tap.md":"4fcaf06e4d6e5486d071808cc8825a7ed518a387","docs/thpt-preview/chuyen-de/cd02/tu-kiem-tra.md":"b20ac5670e2cc947f867ea967298be21d66dee5b","docs/thpt-preview/chuyen-de/cd03/kien-thuc.md":"c706aef1363f2b12327f8cae02fda96b9966378a","docs/thpt-preview/chuyen-de/cd03/luyen-tap.md":"b3162e0bd10d3e8f77a9ddcaec65c8279ac0cc7d","docs/thpt-preview/chuyen-de/cd03/tu-kiem-tra.md":"788cbed9793f74bcfdcff58ea6dc139ff865657d","docs/thpt-preview/chuyen-de/cd04/kien-thuc.md":"68bd81dbd71a3b139249d2fe09df1a0b966b144a","docs/thpt-preview/chuyen-de/cd04/luyen-tap.md":"fd0694d0a77b10867a34fd9fecda29421cf4accb","docs/thpt-preview/chuyen-de/cd04/tu-kiem-tra.md":"5a1f9830346909082c826d24adb0272c0548dc20","docs/thpt-preview/chuyen-de/cd05/kien-thuc.md":"65eab422a486ce828201e43aaafc44f8e909ec12","docs/thpt-preview/chuyen-de/cd05/luyen-tap.md":"82f79a8610bcad4e83093acdd529116d435fb2c7","docs/thpt-preview/chuyen-de/cd05/tu-kiem-tra.md":"5c29ccdbfe86eeeef510f73340b093001a1d828e","scripts/test-thpt-topic-w1-source-locked.py":"bf624cf2955c88666f7decc7cc74fb70d00ebd26","docs/assets/javascripts/thpt-topic-w1-golden-v1.js":"d9495451ac961d0d0d8247cf7f6ae8ea06c0bf3b","docs/assets/javascripts/math-details-v1.js":"0f20a009d429b5f9e31a8ee6ead95710abaeb395"};
function isExactTopicW1Refresh(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===TOPIC_W1_REFRESH_FILES.size&&new Set(files).size===files.length&&files.every(f=>TOPIC_W1_REFRESH_FILES.has(f))&&Object.entries(TOPIC_W1_REFRESH_BLOBS).every(([p,sha])=>blob(p)===sha);
}
function proveTopicW1Refresh(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert.equal(base,"f4a6442946801780208cad00b01e4b9ea26d3dfd","W1 base must be published CĐ01 snapshot");
 assert(isExactTopicW1Refresh(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"W1 exact scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js",before=git("show",base+":"+helper),now=fs.readFileSync(helper,"utf8");
 assert(now.includes("!/\\/thpt-preview\\/chuyen-de\\/cd0[1-5]\\/(?:luyen-tap|tu-kiem-tra)\\/(?:index\\.html)?$/.test(location.pathname)")&&now.replace("!/\\/thpt-preview\\/chuyen-de\\/cd0[1-5]\\/(?:luyen-tap|tu-kiem-tra)\\/(?:index\\.html)?$/.test(location.pathname)","!/\\/thpt-preview\\/chuyen-de\\/cd01\\/(?:luyen-tap|tu-kiem-tra)\\/(?:index\\.html)?$/.test(location.pathname)")===before,"Unrelated shared math/SGK/THCS or CĐ01 behavior changed");
 cp.execFileSync("node",["--check","docs/assets/javascripts/thpt-topic-w1-golden-v1.js"],{stdio:"inherit"});
 cp.execFileSync("node",["--check",helper],{stdio:"inherit"});
 console.log("PASS exact W1 12 projections, signed SVG and route-scoped public MathJax; CD01/protected data unchanged");
}
const TOPIC01_REFRESH_FILES=new Set(["docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","docs/assets/javascripts/math-details-v1.js","docs/thpt-preview/chuyen-de/cd01/kien-thuc.md","docs/thpt-preview/chuyen-de/cd01/luyen-tap.md","docs/thpt-preview/chuyen-de/cd01/tu-kiem-tra.md","docs/assets/visuals/THPT_TOPIC01_INTERVAL_INTERSECTION_UNION.svg","scripts/topic01-release-intake-manifest.tsv","scripts/test-thpt-topic01-release-intake.cjs","scripts/test-thpt-topic01-release-browser.py","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/thpt-topic-w1-golden-release-qa.yml",".github/workflows/thpt-topic01-source-locked-release-qa.yml"]);
const TOPIC01_REFRESH_BLOBS={"docs/assets/javascripts/thpt-topic01-release-tabs-v1.js":"5bd0b944202cff42c6c1955c39dea9085c12a515","docs/assets/javascripts/math-details-v1.js":"f20a884dc284d880f17ea25b90cc520753ea109a","docs/thpt-preview/chuyen-de/cd01/kien-thuc.md":"91bd077fad2ea072d4debfc54d9a7a8c397c59a8","docs/thpt-preview/chuyen-de/cd01/luyen-tap.md":"d0422d755fedb9a3f266bf76d3a9780357723eca","docs/thpt-preview/chuyen-de/cd01/tu-kiem-tra.md":"7d74439f49a971491893653d04e229d2227696ca","docs/assets/visuals/THPT_TOPIC01_INTERVAL_INTERSECTION_UNION.svg":"f405493bc6eefedc2106bb93316d981eb36931ce","scripts/topic01-release-intake-manifest.tsv":"bbc6ca2f6b5dd455ec872e3606a991d3c131bfbb"};
function isExactTopic01Refresh(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===TOPIC01_REFRESH_FILES.size&&new Set(files).size===files.length&&files.every(f=>TOPIC01_REFRESH_FILES.has(f))&&Object.entries(TOPIC01_REFRESH_BLOBS).every(([p,sha])=>blob(p)===sha);
}
function proveTopic01Refresh(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert.equal(base,"360ee2737c86f59fa16a7ecdcd8951e2686f3c96","CĐ01 refresh base must match published snapshot");
 assert(isExactTopic01Refresh(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"CĐ01 exact scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js";
 const before=git("show",base+":"+helper),candidate=fs.readFileSync(helper,"utf8");
 const oldRoute=' if(!/\\/thpt-preview\\/chuyen-de\\/cd(?:0[1-9]|1[0-9]|2[0-2])\\/kien-thuc\\/(?:index\\.html)?$/.test(location.pathname))return;';
 const newRoute=' // Extend the existing helper only to the two CĐ01 public replay/formative routes.\n if(!/\\/thpt-preview\\/chuyen-de\\/cd(?:0[1-9]|1[0-9]|2[0-2])\\/kien-thuc\\/(?:index\\.html)?$/.test(location.pathname)&&\n    !/\\/thpt-preview\\/chuyen-de\\/cd01\\/(?:luyen-tap|tu-kiem-tra)\\/(?:index\\.html)?$/.test(location.pathname))return;';
 assert(candidate.includes(newRoute),"Exact CĐ01-only helper route guard missing");
 assert.equal(candidate.replace(newRoute,oldRoute),before,"Unrelated shared MathJax/SGK/THCS implementation changed");
 cp.execFileSync("node",["scripts/test-thpt-topic01-release-intake.cjs"],{stdio:"inherit"});
 cp.execFileSync("node",["--check","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js"],{stdio:"inherit"});
 cp.execFileSync("node",["--check","docs/assets/javascripts/math-details-v1.js"],{stdio:"inherit"});
 console.log("PASS CĐ01 CP10 exact projections, approved SVG and scoped public MathJax adapter fix; other topics and protected data unchanged");
}
const WRITTEN_LIBRARY_UI_FILES=new Set(["scripts/assemble-thpt-site.cjs","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-topic-rw1-math-browser.py",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml"]);
function isExactWrittenLibraryUI(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===WRITTEN_LIBRARY_UI_FILES.size&&new Set(files).size===files.length&&files.every(f=>WRITTEN_LIBRARY_UI_FILES.has(f))&&blob("scripts/assemble-thpt-site.cjs")==="03ade7da1ce85da92fecc9a9e3771ac55a052f16"&&fs.readFileSync("scripts/test-thpt-topic-rw1-math-browser.py","utf8").includes("WRITTEN_LIBRARY_UI_ONLY");
}
function proveWrittenLibraryUI(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert.equal(base,"ba76a2e7abe6e3b9bc50459795ff0cf6593edb0b","Written library base must match published snapshot");
 assert(isExactWrittenLibraryUI(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"Written library exact scope HOLD");
 const p="scripts/assemble-thpt-site.cjs",old=git("show",base+":"+p),now=fs.readFileSync(p,"utf8");
 assert.equal(now.replace(/\/\/ BEGIN WRITTEN LIBRARY UI:[\s\S]*?\/\/ END WRITTEN LIBRARY UI\n/,""),old,"Unrelated assembly changed");
 console.log("PASS Written library exact scope: canonical content, Core CSS/runtime, R3 and all other assets unchanged");
}
const TOPIC_BACK_TOP_FILES=new Set(["scripts/assemble-thpt-site.cjs","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-release-impact.cjs"]);
function isExactTopicBackTop(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===TOPIC_BACK_TOP_FILES.size&&new Set(files).size===files.length&&files.every(f=>TOPIC_BACK_TOP_FILES.has(f))&&
  blob("scripts/assemble-thpt-site.cjs")==="16efc896576761caab8afea7392854b445c7aee7"&&
  blob("docs/assets/javascripts/sticky-nav-v1.js")==="9b9f23018d7570e84d9d37c9cee7df4f452bf75b"&&
  blob("docs/assets/stylesheets/site-design-system.css")==="5765dfe92168804a67b4d3b62ef4a1305313b349"&&
  fs.readFileSync("scripts/test-thpt-topic-rw1-math-browser.py","utf8").includes("TOPIC_BACK_TOP_R3");
}
function proveTopicBackTop(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}),base=process.env.BASE_SHA;
 assert.equal(base,"0bf8478386709aefdf5083afb4aedf1a74611cac","R3 base must match published snapshot");
 assert(isExactTopicBackTop(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"R3 exact scope HOLD");
 for(const p of ["docs/assets/javascripts/sticky-nav-v1.js","docs/assets/stylesheets/site-design-system.css"]){
  assert.equal(fs.readFileSync(p,"utf8"),git("show",base+":"+p),"Approved runtime/design unchanged "+p);
 }
 const p="scripts/assemble-thpt-site.cjs",old=git("show",base+":"+p),now=fs.readFileSync(p,"utf8");
 assert.equal(now.replace(/\/\/ R3 first paint: native markup and versioned assets\.[\s\S]*?\/\/ End R3 first paint\.\n/,""),old,"Unrelated assembly behavior changed");
 console.log("PASS R3 exact delta: first-paint HTML and asset versions only; approved runtime/design and content unchanged");
}
const MENU_6_PLUS_1_FILES=new Set(["docs/assets/javascripts/thpt-r4-preview.js","docs/assets/stylesheets/thpt-r4-preview.css","scripts/test-thpt-r4-preview-browser.js","scripts/test-self-learning-math-rename-browser.cjs","scripts/test-math-lab-25-release-intake.cjs","scripts/test-math-lab-25-browser.py","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/math-lab-25-release-intake-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml"]);
function isExactMenu6Plus1(files){
 const crypto=require("node:crypto");
 const blob=p=>{const bytes=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");};
 return files.length===MENU_6_PLUS_1_FILES.size&&new Set(files).size===files.length&&files.every(f=>MENU_6_PLUS_1_FILES.has(f))&&
  blob("docs/assets/javascripts/thpt-r4-preview.js")==="0da9e816048c10745fa9dceda3dcb14c4f3a756f"&&
  blob("docs/assets/stylesheets/thpt-r4-preview.css")==="9cd256b3301d4f0ee748a0fc16130df8370e37cb"&&
  fs.readFileSync("scripts/test-math-lab-25-browser.py","utf8").includes("THPT_MENU_ONLY");
}
function proveMenu6Plus1(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"});
 const base=process.env.BASE_SHA;
 assert.equal(base,"7add09ad572074fa02f7ff75a8059400e327636e","Menu base is not the exact published snapshot");
 assert(isExactMenu6Plus1(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"Menu exact scope HOLD");
 const js="docs/assets/javascripts/thpt-r4-preview.js",css="docs/assets/stylesheets/thpt-r4-preview.css";
 const outside=s=>{const a=s.indexOf(" function initTHPTLauncher(){"),b=s.indexOf(" function initQuadraticPlot(){",a);assert(a>=0&&b>a);return s.slice(0,a)+s.slice(b);};
 assert.equal(outside(fs.readFileSync(js,"utf8")),outside(git("show",base+":"+js)),"Non-menu runtime changed");
 assert(fs.readFileSync(css,"utf8").startsWith(git("show",base+":"+css)),"Existing CSS changed");
 console.log("PASS menu 6+1 only, existing THCS, content, math, assessment and CSS unchanged");
}
const TOPIC_DISCLOSURE_FILES=new Set(["docs/assets/javascripts/math-details-v1.js","scripts/test-thpt-topic-rw1-math-browser.py","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml","docs/assets/stylesheets/thpt-topic01-release-v1.css","docs/assets/stylesheets/thpt-topic-w1-golden-v1.css",".github/workflows/thpt-topic01-source-locked-release-qa.yml",".github/workflows/thpt-topic-w1-golden-release-qa.yml",".github/workflows/thpt-topic-w2-golden-release-qa.yml"]);
function isExactTopicDisclosures(files){
 const crypto=require("node:crypto"),blob=p=>{const b=fs.readFileSync(p);return crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");};
 return files.length===TOPIC_DISCLOSURE_FILES.size&&new Set(files).size===files.length&&files.every(f=>TOPIC_DISCLOSURE_FILES.has(f))&&
  [["docs/assets/javascripts/math-details-v1.js","5db3b192527694119596bbe3e3eb46a8fce35d89"],["docs/assets/stylesheets/thpt-topic01-release-v1.css","32b66dcfd16dc778490f0560b90ae54a62f0fb7b"],["docs/assets/stylesheets/thpt-topic-w1-golden-v1.css","81cf00277e9db1e481f78ddfe00fbdb4eebaaefa"]].every(([p,sha])=>blob(p)===sha)&&fs.readFileSync("scripts/test-thpt-topic-rw1-math-browser.py","utf8").includes("TOPIC_SGK_DISCLOSURE_ONLY");
}
function proveTopicDisclosures(){
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"});
 const base=process.env.BASE_SHA;
 assert(/^[0-9a-f]{40}$/.test(base||""),"Actual base required");
 assert(isExactTopicDisclosures(git("diff","--no-renames","--name-only",base,"HEAD").trim().split("\n")),"Disclosure scope HOLD");
 const helper="docs/assets/javascripts/math-details-v1.js";
 const old=git("show",base+":"+helper),now=fs.readFileSync(helper,"utf8");
 const restore=now.replace(/ \/\/ OWNER: use the same two native disclosures[\s\S]*?(?= function prepare\(root\)\{)/,"").replace("  root.querySelectorAll(\"details\").forEach(splitSGKDisclosure);\n","");
 assert.equal(restore,old,"Math/SGK logic changed outside the new disclosure split");
 const css="docs/assets/stylesheets/thpt-g10-knowledge-hybrid-l1-v1.css";
 assert.equal(fs.readFileSync(css,"utf8"),git("show",base+":"+css),"SGK stylesheet must be byte-identical");
 for(const p of ["docs/assets/stylesheets/thpt-topic01-release-v1.css","docs/assets/stylesheets/thpt-topic-w1-golden-v1.css"]){
  const prior=fs.readFileSync(p,"utf8").replaceAll(":not([data-topic-sgk-disclosure])","").replace(/\n\/\* Native SGK disclosures only\.[\s\S]*$/,"");
  assert.equal(prior,git("show",base+":"+p),"Unrelated Topic CSS changed");
 }
 console.log("PASS exact disclosure-only scope: SGK declarations and all math code unchanged; no source/assessment edits");
}
// Exact governance-only files: other learner/runtime changes remain FULL.
const MATH_NOTATION_GOVERNANCE=new Set(["AGENTS.md","prototypes/thpt/THPT_UNIFIED_LEARNING_CONTENT_STANDARD_v1.0_20261102.md","prototypes/thpt/SGK_11_12_AUTHORING_CHECKLIST_OWNER_RESET_20261122.md","scripts/test-thpt-push-deploy-scope.cjs","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-rw1-math-qa.yml"]);
// Exact governance consolidation; only policy and QA files, no learner or runtime paths.
const GOVERNANCE_20261128=new Set(["AGENTS.md","prototypes/thpt/THPT_UNIFIED_LEARNING_CONTENT_STANDARD_v1.0_20261102.md","prototypes/thpt/SGK_11_12_AUTHORING_CHECKLIST_OWNER_RESET_20261122.md","prototypes/thpt/THPT_TOPIC_AUTHORING_CHECKLIST.md","prototypes/thpt/THPT_TWO_LANE_SOURCE_LOCKED_HANDOFF_CONTRACT_v2_20261102.md","check_roadmap_dependencies.py","scripts/test-thpt-g11-learner-presentation-source.cjs","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-push-deploy-scope.cjs",".github/workflows/qa-pr.yml"]);
// Owner #1091/#1143: exact pre-cutover PR-only scope. Unknown or additional paths fail closed.
// This is not a deploy lane or final R01 acceptance; actual route cutover requires new impact proof.
const BANK_INTAKE_PR_PATHS = new Set([
 "hooks/topic_markdown_fixes.py",
 "scripts/test-thpt-topic01-release-browser.py",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js",
 ".github/workflows/thpt-topic-rw1-math-qa.yml",
 ".github/workflows/qa-pr.yml",
 ".github/workflows/thpt-r4-preview-quality.yml",
 ".github/workflows/thpt-scoped-release-qa.yml",
 ".github/workflows/thpt-shared-bank-topic-intake.yml",
 "docs/assets/javascripts/learner-evidence-v1.js",
 "docs/assets/javascripts/thpt-golden-runtime-v1.js",
 "prototypes/thpt/shared-items/exercise-bank/README.md",
 "prototypes/thpt/shared-items/exercise-bank/import-manifest.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd01.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd02.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd03.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd04.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd05.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd06.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd07.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd08.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd09.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd10.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd11.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd12.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd13.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd14.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd15.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd16.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd17.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd18.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd19.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd20.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd21.json",
 "prototypes/thpt/shared-items/exercise-bank/items/cd22.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chi-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chi.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chii-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chiii-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chiii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chiv-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chiv.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chix-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chix.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chv-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chv.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chvi-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chvi.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chvii-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chvii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chviii-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g10-chviii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chi-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chi.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chiii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chiv.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chix.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chv.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chvi.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chvii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-chviii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g11-supplement.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-chi-public-selfcheck.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-chi.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-chii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-chiii.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-chiv.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-chv.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-chvi.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-experience.json",
 "prototypes/thpt/shared-items/exercise-bank/items/g12-yearend.json",
 "prototypes/thpt/shared-items/exercise-bank/items/topic-knowledge-first-try.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd01.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd02.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd03.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd04.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd05.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd06.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd07.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd08.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd09.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd10.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd11.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd12.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd13.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd14.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd15.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd16.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd17.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd18.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd19.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd20.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd21.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/cd22.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/sgk-g10.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/sgk-g11.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/sgk-g12.json",
 "prototypes/thpt/shared-items/exercise-bank/placements/topic-knowledge-first-try.json",
 "prototypes/thpt/shared-items/exercise-bank/schema.json",
 "prototypes/thpt/shared-items/exercise-bank/written-references.json",
 "prototypes/thpt/shared-items/exercise-bank/written/HPT-G10-CHVI-WRI-15-01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/HPT-G10-CHVI-WRI-15-02.md",
 "prototypes/thpt/shared-items/exercise-bank/written/HPT-G10-CHVI-WRI-17-01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/HPT-G10-CHVI-WRI-17-02.md",
 "prototypes/thpt/shared-items/exercise-bank/written/HPT-G10-CHVI-WRI-18-01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/HPT-G10-CHVI-WRI-18-02.md",
 "prototypes/thpt/shared-items/exercise-bank/written/SGK-G11-YE-XG5-WRITTEN.md",
 "prototypes/thpt/shared-items/exercise-bank/written/SGK-G12-B18-B19-XG5-WRITTEN.md",
 "prototypes/thpt/shared-items/exercise-bank/written/SGK-G12-EXP-XG5-WRITTEN.md",
 "prototypes/thpt/shared-items/exercise-bank/written/SGK-G12-YE-XG5-WRITTEN.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G10-CHIV-W07.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G10-CHIV-W08-ANCHOR.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G10-CHIV-W10-RIVER-TR01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G10-CHIX-W26-01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G10-CHIX-W27-ANCHOR-01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G10-CHVII-W21-ANCHOR-01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G10-CHVII-W22-ELLIPSE-TR01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G10-CHVII-W22-HYPERBOLA-TR01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G11-CHVIII-B28-W02-ANCHOR.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G11-CHVIII-B29-W02-ANCHOR.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G11-CHVIII-B30-W01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G11-CHVIII-B30-W02-ANCHOR.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G11-CHVIII-CHVIII-W01-ANCHOR.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G12-CHI-B01-W01.md",
 "prototypes/thpt/shared-items/exercise-bank/written/THPT-G12-CHI-B01-W02.md",
 "scripts/build-thpt-shared-exercise-projection.py",
 "scripts/test-thpt-golden-shared-runtime.cjs",
 "scripts/test-thpt-release-impact.cjs",
 "scripts/test-thpt-shared-bank-intake-browser.cjs",
 "scripts/test-thpt-shared-bank-scoring.cjs"
]);
// Exact deploy recovery: only routing metadata may differ from the tested product.
const BANK_RELEASE_RECOVERY_BASE="e4a24f2891f9286e12a2f02b0c92f6fe5eb38c1e";
const BANK_RELEASE_APPROVED_HEAD="bc6a6d4b3311ba3016ef1c451fdd2c36249c2158";
const BANK_RELEASE_ORIGINAL_BASE="a299a0a8756a90bfc8f5112ebc2e302f06dd8db8";
const BANK_RELEASE_RECOVERY_FILES=new Set(["scripts/test-thpt-release-impact.cjs",".github/workflows/deploy.yml",".github/workflows/thpt-deploy-scope-safety-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml"]);
function isExactBankReleaseRecovery(files,base){
 return base===BANK_RELEASE_RECOVERY_BASE&&files.length===BANK_RELEASE_RECOVERY_FILES.size&&new Set(files).size===files.length&&files.every(p=>BANK_RELEASE_RECOVERY_FILES.has(p));
}
const BANK_CACHE_BASE="553ecbe47491c190177535b0826436c735a77e02";
const BANK_CACHE_APPROVED="218d0b1f9766c2f0bc5ef6704788a1c53dd64857";
const BANK_CACHE_FILES=new Set(["scripts/assemble-thpt-site.cjs","scripts/test-thpt-release-impact.cjs",".github/workflows/deploy.yml"]);
function isBankCacheDelta(files,base=""){
 return (!base||base===BANK_CACHE_BASE)&&files.length===BANK_CACHE_FILES.size&&new Set(files).size===files.length&&files.every(p=>BANK_CACHE_FILES.has(p));
}
function proveBankReleaseRecovery(){
 const git=(...args)=>require("node:child_process").execFileSync("git",args,{encoding:"utf8"}).trim();
 if(process.env.BASE_SHA===BANK_CACHE_BASE){
  assert.equal(git("rev-parse",BANK_CACHE_APPROVED+"^{tree}"),git("rev-parse",BANK_CACHE_BASE+"^{tree}"),"Approved UI and merged tree differ");
  const changed=git("diff","--no-renames","--name-only",BANK_CACHE_APPROVED,"HEAD").split("\n").filter(Boolean);
  assert(isBankCacheDelta(changed,process.env.BASE_SHA),"Unexpected change outside cache assembly and routing");
  const prior=git("diff","--no-renames","--name-only","a653ea90d413ea72a0f0a914e8758c7eb074787d",BANK_CACHE_APPROVED).split("\n").filter(Boolean);
  assert(isBankUiDelta(prior),"Prior UI scope changed");
  console.log("PASS exact #1146 UI preserved; only scoped cache assembly and two routing files differ");
  return;
 }
 assert.equal(process.env.BASE_SHA,BANK_RELEASE_RECOVERY_BASE,"Exact failed deployment base required");
 assert.equal(git("rev-parse",BANK_RELEASE_APPROVED_HEAD+"^{tree}"),git("rev-parse",BANK_RELEASE_RECOVERY_BASE+"^{tree}"),"Approved PR and merged product tree differ");
 const original=git("diff","--no-renames","--name-only",BANK_RELEASE_ORIGINAL_BASE,BANK_RELEASE_APPROVED_HEAD).split("\n").filter(Boolean);
 assert.equal(classify(original,{prIntake:true}).impact,"SCOPED_SHARED_BANK_INTAKE_PR","Prior PR must have exact bank intake scope");
 const changed=git("diff","--no-renames","--name-only",BANK_RELEASE_APPROVED_HEAD,"HEAD").split("\n").filter(Boolean);
 assert(isExactBankReleaseRecovery(changed,process.env.BASE_SHA),"Non-QA changes in recovery");
 console.log("PASS exact #1143 product tree and scoped intake; only four routing files differ");
}
// #1150 P1: deploy-only environment correction, no product/source/runtime change.
const SGK_DEPLOY_RECOVERY_BASE="c3f6d72b211e919d9109c813cf3daeca0ae15c4b";
const SGK_DEPLOY_APPROVED_HEAD="d6de70cbb552506ada0403b912adaf694a2fef2b";
const SGK_DEPLOY_RECOVERY_FILES=new Set([".github/workflows/deploy.yml","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-rw1-math-qa.yml"]);
function isSgkDeployRecovery(files,base){
 return base===SGK_DEPLOY_RECOVERY_BASE&&files.length===SGK_DEPLOY_RECOVERY_FILES.size&&new Set(files).size===files.length&&files.every(p=>SGK_DEPLOY_RECOVERY_FILES.has(p));
}
function proveSgkDeployRecovery(){
 const git=(...args)=>require("node:child_process").execFileSync("git",args,{encoding:"utf8"}).trim();
 assert.equal(process.env.BASE_SHA,SGK_DEPLOY_RECOVERY_BASE);
 assert.equal(git("rev-parse",SGK_DEPLOY_APPROVED_HEAD+"^{tree}"),"01bddd083dd16f3e0a16f2326a2f68e2bbc0c812");
 assert.equal(git("rev-parse",SGK_DEPLOY_RECOVERY_BASE+"^{tree}"),"01bddd083dd16f3e0a16f2326a2f68e2bbc0c812");
 const delta=git("diff","--no-renames","--name-only",SGK_DEPLOY_APPROVED_HEAD,"HEAD").split("\n").filter(Boolean);
 assert(isSgkDeployRecovery(delta,process.env.BASE_SHA),"Only exact deployment routing files may differ");
 const workflow=git("show","HEAD:.github/workflows/deploy.yml");
 assert(!/^  SLM_SGK_PUBLIC_BANK:/m.test(workflow),"SGK switch must not be global");
 assert.equal((workflow.match(/SLM_SGK_PUBLIC_BANK=1 mkdocs build -f mkdocs\.thpt-preview\.yml --strict/g)||[]).length,10);
 assert.equal((workflow.match(/mkdocs build -f mkdocs\.thpt-preview\.yml --strict/g)||[]).length,10);
 console.log("PASS exact #1150 product tree preserved; only three deployment/QA routing files changed, THPT flag isolated");
}
// #1091: public G12 modal parity only, with dedicated actual browser gate.
const G12_PARITY_BASE="5de5a2c0667a5fab0e2eead4ca6153d766bb06cc";
const G12_PARITY_FILES=new Set([".github/workflows/qa-pr.yml",".github/workflows/thpt-shared-bank-topic-intake.yml","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/deploy.yml","scripts/qa-thpt-exercise-release.cjs","docs/assets/stylesheets/thpt-g12-golden-formative-modal-v1.css","docs/assets/javascripts/thpt-g12-golden-formative-modal-v1.js","hooks/topic_markdown_fixes.py"]);
// Continue the same release lane, on the exact published chapter-modal base.
const SUPPLEMENT_PARITY_BASE="d8fd64f142b13ebca9023f21a28b9842b17588dd";
const SUPPLEMENT_PARITY_BLOBS={
 "docs/assets/javascripts/thpt-g11-supplement-p99-p109-r00.js": "abdc92c7a735faba6fd45b9bb35953a967a74453",
 "docs/assets/javascripts/thpt-g12-exp01-exp02-r01.js": "39c505667239a0f23cc185ccd597981d1cbc6ff6",
 "docs/assets/javascripts/thpt-g12-yearend-r00.js": "6717ef2143703ce83d462ab6684649b01042538b",
 "docs/assets/stylesheets/thpt-g11-supplement-p99-p109-r00.css": "067e051158707350a0fb6c74ace8f57a63594e2d",
 "docs/assets/stylesheets/thpt-g12-exp01-exp02-r01.css": "eaaf87872e9beb878c209e0ec9ea977656972117",
 "hooks/topic_markdown_fixes.py": "2dafe993b5115472adbfa8cadff7faf5aec0eaa9",
 ".github/workflows/deploy.yml": "cfd001249d5e9ad8491e0e997f9f6cca886d6639",
 "scripts/qa-thpt-exercise-release.cjs": "f845a507de49ff4b74c6cdd35683bee031c83ce8",
 ".github/workflows/thpt-r4-preview-quality.yml": "4754e20a19039500599f3d2c20a056df114f95a5"
};
const SUPPLEMENT_PARITY_FILES=new Set([...Object.keys(SUPPLEMENT_PARITY_BLOBS),"scripts/test-thpt-release-impact.cjs"]);
function isG12Parity(files,base){const allowed=base===G12_PARITY_BASE?G12_PARITY_FILES:base===SUPPLEMENT_PARITY_BASE?SUPPLEMENT_PARITY_FILES:null;return !!allowed&&files.length===allowed.size&&new Set(files).size===files.length&&files.every(p=>allowed.has(p))}
function proveSupplementParity(){
 const git=(...args)=>require("node:child_process").execFileSync("git",args,{encoding:"utf8"}).trim();
 assert.equal(process.env.BASE_SHA,SUPPLEMENT_PARITY_BASE);
 const delta=git("diff","--no-renames","--name-only",SUPPLEMENT_PARITY_BASE,"HEAD").split("\n").filter(Boolean);
 assert(isG12Parity(delta,process.env.BASE_SHA),"exact supplement modal geometry boundary");
 for(const [p,sha] of Object.entries(SUPPLEMENT_PARITY_BLOBS))assert.equal(git("rev-parse","HEAD:"+p),sha,p);
 console.log("PASS exact public supplement geometry scope; END, Written behavior, canonical source, Topic runtime, scorer and protected data unchanged");
}
function proveG12Parity(){
 if(process.env.BASE_SHA===SUPPLEMENT_PARITY_BASE)return proveSupplementParity();
 const git=(...args)=>require("node:child_process").execFileSync("git",args,{encoding:"utf8"}).trim();
 assert.equal(process.env.BASE_SHA,G12_PARITY_BASE);
 const delta=git("diff","--no-renames","--name-only",G12_PARITY_BASE,"HEAD").split("\n").filter(Boolean);
 assert(isG12Parity(delta,process.env.BASE_SHA),"G12 parity exact UI/QA file boundary");
 // The only hook change is to pin the G12 practice CSS, not change content or other route rendering.
 const before=git("show",G12_PARITY_BASE+":hooks/topic_markdown_fixes.py"),after=git("show","HEAD:hooks/topic_markdown_fixes.py");
 assert.equal(after,before.replace('extra = ("assets/javascripts/thpt-g12-golden-formative-modal-v1.js",) if grade==12 and practice_batch else ()','extra = ("assets/javascripts/thpt-g12-golden-formative-modal-v1.js",\n                 "assets/stylesheets/thpt-g12-golden-formative-modal-v1.css") if grade==12 and practice_batch else ()').replace('            pattern = r\'(src="[^"]*\' + re.escape(asset) + r\')(?:\\?v=[a-f0-9]{16})?"\'\n            output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + \'"\', output)\n            if count != 1:\n                raise RuntimeError("SGK runtime cache binding mismatch: " + src + " " + asset)','            attr = "href" if asset.endswith(".css") else "src"\n            pattern = r\'(\' + attr + r\'="[^"]*\' + re.escape(asset) + r\')(?:\\?v=[a-f0-9]{16})?"\'\n            output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + \'"\', output)\n            if count != 1:\n                raise RuntimeError("SGK runtime cache binding mismatch: " + src + " " + asset)'));
 // The two added workflow paths may change only the exact scoped routing and dormant quota upload.
 const oldQa=git("show",G12_PARITY_BASE+":.github/workflows/qa-pr.yml"),newQa=git("show","HEAD:.github/workflows/qa-pr.yml");
 assert.equal(newQa,oldQa.replace("          RELEASE_QA_FORCE_FULL: ${{ github.event_name == 'workflow_dispatch' }}\n","          BASE_SHA: ${{ github.event.pull_request.base.sha || 'origin/main' }}\n          RELEASE_QA_FORCE_FULL: ${{ github.event_name == 'workflow_dispatch' }}\n").replace("      - name: Validate exact governance-only consolidation and affected QA readers\n","      - name: Verify G12 Golden parity release scope and Math-only quota isolation\n        if: steps.impact.outputs.reason == 'OWNER_1091_G12_GOLDEN_PARITY'\n        env:\n          BASE_SHA: ${{ github.event.pull_request.base.sha }}\n        run: |\n          node scripts/test-thpt-release-impact.cjs --prove-g12-golden-parity\n          node scripts/test-math-actions-isolation-r1.js\n\n      - name: Validate exact governance-only consolidation and affected QA readers\n"));
 const oldIntake=git("show",G12_PARITY_BASE+":.github/workflows/thpt-shared-bank-topic-intake.yml"),newIntake=git("show","HEAD:.github/workflows/thpt-shared-bank-topic-intake.yml");
 assert.equal(newIntake,oldIntake.trimEnd().replace("      - name: Retain per-ID LIVE comparison inventory\n        if: github.event.pull_request.base.sha == 'e29ff0e16f18981d7453e12502196054c1ea8197'\n        uses: actions/upload-artifact@v4\n        with:\n          name: thpt-bank-live-delta\n          path: |\n            ${{ runner.temp }}/thpt-bank-live-delta/live-delta-inventory.json\n            ${{ runner.temp }}/thpt-bank-live-delta/sgk-collection-stage-inventory.json\n            ${{ runner.temp }}/thpt-bank-live-delta/sgk-collection-candidates.json\n          if-no-files-found: ignore\n          retention-days: 14","      - name: Record reproducible LIVE inventory hashes without shared quota\n        if: github.event.pull_request.base.sha == 'e29ff0e16f18981d7453e12502196054c1ea8197'\n        run: |\n          # The pinned SOURCE/LIVE commits and existing audit script reproduce the inventory.\n          # Preserve exact evidence in logs; never upload to shared Actions storage.\n          dir=\"$RUNNER_TEMP/thpt-bank-live-delta\"\n          if test -d \"$dir\"; then\n            sha256sum \"$dir/live-delta-inventory.json\" \"$dir/sgk-collection-stage-inventory.json\" \"$dir/sgk-collection-candidates.json\"\n          fi"));
 console.log("PASS exact G12 public modal scope; source, Topic runtime, scorer, protected data unchanged");
}
// Owner P2 CĐ01: same exact affected scope on PR and main push.
const BANK_UI_DELTA_FILES=new Set(["docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","docs/assets/stylesheets/thpt-topic01-release-v1.css","scripts/test-thpt-shared-bank-intake-browser.cjs","scripts/test-thpt-release-impact.cjs",".github/workflows/deploy.yml"]);
function isBankUiDelta(files){return files.length===BANK_UI_DELTA_FILES.size&&new Set(files).size===files.length&&files.every(p=>BANK_UI_DELTA_FILES.has(p));}
// #1091 Written presentation only: exact shared adapter + its browser QA and scope classifier.
const BANK_WRITTEN_UI_FILES=new Set(["docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","scripts/test-thpt-shared-bank-intake-browser.cjs","scripts/test-thpt-release-impact.cjs"]);
function isBankWrittenUi(files){return files.length===BANK_WRITTEN_UI_FILES.size&&new Set(files).size===files.length&&files.every(p=>BANK_WRITTEN_UI_FILES.has(p));}
// R01 one batch: the scoped lane covers only this exact product and QA diff.
const TOPIC_BANK_BATCH_FILES=new Set([".github/workflows/deploy.yml",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/thpt-shared-bank-topic-intake.yml",".github/workflows/thpt-topic-w1-golden-release-qa.yml",".github/workflows/thpt-topic-w2-golden-release-qa.yml",".github/workflows/thpt-topic-w3-golden-release-qa.yml",".github/workflows/thpt-topic-w4-golden-release-qa.yml",".github/workflows/thpt-topic-w5-golden-release-qa.yml","docs/assets/javascripts/thpt-topic-w1-golden-v1.js","docs/assets/javascripts/thpt-topic-w2-golden-v1.js","docs/assets/javascripts/thpt-topic-w3-golden-v1.js","docs/assets/javascripts/thpt-topic-w4-golden-v1.js","docs/assets/javascripts/thpt-topic-w5-golden-v1.js","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","hooks/topic_markdown_fixes.py","prototypes/thpt/shared-items/exercise-bank/placements/cd21.json","prototypes/thpt/shared-items/exercise-bank/placements/cd22.json","scripts/assemble-thpt-site.cjs","scripts/build-thpt-shared-exercise-projection.py","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-shared-bank-intake-browser.cjs"]);
function isTopicBankBatch(files){return files.length===TOPIC_BANK_BATCH_FILES.size&&new Set(files).size===files.length&&files.every(p=>TOPIC_BANK_BATCH_FILES.has(p));}
// Exact preview-only SGK pilot: never authorizes a main deploy or private data changes.
const SGK_BANK_PILOT_FILES=new Set(["scripts/build-thpt-shared-exercise-projection.py","docs/assets/javascripts/thpt-golden-runtime-v1.js","scripts/test-thpt-shared-bank-scoring.cjs","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","hooks/topic_markdown_fixes.py","docs/assets/javascripts/thpt-r4-preview.js","docs/assets/javascripts/thpt-g10-reviewed-selfcheck-v1.js","scripts/test-thpt-shared-bank-intake-browser.cjs","scripts/test-thpt-golden-shared-runtime.cjs",".github/workflows/thpt-r4-preview-quality.yml","scripts/test-thpt-release-impact.cjs",".github/workflows/g-learning-brand-qa.yml",".github/workflows/skill-assessment-pilot-qa.yml"]);
// Scope-routing repair: preserve the historical exact 13-path profile and
// allow only the two additional workflow files in this approved QA delta.
const SGK_BANK_SCOPE_REPAIR_FILES=new Set([...SGK_BANK_PILOT_FILES,
 ".github/workflows/math-lab-25-release-intake-qa.yml",
 ".github/workflows/thpt-topic01-source-locked-release-qa.yml"]);
// R01 audit-only extension: read published snapshot, no runtime or data edit.
const SGK_BANK_LIVE_AUDIT_FILES=new Set([...SGK_BANK_SCOPE_REPAIR_FILES,
 "scripts/audit-thpt-shared-bank-live.py",".github/workflows/thpt-shared-bank-topic-intake.yml"]);
const SGK_G11_END_FILES=new Set([...SGK_BANK_LIVE_AUDIT_FILES,"docs/assets/javascripts/thpt-g11-reviewed-selfcheck-v1.js"]);
// Exact G12 mixed practice preview; never a main/deploy authorization.
const SGK_G12_PRACTICE_FILES=new Set([...SGK_G11_END_FILES,"docs/assets/javascripts/thpt-g12-golden-formative-modal-v1.js"]);
const SGK_G12_SUPPLEMENT_FILES=new Set([...SGK_G12_PRACTICE_FILES,"docs/assets/javascripts/thpt-g12-exp01-exp02-r01.js","docs/assets/javascripts/thpt-g12-yearend-r00.js","scripts/test-thpt-shared-bank-scoring.cjs"]);
const exactPaths=(files,allowed)=>files.length===allowed.size&&new Set(files).size===files.length&&files.every(p=>allowed.has(p));
// The previous exact product tree already passed every legacy suite and both
// assembled-site browsers. Reuse ONLY that evidence for this QA-only repair.
// A subsequent product change or base change requires a fresh impact proof.
const SGK_QA_VERIFIED_PRODUCT="401603b4315b190bb12e082932233b06b4ef7f30";
const SGK_QA_VERIFIED_BASE="e29ff0e16f18981d7453e12502196054c1ea8197";
const SGK_QA_ROUTING_DELTA=new Set(["scripts/test-thpt-release-impact.cjs",
 ".github/workflows/g-learning-brand-qa.yml",".github/workflows/skill-assessment-pilot-qa.yml",
 ".github/workflows/math-lab-25-release-intake-qa.yml",".github/workflows/thpt-topic01-source-locked-release-qa.yml"]);
const SGK_QA_LIVE_AUDIT_DELTA=new Set([...SGK_QA_ROUTING_DELTA,
 "scripts/audit-thpt-shared-bank-live.py",".github/workflows/thpt-shared-bank-topic-intake.yml"]);
const SGK_END_BATCH_REVIEWED_BLOBS={
 "scripts/build-thpt-shared-exercise-projection.py":"f7f82b313556d7b926a6ad7e926a1b5321e8f374",
 "hooks/topic_markdown_fixes.py":"d26f1324b20fd1ea2f27cfdc5e1c4d212f1cc38f",
 "docs/assets/javascripts/thpt-golden-runtime-v1.js":"9963521b3a32a0e82a62c4b273cbae6991b8cdad",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js":"4a2c3b05acccc7cde019ef2d39105e891af4af13",
 "docs/assets/javascripts/thpt-g10-reviewed-selfcheck-v1.js":"1abfe7cd9466de5725bbdeda98f0746ab0be4977",
 "scripts/test-thpt-shared-bank-intake-browser.cjs":"3ae42714dc2ffc44bef4cb4e21200555faf16024",
 ".github/workflows/thpt-r4-preview-quality.yml":"00277d9038e752d95eb15b13c8b917267f193324"
};
const SGK_END_BATCH_DELTA=new Set([...SGK_QA_LIVE_AUDIT_DELTA,...Object.keys(SGK_END_BATCH_REVIEWED_BLOBS)]);
const SGK_G11_END_REVIEWED_BLOBS={...SGK_END_BATCH_REVIEWED_BLOBS,
 "scripts/build-thpt-shared-exercise-projection.py":"890119defd2df65cb63315d96da9baa0557b7fc0",
 "hooks/topic_markdown_fixes.py":"2f97387198da5554058a470ec18411d8a7f0fc98",
 "docs/assets/javascripts/thpt-golden-runtime-v1.js":"4af9a3daa1251e284f71ff945bca63fe26c466fc",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js":"05a46ccd4b31d4b355ec7518506e39f81a6174e4",
 "docs/assets/javascripts/thpt-g11-reviewed-selfcheck-v1.js":"5b3a33a77759fd18e131e1cba52572b48203de81",
 "scripts/test-thpt-shared-bank-intake-browser.cjs":"5b133d7a3055ce5c35b110e5ec119200161e104d",
 ".github/workflows/thpt-r4-preview-quality.yml":"bd209069406358d1aac3cf4037857f8beb5522a4"
};
const SGK_G11_END_DELTA=new Set([...SGK_QA_LIVE_AUDIT_DELTA,...Object.keys(SGK_G11_END_REVIEWED_BLOBS)]);
// The G12 reference-only END batch changes only opt-in page projections
// and the shared public scorer/renderer. Legacy G12 scripts are unchanged.
const SGK_G12_END_REVIEWED_BLOBS={...SGK_G11_END_REVIEWED_BLOBS,
 "scripts/build-thpt-shared-exercise-projection.py":"3226cb71d0535182c71e5840d63f3d57fb0289af",
 "hooks/topic_markdown_fixes.py":"7534677de25ad116175f0630d3ab075aead0e06e",
 "docs/assets/javascripts/thpt-golden-runtime-v1.js":"f17337e20512de745d3272e69ec79d055c58e61a",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js":"c31ff345c8b3484507f1dbfe32da13b5da6dd0d7",
 "scripts/test-thpt-shared-bank-intake-browser.cjs":"6ced617dd5fa733043db3f254b7cdeddec7a8f3d",
 "scripts/audit-thpt-shared-bank-live.py":"6f59a1341420e339ee66044cb4a52cdd0a55b366",
 ".github/workflows/thpt-r4-preview-quality.yml":"85511f09ba425c9c1adb56dd81e0cd29be91a5c1"
};
// Scope proof for the reviewed G10 III–V public Practice extension.
const SGK_G10_PRACTICE_REVIEWED_BLOBS={...SGK_G12_END_REVIEWED_BLOBS,
 "scripts/build-thpt-shared-exercise-projection.py":"211a38465c956f9bb7f7c8a32db66cd224c3e579",
 "hooks/topic_markdown_fixes.py":"b0a10e529401277bdb0d93adccfb21a6276931cd",
 "docs/assets/javascripts/thpt-golden-runtime-v1.js":"4627f0a3903752246fcb4540258d98ecab25aada",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js":"74a8bff9b0c59f3b498917260f9c3aa0729cc07f",
 "docs/assets/javascripts/thpt-r4-preview.js":"23ea55afa720700a47e285fdb642694635cf1c7f",
 "scripts/test-thpt-shared-bank-intake-browser.cjs":"a30c8c7c9154f46e02eed2d53e49534a5bf7b5a7",
 ".github/workflows/thpt-r4-preview-quality.yml":"2d5b07baa675aa4bc64a34afdb7b299ec37c74d3"
};
// Exact completed G12 I–III preview: db66cb85, R4 46616476569, both engines SUCCESS.
// G12 IV–VI mixed adapter adds new Core and optional routing; keep prior boundary tests.
const SGK_VERIFIED_G12_PRACTICE_HEAD="db66cb855ef5c9dda82812551662eb7c85c02909";
const SGK_G12_PRACTICE_DELTA=new Set(["scripts/test-thpt-release-impact.cjs","scripts/build-thpt-shared-exercise-projection.py","hooks/topic_markdown_fixes.py","docs/assets/javascripts/thpt-golden-runtime-v1.js","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","docs/assets/javascripts/thpt-g12-golden-formative-modal-v1.js","scripts/test-thpt-shared-bank-intake-browser.cjs",".github/workflows/thpt-r4-preview-quality.yml"]);
const SGK_G12_PRACTICE_REVIEWED_BLOBS={
 "scripts/build-thpt-shared-exercise-projection.py": "d1566e84493d3cbd91cd6719afed5a1d025f22e3",
 "hooks/topic_markdown_fixes.py": "1e61d446b00223772e8991eae418c2282af356f1",
 "docs/assets/javascripts/thpt-golden-runtime-v1.js": "8e9d39ad0c49eefcb2e80a144d6567a7705f1a81",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js": "a2d0bd88827584bf638655e34451f3b83cfc456e",
 "docs/assets/javascripts/thpt-g12-golden-formative-modal-v1.js": "92242face8617bdad70f33d60731317a0a3f7b0e",
 "scripts/test-thpt-shared-bank-intake-browser.cjs": "dc256b66b45b575566ffa9d08aed0c81ab7f6dcf",
 ".github/workflows/thpt-r4-preview-quality.yml": "b6a01b02972e978518817f02390f53910d17d84f",
 "docs/assets/javascripts/thpt-r4-preview.js": "23ea55afa720700a47e285fdb642694635cf1c7f",
 "scripts/audit-thpt-shared-bank-live.py": "6f59a1341420e339ee66044cb4a52cdd0a55b366",
 "docs/assets/javascripts/thpt-g10-reviewed-selfcheck-v1.js": "1abfe7cd9466de5725bbdeda98f0746ab0be4977",
 "docs/assets/javascripts/thpt-g11-reviewed-selfcheck-v1.js": "5b3a33a77759fd18e131e1cba52572b48203de81"
};
function reuseG12PracticeEvidence(out,{base,event,ancestor,delta,blobProof}){
 return out.sgk_pilot==="true"&&event==="pull_request"&&base===SGK_QA_VERIFIED_BASE&&ancestor===true&&blobProof===true&&exactPaths(delta,SGK_G12_PRACTICE_DELTA);
}
// Route-family dispatch, independent of the number of chapters already integrated.
// A scope is selected by verified impact proof, never by caller preference.
// Each new route family declares only the actual delta from the last
// successful assembled-site snapshot. No cumulative per-grade reruns.
// Existing scoring, evidence, protected and assembly tests stay independent.
const SGK_AFFECTED_FAMILIES={
 G12_SUPPLEMENT:{
  ancestor:"76b21b6ae5d704c73e56d88d258176b58ffe506a", // R4 46635153707 SUCCESS both engines
  blobs:{
  "scripts/build-thpt-shared-exercise-projection.py": "55763e038d67c4e8a10882105a2fcd54f3ba86d7",
  "hooks/topic_markdown_fixes.py": "ca7897e0fd56ff110835c90d0728d7b6a3626985",
  "docs/assets/javascripts/thpt-golden-runtime-v1.js": "b31fc20f0a78e92c70c6fd8d6da47393bea7ec87",
  "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js": "04d16332d097b1f77a3bef724035d5543b2b416c",
  "docs/assets/javascripts/thpt-g12-exp01-exp02-r01.js": "1c994b31212434c0e406e091557820475af7032c",
  "docs/assets/javascripts/thpt-g12-yearend-r00.js": "60bfd039b4f7b276590dd81beeb0af6ae89c94ff",
  "scripts/test-thpt-shared-bank-intake-browser.cjs": "4e5114f46479363408452e02039fce6633bdcf7d",
  ".github/workflows/thpt-r4-preview-quality.yml": "622d70014fc249d80ddc83bd5d1236671d53cfe5",
  "scripts/test-thpt-shared-bank-scoring.cjs": "b282870739363308d6033a27c4c11f39c1e2e2a5"
}
 }
};
function reuseSgkFamilyEvidence(out,profile,{base,event,ancestor,delta,blobProof}){
 return out.sgk_pilot==="true"&&event==="pull_request"&&base===SGK_QA_VERIFIED_BASE&&ancestor===true&&blobProof===true&&exactPaths(delta,new Set(["scripts/test-thpt-release-impact.cjs",...Object.keys(profile.blobs)]));
}
function proveSgkFamilyEvidence(out,git){
 if(out.sgk_pilot!=="true"||process.env.GITHUB_EVENT_NAME!=="pull_request"||process.env.BASE_SHA!==SGK_QA_VERIFIED_BASE)return null;
 try{if(fs.existsSync("scripts/qa-thpt-exercise-release.cjs")){const q=require("./qa-thpt-exercise-release.cjs"),files=git("diff","--no-renames","--name-only",process.env.BASE_SHA+"...HEAD").split("\n").filter(Boolean);if(q.proveScope(git,process.env.BASE_SHA,files))return "PRODUCT_RELEASE"}}catch(error){console.warn("PRODUCT_RELEASE_SCOPE_UNPROVEN",error.message)}
 for(const [family,profile] of Object.entries(SGK_AFFECTED_FAMILIES)){
  try{
   git("merge-base","--is-ancestor",profile.ancestor,"HEAD");
   const delta=git("diff","--no-renames","--name-only",profile.ancestor,"HEAD").split("\n").filter(Boolean);
   const blobProof=Object.entries(profile.blobs).every(([p,sha])=>git("rev-parse","HEAD:"+p)===sha);
   if(reuseSgkFamilyEvidence(out,profile,{base:process.env.BASE_SHA,event:process.env.GITHUB_EVENT_NAME,ancestor:true,delta,blobProof}))return family;
  }catch(error){console.warn("SGK_FAMILY_SCOPE_UNPROVEN "+family,error.message)}
 }
 return null;
}
function selectSgkBrowserScope(out,practiceProof,family=null){
 return out.sgk_pilot==="true"&&(family&&(family==="PRODUCT_RELEASE"||Object.hasOwn(SGK_AFFECTED_FAMILIES,family))?family:practiceProof===true?"G12_PRACTICE":false)||"FULL";
}
// A missing impact proof on the active SGK cutover PR is a routing defect,
// not permission to spend another full-site QA round. Deliberate manual
// FULL QA and all other release lanes keep their existing behavior.
function requireActiveSgkScope(out,scope,pr){
 if(pr===1150&&(out.reason!=="OWNER_1091_PRE_CUTOVER_QA"||out.sgk_pilot!=="true"||scope==="FULL"))
  throw Error("SGK_QA_SCOPE_HOLD: PR #1150 has no proven affected route profile. Resolve exact changed dependencies and prior PASS before browser/legacy QA; do not auto-expand to FULL.");
}
function activeSgkPr(){
 if(process.env.GITHUB_EVENT_NAME!=="pull_request")return 0;
 const match=/^refs\/pull\/(\d+)\/(?:merge|head)$/.exec(process.env.GITHUB_REF||"");
 if(Number(match?.[1])!==1150)return 0;
 // Some existing lightweight workflows classify without BASE_SHA. Use the
 // same trusted event base instead of unnecessarily losing PASS reuse proof.
 if(!process.env.BASE_SHA&&process.env.GITHUB_EVENT_PATH){
  const event=JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH,"utf8"));
  if(event.number!==1150||!event.pull_request?.base?.sha)throw Error("SGK_QA_SCOPE_HOLD: missing exact PR base");
  process.env.BASE_SHA=event.pull_request.base.sha;
 }
 return 1150;
}
function proveG12PracticeEvidence(out,git){
 if(out.sgk_pilot!=="true"||process.env.GITHUB_EVENT_NAME!=="pull_request"||process.env.BASE_SHA!==SGK_QA_VERIFIED_BASE)return false;
 try{
  git("merge-base","--is-ancestor",SGK_VERIFIED_G12_PRACTICE_HEAD,"HEAD");
  const delta=git("diff","--no-renames","--name-only",SGK_VERIFIED_G12_PRACTICE_HEAD,"HEAD").split("\n").filter(Boolean);
  const blobProof=Object.entries(SGK_G12_PRACTICE_REVIEWED_BLOBS).every(([p,sha])=>git("rev-parse","HEAD:"+p)===sha);
  return reuseG12PracticeEvidence(out,{base:process.env.BASE_SHA,event:process.env.GITHUB_EVENT_NAME,ancestor:true,delta,blobProof});
 }catch(error){console.warn("SGK_G12_PRACTICE_SCOPE_UNPROVEN",error.message);return false}
}
function reuseSgkLegacyEvidence(out,{base,event,ancestor,delta,blobProof=false}){
 return event==="pull_request"&&out.sgk_pilot==="true"&&base===SGK_QA_VERIFIED_BASE&&ancestor===true&&
  (exactPaths(delta,SGK_QA_ROUTING_DELTA)||exactPaths(delta,SGK_QA_LIVE_AUDIT_DELTA)||(blobProof===true&&(exactPaths(delta,SGK_END_BATCH_DELTA)||exactPaths(delta,SGK_G11_END_DELTA))));
}
function proveSgkLegacyEvidence(out){
 if(out.sgk_pilot!=="true"||process.env.GITHUB_EVENT_NAME!=="pull_request"||process.env.BASE_SHA!==SGK_QA_VERIFIED_BASE)return false;
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}).trim();
 // Any absent history, failed command or extra product/test change fails closed.
 // The exact G12 delta is exercised in the mixed-hub lane, including opt-out IV–VI.
 if(proveSgkFamilyEvidence(out,git)||proveG12PracticeEvidence(out,git))return true;
 try{
  git("merge-base","--is-ancestor",SGK_QA_VERIFIED_PRODUCT,"HEAD");
  const delta=git("diff","--no-renames","--name-only",SGK_QA_VERIFIED_PRODUCT,"HEAD").split("\n").filter(Boolean);
  const blobProof=[[SGK_END_BATCH_DELTA,SGK_END_BATCH_REVIEWED_BLOBS],[SGK_G11_END_DELTA,SGK_G11_END_REVIEWED_BLOBS],[SGK_G11_END_DELTA,SGK_G12_END_REVIEWED_BLOBS],[SGK_G11_END_DELTA,SGK_G10_PRACTICE_REVIEWED_BLOBS]].some(([paths,blobs])=>exactPaths(delta,paths)&&Object.entries(blobs).every(([p,sha])=>git("rev-parse","HEAD:"+p)===sha));
  return reuseSgkLegacyEvidence(out,{base:process.env.BASE_SHA,event:process.env.GITHUB_EVENT_NAME,ancestor:true,delta,blobProof});
 }catch(error){console.warn("SGK_LEGACY_SCOPE_UNPROVEN",error.message);return false}
}
// Exact 4eebddbf preview PASS: R4 46456803332, both browser jobs SUCCESS.
// Practice-only delta adds routes and modal grouping, not existing END logic.
const SGK_VERIFIED_END_HEAD="4eebddbf8d765797b133ef766f4de2830d3b6b53";
const SGK_PRACTICE_ONLY_DELTA=new Set([
 ".github/workflows/thpt-r4-preview-quality.yml",
 "docs/assets/javascripts/thpt-golden-runtime-v1.js",
 "docs/assets/javascripts/thpt-r4-preview.js",
 "docs/assets/javascripts/thpt-topic01-release-tabs-v1.js",
 "hooks/topic_markdown_fixes.py",
 "scripts/build-thpt-shared-exercise-projection.py",
 "scripts/test-thpt-release-impact.cjs",
 "scripts/test-thpt-shared-bank-intake-browser.cjs"
]);
function reuseSgkEndEvidence(out,{base,event,ancestor,delta,blobProof}){
 return out.sgk_pilot==="true"&&event==="pull_request"&&base===SGK_QA_VERIFIED_BASE&&ancestor===true&&blobProof===true&&exactPaths(delta,SGK_PRACTICE_ONLY_DELTA);
}
function proveSgkEndEvidence(out){
 if(out.sgk_pilot!=="true"||process.env.GITHUB_EVENT_NAME!=="pull_request"||process.env.BASE_SHA!==SGK_QA_VERIFIED_BASE)return false;
 const cp=require("node:child_process"),git=(...args)=>cp.execFileSync("git",args,{encoding:"utf8"}).trim();
 try{
  if(proveSgkFamilyEvidence(out,git)||proveG12PracticeEvidence(out,git))return true;
  git("merge-base","--is-ancestor",SGK_VERIFIED_END_HEAD,"HEAD");
  // Preserve the completed III–V practice evidence only on its actual descendant.
  git("merge-base","--is-ancestor","2015020497efaad4bd4ca47b59b03d090f503676","HEAD");
  const delta=git("diff","--no-renames","--name-only",SGK_VERIFIED_END_HEAD,"HEAD").split("\n").filter(Boolean);
  const blobProof=Object.entries(SGK_G10_PRACTICE_REVIEWED_BLOBS).every(([p,sha])=>git("rev-parse","HEAD:"+p)===sha);
  return reuseSgkEndEvidence(out,{base:process.env.BASE_SHA,event:process.env.GITHUB_EVENT_NAME,ancestor:true,delta,blobProof});
 }catch(error){console.warn("SGK_END_SCOPE_UNPROVEN",error.message);return false}
}

/* Owner 04/12: publish the already browser-verified R3 batch, not a new
 * academic acceptance. Reuse only exact accepted product and test bytes.
 * Changed release routing metadata is separately verified on the PR. */
const R3_ACCEPTED="ed66331fbaf87216b94a423f58105eca288c175f",R3_BASE="b596f9f3150c4dcd893416f28e0f68f485edc580";
const R3_RELEASE_META=new Set(["scripts/test-thpt-release-impact.cjs",".github/workflows/deploy.yml",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-topic01-source-locked-release-qa.yml",".github/workflows/math-lab-25-release-intake-qa.yml",".github/workflows/thpt-scoped-release-qa.yml"]);
const R3_NEXT_BASE="84cac23e31a16dcf45520ce8e04a98bc4cb7d674",R3_NEXT_ACCEPTED="b698c9e88f3cd550fb58d6dbc16131b1adb00653",R3_NEXT_META=new Set(["scripts/test-thpt-release-impact.cjs",".github/workflows/math-lab-25-release-intake-qa.yml"]);
const R3_FINAL_BASE="9c01578549c9e12d1a4b963ac341081e0ab115b4",R3_FINAL_ACCEPTED="adb16b6de121d30cf85055a2d0ce3992bb40160d",R3_FINAL_META=new Set(["scripts/test-thpt-release-impact.cjs"]);
const R3_LABEL_BASE="041ae7e1523a272a196a5676ff41606a53866448",R3_LABEL_ACCEPTED="2dbdcb0569b9702aec4ac1826b7e0bf16c160727",R3_LABEL_META=new Set(["scripts/test-thpt-release-impact.cjs"]);
// Exact recovery of merged #1158: product unchanged; repair only the
// publication receipt requirement to match actual path-triggered PR scope.
const R3_LABEL_RECOVERY_BASE="4307768fdd30c8cd4707804d723be6174209074f",R3_LABEL_RECOVERY_PR="2e0026c8f11e2905306a44224c2d10c009fb82fc";
const R3_LABEL_RECOVERY_META=new Set(["scripts/test-thpt-release-impact.cjs",".github/workflows/deploy.yml"]);
const R3_LABEL_REQUIRED_PR=["Roadmap PR Quality","THPT Safe Main Push Deploy Scope QA (no deploy)","Scoped SGK Lesson Release QA (no deploy)","THPT R4 MkDocs Preview QA (no deploy)","THPT Topic Knowledge shared math and tab QA (no deploy)"];
const R3_OWNER_UI_BASE="bca1ca5eaa0e76054e812ffd586907362d847c0d",R3_OWNER_UI_ACCEPTED="14eb9973d01a56623f2c74cc6737f6937c2beffb";
const R3_OWNER_UI_META=new Set(["scripts/test-thpt-release-impact.cjs"]);
const R3_CATALOG_BASE="ab384b00394474140a799d04452e93f1d3c4b0e0",R3_CATALOG_ACCEPTED="e9eb24e66896dc1a6970160ed215d44a835b8bb6",R3_CATALOG_META=new Set(["scripts/test-thpt-release-impact.cjs"]);
const R3_HEADER_BASE="e918ee1df19f5748325113c3550633afb4722dd9",R3_HEADER_ACCEPTED="f1fafa3c220fdc84308f4f7077a3f86a1240d301",R3_HEADER_META=new Set(["scripts/test-thpt-release-impact.cjs"]);
const R3_EXERCISE_BASE="3f91a9147afd6f569fca1be88c5854a8342e9559",R3_EXERCISE_ACCEPTED="0dfd4bfb76307e4aae897b42c347793e581dbbb2",R3_EXERCISE_META=new Set(["scripts/test-thpt-release-impact.cjs"]);
// R02 uses the existing exact-product receipt route, not a new UI gate.
const R02_BASE="7a6053d84ce1a4fc2376629d2360bcbff8d75906",R02_ACCEPTED="b3ce42dd9006793562ccb2c4cd3f9a2b06864c1e",R02_META=new Set(["scripts/test-thpt-release-impact.cjs"]);
const R02_PATHS=new Set([...R02_META,"scripts/assemble-thpt-site.cjs","scripts/qa-thpt-exercise-release.cjs",".github/workflows/thpt-visual-r3-pilot-qa.yml"]);
const R05_ACCEPTED="a4cad5846c631b24815e976369ad6c01b004be00",R05_META=new Set(["scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-topic-w1-golden-release-qa.yml",".github/workflows/thpt-topic-w2-golden-release-qa.yml",".github/workflows/thpt-topic-w3-golden-release-qa.yml",".github/workflows/thpt-topic-w4-golden-release-qa.yml",".github/workflows/thpt-topic-w5-golden-release-qa.yml",".github/workflows/thpt-topic01-source-locked-release-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-shared-editorial-source-equivalent-qa.yml",".github/workflows/sgk-golden-first-paint-qa.yml"]);
const R05_PATHS=new Set([".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-shared-editorial-source-equivalent-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml",".github/workflows/thpt-topic-w1-golden-release-qa.yml",".github/workflows/thpt-topic-w2-golden-release-qa.yml",".github/workflows/thpt-topic-w3-golden-release-qa.yml",".github/workflows/thpt-topic-w4-golden-release-qa.yml",".github/workflows/thpt-topic-w5-golden-release-qa.yml",".github/workflows/thpt-topic01-source-locked-release-qa.yml",".github/workflows/thpt-visual-r3-pilot-qa.yml","docs/thpt-preview/chuyen-de/cd01/kien-thuc.md","docs/thpt-preview/chuyen-de/cd01/luyen-tap.md","docs/thpt-preview/chuyen-de/cd01/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd02/kien-thuc.md","docs/thpt-preview/chuyen-de/cd02/luyen-tap.md","docs/thpt-preview/chuyen-de/cd02/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd03/kien-thuc.md","docs/thpt-preview/chuyen-de/cd03/luyen-tap.md","docs/thpt-preview/chuyen-de/cd03/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd04/kien-thuc.md","docs/thpt-preview/chuyen-de/cd04/luyen-tap.md","docs/thpt-preview/chuyen-de/cd04/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd05/kien-thuc.md","docs/thpt-preview/chuyen-de/cd05/luyen-tap.md","docs/thpt-preview/chuyen-de/cd05/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd06/kien-thuc.md","docs/thpt-preview/chuyen-de/cd06/luyen-tap.md","docs/thpt-preview/chuyen-de/cd06/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd07/kien-thuc.md","docs/thpt-preview/chuyen-de/cd07/luyen-tap.md","docs/thpt-preview/chuyen-de/cd07/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd08/kien-thuc.md","docs/thpt-preview/chuyen-de/cd08/luyen-tap.md","docs/thpt-preview/chuyen-de/cd08/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd09/kien-thuc.md","docs/thpt-preview/chuyen-de/cd09/luyen-tap.md","docs/thpt-preview/chuyen-de/cd09/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd10/kien-thuc.md","docs/thpt-preview/chuyen-de/cd10/luyen-tap.md","docs/thpt-preview/chuyen-de/cd10/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd11/kien-thuc.md","docs/thpt-preview/chuyen-de/cd11/luyen-tap.md","docs/thpt-preview/chuyen-de/cd11/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd12/kien-thuc.md","docs/thpt-preview/chuyen-de/cd12/luyen-tap.md","docs/thpt-preview/chuyen-de/cd12/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd13/kien-thuc.md","docs/thpt-preview/chuyen-de/cd13/luyen-tap.md","docs/thpt-preview/chuyen-de/cd13/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd14/kien-thuc.md","docs/thpt-preview/chuyen-de/cd14/luyen-tap.md","docs/thpt-preview/chuyen-de/cd14/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd15/kien-thuc.md","docs/thpt-preview/chuyen-de/cd15/luyen-tap.md","docs/thpt-preview/chuyen-de/cd15/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd16/kien-thuc.md","docs/thpt-preview/chuyen-de/cd16/luyen-tap.md","docs/thpt-preview/chuyen-de/cd16/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd17/kien-thuc.md","docs/thpt-preview/chuyen-de/cd17/luyen-tap.md","docs/thpt-preview/chuyen-de/cd17/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd18/kien-thuc.md","docs/thpt-preview/chuyen-de/cd18/luyen-tap.md","docs/thpt-preview/chuyen-de/cd18/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd19/kien-thuc.md","docs/thpt-preview/chuyen-de/cd19/luyen-tap.md","docs/thpt-preview/chuyen-de/cd19/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd20/kien-thuc.md","docs/thpt-preview/chuyen-de/cd20/luyen-tap.md","docs/thpt-preview/chuyen-de/cd20/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd21/kien-thuc.md","docs/thpt-preview/chuyen-de/cd21/luyen-tap.md","docs/thpt-preview/chuyen-de/cd21/tu-kiem-tra.md","docs/thpt-preview/chuyen-de/cd22/kien-thuc.md","docs/thpt-preview/chuyen-de/cd22/luyen-tap.md","docs/thpt-preview/chuyen-de/cd22/tu-kiem-tra.md","docs/thpt-preview/sgk/chuong-i/bai-1.md","docs/thpt-preview/sgk/chuong-i/bai-2.md","docs/thpt-preview/sgk/chuong-ii/bai-3.md","docs/thpt-preview/sgk/chuong-ii/bai-4.md","docs/thpt-preview/sgk/chuong-iii/bai-5.md","docs/thpt-preview/sgk/chuong-iii/bai-6.md","docs/thpt-preview/sgk/chuong-iv/bai-10.md","docs/thpt-preview/sgk/chuong-iv/bai-11.md","docs/thpt-preview/sgk/chuong-iv/bai-7.md","docs/thpt-preview/sgk/chuong-iv/bai-8.md","docs/thpt-preview/sgk/chuong-iv/bai-9.md","docs/thpt-preview/sgk/chuong-ix/bai-26.md","docs/thpt-preview/sgk/chuong-ix/bai-27.md","docs/thpt-preview/sgk/chuong-v/bai-12.md","docs/thpt-preview/sgk/chuong-v/bai-13.md","docs/thpt-preview/sgk/chuong-v/bai-14.md","docs/thpt-preview/sgk/chuong-vi/bai-15.md","docs/thpt-preview/sgk/chuong-vi/bai-16.md","docs/thpt-preview/sgk/chuong-vi/bai-17.md","docs/thpt-preview/sgk/chuong-vi/bai-18.md","docs/thpt-preview/sgk/chuong-vii/bai-19.md","docs/thpt-preview/sgk/chuong-vii/bai-20.md","docs/thpt-preview/sgk/chuong-vii/bai-21.md","docs/thpt-preview/sgk/chuong-vii/bai-22.md","docs/thpt-preview/sgk/chuong-viii/bai-23.md","docs/thpt-preview/sgk/chuong-viii/bai-24.md","docs/thpt-preview/sgk/chuong-viii/bai-25.md","docs/thpt-preview/sgk/core/ham-so-bac-hai.md","docs/thpt-preview/sgk/lop-11/chuong-i/bai-1.md","docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md","docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md","docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md","docs/thpt-preview/sgk/lop-12/chuong-vi/bai-18.md","docs/thpt-preview/thu-vien/tu-luan-chuong-i.md","docs/thpt-preview/thu-vien/tu-luan-chuong-ii.md","docs/thpt-preview/thu-vien/tu-luan-chuong-iii.md","docs/thpt-preview/thu-vien/tu-luan-chuong-iv-b07-b08.md","docs/thpt-preview/thu-vien/tu-luan-chuong-iv-b09-b11.md","docs/thpt-preview/thu-vien/tu-luan-chuong-ix.md","docs/thpt-preview/thu-vien/tu-luan-chuong-v-b13-b14.md","docs/thpt-preview/thu-vien/tu-luan-chuong-vii.md","docs/thpt-preview/thu-vien/tu-luan-chuong-viii.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-i-b01-b02.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-ii.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-iii.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-iv.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-ix.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-v.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-vi.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-vii.md","docs/thpt-preview/thu-vien/tu-luan-g11-chuong-viii.md","docs/thpt-preview/thu-vien/tu-luan.md","prototypes/thpt/shared-items/exercise-bank/README.md","prototypes/thpt/shared-items/exercise-bank/import-manifest.json","scripts/assemble-thpt-site.cjs","scripts/build-thpt-shared-exercise-projection.py","scripts/qa-thpt-exercise-release.cjs","scripts/test-thpt-release-impact.cjs"]);
function r05PathScope(files){return r3ExactMetadata(files,R05_PATHS)}
function r05ExactProduct(base,files){
 if(base!==R02_BASE||!r05PathScope(files))return false;
 const cp=require("node:child_process"),git=(...a)=>cp.execFileSync("git",a,{encoding:"utf8"}).trim();
 try{
  git("merge-base","--is-ancestor",R05_ACCEPTED,"HEAD");
  const delta=git("diff","--no-renames","--name-only",R05_ACCEPTED,"HEAD").split("\n").filter(Boolean);
  const full=git("diff","--no-renames","--name-only",base,"HEAD").split("\n").filter(Boolean);
  return r3ExactMetadata(delta,R05_META)&&r05PathScope(full);
 }catch{return false}
}
function r3RequiredPR(base){
 if(base===R02_BASE)return R3_LABEL_REQUIRED_PR;
 if(base===R3_OWNER_UI_BASE||base===R3_CATALOG_BASE||base===R3_HEADER_BASE)return [...R3_LABEL_REQUIRED_PR,"Math Lab 25 RELEASE intake QA (NO DEPLOY)"];
 return base===R3_LABEL_BASE||base===R3_LABEL_RECOVERY_BASE?R3_LABEL_REQUIRED_PR:[...R3_LABEL_REQUIRED_PR,"THPT Shared Bank Topic Intake (no deploy)","THPT Topic01 source-locked release QA (NO DEPLOY)","Math Lab 25 RELEASE intake QA (NO DEPLOY)"];
}
function r3ExactMetadata(delta,metadata){return delta.length===metadata.size&&new Set(delta).size===metadata.size&&delta.every(p=>metadata.has(p))}
function r3AcceptedProduct(base,files){
 if(r05ExactProduct(base,files))return true;
 const accepted=base===R3_BASE?R3_ACCEPTED:base===R3_NEXT_BASE?R3_NEXT_ACCEPTED:base===R3_FINAL_BASE?R3_FINAL_ACCEPTED:(base===R3_LABEL_BASE||base===R3_LABEL_RECOVERY_BASE)?R3_LABEL_ACCEPTED:base===R3_OWNER_UI_BASE?R3_OWNER_UI_ACCEPTED:base===R3_CATALOG_BASE?R3_CATALOG_ACCEPTED:base===R3_HEADER_BASE?R3_HEADER_ACCEPTED:base===R3_EXERCISE_BASE?R3_EXERCISE_ACCEPTED:base===R02_BASE?R02_ACCEPTED:null;
 const metadata=base===R3_BASE?R3_RELEASE_META:base===R3_NEXT_BASE?R3_NEXT_META:base===R3_LABEL_RECOVERY_BASE?R3_LABEL_RECOVERY_META:base===R3_LABEL_BASE?R3_LABEL_META:base===R3_OWNER_UI_BASE?R3_OWNER_UI_META:base===R3_CATALOG_BASE?R3_CATALOG_META:base===R3_HEADER_BASE?R3_HEADER_META:base===R3_EXERCISE_BASE?R3_EXERCISE_META:base===R02_BASE?R02_META:R3_FINAL_META;
 if(!accepted)return false;
 const cp=require("node:child_process"),git=(...a)=>cp.execFileSync("git",a,{encoding:"utf8"}).trim();
 try{
  git("merge-base","--is-ancestor",accepted,"HEAD");
  const delta=git("diff","--no-renames","--name-only",accepted,"HEAD").split("\n").filter(Boolean);
  const full=git("diff","--no-renames","--name-only",base,"HEAD").split("\n").filter(Boolean).sort();
  return r3ExactMetadata(delta,metadata)&&JSON.stringify(full)===JSON.stringify([...files].sort())&&(base!==R3_LABEL_RECOVERY_BASE||r3ExactMetadata(full,R3_LABEL_RECOVERY_META))&&(base!==R02_BASE||r3ExactMetadata(full,R02_PATHS));
 }catch(e){return false}
}
function proveR3AcceptedRelease(){
 const cp=require("node:child_process"),git=(...a)=>cp.execFileSync("git",a,{encoding:"utf8"}).trim();
 const base=process.env.BASE_SHA||process.env.BEFORE_SHA;
 const files=git("diff","--no-renames","--name-only",base,"HEAD").split("\n").filter(Boolean);
 assert(r3AcceptedProduct(base,files),"R3 exact accepted product/routing boundary failed");
 const api=p=>JSON.parse(cp.execFileSync("gh",["api","repos/"+process.env.GITHUB_REPOSITORY+"/"+p],{encoding:"utf8"}));
 const receipts=r05ExactProduct(base,files)?[
  [47475641841,R02_ACCEPTED,145534386958,["Verify exact canonical boundary delta","Build and verify exact canonical route data","Actual canonical route and no-fallback browser checks"]],
  [47524341346,R05_ACCEPTED,145687353692,["Verify R05 source scope and reference joins","Build and verify exact canonical route data","Actual affected source-template browser checks"]]
 ]:base===R02_BASE?[
  [47475641841,R02_ACCEPTED,145534386958,["Verify exact canonical boundary delta","Build and verify exact canonical route data","Actual canonical route and no-fallback browser checks"]]
 ]:base===R3_EXERCISE_BASE?[
  [47470752730,R3_EXERCISE_ACCEPTED,145518510758,["Verify exact exercise shell delta","Build assembled product and protect canonical projection","Actual complete exercise page browser checks"]]
 ]:base===R3_HEADER_BASE?[
  [47465733181,R3_HEADER_ACCEPTED,145501926029,["Verify exact knowledge header delta","Build assembled product and protect canonical projection","Actual knowledge header browser checks only"]]
 ]:base===R3_CATALOG_BASE?[
  [47462711314,R3_CATALOG_ACCEPTED,145491896669,["Verify exact catalog layout delta","Build assembled product and protect canonical projection","Actual catalog layout browser checks only"]]
 ]:base===R3_OWNER_UI_BASE?[
  [47460619829,R3_OWNER_UI_ACCEPTED,145484996946,["Verify exact owner UI delta","Build assembled product and protect canonical projection","Actual owner UI browser checks only"]]
 ]:(base===R3_LABEL_BASE||base===R3_LABEL_RECOVERY_BASE)?[
  [47364911596,R3_LABEL_ACCEPTED,145151959535,["Verify exact SGK display label delta","Reuse prior exact product five successful browser profiles","Build assembled product and verify all named skill memberships","Progress detail and skill map actual browser QA only"]]
 ]:base===R3_FINAL_BASE?[
  [47357545455,R3_FINAL_ACCEPTED,145125993283,["Verify exact final catalog shell delta","Build actual assembled product and check canonical scoring contract","Catalog and native shell actual browser QA","Progress detail actual browser QA only"]]
 ]:base===R3_NEXT_BASE?[
  [47351796580,R3_NEXT_ACCEPTED,145105879186,["Verify exact final catalog shell delta","Build actual assembled product and check canonical scoring contract","Catalog and native shell actual browser QA","Progress detail actual browser QA only"]]
 ]:[
  [47332304522,"4b29d2f248ffaf60aaad565e414ee8cbfc3cb572",145038769430,["Verify exact isolated pilot scope and unchanged Math Lab engine","Build actual assembled product and check canonical scoring contract","Targeted real browser checks (choice and hierarchy only)"]],
  [47334556563,R3_ACCEPTED,145046493144,["Verify exact isolated pilot scope and unchanged Math Lab engine","Resolve browser impact against exact accepted component snapshot","Build actual assembled product and check canonical scoring contract","Browser checks by verified component impact"]]
 ];
 for(const [id,head,job,steps] of receipts){
  const run=api("actions/runs/"+id),j=api("actions/jobs/"+job);
  assert.equal(run.head_sha,head);assert.equal(run.event,"push");assert.equal(run.head_branch,"release/thpt-visual-r3-20261203");assert.equal(run.status,"completed");assert.equal(run.conclusion,"success");
  assert.equal(j.run_id,id);assert.equal(j.conclusion,"success");
  for(const name of steps)assert(j.steps.some(s=>s.name===name&&s.conclusion==="success"),name);
 }
 if(base===R3_LABEL_RECOVERY_BASE){
  const failed=api("actions/runs/47437450374"),pr=api("pulls/1158");
  assert.equal(failed.head_sha,base);assert.equal(failed.event,"push");assert.equal(failed.status,"completed");assert.equal(failed.conclusion,"failure");
  assert.equal(pr.merged,true);assert.equal(pr.merge_commit_sha,base);assert.equal(pr.head.sha,R3_LABEL_RECOVERY_PR);assert.equal(pr.base.sha,R3_LABEL_BASE);
  assert.equal(git("rev-parse",R3_LABEL_RECOVERY_PR+"^{tree}"),git("rev-parse",base+"^{tree}"));
  const runs=api("actions/runs?head_sha="+R3_LABEL_RECOVERY_PR+"&event=pull_request&per_page=100").workflow_runs;
  proveR3PRRuns(runs,R3_LABEL_RECOVERY_PR,R3_LABEL_BASE,api);
  console.log("PASS exact merged #1158 product and five prior PR gates; recovery changes QA routing only");
 }
 console.log("PASS exact R3 accepted product and actual two-engine component receipts; no academic or full R3 completion claim");
}
function proveR3PRRuns(runs,head,base,api){
 const latest=new Map();
 for(const r of runs.filter(r=>r.head_sha===head&&r.event==="pull_request").sort((a,b)=>b.id-a.id))if(!latest.has(r.name))latest.set(r.name,r);
 for(const name of r3RequiredPR(base))assert(latest.get(name)?.status==="completed"&&latest.get(name)?.conclusion==="success","Required exact PR QA missing: "+name);
 for(const r of latest.values())assert(r.status==="completed"&&r.conclusion==="success",r.name);
 const run=latest.get("THPT R4 MkDocs Preview QA (no deploy)"),jobs=api("actions/runs/"+run.id+"/jobs?per_page=100").jobs;
 assert(jobs.some(j=>j.name==="R3 exact accepted product and protected contract"&&j.conclusion==="success"),"Exact R3 protected contract missing");
}
function proveR3PRFile(){
 const api=p=>JSON.parse(require("node:child_process").execFileSync("gh",["api","repos/"+process.env.GITHUB_REPOSITORY+"/"+p],{encoding:"utf8"}));
 const base=process.env.BASE_SHA,head=process.env.PR_HEAD;
 assert([R3_BASE,R3_NEXT_BASE,R3_FINAL_BASE,R3_LABEL_BASE,R3_LABEL_RECOVERY_BASE,R3_OWNER_UI_BASE,R3_CATALOG_BASE,R3_HEADER_BASE,R3_EXERCISE_BASE,R02_BASE].includes(base));assert(/^[0-9a-f]{40}$/.test(head));
 proveR3PRRuns(JSON.parse(require("node:fs").readFileSync(process.argv[3],"utf8")).workflow_runs,head,base,api);
}
// Route-owned UI impact plan. This is a pilot proof, not permission to skip
// the established PR or deployment gate. Shared/global/protected/unknown files
// remain FULL until a proven route plan is adopted by both consumers.
// Map stable route ownership, never a PR number, date, commit or batch.
const LOCAL_UI_ROUTES = Object.freeze({
 home:{route:"thcs/",paths:["docs/thcs/index.md","docs/assets/javascripts/study-scene-v1.js"],test:"scripts/test-home-style-v1.js"},
 catalog:{route:"hoc-theo-lop/",paths:["docs/hoc-theo-lop/index.md","docs/assets/javascripts/class-learning-v1.js"],test:"scripts/test-class-learning-entry.js"},
 // Shadow pilot only: shared presentation adapters require consumer coverage,
 // not a general permission to classify every change in these files as local.
 topic:{route:"kien-thuc/",paths:["docs/assets/javascripts/math-knowledge-r19-semantic.js","docs/assets/javascripts/thpt-r4-preview.js","docs/kien-thuc/index.md"],test:"scripts/test-math-knowledge-r17-original-source-integrity.js"}
});
const LOCAL_UI_PROOF_PATHS = new Set([
 "scripts/test-thpt-release-impact.cjs",
 ".github/workflows/qa-pr.yml",
 "scripts/test-home-style-v1.js",
 "scripts/test-class-learning-entry.js",
 "scripts/test-math-learner-nav-library-r2-browser.py",
 "scripts/test-math-knowledge-r30-ux-browser.py"
]);
function planLocalUiImpact(paths,{manual=false}={}){
 const hold=reason=>({scope:"FULL",reason,routes:[],tests:[],activation_ready:false});
 if(manual)return hold("MANUAL_FULL_REQUEST");
 if(!Array.isArray(paths)||!paths.length||new Set(paths).size!==paths.length||
    paths.some(p=>typeof p!=="string"||!p||p!==p.trim()||p.includes("..")||p.includes("\\")||p.startsWith("/")))
  return hold("UNSAFE_OR_EMPTY_DIFF");
 const routes=Object.entries(LOCAL_UI_ROUTES);
 const selected=routes.filter(([,r])=>r.paths.some(p=>paths.includes(p)));
 // Shared Golden adapter is permitted ONLY in shadow proof, never in classify().
 // Require both paired changes; partial adapters remain FULL.
 if(selected.some(([k])=>k==="topic")&&!LOCAL_UI_ROUTES.topic.paths.every(p=>paths.includes(p)))return hold("UNPROVEN_SHARED_UI_DELTA");
 if(!selected.length||paths.some(p=>!LOCAL_UI_PROOF_PATHS.has(p)&&!routes.some(([,r])=>r.paths.includes(p))))
  return hold("SHARED_PROTECTED_OR_UNRECOGNIZED_CHANGE");
 return {scope:"UI_COMPONENT",reason:"ROUTE_OWNED_UI",routes:selected.map(([key,r])=>r.route),
  tests:selected.map(([key,r])=>r.test),activation_ready:false,
  proof_controls_changed:paths.filter(p=>LOCAL_UI_PROOF_PATHS.has(p))};
}
function selfTestLocalUiImpact(){
 const home="docs/thcs/index.md", catalog="docs/hoc-theo-lop/index.md", js="docs/assets/javascripts/class-learning-v1.js";
 assert.equal(planLocalUiImpact([home]).scope,"UI_COMPONENT");
 assert.deepEqual(planLocalUiImpact([catalog,js]).routes,["hoc-theo-lop/"]);
 assert.deepEqual(planLocalUiImpact([home,catalog,js]).routes,["thcs/","hoc-theo-lop/"]);
 assert.equal(planLocalUiImpact([home,catalog,js,".github/workflows/qa-pr.yml"]).activation_ready,false);
 assert.deepEqual(planLocalUiImpact([...LOCAL_UI_ROUTES.topic.paths]).routes,["kien-thuc/"]);
 assert.equal(planLocalUiImpact([LOCAL_UI_ROUTES.topic.paths[0]]).scope,"FULL");
 assert.equal(planLocalUiImpact(["docs/kien-thuc/index.md"]).scope,"FULL");
 assert.equal(planLocalUiImpact([...LOCAL_UI_ROUTES.topic.paths,"docs/assets/javascripts/assessment-engine-v1.js"]).scope,"FULL");
 for(const p of ["docs/assets/javascripts/learner-evidence-v1.js","docs/assets/javascripts/practice-engine-v2.js","docs/assets/javascripts/firebase-gemini-v1.js","docs/assets/data/assessment/private.json","docs/assets/stylesheets/site-design-system.css","docs/assets/javascripts/route-module-loader-v2.js","mkdocs.yml","hooks/topic_markdown_fixes.py","docs/kien-thuc/02-so-va-phep-tinh/index.md","docs/unknown.md","scripts/unknown.cjs","../docs/thcs/index.md"]){
  assert.equal(planLocalUiImpact([home,p]).scope,"FULL",p);
 }
 for(const paths of [[],[home,home],[".github/workflows/qa-pr.yml"],[null]])assert.equal(planLocalUiImpact(paths).scope,"FULL");
 assert.equal(planLocalUiImpact([home],{manual:true}).scope,"FULL");
 console.log("PASS route-owned UI plan; local/mixed route cases and protected/shared/unknown negative cases; existing release gates unchanged");
}

function classify(paths,{manual=false,base="",prIntake=false,sgkPilot=false,sgkProductRelease=false,r3Verified=false}={}){
 const files=paths.map(s=>s.trim()).filter(Boolean);
 if(manual)return {impact:"FULL",full_suite:"true",changed_lessons:"",reason:"MANUAL_FULL_REQUEST"};
 if(!files.length)return {impact:"FULL",full_suite:"true",changed_lessons:"",reason:"EMPTY_DIFF"};
 if(files.some(x=>x.includes("..")||x.includes("\\")||x.startsWith("/")))
  return {impact:"FULL",full_suite:"true",changed_lessons:"",reason:"UNSAFE_PATH"};
 if(isSlmGovernanceOnly(files))
  return {impact:"METADATA",full_suite:"false",changed_lessons:"",reason:"SLM_GOVERNANCE_NON_SITE"};
 if(r3Verified&&base===R02_BASE&&(r3ExactMetadata(files,R02_PATHS)||r05PathScope(files)))return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_R3_VERIFIED_BATCH"};
 if(r3Verified&&(base===R3_BASE||base===R3_NEXT_BASE||base===R3_FINAL_BASE||base===R3_LABEL_BASE||base===R3_LABEL_RECOVERY_BASE||base===R3_OWNER_UI_BASE||base===R3_CATALOG_BASE||base===R3_HEADER_BASE||base===R3_EXERCISE_BASE))return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_R3_VERIFIED_BATCH"};
 if(sgkProductRelease&&base==="e29ff0e16f18981d7453e12502196054c1ea8197"&&files.includes(".github/workflows/deploy.yml")&&files.includes("scripts/qa-thpt-exercise-release.cjs")&&require("./qa-thpt-exercise-release.cjs").acceptsPaths(files))
  return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_SGK_PRODUCT_RELEASE"};
 if(sgkPilot&&files.includes("scripts/qa-thpt-exercise-release.cjs")&&require("./qa-thpt-exercise-release.cjs").acceptsPaths(files))
  return {impact:"SCOPED_SHARED_BANK_INTAKE_PR",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_PRE_CUTOVER_QA",sgk_pilot:"true"};
 if(sgkPilot&&(exactPaths(files,SGK_BANK_PILOT_FILES)||exactPaths(files,SGK_BANK_SCOPE_REPAIR_FILES)||exactPaths(files,SGK_BANK_LIVE_AUDIT_FILES)||exactPaths(files,SGK_G11_END_FILES)||exactPaths(files,SGK_G12_PRACTICE_FILES)||exactPaths(files,SGK_G12_SUPPLEMENT_FILES)))
  return {impact:"SCOPED_SHARED_BANK_INTAKE_PR",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_PRE_CUTOVER_QA",sgk_pilot:"true"};
 if(isG12Parity(files,base))return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_G12_GOLDEN_PARITY"};
 if(isSgkDeployRecovery(files,base))return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_SGK_DEPLOY_RECOVERY"};
 if(isBankCacheDelta(files,base))return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_BANK_DEPLOY_RECOVERY"};
 if(isTopicBankBatch(files))return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_PRE_CUTOVER_QA"};
 if(isBankUiDelta(files)||isBankWrittenUi(files))return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_PRE_CUTOVER_QA"};
 if(isExactBankReleaseRecovery(files,base))return {impact:"SCOPED_SHARED_BANK_RELEASE",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_BANK_DEPLOY_RECOVERY"};
 if(prIntake && files.length===BANK_INTAKE_PR_PATHS.size && new Set(files).size===files.length && files.every(p=>BANK_INTAKE_PR_PATHS.has(p)))
  return {impact:"SCOPED_SHARED_BANK_INTAKE_PR",full_suite:"false",changed_lessons:"",reason:"OWNER_1091_PRE_CUTOVER_QA"};
 if(files.length===GOVERNANCE_20261128.size&&new Set(files).size===files.length&&files.every(p=>GOVERNANCE_20261128.has(p)))
  return {impact:"METADATA",full_suite:"false",changed_lessons:"",reason:"EXACT_OWNER_GOVERNANCE_CONSOLIDATION_20261128"};
 if(files.length===MATH_NOTATION_GOVERNANCE.size&&new Set(files).size===files.length&&files.every(p=>MATH_NOTATION_GOVERNANCE.has(p)))
  return {impact:"METADATA",full_suite:"false",changed_lessons:"",reason:"EXACT_MATH_NOTATION_GOVERNANCE_ONLY"};
 if(isExactW1Recovery(files,base))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_W1_DEPLOY_RECOVERY_EXACT"};
 if(isExactW5Refresh(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_W5_REFRESH"};
 if(isExactW4Refresh(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_W4_REFRESH"};
 if(isExactW3bRefresh(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_W3B_REFRESH"};
 if(isExactW3aRefresh(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_W3A_REFRESH"};
 if(isExactW2bRefresh(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_W2B_REFRESH"};
 if(isExactW2aRefresh(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_W2A_REFRESH"};
 if(isExactTopicW1Refresh(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_W1_REFRESH"};
 if(isExactTopic01Refresh(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC01_REFRESH_CP10"};
 if(isExactWrittenLibraryUI(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_WRITTEN_LIBRARY_UI"};
 if(isExactTopicBackTop(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_BACK_TOP_R3"};
 if(isExactMenu6Plus1(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_THPT_MENU_6_PLUS_1"};
 if(isExactTopicDisclosures(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_TOPIC_SGK_DISCLOSURES"};
 if(isExactRW3Tabs(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_1055_RW3_TAB_LABELS"};
 if(isExactSharedDeployRecovery(files,base))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_1110_DEPLOY_RECOVERY_EXACT"};
 if(isExactSharedKnowledgeMath(files))return {impact:"SCOPED_TOPIC_SHARED_MATH",full_suite:"false",changed_lessons:"",reason:"OWNER_1055_EXACT_SHARED_KNOWLEDGE_MATH_RW2"};
 if(isExactTopicRW1(files))return {impact:"SCOPED_TOPIC_RW1",full_suite:"false",changed_lessons:"",reason:"OWNER_1055_RW1_EXACT_KNOWLEDGE_MATH_TAB_QA"};
 if(isG12MathHotfix(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G12_MATH_HOTFIX_LESSONS.join(","),reason:"OWNER_1039_G12_MATH_HOTFIX"};
 if(isG12W13(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G12_W13_LESSONS.join(","),reason:"OWNER_1039_W13_EXACT_SOURCE_AND_BROWSER"};
 if(isG12W12(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G12_W12_LESSONS.join(","),reason:"OWNER_1039_W12_EXACT_SOURCE_AND_BROWSER"};
 if(isG12W11(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G12_W11_LESSONS.join(","),reason:"OWNER_1039_W11_EXACT_SOURCE_AND_BROWSER"};
 if(isG12W10(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G12_W10_LESSONS.join(","),reason:"OWNER_1039_W10_EXACT_SOURCE_AND_BROWSER"};
 if(isG12W9(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G12_W9_LESSONS.join(","),reason:"OWNER_1039_W9_EXACT_SOURCE_AND_BROWSER"};
 if(isG12W8(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G12_W8_LESSONS.join(","),reason:"OWNER_1039_W8_EXACT_SOURCE_AND_BROWSER"};
 if(isG11W7(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G11_W7_LESSONS.join(","),reason:"OWNER_1039_W7_EXACT_SOURCE_AND_BROWSER"};
 if(isG11W6(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G11_W6_LESSONS.join(","),reason:"OWNER_1039_W6_EXACT_SOURCE_AND_BROWSER"};
 if(isG11W5(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G11_W5_LESSONS.join(","),reason:"OWNER_1039_W5_EXACT_SOURCE_AND_BROWSER"};
 if(isG11W4(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G11_W4_LESSONS.join(","),reason:"OWNER_1039_W4_EXACT_SOURCE_AND_BROWSER"};
 if(isG11W3(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G11_W3_LESSONS.join(","),reason:"OWNER_1039_W3_EXACT_SOURCE_AND_BROWSER"};
 if(isG11W2(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:G11_W2_LESSONS.join(","),reason:"OWNER_1039_W2_EXACT_SOURCE_AND_BROWSER"};
 if(isG11W1ReviewDelta(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:"docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md",reason:"OWNER_1039_W1_REVIEW_DELTA_EXACT_SOURCE"};
 if(isG11W1Tab4Hotfix(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:"docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md",reason:"SGK_REL_006_EXACT_TAB4_PRESENTATION_ONLY"};
 if(isG11W1Release(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:"docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md",reason:"EXACT_OWNER_1039_G11_W1_HANDOFF_SOURCE_AND_BROWSER"};
 if(isExactMathLabFullPage(files))return {impact:"SCOPED_MATH_LAB_FULLPAGE",full_suite:"false",changed_lessons:"",reason:"OWNER_25_MODELS_DIRECT_FULL_PAGE_WITH_200_BROWSER_GATES"};
 if(isMathLabDeployRecovery(files))return {impact:"SCOPED_MATH_LAB_FULLPAGE",full_suite:"false",changed_lessons:"",reason:"OWNER_POSTMERGE_V2_HEAD_SHA_DEPLOY_RECOVERY_25_MODEL_200_BROWSER_PROOF"};
 if(isMathLabRestorePage(files))return {impact:"SCOPED_MATH_LAB_FULLPAGE",full_suite:"false",changed_lessons:"",reason:"OWNER_RESTORE_25_ORIGINAL_MODEL_PAGE_GUIDANCE_BACK_NAV_WITHOUT_IFRAMES"};
 if(isMathLabExponentDisplay(files))return {impact:"SCOPED_MATH_LAB_FULLPAGE",full_suite:"false",changed_lessons:"",reason:"OWNER_MATHLAB_CĐ04_DISPLAY_SUPERSCRIPT_SIGNED_SOURCE_UNCHANGED_200_BROWSER_QA"};
 if(isScopedTopicW2W3Hotfix(files))return {impact:"SCOPED_TOPIC_HOTFIX_W2_W3",full_suite:"false",changed_lessons:"",reason:"OWNER_POSTPUBLISH_CĐ06_15_TEXT_MATH_SCOPED_BROWSER"};
 if(isExactW5InlineAudit(files))return {impact:"SCOPED_TOPIC_W5_P1_HOTFIX",full_suite:"false",changed_lessons:"",reason:"OWNER_W5_COMPLETE_VISIBLE_MATH_AUDIT_EXACT_THREE_FILES"};
 if(isExactW5P1(files))return {impact:"SCOPED_TOPIC_W5_P1_HOTFIX",full_suite:"false",changed_lessons:"",reason:"EXACT_OWNER_P1_W5_MATH_PILOT_LAUNCHER_BROWSER"};
 if(isExactW5TopicWave(files))return {impact:"SCOPED_TOPIC_W5",full_suite:"false",changed_lessons:"",reason:"SIGNED_W5_12_PAGES_239_Q15_35_PUBLIC_Q16_GOLDEN_BROWSER"};
 if(isExactW4TopicWave(files))return {impact:"SCOPED_TOPIC_W4",full_suite:"false",changed_lessons:"",reason:"SIGNED_W4_9_PAGES_309_Q15_28_PUBLIC_Q16_GOLDEN_BROWSER"};
 if(isExactW3TopicWave(files))return {impact:"SCOPED_TOPIC_W3",full_suite:"false",changed_lessons:"",reason:"SIGNED_W3_12_PAGES_240_Q15_59_Q16_GOLDEN_BROWSER_INDEPENDENT"};
 if(isSignedW3Recovery(files))return {impact:"SCOPED_TOPIC_W3",full_suite:"false",changed_lessons:"",reason:"SIGNED_W3_POSTMERGE_WORKFLOW_QUOTE_RECOVERY_COMMENT_ONLY"};
 if(files.every(x=>CI_ROUTING_ONLY.has(x)))
  return {impact:"CI_ROUTING_ONLY",full_suite:"false",changed_lessons:"",reason:"ONLY_EXACT_CI_ROUTING_PATHS"};
 if(files.includes(B16_LESSON)&&files.every(x=>B16_ALLOWED.has(x))&&
   (!files.includes("docs/assets/javascripts/thpt-r4-preview.js")||b16RuntimeIsIsolated()))
  return {impact:"SCOPED_G10_B16",full_suite:"false",changed_lessons:B16_LESSON,
   reason:"OWNER_B16_EXACT_FILES_AND_BYTE_VERIFIED_RUNTIME"};
 const b19Display1132Files=["docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md","docs/thpt-preview/sgk/lop-11/chuong-vi/bai-19.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-22.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-24.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-25.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-26.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-27.md","prototypes/thpt/ux795/G11_B19_DISPLAY_Q18_DELTA_1132_20261128.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs",".github/workflows/thpt-scoped-release-qa.yml","scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-thpt-sgk-lesson-nav-p2-browser.cjs","scripts/test-sgk-golden-first-paint.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml"];
 if(files.length===b19Display1132Files.length&&new Set(files).size===files.length&&files.every(x=>b19Display1132Files.includes(x)))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:"docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md,docs/thpt-preview/sgk/lop-11/chuong-vi/bai-19.md,docs/thpt-preview/sgk/lop-11/chuong-vii/bai-22.md,docs/thpt-preview/sgk/lop-11/chuong-vii/bai-24.md,docs/thpt-preview/sgk/lop-11/chuong-vii/bai-25.md,docs/thpt-preview/sgk/lop-11/chuong-vii/bai-26.md,docs/thpt-preview/sgk/lop-11/chuong-vii/bai-27.md",reason:"OWNER_1132_G11_B19_DISPLAY"};
 const b16Display1132Files=["docs/thpt-preview/sgk/lop-11/chuong-v/bai-16.md","prototypes/thpt/ux795/G11_B16_DISPLAY_Q18_DELTA_1132_20261128.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs",".github/workflows/thpt-scoped-release-qa.yml"];
 if(files.length===b16Display1132Files.length&&new Set(files).size===files.length&&files.every(x=>b16Display1132Files.includes(x)))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:"docs/thpt-preview/sgk/lop-11/chuong-v/bai-16.md",reason:"OWNER_1132_G11_B16_DISPLAY"};
 const b07Display1132Files=["docs/thpt-preview/sgk/lop-11/chuong-ii/bai-7.md","prototypes/thpt/ux795/G11_B07_DISPLAY_Q18_DELTA_1132_20261128.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs",".github/workflows/thpt-scoped-release-qa.yml"];
 if(files.length===b07Display1132Files.length&&new Set(files).size===files.length&&files.every(x=>b07Display1132Files.includes(x)))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:"docs/thpt-preview/sgk/lop-11/chuong-ii/bai-7.md",reason:"OWNER_1132_G11_B07_DISPLAY"};
 const display1132Lessons=["docs/thpt-preview/sgk/chuong-vi/bai-18.md","docs/thpt-preview/sgk/chuong-vii/bai-21.md","docs/thpt-preview/sgk/chuong-vii/bai-22.md"];
 const display1132Files=[...display1132Lessons,...["prototypes/thpt/ux795/G10_B18_B21_B22_DISPLAY_Q18_DELTA_1132_20261128.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/thpt-scoped-release-qa.yml","scripts/thpt-q18-g10-source-receipt.cjs"]];
 if(files.length===display1132Files.length&&new Set(files).size===files.length&&files.every(x=>display1132Files.includes(x)))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:display1132Lessons.join(","),reason:"OWNER_1132_EXACT_DISPLAY_DELTA"};
 const publicDelta=require("./thpt-1132-public-formative-delta.cjs");
 if(publicDelta.matches(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:publicDelta.routes.join(","),reason:publicDelta.reason};
 const batch=require("./thpt-1132-g10-knowledge-delta.cjs");
 if(batch.matches(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:batch.routes.join(","),reason:batch.reason};
 const g11Batch=require("./thpt-1132-g11-knowledge-delta.cjs");
 if(g11Batch.matches(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:g11Batch.routes.join(","),reason:g11Batch.reason};
 const g12Batch=require("./thpt-1132-g12-knowledge-delta.cjs");
 if(g12Batch.matches(files))return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:g12Batch.routes.join(","),reason:g12Batch.reason};
 const ch34Files=["docs/thpt-preview/sgk/chuong-iii/bai-5.md","docs/thpt-preview/sgk/chuong-iv/bai-7.md","docs/thpt-preview/sgk/chuong-iv/bai-8.md","docs/thpt-preview/sgk/chuong-iv/bai-9.md","docs/thpt-preview/sgk/chuong-iv/bai-10.md","docs/thpt-preview/sgk/chuong-iv/bai-11.md","prototypes/thpt/ux795/G10_B05_B11_MATH_WORDING_Q18_DELTA_1132_20261128.md","scripts/thpt-q18-g10-source-receipt.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-scoped-release-qa.yml","prototypes/thpt/content-drafts/THPT_G10_CHIV_B09_CANONICAL.md","prototypes/thpt/content-drafts/THPT_G10_CHIV_B10_CANONICAL.md","prototypes/thpt/content-drafts/THPT_G10_CHIV_B11_CANONICAL.md"];
 if(files.length===ch34Files.length&&new Set(files).size===files.length&&files.every(x=>ch34Files.includes(x)))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:"docs/thpt-preview/sgk/chuong-iii/bai-5.md,docs/thpt-preview/sgk/chuong-iv/bai-7.md,docs/thpt-preview/sgk/chuong-iv/bai-8.md,docs/thpt-preview/sgk/chuong-iv/bai-9.md,docs/thpt-preview/sgk/chuong-iv/bai-10.md,docs/thpt-preview/sgk/chuong-iv/bai-11.md",reason:"OWNER_1132_G10_B05_B11_WORDING"};
 const wording1132Files=["docs/thpt-preview/sgk/chuong-i/bai-1.md","docs/thpt-preview/sgk/chuong-i/bai-2.md","docs/thpt-preview/sgk/chuong-ii/bai-3.md","docs/thpt-preview/sgk/chuong-ii/bai-4.md","prototypes/thpt/ux795/G10_B01_B04_MATH_WORDING_Q18_DELTA_1132_20261128.md","scripts/thpt-q18-g10-source-receipt.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-scoped-release-qa.yml"];
 if(files.length===wording1132Files.length&&new Set(files).size===files.length&&files.every(x=>wording1132Files.includes(x)))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:"docs/thpt-preview/sgk/chuong-i/bai-1.md,docs/thpt-preview/sgk/chuong-i/bai-2.md,docs/thpt-preview/sgk/chuong-ii/bai-3.md,docs/thpt-preview/sgk/chuong-ii/bai-4.md",reason:"OWNER_1132_G10_B01_B04_WORDING"};
 const lessons=files.filter(x=>CANONICAL_PAGE(x));
 const safeCompanions=x=>RECEIPT.test(x)||SOURCE_TEST.test(x);
 // Owner-authorized B19–B26 editorial QA batch: exact eight canonical
 // sources, ONE Q18 receipt and scoped proof. Any shared runtime/unknown path
 // falls back to FULL, never a broad whitelist of multi-lesson changes.
 const antiRepeatLessons=[19,20,21,22,23,24,25,26].map(n=>
  "docs/thpt-preview/sgk/chuong-"+(n<=22?"vii":n<=25?"viii":"ix")+"/bai-"+n+".md");
 const antiRepeatReceipt="prototypes/thpt/ux795/G10_B19_B26_ONE_SOURCE_AND_SEMANTIC_BOX_Q18_DELTA_20261121.md";
 const antiRepeatProof="scripts/test-thpt-scoped-deploy-proof.cjs";
 if(lessons.length===antiRepeatLessons.length&&
    antiRepeatLessons.every(p=>lessons.includes(p))&&
    files.includes(antiRepeatReceipt)&&files.includes(antiRepeatProof)&&
    files.every(p=>antiRepeatLessons.includes(p)||p===antiRepeatReceipt||
     p===antiRepeatProof||p==="scripts/test-thpt-release-impact.cjs"||
     SOURCE_TEST.test(p))&&
    fs.readFileSync(antiRepeatReceipt,"utf8").includes("G10-B19-B26-ONE-SOURCE-SEMANTIC-Q18-20261121"))
  return {impact:"SCOPED_LESSON",full_suite:"false",
   changed_lessons:antiRepeatLessons.join(","),
   reason:"EXACT_G10_B19_B26_SIGNED_ANTI_REPEAT_Q18_AND_DEPLOY_PROOF"};
 // B09 DELTA_A: one learner page, the SAME one canonical manuscript and
 // its exact chained Q18 receipt. Unknown/shared files still require FULL.
 const b09="docs/thpt-preview/sgk/chuong-iv/bai-9.md";
 const master="prototypes/thpt/content-drafts/THPT_G10_CHIV_B09_CANONICAL.md";
 const receipt="prototypes/thpt/ux795/G10_CHIV_B09_GENERAL_VECTOR_ERROR_TAB4_Q18_R02_20261120.md";
 if(lessons.length===1&&lessons[0]===b09&&files.includes(master)&&files.includes(receipt)&&
    files.every(x=>x===b09||x===master||x===receipt||x==="scripts/test-thpt-release-impact.cjs"||SOURCE_TEST.test(x)))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:b09,
   reason:"EXACT_B09_COMMON_ERROR_TAB4_DELTA_A_ONE_CANONICAL"};

 // B26 owner-authorized DELTA_C source-lock proof follows the one existing
 // canonical manuscript and one existing scoped test, not a shared runtime edit.
 const b26="docs/thpt-preview/sgk/chuong-ix/bai-26.md";
 const b26Receipt="prototypes/thpt/ux795/G10_CHIX_B26_S1_GOLDEN_ENRICHMENT_Q18_R01_20261121.md";
 const b26Proof="scripts/test-thpt-scoped-deploy-proof.cjs";
 const b26Figure="docs/assets/images/thpt/G10_B26_EVENT_COMPLEMENT_R01.svg";
 if(lessons.length===1&&lessons[0]===b26&&files.includes(b26Receipt)&&
    files.includes(b26Proof)&&files.includes(b26Figure)&&
    files.every(x=>x===b26||x===b26Receipt||x===b26Proof||x===b26Figure||
     x==="scripts/test-thpt-release-impact.cjs"||SOURCE_TEST.test(x))&&
    fs.readFileSync(b26,"utf8").includes("G10_B26_EVENT_COMPLEMENT_R01.svg"))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:b26,
   reason:"EXACT_B26_SIGNED_G0G2_MATH_AND_GOLDEN_SOURCE_PROOF"};

 // Owner-authorized single canonical B27 SGK S1/PED source-lock and exact
 // scoped proof. Unknown/shared runtime/config/asset changes route FULL.
 const b27="docs/thpt-preview/sgk/chuong-ix/bai-27.md";
 const b27Receipt="prototypes/thpt/ux795/G10_CHIX_B27_S1_GOLDEN_ENRICHMENT_Q18_R01_20261121.md";
 const b27Proof="scripts/test-thpt-scoped-deploy-proof.cjs";
 if(lessons.length===1&&lessons[0]===b27&&
    files.includes(b27Receipt)&&files.includes(b27Proof)&&
    files.every(x=>x===b27||x===b27Receipt||x===b27Proof||
      x==="scripts/test-thpt-release-impact.cjs"||SOURCE_TEST.test(x))&&
    fs.readFileSync(b27,"utf8").includes("THPT_G10_B27_WITHOUT_REPLACEMENT_TREE.svg"))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:b27,
   reason:"EXACT_G10_B27_S1_SIGNED_SOURCE_Q18_GOLDEN_AND_PROOF"};
 // Owner-P2-only G11 B01 correction after published R01.
 // Visual computed-style browser changes are allowed ONLY with one exact
 // canonical + R02 receipt + fail-closed deploy source proof + this classifier.
 const g11b01r02="docs/thpt-preview/sgk/lop-11/chuong-i/bai-1.md";
 const g11r02Receipt="prototypes/thpt/ux795/G11_B01_OWNER_P2_GOLDEN_VISUAL_GENERAL_D6_Q18_R02_20261121.md";
 const g11r02Proof="scripts/test-thpt-scoped-deploy-proof.cjs";
 const g11r02Browser="scripts/test-thpt-scoped-lesson-browser.cjs";
 if(lessons.length===1&&lessons[0]===g11b01r02&&
    [g11b01r02,g11r02Receipt,g11r02Proof,g11r02Browser,
     "scripts/test-thpt-release-impact.cjs"].every(x=>files.includes(x))&&
    files.length===5&&
    fs.readFileSync(g11r02Receipt,"utf8").includes(
     "G11-B01-OWNER-P2-GOLDEN-VISUAL-GENERAL-D6-R02-20261121")&&
    fs.readFileSync(g11b01r02,"utf8").includes(
     'article.classList.add("thpt-g10-knowledge-ap1","thpt-g10-chiv-golden");'))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:g11b01r02,
   reason:"EXACT_G11_B01_P2_R02_GOLDEN_COMPUTED_BROWSER_PLUS_SOURCE_Q18"};
 // Exactly one new global 28/79 SGK lesson: G11 B01. All other G11
 // changes / shared runtime / missing signed Q18 evidence fail to FULL.
 const g11b01="docs/thpt-preview/sgk/lop-11/chuong-i/bai-1.md";
 const g11b01Receipt="prototypes/thpt/ux795/G11_B01_GLOBAL28_S1_GOLDEN_ENRICHMENT_Q18_R01_20261121.md";
 const g11b01Proof="scripts/test-thpt-scoped-deploy-proof.cjs";
 if(lessons.length===1&&lessons[0]===g11b01&&
    files.includes(g11b01Receipt)&&files.includes(g11b01Proof)&&
    files.every(x=>x===g11b01||x===g11b01Receipt||x===g11b01Proof||
      x==="scripts/test-thpt-release-impact.cjs")&&
    fs.readFileSync(g11b01Receipt,"utf8").includes(
      "G11-B01-GLOBAL28-S1-GOLDEN-Q18-R01-20261121")&&
    fs.readFileSync(g11b01,"utf8").includes(
      "THPT_G11_B01_UNIT_CIRCLE_5PI6_D5_R01.svg"))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:g11b01,
   reason:"EXACT_G11_B01_GLOBAL28_S1_GOLDEN_Q18_SIGNED_SOURCE_PROOF"};
 // Owner-directed G10 B07–B14 migration: four existing manuscript files are
 // exactly paired with the eight canonical published lesson Markdown files.
 const manuscripts=[
  "prototypes/thpt/content-drafts/THPT_G10_CHIV_B09_CANONICAL.md",
  "prototypes/thpt/content-drafts/THPT_G10_CHIV_B10_CANONICAL.md",
  "prototypes/thpt/content-drafts/THPT_G10_CHIV_B11_CANONICAL.md",
  "prototypes/thpt/content-drafts/THPT_G10_CHV_B12_CANONICAL.md"];
 const rel=[7,8,9,10,11,12,13,14].map(n=>
  "docs/thpt-preview/sgk/chuong-"+(n<=11?"iv":"v")+"/bai-"+n+".md");
 const signedReceipt="prototypes/thpt/ux795/G10_CHIV_CHV_B07_B14_KIEM_LOI_PLACEMENT_Q18_R01_20261120.md";
 if(rel.every(x=>lessons.includes(x))&&lessons.length===rel.length&&
    manuscripts.every(x=>files.includes(x))&&files.includes(signedReceipt)&&
    files.every(x=>rel.includes(x)||manuscripts.includes(x)||x===signedReceipt||SOURCE_TEST.test(x)))
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:rel.join(","),
   reason:"EXACT_G10_B07_B14_SOURCE_LOCKED_HELP_PLACEMENT_BATCH"};
 if(lessons.length&&files.every(x=>CANONICAL_PAGE(x)||safeCompanions(x)||FIGURE.test(x))){
  // Figures must actually be referenced from a changed lesson. Do not widen
  // to common library SVGs, as a figure shared by other pages needs FULL.
  for(const x of files.filter(y=>FIGURE.test(y))){
   const basename=x.slice(x.lastIndexOf("/")+1);
   if(!lessons.some(p=>fs.readFileSync(p,"utf8").includes(basename)))
    return {impact:"FULL",full_suite:"true",changed_lessons:"",reason:"UNSCOPED_FIGURE"};
  }
  return {impact:"SCOPED_LESSON",full_suite:"false",changed_lessons:[...new Set(lessons)].join(","),reason:"ONLY_CANONICAL_LESSONS_AND_SCOPED_EVIDENCE"};
 }
 // No learner files: receipt-only and ordinary docs changes do not need
 // full Roadmap browser suite; source/hand-off integrity is checked separately.
 if(files.every(x=>RECEIPT.test(x)||/^docs\/collaboration\/[A-Za-z0-9_.\/-]+\.md$/.test(x)||x==="AGENTS.md"))
  return {impact:"METADATA",full_suite:"false",changed_lessons:"",reason:"NON_LEARNER_DOCS"};
 return {impact:"FULL",full_suite:"true",changed_lessons:"",reason:"SHARED_OR_UNRECOGNIZED_CHANGE"};
}

// Strict cross-suite selector: only source/receipt SGK and explicitly
// enumerated test/workflow-only companions. Unknown/shared code remains broad.
function isSgkSourceOnlyQA(files,result){
 if(result.impact!=="SCOPED_LESSON"||result.full_suite!=="false")return false;
 // Exact public-only item proof and both affected practice routes are covered by the scoped lane.
 const publicDelta=require("./thpt-1132-public-formative-delta.cjs");if(result.reason===publicDelta.reason)return publicDelta.matches(files);
 const batch=require("./thpt-1132-g10-knowledge-delta.cjs");if(result.reason===batch.reason)return batch.matches(files);
 const g11Batch=require("./thpt-1132-g11-knowledge-delta.cjs");if(result.reason===g11Batch.reason)return g11Batch.matches(files);
 const g12Batch=require("./thpt-1132-g12-knowledge-delta.cjs");if(result.reason===g12Batch.reason)return g12Batch.matches(files);
 if(!files.some(p=>LESSON.test(p)))return false;
 const scopedMasters=result.reason==="OWNER_1132_G10_B05_B11_WORDING"?["prototypes/thpt/content-drafts/THPT_G10_CHIV_B09_CANONICAL.md","prototypes/thpt/content-drafts/THPT_G10_CHIV_B10_CANONICAL.md","prototypes/thpt/content-drafts/THPT_G10_CHIV_B11_CANONICAL.md"]:[];
 return files.every(p=>LESSON.test(p)||RECEIPT.test(p)||scopedMasters.includes(p)||[
  "scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs",
  "scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-thpt-sgk-lesson-nav-p2-browser.cjs",
  "scripts/test-sgk-golden-first-paint.cjs","scripts/thpt-q18-g10-source-receipt.cjs",
  ".github/workflows/thpt-scoped-release-qa.yml",".github/workflows/sgk-golden-first-paint-qa.yml",
  ".github/workflows/thpt-topic-rw1-math-qa.yml"
 ].includes(p));
}
// Retain the historical renderer smoke for CI-routing changes, except the
// independently tested governance-only scope (no renderer or learner paths).
function needsQaSmoke(out,files){
 return out.reason!=="SLM_GOVERNANCE_NON_SITE"&&
  !["SCOPED_TOPIC_RW1","SCOPED_TOPIC_SHARED_MATH","SCOPED_SHARED_BANK_INTAKE_PR","SCOPED_SHARED_BANK_RELEASE"].includes(out.impact)&&files.some(x=>[
   ".github/workflows/thpt-scoped-release-qa.yml",
   "scripts/test-thpt-scoped-lesson-browser.cjs",
   "scripts/test-thpt-release-impact.cjs"
  ].includes(x));
}
function selfTest(){
 selfTestLocalUiImpact();
 const finalMeta=[...R3_FINAL_META],finalReason="OWNER_1091_R3_VERIFIED_BATCH";
 const labelMeta=[...R3_LABEL_META],labelPaths=[...labelMeta,"hooks/topic_markdown_fixes.py",".github/workflows/thpt-visual-r3-pilot-qa.yml","scripts/test-thpt-visual-r3-knowledge-browser.cjs"];
 assert(r3ExactMetadata(labelMeta,R3_LABEL_META));
 const labelRecoveryPaths=[...R3_LABEL_RECOVERY_META];
 assert(r3ExactMetadata(labelRecoveryPaths,R3_LABEL_RECOVERY_META));
 for(const delta of [[],labelRecoveryPaths.slice(1),[...labelRecoveryPaths,...labelRecoveryPaths],[...labelRecoveryPaths,"hooks/topic_markdown_fixes.py"],[...labelRecoveryPaths,"mkdocs.yml"]])assert(!r3ExactMetadata(delta,R3_LABEL_RECOVERY_META));
 assert.equal(classify(labelRecoveryPaths,{base:R3_LABEL_RECOVERY_BASE,r3Verified:true}).reason,finalReason);
 assert.notEqual(classify(labelRecoveryPaths,{base:R3_LABEL_RECOVERY_BASE}).reason,finalReason);
 assert.equal(classify(labelRecoveryPaths,{base:R3_LABEL_RECOVERY_BASE,r3Verified:true,manual:true}).impact,"FULL");
 const ownerUiPaths=[...R3_OWNER_UI_META,"docs/assets/stylesheets/thpt-r3-catalog-v1.css","scripts/test-thpt-visual-r3-catalog-browser.cjs",".github/workflows/thpt-visual-r3-pilot-qa.yml"];
 assert(r3ExactMetadata([...R3_OWNER_UI_META],R3_OWNER_UI_META));assert(!r3ExactMetadata([...R3_OWNER_UI_META,"mkdocs.yml"],R3_OWNER_UI_META));
 assert.equal(classify(ownerUiPaths,{base:R3_OWNER_UI_BASE,r3Verified:true}).reason,finalReason);assert.notEqual(classify(ownerUiPaths,{base:R3_OWNER_UI_BASE}).reason,finalReason);assert.equal(classify(ownerUiPaths,{base:R3_OWNER_UI_BASE,r3Verified:true,manual:true}).impact,"FULL");
 const catalogPaths=[...R3_CATALOG_META,"docs/assets/javascripts/thpt-r3-catalog-v1.js","docs/assets/stylesheets/thpt-r3-catalog-v1.css","scripts/test-thpt-visual-r3-catalog-browser.cjs",".github/workflows/thpt-visual-r3-pilot-qa.yml"];
 assert(r3ExactMetadata([...R3_CATALOG_META],R3_CATALOG_META));for(const delta of [[],[...R3_CATALOG_META,"mkdocs.yml"],[...R3_CATALOG_META,"docs/assets/javascripts/thpt-r3-catalog-v1.js"]])assert(!r3ExactMetadata(delta,R3_CATALOG_META));
 assert.equal(classify(catalogPaths,{base:R3_CATALOG_BASE,r3Verified:true}).reason,finalReason);assert.notEqual(classify(catalogPaths,{base:R3_CATALOG_BASE}).reason,finalReason);assert.equal(classify(catalogPaths,{base:R3_CATALOG_BASE,r3Verified:true,manual:true}).impact,"FULL");assert.deepEqual(r3RequiredPR(R3_CATALOG_BASE),r3RequiredPR(R3_OWNER_UI_BASE));
 const headerPaths=[...R3_HEADER_META,"docs/assets/javascripts/thpt-r3-catalog-v1.js","docs/assets/stylesheets/thpt-r3-catalog-v1.css","scripts/test-thpt-visual-r3-catalog-browser.cjs",".github/workflows/thpt-visual-r3-pilot-qa.yml"];
 assert(r3ExactMetadata([...R3_HEADER_META],R3_HEADER_META));for(const delta of [[],[...R3_HEADER_META,"mkdocs.yml"],[...R3_HEADER_META,"docs/assets/javascripts/thpt-r3-catalog-v1.js"]])assert(!r3ExactMetadata(delta,R3_HEADER_META));
 assert.equal(classify(headerPaths,{base:R3_HEADER_BASE,r3Verified:true}).reason,finalReason);assert.notEqual(classify(headerPaths,{base:R3_HEADER_BASE}).reason,finalReason);assert.equal(classify(headerPaths,{base:R3_HEADER_BASE,r3Verified:true,manual:true}).impact,"FULL");assert.deepEqual(r3RequiredPR(R3_HEADER_BASE),r3RequiredPR(R3_OWNER_UI_BASE));
 const exercisePaths=[...R3_EXERCISE_META,"docs/assets/javascripts/thpt-r3-catalog-v1.js","docs/assets/stylesheets/thpt-r3-catalog-v1.css","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","docs/assets/javascripts/thpt-g12-golden-formative-modal-v1.js","scripts/assemble-thpt-site.cjs","scripts/test-thpt-visual-r3-catalog-browser.cjs",".github/workflows/thpt-visual-r3-pilot-qa.yml"];
 assert(r3ExactMetadata([...R3_EXERCISE_META],R3_EXERCISE_META));for(const delta of [[],[...R3_EXERCISE_META,"mkdocs.yml"],[...R3_EXERCISE_META,"docs/assets/javascripts/thpt-r3-catalog-v1.js"]])assert(!r3ExactMetadata(delta,R3_EXERCISE_META));
 assert.equal(classify(exercisePaths,{base:R3_EXERCISE_BASE,r3Verified:true}).reason,finalReason);assert.notEqual(classify(exercisePaths,{base:R3_EXERCISE_BASE}).reason,finalReason);assert.equal(classify(exercisePaths,{base:R3_EXERCISE_BASE,r3Verified:true,manual:true}).impact,"FULL");assert.equal(r3RequiredPR(R3_EXERCISE_BASE).length,8);
 const r05Paths=[...R05_PATHS];
 assert.equal(classify(r05Paths,{base:R02_BASE,r3Verified:true}).reason,finalReason);
 assert.notEqual(classify(r05Paths,{base:R02_BASE}).reason,finalReason);
 for(const delta of [r05Paths.slice(1),[...r05Paths,"docs/assets/javascripts/learner-evidence-v1.js"],[...r05Paths,"docs/assets/data/assessment/private.json"]])assert.notEqual(classify(delta,{base:R02_BASE,r3Verified:true}).reason,finalReason);
 const r02Paths=[...R02_PATHS];
 assert.equal(classify(r02Paths,{base:R02_BASE,r3Verified:true}).reason,finalReason);
 assert.notEqual(classify(r02Paths,{base:R02_BASE}).reason,finalReason);
 assert.equal(classify(r02Paths,{base:R02_BASE,r3Verified:true,manual:true}).impact,"FULL");
 for(const paths of [r02Paths.slice(1),[...r02Paths,"mkdocs.yml"],[...r02Paths,"docs/assets/data/assessment/private.json"],[...r02Paths,"docs/assets/javascripts/learner-evidence-v1.js"]])assert.notEqual(classify(paths,{base:R02_BASE,r3Verified:true}).reason,finalReason);
 assert(!r3ExactMetadata([...R02_META,"scripts/assemble-thpt-site.cjs"],R02_META));assert.deepEqual(r3RequiredPR(R02_BASE),R3_LABEL_REQUIRED_PR);
 assert.equal(r3RequiredPR(R3_OWNER_UI_BASE).length,6);assert(r3RequiredPR(R3_OWNER_UI_BASE).includes("Math Lab 25 RELEASE intake QA (NO DEPLOY)"));
 assert.equal(r3RequiredPR(R3_LABEL_BASE).length,5);assert.deepEqual(r3RequiredPR(R3_LABEL_RECOVERY_BASE),r3RequiredPR(R3_LABEL_BASE));assert.equal(r3RequiredPR(R3_FINAL_BASE).length,8);
 const fakeRuns=r3RequiredPR(R3_LABEL_RECOVERY_BASE).map((name,i)=>({name,id:i,head_sha:R3_LABEL_RECOVERY_PR,event:"pull_request",status:"completed",conclusion:"success"}));
 const fakeAPI=()=>({jobs:[{name:"R3 exact accepted product and protected contract",conclusion:"success"}]});
 proveR3PRRuns(fakeRuns,R3_LABEL_RECOVERY_PR,R3_LABEL_RECOVERY_BASE,fakeAPI);
 for(const rows of [fakeRuns.slice(1),fakeRuns.map((r,i)=>i===0?{...r,conclusion:"failure"}:r),fakeRuns.map((r,i)=>i===0?{...r,head_sha:"wrong"}:r),[...fakeRuns,{name:"extra",id:99,head_sha:R3_LABEL_RECOVERY_PR,event:"pull_request",status:"in_progress"}]])assert.throws(()=>proveR3PRRuns(rows,R3_LABEL_RECOVERY_PR,R3_LABEL_RECOVERY_BASE,fakeAPI));
 assert.throws(()=>proveR3PRRuns(fakeRuns,R3_LABEL_RECOVERY_PR,R3_LABEL_RECOVERY_BASE,()=>({jobs:[]})));
 for(const delta of [[],[...labelMeta,...labelMeta],[...labelMeta,"mkdocs.yml"],["docs/assets/data/assessment/private.json"]])assert(!r3ExactMetadata(delta,R3_LABEL_META));
 assert.equal(classify(labelPaths,{base:R3_LABEL_BASE,r3Verified:true}).reason,finalReason);
 assert.notEqual(classify(labelPaths,{base:R3_LABEL_BASE}).reason,finalReason);
 assert.notEqual(classify(labelPaths,{base:"wrong",r3Verified:true}).reason,finalReason);
 assert.equal(classify(labelPaths,{base:R3_LABEL_BASE,r3Verified:true,manual:true}).impact,"FULL");
 assert.equal(classify([...labelPaths,"../private"],{base:R3_LABEL_BASE,r3Verified:true}).impact,"FULL");
 assert(r3ExactMetadata(finalMeta,R3_FINAL_META));
 for(const delta of [[],[...finalMeta,...finalMeta],[...finalMeta,"docs/assets/javascripts/learner-evidence-v1.js"],["mkdocs.yml"],["docs/assets/data/assessment/private.json"]])assert(!r3ExactMetadata(delta,R3_FINAL_META));
 const finalPaths=[...finalMeta,"docs/assets/javascripts/thpt-r3-catalog-v1.js"];
 assert.equal(classify(finalPaths,{base:R3_FINAL_BASE,r3Verified:true}).reason,finalReason);
 assert.notEqual(classify(finalPaths,{base:R3_FINAL_BASE}).reason,finalReason);
 assert.notEqual(classify(finalPaths,{base:"wrong",r3Verified:true}).reason,finalReason);
 assert.equal(classify(finalPaths,{base:R3_FINAL_BASE,r3Verified:true,manual:true}).impact,"FULL");
 assert.equal(classify([...finalPaths,"../private"],{base:R3_FINAL_BASE,r3Verified:true}).impact,"FULL");
 const parity=[...G12_PARITY_FILES];assert.equal(classify(parity,{base:G12_PARITY_BASE}).reason,"OWNER_1091_G12_GOLDEN_PARITY");assert.notEqual(classify(parity.slice(1),{base:G12_PARITY_BASE}).reason,"OWNER_1091_G12_GOLDEN_PARITY");assert.notEqual(classify(parity,{base:"wrong"}).reason,"OWNER_1091_G12_GOLDEN_PARITY");assert.equal(classify(parity,{base:G12_PARITY_BASE,manual:true}).impact,"FULL");for(const p of ["docs/assets/javascripts/learner-evidence-v1.js","docs/assets/data/assessment/private.json","mkdocs.yml"])assert.notEqual(classify([...parity,p],{base:G12_PARITY_BASE}).reason,"OWNER_1091_G12_GOLDEN_PARITY");
 const supp=[...SUPPLEMENT_PARITY_FILES];assert.equal(classify(supp,{base:SUPPLEMENT_PARITY_BASE}).reason,"OWNER_1091_G12_GOLDEN_PARITY");assert.notEqual(classify(supp.slice(1),{base:SUPPLEMENT_PARITY_BASE}).reason,"OWNER_1091_G12_GOLDEN_PARITY");assert.notEqual(classify(supp,{base:G12_PARITY_BASE}).reason,"OWNER_1091_G12_GOLDEN_PARITY");assert.equal(classify(supp,{base:SUPPLEMENT_PARITY_BASE,manual:true}).impact,"FULL");for(const p of ["docs/assets/javascripts/learner-evidence-v1.js","docs/assets/data/assessment/private.json","mkdocs.yml"])assert.notEqual(classify([...supp,p],{base:SUPPLEMENT_PARITY_BASE}).reason,"OWNER_1091_G12_GOLDEN_PARITY");
 const slmGov=[...SLM_GOVERNANCE_DOCS,...SLM_RETIRED_GOVERNANCE_DOCS];
 assert.equal(classify(slmGov).reason,"SLM_GOVERNANCE_NON_SITE");
 const govWithReader=[...slmGov,"scripts/test-thpt-release-impact.cjs"];
 assert.equal(needsQaSmoke(classify(govWithReader),govWithReader),false);
 const mixedGov=[...govWithReader,"docs/assets/javascripts/learner-evidence-v1.js"];
 assert.equal(needsQaSmoke(classify(mixedGov),mixedGov),true);
 assert.equal(needsQaSmoke(classify(govWithReader,{manual:true}),govWithReader),true);
 const routing=["scripts/test-thpt-release-impact.cjs"];
 assert.equal(needsQaSmoke(classify(routing),routing),true);
 assert.equal(classify(slmGov,{manual:true}).impact,"FULL");
 for(const p of slmGov)assert.equal(classify([p]).reason,"SLM_GOVERNANCE_NON_SITE");
 for(const p of ["docs/index.md","docs/assets/javascripts/learner-evidence-v1.js","docs/assets/data/assessment/private.json","mkdocs.yml","scripts/assemble-thpt-site.cjs","governance/unrecognized.md"]){
  assert.equal(classify([...slmGov,p]).impact,"FULL","Governance must not exempt "+p);
 }
 const gov=[...GOVERNANCE_20261128];
 assert.equal(classify(gov).reason,"EXACT_OWNER_GOVERNANCE_CONSOLIDATION_20261128");
 assert.equal(classify(gov,{manual:true}).impact,"FULL");
 for(const p of ["docs/thpt-preview/sgk/lop-12/chuong-i/bai-1.md","docs/assets/javascripts/practice-engine-v2.js","docs/assets/javascripts/firebase-gemini-v1.js","mkdocs.yml","prototypes/thpt/unknown-runtime.js"])assert.equal(classify([...gov,p]).impact,"FULL");
 assert.notEqual(classify(gov.slice(1)).reason,"EXACT_OWNER_GOVERNANCE_CONSOLIDATION_20261128");
 const g11Batch=require("./thpt-1132-g11-knowledge-delta.cjs");assert.equal(classify(g11Batch.files).reason,g11Batch.reason);assert(isSgkSourceOnlyQA(g11Batch.files,classify(g11Batch.files)));assert.equal(classify([...g11Batch.files,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");assert.notEqual(classify(g11Batch.files.slice(1)).reason,g11Batch.reason);
 const g12Batch=require("./thpt-1132-g12-knowledge-delta.cjs");assert.equal(classify(g12Batch.files).reason,g12Batch.reason);assert(isSgkSourceOnlyQA(g12Batch.files,classify(g12Batch.files)));assert.equal(classify([...g12Batch.files,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");assert.notEqual(classify(g12Batch.files.slice(1)).reason,g12Batch.reason);
 const batch=require("./thpt-1132-g10-knowledge-delta.cjs");assert.equal(classify(batch.files).reason,batch.reason);assert(isSgkSourceOnlyQA(batch.files,classify(batch.files)));assert.equal(classify([...batch.files,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");assert.notEqual(classify(batch.files.slice(1)).reason,batch.reason);
 const publicDelta=require("./thpt-1132-public-formative-delta.cjs");assert.equal(classify(publicDelta.files).reason,publicDelta.reason);assert(isSgkSourceOnlyQA(publicDelta.files,classify(publicDelta.files)));assert.equal(classify([...publicDelta.files,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");assert.notEqual(classify(publicDelta.files.slice(1)).reason,publicDelta.reason);
 const ch34=["docs/thpt-preview/sgk/chuong-iii/bai-5.md","docs/thpt-preview/sgk/chuong-iv/bai-7.md","docs/thpt-preview/sgk/chuong-iv/bai-8.md","docs/thpt-preview/sgk/chuong-iv/bai-9.md","docs/thpt-preview/sgk/chuong-iv/bai-10.md","docs/thpt-preview/sgk/chuong-iv/bai-11.md","prototypes/thpt/ux795/G10_B05_B11_MATH_WORDING_Q18_DELTA_1132_20261128.md","scripts/thpt-q18-g10-source-receipt.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-scoped-release-qa.yml","prototypes/thpt/content-drafts/THPT_G10_CHIV_B09_CANONICAL.md","prototypes/thpt/content-drafts/THPT_G10_CHIV_B10_CANONICAL.md","prototypes/thpt/content-drafts/THPT_G10_CHIV_B11_CANONICAL.md"];
 assert.equal(classify(ch34).reason,"OWNER_1132_G10_B05_B11_WORDING");
 assert(isSgkSourceOnlyQA(ch34,classify(ch34)));
 assert.notEqual(classify(ch34.filter(x=>x!=="prototypes/thpt/content-drafts/THPT_G10_CHIV_B09_CANONICAL.md")).reason,"OWNER_1132_G10_B05_B11_WORDING");
 assert.equal(classify([...ch34,"prototypes/thpt/content-drafts/THPT_G10_CHV_B12_CANONICAL.md"]).impact,"FULL");
 assert.equal(classify([...ch34,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.notEqual(classify(ch34.filter(x=>x!=="prototypes/thpt/ux795/G10_B05_B11_MATH_WORDING_Q18_DELTA_1132_20261128.md")).reason,"OWNER_1132_G10_B05_B11_WORDING");
 const wording1132=["docs/thpt-preview/sgk/chuong-i/bai-1.md","docs/thpt-preview/sgk/chuong-i/bai-2.md","docs/thpt-preview/sgk/chuong-ii/bai-3.md","docs/thpt-preview/sgk/chuong-ii/bai-4.md","prototypes/thpt/ux795/G10_B01_B04_MATH_WORDING_Q18_DELTA_1132_20261128.md","scripts/thpt-q18-g10-source-receipt.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-release-impact.cjs",".github/workflows/thpt-scoped-release-qa.yml"];
 assert.equal(classify(wording1132).reason,"OWNER_1132_G10_B01_B04_WORDING");
 assert(isSgkSourceOnlyQA(wording1132,classify(wording1132)));
 assert.equal(classify([...wording1132,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.notEqual(classify(wording1132.filter(x=>x!=="prototypes/thpt/ux795/G10_B01_B04_MATH_WORDING_Q18_DELTA_1132_20261128.md")).reason,"OWNER_1132_G10_B01_B04_WORDING");
 const b19Display1132=["docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md","docs/thpt-preview/sgk/lop-11/chuong-vi/bai-19.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-22.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-24.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-25.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-26.md","docs/thpt-preview/sgk/lop-11/chuong-vii/bai-27.md","prototypes/thpt/ux795/G11_B19_DISPLAY_Q18_DELTA_1132_20261128.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs",".github/workflows/thpt-scoped-release-qa.yml","scripts/test-thpt-scoped-lesson-browser.cjs","scripts/test-thpt-sgk-lesson-nav-p2-browser.cjs","scripts/test-sgk-golden-first-paint.cjs",".github/workflows/sgk-golden-first-paint-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml"];
 assert.equal(classify(b19Display1132).reason,"OWNER_1132_G11_B19_DISPLAY");
 assert(isSgkSourceOnlyQA(b19Display1132,classify(b19Display1132)));
 const pure=["docs/thpt-preview/sgk/lop-11/chuong-vi/bai-20.md","prototypes/thpt/ux795/example.md"];
 assert(isSgkSourceOnlyQA(pure,classify(pure)));
 for(const shared of ["docs/assets/javascripts/math-details-v1.js","hooks/sgk_golden_first_paint.py","docs/assets/stylesheets/thpt-g10-knowledge-hybrid-l1-v1.css","mkdocs.yml","docs/assets/data/assessment/private.json","docs/thpt-preview/chuyen-de/cd01/kien-thuc.md"]){
  const mixed=[...pure,shared];assert(!isSgkSourceOnlyQA(mixed,classify(mixed)),shared+" cannot route as SGK source-only");
 }
 assert(!isSgkSourceOnlyQA(pure,classify(pure,{manual:true})));

 assert.equal(classify([...b19Display1132,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(b19Display1132.filter(x=>x!=="prototypes/thpt/ux795/G11_B19_DISPLAY_Q18_DELTA_1132_20261128.md")).impact,"FULL");
 const b16Display1132=["docs/thpt-preview/sgk/lop-11/chuong-v/bai-16.md","prototypes/thpt/ux795/G11_B16_DISPLAY_Q18_DELTA_1132_20261128.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs",".github/workflows/thpt-scoped-release-qa.yml"];
 assert.equal(classify(b16Display1132).reason,"OWNER_1132_G11_B16_DISPLAY");
 assert.equal(classify([...b16Display1132,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(b16Display1132.filter(x=>x!=="prototypes/thpt/ux795/G11_B16_DISPLAY_Q18_DELTA_1132_20261128.md")).impact,"FULL");
 const b07Display1132=["docs/thpt-preview/sgk/lop-11/chuong-ii/bai-7.md","prototypes/thpt/ux795/G11_B07_DISPLAY_Q18_DELTA_1132_20261128.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs",".github/workflows/thpt-scoped-release-qa.yml"];
 assert.equal(classify(b07Display1132).reason,"OWNER_1132_G11_B07_DISPLAY");
 assert.equal(classify([...b07Display1132,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(b07Display1132.filter(x=>x!=="prototypes/thpt/ux795/G11_B07_DISPLAY_Q18_DELTA_1132_20261128.md")).impact,"FULL");
 const display1132=["docs/thpt-preview/sgk/chuong-vi/bai-18.md","docs/thpt-preview/sgk/chuong-vii/bai-21.md","docs/thpt-preview/sgk/chuong-vii/bai-22.md","prototypes/thpt/ux795/G10_B18_B21_B22_DISPLAY_Q18_DELTA_1132_20261128.md","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-scoped-deploy-proof.cjs","scripts/test-thpt-scoped-lesson-browser.cjs",".github/workflows/thpt-scoped-release-qa.yml","scripts/thpt-q18-g10-source-receipt.cjs"];
 assert.equal(classify(display1132).reason,"OWNER_1132_EXACT_DISPLAY_DELTA");
 assert.equal(classify([...display1132,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(display1132.filter(x=>x!=="prototypes/thpt/ux795/G10_B18_B21_B22_DISPLAY_Q18_DELTA_1132_20261128.md")).impact,"FULL");
 const notation=[...MATH_NOTATION_GOVERNANCE];
 assert.equal(classify(notation).impact,"METADATA");
 assert.equal(classify([...notation,"docs/assets/javascripts/math-details-v1.js"]).full_suite,"true");
 assert.equal(classify([...notation,"docs/thpt-preview/chuyen-de/cd01/kien-thuc.md"]).full_suite,"true");
 assert.equal(classify([...notation,"mkdocs.yml"]).full_suite,"true");
 assert.equal(classify(notation,{manual:true}).full_suite,"true");
 const rw1=[...TOPIC_RW1_FILES];
 // The original ten-path lane is immutable; the evolved shared renderer
 // intentionally no longer qualifies. Do not make the historical fixture
 // assert a stale runtime signature against the current checkout.
 const evolvedShared=fs.readFileSync("docs/assets/javascripts/math-details-v1.js","utf8").includes("window.SLMTHPTKnowledgeMath=shared;");
 assert.equal(classify(rw1).impact,evolvedShared?"FULL":"SCOPED_TOPIC_RW1");
 const sharedCandidate=[
  "docs/assets/javascripts/math-details-v1.js",
  "docs/assets/javascripts/thpt-topic-w2-golden-v1.js",
  "docs/assets/javascripts/thpt-topic-w3-golden-v1.js",
  "docs/assets/javascripts/thpt-topic-w4-golden-v1.js",
  "scripts/test-thpt-topic-rw1-math-browser.py",
  "scripts/test-thpt-release-impact.cjs",
  ".github/workflows/thpt-topic-rw1-math-qa.yml"
 ];
 // Incomplete old candidate and any mixed/unknown site paths stay FULL.
 assert.equal(classify(sharedCandidate).impact,"FULL");
 const shared=[...SHARED_KNOWLEDGE_MATH_FILES];
 assert.equal(classify(shared).impact,"SCOPED_TOPIC_SHARED_MATH");
 assert.equal(classify(shared.slice(1)).impact,"FULL");
 assert.equal(classify([...shared,"docs/thpt-preview/chuyen-de/cd09/kien-thuc.md"]).impact,"FULL");
 assert.equal(classify([...shared,"docs/assets/javascripts/firebase-gemini-v1.js"]).impact,"FULL");
 assert.equal(classify(shared,{manual:true}).impact,"FULL");
 const backTop=[...TOPIC_BACK_TOP_FILES];
 if(isExactTopicBackTop(backTop))assert.equal(classify(backTop).reason,"OWNER_TOPIC_BACK_TOP_R3");
 const w1Recovery=[...W1_RECOVERY_FILES];
 if(isExactW1Recovery(w1Recovery,W1_RECOVERY_BASE))assert.equal(classify(w1Recovery,{base:W1_RECOVERY_BASE}).reason,"OWNER_W1_DEPLOY_RECOVERY_EXACT");
 assert.notEqual(classify(w1Recovery,{base:"0".repeat(40)}).reason,"OWNER_W1_DEPLOY_RECOVERY_EXACT");
 assert.notEqual(classify([...w1Recovery,"docs/assets/javascripts/firebase-gemini-v1.js"],{base:W1_RECOVERY_BASE}).reason,"OWNER_W1_DEPLOY_RECOVERY_EXACT");
 assert.notEqual(classify(w1Recovery,{base:W1_RECOVERY_BASE,manual:true}).reason,"OWNER_W1_DEPLOY_RECOVERY_EXACT");
 const refreshW5=[...W5_REFRESH_FILES];
 if(isExactW5Refresh(refreshW5))assert.equal(classify(refreshW5).reason,"OWNER_TOPIC_W5_REFRESH");
 else assert.equal(classify(refreshW5).impact,"FULL");
 assert.equal(classify([...refreshW5,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(refreshW5.slice(1)).impact,"FULL");
 assert.equal(classify(refreshW5,{manual:true}).impact,"FULL");
 const refreshW4=[...W4_REFRESH_FILES];
 if(isExactW4Refresh(refreshW4))assert.equal(classify(refreshW4).reason,"OWNER_TOPIC_W4_REFRESH");
 else assert.equal(classify(refreshW4).impact,"FULL");
 assert.equal(classify([...refreshW4,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(refreshW4.slice(1)).impact,"FULL");
 assert.equal(classify(refreshW4,{manual:true}).impact,"FULL");
 const refreshW3b=[...W3B_REFRESH_FILES];
 if(isExactW3bRefresh(refreshW3b))assert.equal(classify(refreshW3b).reason,"OWNER_TOPIC_W3B_REFRESH");
 else assert.equal(classify(refreshW3b).impact,"FULL");
 assert.equal(classify([...refreshW3b,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(refreshW3b.slice(1)).impact,"FULL");
 assert.equal(classify(refreshW3b,{manual:true}).impact,"FULL");
 const refreshW3a=[...W3A_REFRESH_FILES];
 if(isExactW3aRefresh(refreshW3a))assert.equal(classify(refreshW3a).reason,"OWNER_TOPIC_W3A_REFRESH");
 else assert.equal(classify(refreshW3a).impact,"FULL");
 assert.equal(classify([...refreshW3a,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(refreshW3a.slice(1)).impact,"FULL");
 assert.equal(classify(refreshW3a,{manual:true}).impact,"FULL");
 const refreshW2b=[...W2B_REFRESH_FILES];
 if(isExactW2bRefresh(refreshW2b))assert.equal(classify(refreshW2b).reason,"OWNER_TOPIC_W2B_REFRESH");
 else assert.equal(classify(refreshW2b).impact,"FULL");
 assert.equal(classify([...refreshW2b,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(refreshW2b.slice(1)).impact,"FULL");
 assert.equal(classify(refreshW2b,{manual:true}).impact,"FULL");
 const refreshW2a=[...W2A_REFRESH_FILES];
 if(isExactW2aRefresh(refreshW2a))assert.equal(classify(refreshW2a).reason,"OWNER_TOPIC_W2A_REFRESH");
 else assert.equal(classify(refreshW2a).impact,"FULL");
 assert.equal(classify([...refreshW2a,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(refreshW2a.slice(1)).impact,"FULL");
 assert.equal(classify(refreshW2a,{manual:true}).impact,"FULL");
 const refreshW1=[...TOPIC_W1_REFRESH_FILES];
 if(isExactTopicW1Refresh(refreshW1))assert.equal(classify(refreshW1).reason,"OWNER_TOPIC_W1_REFRESH");
 else assert.equal(classify(refreshW1).impact,"FULL");
 assert.equal(classify([...refreshW1,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(refreshW1.slice(1)).impact,"FULL");
 assert.equal(classify(refreshW1,{manual:true}).impact,"FULL");
 const refresh01=[...TOPIC01_REFRESH_FILES];
 if(isExactTopic01Refresh(refresh01))assert.equal(classify(refresh01).reason,"OWNER_TOPIC01_REFRESH_CP10");
 assert.equal(classify([...refresh01,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(refresh01,{manual:true}).impact,"FULL");
 const libraryUI=[...WRITTEN_LIBRARY_UI_FILES];
 // Historical exact-blob fixture: a surviving UI marker is not an authorization for a later assembly revision.
 if(isExactWrittenLibraryUI(libraryUI))assert.equal(classify(libraryUI).reason,"OWNER_WRITTEN_LIBRARY_UI");
 else assert.equal(classify(libraryUI).impact,"FULL","Historical Written UI fixture must fail closed on a different assembly blob");
 assert.equal(classify([...libraryUI,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(libraryUI,{manual:true}).impact,"FULL");
 assert.equal(classify([...backTop,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(backTop,{manual:true}).impact,"FULL");
 const menu6=[...MENU_6_PLUS_1_FILES];
 // A surviving UI marker never authorizes a later renderer blob.
 if(isExactMenu6Plus1(menu6))assert.equal(classify(menu6).reason,"OWNER_THPT_MENU_6_PLUS_1");
 else assert.equal(classify(menu6).impact,"FULL","Historical menu fixture must fail closed on a different renderer blob");
 assert.equal(classify([...menu6,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(menu6,{manual:true}).impact,"FULL");
 const topicDisclosures=[...TOPIC_DISCLOSURE_FILES];
 // Historical exact-blob fixtures must reject later renderer revisions, even when the old function survives.
 if(isExactTopicDisclosures(topicDisclosures))assert.equal(classify(topicDisclosures).reason,"OWNER_TOPIC_SGK_DISCLOSURES");
 else assert.equal(classify(topicDisclosures).impact,"FULL","Historical disclosure fixture cannot authorize a different renderer blob");
 assert.equal(classify([...topicDisclosures,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(topicDisclosures,{manual:true}).impact,"FULL");
 const rw3Tabs=[...RW3_TAB_FILES];
 assert.equal(classify(rw3Tabs).reason,"OWNER_1055_RW3_TAB_LABELS");
 assert.equal(classify([...rw3Tabs,"mkdocs.yml"]).impact,"FULL");
 assert.equal(classify(rw3Tabs.slice(1)).impact,"FULL");
 assert.equal(classify(rw3Tabs,{manual:true}).impact,"FULL");
 const sharedRecovery=[...SHARED_DEPLOY_RECOVERY_FILES];
 assert.equal(classify(sharedRecovery,{base:SHARED_DEPLOY_RECOVERY_BASE}).reason,"OWNER_1110_DEPLOY_RECOVERY_EXACT");
 assert.notEqual(classify(sharedRecovery,{base:"0".repeat(40)}).impact,"SCOPED_TOPIC_SHARED_MATH");
 assert.notEqual(classify(sharedRecovery.slice(1),{base:SHARED_DEPLOY_RECOVERY_BASE}).impact,"SCOPED_TOPIC_SHARED_MATH");
 assert.equal(classify([...sharedRecovery,"docs/assets/javascripts/firebase-gemini-v1.js"],{base:SHARED_DEPLOY_RECOVERY_BASE}).impact,"FULL");
 assert.equal(classify([...sharedRecovery,"docs/thpt-preview/chuyen-de/cd17/kien-thuc.md"],{base:SHARED_DEPLOY_RECOVERY_BASE}).impact,"FULL");
 assert.equal(classify(sharedRecovery,{base:SHARED_DEPLOY_RECOVERY_BASE,manual:true}).impact,"FULL");
 assert.equal(classify([...sharedCandidate,"docs/thpt-preview/chuyen-de/cd09/kien-thuc.md"]).impact,"FULL");
 assert.equal(classify(rw1.slice(1)).impact,"FULL");
 assert.equal(classify([...rw1,"docs/thpt-preview/chuyen-de/cd01/kien-thuc.md"]).impact,"FULL");
 assert.equal(classify(rw1,{manual:true}).impact,"FULL");
 const hot=[...G12_MATH_HOTFIX_FILES];
 assert.equal(classify(hot).reason,"OWNER_1039_G12_MATH_HOTFIX");
 assert.equal(classify(hot).changed_lessons,G12_MATH_HOTFIX_LESSONS.join(","));
 assert.equal(classify(hot.slice(1)).impact,"FULL");
 assert.equal(classify([...hot,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(hot,{manual:true}).impact,"FULL");
 const g12W13=[...G12_W13_FILES];
 assert.equal(classify(g12W13).impact,"SCOPED_LESSON");
 assert.equal(classify(g12W13).changed_lessons,G12_W13_LESSONS.join(","));
 assert.equal(classify(g12W13.slice(1)).impact,"FULL");
 assert.equal(classify([...g12W13,"docs/thpt-preview/sgk/lop-12/chuong-vi/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g12W13,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g12W13,{manual:true}).impact,"FULL");
 const g12W12=[...G12_W12_FILES];
 assert.equal(classify(g12W12).impact,"SCOPED_LESSON");
 assert.equal(classify(g12W12).changed_lessons,G12_W12_LESSONS.join(","));
 assert.equal(classify(g12W12.slice(1)).impact,"FULL");
 assert.equal(classify([...g12W12,"docs/thpt-preview/sgk/lop-12/chuong-v/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g12W12,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g12W12,{manual:true}).impact,"FULL");
 const g12W11=[...G12_W11_FILES];
 assert.equal(classify(g12W11).impact,"SCOPED_LESSON");
 assert.equal(classify(g12W11).changed_lessons,G12_W11_LESSONS.join(","));
 assert.equal(classify(g12W11.slice(1)).impact,"FULL");
 assert.equal(classify([...g12W11,"docs/thpt-preview/sgk/lop-12/chuong-iv/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g12W11,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g12W11,{manual:true}).impact,"FULL");
 const g12W10=[...G12_W10_FILES];
 assert.equal(classify(g12W10).impact,"SCOPED_LESSON");
 assert.equal(classify(g12W10).changed_lessons,G12_W10_LESSONS.join(","));
 assert.equal(classify(g12W10.slice(1)).impact,"FULL");
 assert.equal(classify([...g12W10,"docs/thpt-preview/sgk/lop-12/chuong-iii/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g12W10,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g12W10,{manual:true}).impact,"FULL");
 const g12W9=[...G12_W9_FILES];
 assert.equal(classify(g12W9).impact,"SCOPED_LESSON");
 assert.equal(classify(g12W9).changed_lessons,G12_W9_LESSONS.join(","));
 assert.equal(classify(g12W9.slice(1)).impact,"FULL");
 assert.equal(classify([...g12W9,"docs/thpt-preview/sgk/lop-12/chuong-ii/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g12W9,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g12W9,{manual:true}).impact,"FULL");
 const g12W8=[...G12_W8_FILES];
 assert.equal(classify(g12W8).impact,"SCOPED_LESSON");
 assert.equal(classify(g12W8).changed_lessons,G12_W8_LESSONS.join(","));
 assert.equal(classify(g12W8.slice(1)).impact,"FULL");
 assert.equal(classify([...g12W8,"docs/thpt-preview/sgk/lop-12/chuong-i/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g12W8,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g12W8,{manual:true}).impact,"FULL");
 const g11W7=[...G11_W7_FILES];
 assert.equal(classify(g11W7).impact,"SCOPED_LESSON");
 assert.equal(classify(g11W7).changed_lessons,G11_W7_LESSONS.join(","));
 assert.equal(classify(g11W7.slice(1)).impact,"FULL");
 assert.equal(classify([...g11W7,"docs/thpt-preview/sgk/lop-11/chuong-ix/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g11W7,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g11W7,{manual:true}).impact,"FULL");
 const g11W6=[...G11_W6_FILES];
 assert.equal(classify(g11W6).impact,"SCOPED_LESSON");
 assert.equal(classify(g11W6).changed_lessons,G11_W6_LESSONS.join(","));
 assert.equal(classify(g11W6.slice(1)).impact,"FULL");
 assert.equal(classify(g11W6.filter(p=>!p.endsWith("AUTHORING_20261123.svg"))).impact,"FULL");
 assert.equal(classify([...g11W6,"docs/thpt-preview/sgk/lop-11/chuong-vii/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g11W6,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g11W6,{manual:true}).impact,"FULL");
 const g11W5=[...G11_W5_FILES];
 assert.equal(classify(g11W5).impact,"SCOPED_LESSON");
 assert.equal(classify(g11W5).changed_lessons,G11_W5_LESSONS.join(","));
 assert.equal(classify(g11W5.slice(1)).impact,"FULL");
 assert.equal(classify(g11W5.filter(p=>!p.endsWith("AUTHORING_20261123.svg"))).impact,"FULL");
 assert.equal(classify([...g11W5,"docs/thpt-preview/sgk/lop-11/chuong-vi/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g11W5,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g11W5,{manual:true}).impact,"FULL");
 const g11W4=[...G11_W4_FILES];
 assert.equal(classify(g11W4).impact,"SCOPED_LESSON");
 assert.equal(classify(g11W4).changed_lessons,G11_W4_LESSONS.join(","));
 assert.equal(classify(g11W4.slice(1)).impact,"FULL");
 assert.equal(classify(g11W4.filter(p=>!p.endsWith("AUTHORING_20261123.svg"))).impact,"FULL");
 assert.equal(classify([...g11W4,"docs/thpt-preview/sgk/lop-11/chuong-v/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g11W4,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g11W4,{manual:true}).impact,"FULL");
 const g11W3=[...G11_W3_FILES];
 assert.equal(classify(g11W3).impact,"SCOPED_LESSON");
 assert.equal(classify(g11W3).changed_lessons,G11_W3_LESSONS.join(","));
 assert.equal(classify(g11W3.slice(1)).impact,"FULL");
 assert.equal(classify(g11W3.filter(p=>!p.endsWith("AUTHORING_20261123.svg"))).impact,"FULL");
 assert.equal(classify([...g11W3,"docs/thpt-preview/sgk/lop-11/chuong-iv/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g11W3,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g11W3,{manual:true}).impact,"FULL");
 const g11W2=[...G11_W2_FILES];
 assert.equal(classify(g11W2).impact,"SCOPED_LESSON");
 assert.equal(classify(g11W2).changed_lessons,G11_W2_LESSONS.join(","));
 assert.equal(classify(g11W2.slice(1)).impact,"FULL");
 assert.equal(classify([...g11W2,"docs/thpt-preview/sgk/lop-11/chuong-ii/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g11W2,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g11W2,{manual:true}).impact,"FULL");
 const g11Review=[...G11_W1_REVIEW_DELTA_FILES];
 assert.equal(classify(g11Review).impact,"SCOPED_LESSON");
 assert.equal(classify(g11Review).changed_lessons,"docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md");
 assert.equal(classify(g11Review.slice(1)).impact,"FULL");
 assert.equal(classify([...g11Review,"docs/thpt-preview/sgk/lop-11/chuong-i/luyen-tap.md"]).impact,"FULL");
 assert.equal(classify([...g11Review,"hooks/sgk_golden_first_paint.py"]).impact,"FULL");
 const g11Tab4Hotfix=[...G11_W1_TAB4_HOTFIX_FILES];
 assert.equal(classify(g11Tab4Hotfix).impact,"SCOPED_LESSON");
 assert.equal(classify(g11Tab4Hotfix).changed_lessons,"docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md");
 assert.equal(classify(g11Tab4Hotfix.slice(1)).impact,"CI_ROUTING_ONLY","Test-only subset cannot publish learner pages");
 assert.equal(classify(g11Tab4Hotfix.filter(p=>!p.endsWith("test-thpt-scoped-deploy-proof.cjs"))).impact,"FULL","Incomplete hook change must fail closed");
 assert.equal(classify([...g11Tab4Hotfix,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL");
 assert.equal(classify(g11Tab4Hotfix,{manual:true}).impact,"FULL");
 const g11w1=[...G11_W1_RELEASE_FILES];
 assert.equal(classify(g11w1).impact,"SCOPED_LESSON","Exact #1039 W1 release");
 assert.equal(classify(g11w1).changed_lessons,"docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-3.md,docs/thpt-preview/sgk/lop-11/chuong-i/bai-4.md");
 assert.equal(classify(g11w1.slice(1)).impact,"FULL","Incomplete W1 must fail closed");
 assert.equal(classify([...g11w1,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL","Shared runtime must fail closed");
 assert.equal(classify([...g11w1,"docs/thpt-preview/sgk/lop-11/chuong-i/luyen-tap.md"]).impact,"FULL","Core/Practice cannot join W1");
 assert.equal(classify(g11w1,{manual:true}).impact,"FULL");
 const inline=[...W5_INLINE_AUDIT_FILES];
 // Historical W5 lanes require the original isolated launcher and source contract.
 // A later SGK launcher/adapter must fail closed, not inherit the old authorization.
 assert.equal(classify(inline).impact,isExactW5InlineAudit(inline)?"SCOPED_TOPIC_W5_P1_HOTFIX":"FULL","W5 inline audit is scoped only while its original guard holds");
 assert.equal(classify(inline.slice(1)).impact,"FULL","Partial W5 inline audit must fail closed");
 assert.equal(classify([...inline,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).impact,"FULL","Shared Golden edits require FULL");
 assert.equal(classify([...inline,"docs/thpt-preview/sgk/chuong-vii/bai-19.md"]).impact,"FULL","SGK canonical changes require FULL");
 assert.equal(classify([...inline,"docs/assets/data/assessment/private.json"]).impact,"FULL","RD1 cannot enter W5 P1 audit");
 assert.equal(classify(inline,{manual:true}).impact,"FULL","Manual FULL still available");

 const p1=[...W5_P1_FILES];
 assert.equal(classify(p1).impact,isExactW5P1(p1)?"SCOPED_TOPIC_W5_P1_HOTFIX":"FULL","Historical W5 P1 hotfix must fail closed after launcher/source changes");
 assert.equal(classify(p1.slice(1)).impact,"FULL","Incomplete owner hotfix stays FULL");
 assert.equal(classify([...p1,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).impact,"FULL","Golden runtime modification not allowed");
 assert.equal(classify([...p1,"docs/thpt-preview/sgk/chuong-vii/bai-19.md"]).impact,"FULL","SGK source modification not allowed");
 assert.equal(classify([...p1,"docs/assets/data/assessment/private.json"]).impact,"FULL","RD1 scope not allowed");
 assert.equal(classify(p1,{manual:true}).impact,"FULL","Manual FULL remains available");

 const w5=[...W5_EXACT_SCOPE_FILES];
 assert.equal(classify(w5).impact,isExactW5TopicWave(w5)?"SCOPED_TOPIC_W5":"FULL","Historical W5 bundle valid only with original signed manifest");
 assert.equal(classify(w5.filter(x=>!x.endsWith("cd22/tu-kiem-tra.md"))).impact,"FULL","W5 missing Q16 must fail closed");
 assert.equal(classify([...w5,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).impact,"FULL","W5 shared Golden runtime must stay FULL");
 assert.equal(classify([...w5,"docs/thpt-preview/sgk/chuong-vii/bai-19.md"]).impact,"FULL","W5 + SGK mixed must stay FULL");
 assert.equal(classify([...w5,"docs/assets/data/assessment/private.json"]).impact,"FULL","W5 + RD1 private must stay FULL");
 assert.equal(classify(w5,{manual:true}).impact,"FULL","manual FULL request must stay FULL");

 const hotfix=[...TOPIC_W2_W3_HOTFIX_FILES];
 assert.equal(classify(hotfix).impact,"SCOPED_TOPIC_HOTFIX_W2_W3","Exact ten-topic maintenance only");
 assert.equal(classify(hotfix.slice(1)).full_suite,"true","Missing hotfix file must fail closed");
 assert.equal(classify([...hotfix,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).full_suite,"true","Shared runtime is not Topic-only");
 assert.equal(classify([...hotfix,"docs/thpt-preview/sgk/chuong-v/bai-14.md"]).full_suite,"true","SGK mixed change fails closed");
 const exponent=[...MATHLAB_EXPONENT_DISPLAY_FILES];
 assert.equal(classify(exponent).impact,"SCOPED_MATH_LAB_FULLPAGE","Exact display-only Math Lab exponent fix uses protected 200-case lane");
 assert.equal(classify(exponent.slice(1)).impact,"FULL","Incomplete display patch fails closed");
 assert.equal(classify([...exponent,"docs/assets/math-lab/models/SLM-TOP04-EXPLOG-01.html"]).impact,"FULL","Source change cannot join display-only fix");
 assert.equal(classify([...exponent,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL","Golden shared runtime cannot join display-only fix");
 assert.equal(classify([...exponent,"docs/assets/data/assessment/readiness.json"]).impact,"FULL","Assessment cannot join display-only fix");
 assert.equal(classify([...exponent,"docs/thpt-preview/sgk/chuong-v/bai-14.md"]).impact,"FULL","SGK academic change cannot join display-only fix");
 assert.equal(classify(exponent,{manual:true}).impact,"FULL","Manual FULL cannot be narrowed");
 const labRestore=[...MATHLAB_RESTORE_PAGE_FILES];
 assert.equal(classify(labRestore).impact,"SCOPED_MATH_LAB_FULLPAGE","Exact restore of 25 contextual model pages is scoped by 200 browser checks");
 assert.equal(classify(labRestore.slice(1)).impact,"FULL","Missing page-restore path fails closed");
 assert.equal(classify([...labRestore,"docs/thpt-preview/sgk/chuong-v/bai-14.md"]).impact,"FULL","Mixed SGK restore fails closed");
 assert.equal(classify([...labRestore,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL","Golden runtime cannot join restore");
 assert.equal(classify([...labRestore,"docs/assets/data/assessment/readiness.json"]).impact,"FULL","Assessment path cannot join restore");
 assert.equal(classify([...labRestore,"docs/assets/math-lab/models/SLM-TOP01-TRUTH-01.html"]).impact,"FULL","Model math asset change cannot join restore");
 assert.equal(classify(labRestore,{manual:true}).impact,"FULL","Manual full release cannot be scoped");
 const labRecovery=[...MATHLAB_DEPLOY_RECOVERY_FILES];
 assert.equal(classify(labRecovery).impact,"FULL","Historical bare-asset recovery no longer matches restored viewer contract");
 assert.equal(classify(labRecovery.slice(1)).impact,"FULL","Incomplete Math Lab recovery must fail closed");
 assert.equal(classify([...labRecovery,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL","Shared runtime cannot use recovery");
 assert.equal(classify([...labRecovery,"docs/thpt-preview/chuyen-de/cd16/kien-thuc.md"]).impact,"FULL","Topic academic change cannot use recovery");
 assert.equal(classify([...labRecovery,"docs/assets/data/assessment/readiness.json"]).impact,"FULL","Q16 cannot use recovery");
 assert.equal(classify([...labRecovery,"docs/assets/javascripts/math-lab-library-v1.js"]).impact,"FULL","Additional Math Lab runtime change cannot use recovery");
 assert.equal(classify(labRecovery,{manual:true}).impact,"FULL","Requested full review always remains full");
 const lab=[...MATHLAB_FULLPAGE_RELEASE_FILES];
 assert.equal(classify(lab).impact,"FULL","Historical bare-asset release no longer matches restored viewer contract");
 assert.equal(classify(lab.slice(1)).impact,"FULL","Missing Math Lab release file fails closed");
 for(const extra of ["docs/assets/javascripts/thpt-r4-preview.js",
   "docs/thpt-preview/chuyen-de/cd16/kien-thuc.md","mkdocs.yml",
   "docs/assets/data/assessment/readiness.json"])
   assert.equal(classify([...lab,extra]).impact,"FULL","Shared or assessment change must be FULL: "+extra);
 assert.equal(classify(lab,{manual:true}).impact,"FULL","Manual FULL cannot be suppressed");
 const w4=[...W4_EXACT_SCOPE_FILES];
 assert.equal(classify(w4).impact,isExactW4TopicWave(w4)?"SCOPED_TOPIC_W4":"FULL","Historical W4 bundle valid only with original signed manifest; refreshed source cannot use legacy scope");
 assert.equal(classify(w4.filter(p=>!p.endsWith("cd18/tu-kiem-tra.md"))).impact,"FULL","Missing CĐ18 question-only page must fail closed");
 assert.equal(classify([...w4,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).impact,"FULL","Shared runtime change must use FULL");
 assert.equal(classify([...w4,"docs/thpt-preview/sgk/chuong-v/bai-14.md"]).impact,"FULL","Mixed SGK scope must use FULL");
 assert.equal(classify([...w4,"docs/assets/stylesheets/thpt-topic-w1-golden-v1.css"]).impact,"FULL","Golden shared stylesheet change must use FULL");
 assert.equal(classify(w4,{manual:true}).impact,"FULL","Manual FULL cannot be narrowed");
 const fixture="docs/thpt-preview/sgk/chuong-v/bai-14.md";
 const another="docs/thpt-preview/sgk/lop-11/chuong-i/bai-2.md";
 const authoring=[
  fixture,"scripts/test-g10-chv-editorial-source.cjs",
  "scripts/thpt-q18-g10-source-receipt.cjs",
  "prototypes/thpt/ux795/G10_CHV_B14_DELTA_A.md"
 ];
 const recovery=[...W3_RECOVERY_FILES];
 assert.equal(classify(recovery).impact,isSignedW3Recovery(recovery)?"SCOPED_TOPIC_W3":"FULL","Historic W3 recovery invalid if runtime differs");
 assert.equal(classify(recovery.slice(1)).full_suite,"true","Incomplete recovery cannot publish");
 assert.equal(classify([...recovery,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).full_suite,"true","Shared Golden runtime changes are FULL");
 assert.equal(classify([...recovery,"docs/thpt-preview/sgk/lop-11/chuong-i/bai-1.md"]).full_suite,"true","SGK changes are FULL");
  const w3=[...W3_EXACT_SCOPE_FILES];
 assert.equal(classify(w3).impact,isExactW3TopicWave(w3)?"SCOPED_TOPIC_W3":"FULL","Historical W3 bundle valid only with original manifest");
 assert.equal(classify(w3.filter(x=>!x.endsWith("cd15/tu-kiem-tra.md"))).full_suite,"true","Incomplete W3 must fail closed");
 assert.equal(classify([...w3,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).full_suite,"true","Shared Golden change is full site");
 assert.equal(classify([...w3,"docs/thpt-preview/sgk/lop-11/chuong-i/bai-1.md"]).full_suite,"true","SGK mixed change is full site");
 assert.equal(classify(w3,{manual:true}).full_suite,"true","Explicit manual full remains supported");
 assert.equal(classify([fixture]).impact,"SCOPED_LESSON");
 assert.equal(classify(authoring).full_suite,"false");
 assert.equal(classify([fixture,another]).changed_lessons,fixture+","+another);
 const b09Case=["docs/thpt-preview/sgk/chuong-iv/bai-9.md",
  "prototypes/thpt/content-drafts/THPT_G10_CHIV_B09_CANONICAL.md",
  "prototypes/thpt/ux795/G10_CHIV_B09_GENERAL_VECTOR_ERROR_TAB4_Q18_R02_20261120.md",
  "scripts/thpt-q18-g10-source-receipt.cjs",
  "scripts/test-thpt-release-impact.cjs"];
 assert.equal(classify(b09Case).impact,"SCOPED_LESSON",
  "Exact B09 one-manuscript relocation must run scoped browser QA");
 assert.equal(classify([...b09Case,"docs/assets/javascripts/thpt-r4-preview.js"]).impact,"FULL",
  "Shared runtime change cannot use B09 exception");
 assert.equal(classify([...b09Case,"mkdocs.yml"]).impact,"FULL",
  "Global build config cannot use B09 exception");

 const b26Case=[
  "docs/thpt-preview/sgk/chuong-ix/bai-26.md",
  "docs/assets/images/thpt/G10_B26_EVENT_COMPLEMENT_R01.svg",
  "prototypes/thpt/ux795/G10_CHIX_B26_S1_GOLDEN_ENRICHMENT_Q18_R01_20261121.md",
  "scripts/thpt-q18-g10-source-receipt.cjs",
  "scripts/test-thpt-scoped-deploy-proof.cjs",
  "scripts/test-thpt-release-impact.cjs"];
 assert.equal(classify(b26Case).impact,"SCOPED_LESSON",
  "B26 exact signed lesson+figure+scoped safety test must not trigger site-wide QA");
 assert.equal(classify([...b26Case,"mkdocs.yml"]).impact,"FULL",
  "B26 exception cannot hide shared configuration");
 assert.equal(classify([...b26Case,
  "docs/assets/javascripts/thpt-golden-runtime-v1.js"]).impact,"FULL",
  "B26 exception cannot hide shared JS regression");
 assert.equal(classify(b26Case.filter(p=>!p.endsWith("G10_B26_EVENT_COMPLEMENT_R01.svg"))).impact,"FULL",
  "Missing reviewed figure must not use exception");

 const antiRepeatCase=[
  ...[19,20,21,22,23,24,25,26].map(n=>
   "docs/thpt-preview/sgk/chuong-"+(n<=22?"vii":n<=25?"viii":"ix")+"/bai-"+n+".md"),
  "prototypes/thpt/ux795/G10_B19_B26_ONE_SOURCE_AND_SEMANTIC_BOX_Q18_DELTA_20261121.md",
  "scripts/thpt-q18-g10-source-receipt.cjs",
  "scripts/test-thpt-scoped-deploy-proof.cjs",
  "scripts/test-thpt-release-impact.cjs"];
 assert.equal(classify(antiRepeatCase).impact,"SCOPED_LESSON",
  "Exact 8-lesson owner anti-repeat correction must remain targeted");
 assert.equal(classify([...antiRepeatCase,"mkdocs.yml"]).impact,"FULL",
  "Anti-repeat correction cannot hide global build config changes");
 assert.equal(classify(antiRepeatCase.filter(x=>!x.endsWith("bai-26.md"))).impact,"FULL",
  "Missing eighth lesson cannot qualify for exact 8-lesson batch");
 assert.equal(classify(antiRepeatCase.filter(x=>!x.endsWith("scoped-deploy-proof.cjs"))).impact,"FULL",
  "No source-locked production proof means exact 8-lesson batch must fail closed");
 const g11B01R02Case=[
  "docs/thpt-preview/sgk/lop-11/chuong-i/bai-1.md",
  "prototypes/thpt/ux795/G11_B01_OWNER_P2_GOLDEN_VISUAL_GENERAL_D6_Q18_R02_20261121.md",
  "scripts/test-thpt-scoped-deploy-proof.cjs",
  "scripts/test-thpt-scoped-lesson-browser.cjs",
  "scripts/test-thpt-release-impact.cjs"];
 assert.equal(classify(g11B01R02Case).impact,"SCOPED_LESSON",
  "Exact G11 B01 P2 R02 requires targeted real computed CSS browser QA");
 assert.equal(classify([...g11B01R02Case,"docs/assets/stylesheets/thpt-g10-knowledge-hybrid-l1-v1.css"]).impact,"FULL",
  "G11 B01 P2 cannot hide changes to the approved shared G10 stylesheet");
 assert.equal(classify([...g11B01R02Case,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).impact,"FULL",
  "G11 B01 P2 cannot hide shared Golden runtime changes");
 assert.equal(classify(g11B01R02Case.filter(x=>x!=="scripts/test-thpt-scoped-lesson-browser.cjs")).impact,"FULL",
  "G11 B01 P2 cannot claim computed visual parity without a dedicated browser regression");
 const g11B01Case=[
  "docs/thpt-preview/sgk/lop-11/chuong-i/bai-1.md",
  "prototypes/thpt/ux795/G11_B01_GLOBAL28_S1_GOLDEN_ENRICHMENT_Q18_R01_20261121.md",
  "scripts/test-thpt-scoped-deploy-proof.cjs",
  "scripts/test-thpt-release-impact.cjs"];
 assert.equal(classify(g11B01Case).impact,"SCOPED_LESSON",
  "Exactly source-locked G11 B01 28/79 must receive targeted technical QA");
 assert.equal(classify([...g11B01Case,"mkdocs.thpt-preview.yml"]).impact,"FULL",
  "G11 B01 cannot hide shared preview configuration");
 assert.equal(classify([...g11B01Case,
  "docs/assets/javascripts/thpt-golden-runtime-v1.js"]).impact,"FULL",
  "G11 B01 cannot hide global Golden runtime changes");
 assert.equal(classify(g11B01Case.filter(x=>!x.endsWith("scoped-deploy-proof.cjs"))).impact,
  "FULL","G11 B01 exact release cannot omit source-locked deploy proof");
 const b27Case=[
  "docs/thpt-preview/sgk/chuong-ix/bai-27.md",
  "prototypes/thpt/ux795/G10_CHIX_B27_S1_GOLDEN_ENRICHMENT_Q18_R01_20261121.md",
  "scripts/thpt-q18-g10-source-receipt.cjs",
  "scripts/test-thpt-scoped-deploy-proof.cjs",
  "scripts/test-thpt-release-impact.cjs"];
 assert.equal(classify(b27Case).impact,"SCOPED_LESSON",
  "B27 exact one-lesson signed source and same proof must be scoped");
 assert.equal(classify([...b27Case,"mkdocs.yml"]).impact,"FULL",
  "B27 cannot hide global site build config");
 assert.equal(classify([...b27Case,"docs/assets/javascripts/thpt-golden-runtime-v1.js"]).impact,
  "FULL","B27 cannot hide shared Golden JS changes");
 assert.equal(classify(b27Case.filter(x=>!x.endsWith("scoped-deploy-proof.cjs"))).impact,
  "FULL","B27 without exact production proof must fail closed for mixed test+learner change");
 const bBatch=[7,8,9,10,11,12,13,14].map(n=>
  "docs/thpt-preview/sgk/chuong-"+(n<=11?"iv":"v")+"/bai-"+n+".md");
 const mBatch=[
  "prototypes/thpt/content-drafts/THPT_G10_CHIV_B09_CANONICAL.md",
  "prototypes/thpt/content-drafts/THPT_G10_CHIV_B10_CANONICAL.md",
  "prototypes/thpt/content-drafts/THPT_G10_CHIV_B11_CANONICAL.md",
  "prototypes/thpt/content-drafts/THPT_G10_CHV_B12_CANONICAL.md"];
 const bReceipt="prototypes/thpt/ux795/G10_CHIV_CHV_B07_B14_KIEM_LOI_PLACEMENT_Q18_R01_20261120.md";
 assert.equal(classify([...bBatch,...mBatch,bReceipt,"scripts/thpt-q18-g10-source-receipt.cjs"]).impact,
  "SCOPED_LESSON","Exact 8 lesson and 4 canonical manuscript relocation uses targeted browser");
 assert.equal(classify([...bBatch,...mBatch,bReceipt,"mkdocs.yml"]).impact,
  "FULL","Mixed shared config cannot disguise global QA risk");
 assert.equal(classify([...bBatch,...mBatch.slice(1),bReceipt]).impact,
  "FULL","Missing one manuscript must fail closed");
 assert.equal(classify([fixture,
  "docs/thpt-preview/sgk/chuong-v/luyen-tap.md",
  "docs/thpt-preview/sgk/chuong-v/tu-kiem-tra-chuong.md"]).impact,"SCOPED_LESSON");
 assert.equal(classify(["docs/thpt-preview/sgk/lop-11/chuong-i.md",
  "docs/thpt-preview/sgk/lop-11/chuong-i/tu-kiem-tra-chuong.md"]).full_suite,"false");
 assert.equal(classify(["AGENTS.md"]).impact,"METADATA");
 assert.equal(classify([".github/workflows/deploy.yml",
  ".github/workflows/ux795-g10-draft-render-qa.yml",
  "scripts/test-thpt-release-impact.cjs"]).impact,"CI_ROUTING_ONLY");
 assert.equal(classify(["scripts/test-thpt-ap-vector-knowledge-parity.cjs",
  "scripts/test-thpt-chvi-student-notes.cjs",
  "scripts/test-thpt-release-impact.cjs",
  ".github/workflows/thpt-scoped-release-qa.yml"]).impact,"CI_ROUTING_ONLY",
  "Exact source-gate-only correction must run targeted checks and B14 smoke");
 assert.equal(classify([fixture,"scripts/test-thpt-ap-vector-knowledge-parity.cjs"]).full_suite,"true",
  "Learner+source-test mixed PR must retain full classification");
 assert.equal(classify(["scripts/test-thpt-scoped-lesson-browser.cjs",
  "scripts/test-thpt-release-impact.cjs"]).impact,"CI_ROUTING_ONLY",
  "Exact browser harness-only fix uses the B14 scoped smoke, never all-site test");
 assert.equal(classify([fixture,"scripts/test-thpt-scoped-lesson-browser.cjs"]).full_suite,"true",
  "Mixed learner source+test harness cannot disguise release risk");
 assert.equal(classify([fixture,".github/workflows/deploy.yml"]).full_suite,"true",
  "site plus workflow never hides a real site risk");
 assert.equal(classify([".github/workflows/deploy.yml","mkdocs.yml"]).full_suite,"true",
  "CI routing and actual site configuration require full analysis");

 for(const unsafe of [
  [],[fixture,"mkdocs.yml"],[fixture,"docs/assets/javascripts/thpt-golden-runtime-v1.js"],
  [fixture,"docs/assets/stylesheets/thpt-r4-preview.css"],[fixture,"docs/thpt-preview/sgk/index.md"],
  [fixture,"scripts/test-thpt-release-impact.cjs"],[fixture,".github/workflows/qa-pr.yml"],
  [fixture,"docs/assets/javascripts/thpt-chv-b13-b14-reviewed-formative-v1.js"],
  [fixture,"docs/assets/images/thpt/unknown.svg"],["docs/thpt-preview/../bad.md"]
 ])assert.equal(classify(unsafe).full_suite,"true","unsafe/mixed path must route FULL: "+unsafe);
 const b16RuntimeFixture=[B16_LESSON,"docs/assets/javascripts/thpt-r4-preview.js",
 ".github/workflows/qa-pr.yml",".github/workflows/thpt-r4-preview-quality.yml",
 "scripts/test-thpt-release-impact.cjs"];
 assert.equal(classify(b16RuntimeFixture).impact,b16RuntimeIsIsolated()?"SCOPED_G10_B16":"FULL","Historical B16 runtime exception requires the original normalized launcher blob");
 // This independently asserts the negative case on the actual SGK pilot launcher.
 if(fs.readFileSync("docs/assets/javascripts/thpt-r4-preview.js","utf8").includes('document.getElementById("slm-sgk-public-bank")')){
  assert.equal(b16RuntimeIsIsolated(),false,"SGK bank launcher cannot satisfy the historical B16 isolation proof");
  for(const historical of [inline,p1,b16RuntimeFixture])assert.equal(classify(historical).impact,"FULL","New SGK bank launcher cannot authorize a historical runtime lane");
 }
 for(const extra of ["mkdocs.yml","docs/assets/javascripts/firebase-gemini-v1.js",
 "docs/assets/data/assessment/private.json"])
  assert.equal(classify([B16_LESSON,extra]).full_suite,"true","unsafe mixed change must still use FULL");
 // Two genuine learner lessons legitimately use the existing scoped-lesson
 // lane, never the exceptional single-B16 profile.
 assert.notEqual(classify([B16_LESSON,"docs/thpt-preview/sgk/chuong-vii/bai-19.md"]).impact,
  "SCOPED_G10_B16","multiple lessons cannot claim the B16-only profile");
 const cache=[...BANK_CACHE_FILES];
 assert.equal(classify(cache).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.equal(classify(cache,{base:BANK_CACHE_BASE}).reason,"OWNER_1091_BANK_DEPLOY_RECOVERY");
 assert.notEqual(classify(cache,{base:"0".repeat(40)}).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.equal(classify(cache,{manual:true}).impact,"FULL");
 assert.notEqual(classify([...cache,"docs/assets/data/assessment/private.json"]).impact,"SCOPED_SHARED_BANK_RELEASE");
 const topicBankBatch=[...TOPIC_BANK_BATCH_FILES];
 assert.equal(classify(topicBankBatch).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.deepEqual(classify(topicBankBatch),classify(topicBankBatch,{prIntake:true}));
 assert.equal(classify(topicBankBatch,{manual:true}).impact,"FULL");
 assert.notEqual(classify(topicBankBatch.slice(1)).impact,"SCOPED_SHARED_BANK_RELEASE");
 for(const p of ["mkdocs.yml","docs/assets/javascripts/firebase-gemini-v1.js","docs/assets/data/assessment/private.json","docs/thpt-preview/sgk/chuong-ii/bai-3.md"])assert.notEqual(classify([...topicBankBatch,p]).impact,"SCOPED_SHARED_BANK_RELEASE");
 const bankUi=[...BANK_UI_DELTA_FILES];
 assert.equal(classify(bankUi).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.deepEqual(classify(bankUi),classify(bankUi,{prIntake:true}));
 assert.equal(classify(bankUi,{manual:true}).impact,"FULL");
 for(const p of ["mkdocs.yml","docs/assets/javascripts/firebase-gemini-v1.js","docs/assets/data/assessment/private.json"])assert.notEqual(classify([...bankUi,p]).impact,"SCOPED_SHARED_BANK_RELEASE");
 const writtenUi=[...BANK_WRITTEN_UI_FILES];
 assert.equal(classify(writtenUi).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.deepEqual(classify(writtenUi),classify(writtenUi,{prIntake:true}));
 assert.equal(classify(writtenUi,{manual:true}).impact,"FULL");
 assert.notEqual(classify(writtenUi.slice(1)).impact,"SCOPED_SHARED_BANK_RELEASE");
 for(const p of ["mkdocs.yml","docs/assets/javascripts/firebase-gemini-v1.js","docs/assets/data/assessment/private.json","docs/thpt-preview/sgk/chuong-ii/bai-3.md"])assert.notEqual(classify([...writtenUi,p]).impact,"SCOPED_SHARED_BANK_RELEASE");
 const sgkRecovery=[...SGK_DEPLOY_RECOVERY_FILES];
 assert.equal(classify(sgkRecovery,{base:SGK_DEPLOY_RECOVERY_BASE}).reason,"OWNER_1091_SGK_DEPLOY_RECOVERY");
 assert.notEqual(classify(sgkRecovery,{base:"0".repeat(40)}).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.notEqual(classify(sgkRecovery.slice(1),{base:SGK_DEPLOY_RECOVERY_BASE}).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.equal(classify(sgkRecovery,{base:SGK_DEPLOY_RECOVERY_BASE,manual:true}).impact,"FULL");
 for(const p of ["hooks/topic_markdown_fixes.py","docs/assets/data/assessment/private.json","mkdocs.yml"])assert.notEqual(classify([...sgkRecovery,p],{base:SGK_DEPLOY_RECOVERY_BASE}).reason,"OWNER_1091_SGK_DEPLOY_RECOVERY");
 const recoveryBank=[...BANK_RELEASE_RECOVERY_FILES];
 assert.equal(classify(recoveryBank,{base:BANK_RELEASE_RECOVERY_BASE}).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.notEqual(classify(recoveryBank,{base:"0".repeat(40)}).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.notEqual(classify(recoveryBank.slice(1),{base:BANK_RELEASE_RECOVERY_BASE}).impact,"SCOPED_SHARED_BANK_RELEASE");
 assert.equal(classify(recoveryBank,{base:BANK_RELEASE_RECOVERY_BASE,manual:true}).impact,"FULL");
 for(const p of ["docs/assets/javascripts/firebase-gemini-v1.js","docs/assets/data/assessment/private.json","mkdocs.yml"])assert.notEqual(classify([...recoveryBank,p],{base:BANK_RELEASE_RECOVERY_BASE}).impact,"SCOPED_SHARED_BANK_RELEASE");
 const sgkPilot=[...SGK_BANK_PILOT_FILES];
 assert.equal(classify(sgkPilot,{sgkPilot:true}).sgk_pilot,"true");
 assert.equal(classify(sgkPilot).impact,"FULL","preview-only scope must not authorize main publish");
 assert.equal(classify(sgkPilot,{sgkPilot:true,manual:true}).impact,"FULL");
 assert.equal(classify(sgkPilot.slice(1),{sgkPilot:true}).impact,"FULL");
 const repaired=[...SGK_BANK_SCOPE_REPAIR_FILES],scoped=classify(repaired,{sgkPilot:true});
 assert.equal(scoped.sgk_pilot,"true");
 assert.equal(classify(repaired).impact,"FULL","QA-only routing cannot grant main publish");
 assert.equal(classify(repaired,{sgkPilot:true,manual:true}).impact,"FULL");
 assert.equal(classify(repaired.slice(1),{sgkPilot:true}).impact,"FULL");
 const proof={base:SGK_QA_VERIFIED_BASE,event:"pull_request",ancestor:true,delta:[...SGK_QA_ROUTING_DELTA]};
 assert.equal(reuseSgkLegacyEvidence(scoped,proof),true);
 const auditPaths=[...SGK_BANK_LIVE_AUDIT_FILES],auditScope=classify(auditPaths,{sgkPilot:true});
 assert.equal(auditScope.sgk_pilot,"true");
 assert.equal(classify(auditPaths).impact,"FULL");
 assert.equal(classify(auditPaths,{sgkPilot:true,manual:true}).impact,"FULL");
 assert.equal(reuseSgkLegacyEvidence(auditScope,{...proof,delta:[...SGK_QA_LIVE_AUDIT_DELTA]}),true);
 const endBatchProof={...proof,delta:[...SGK_END_BATCH_DELTA],blobProof:true};
 assert.equal(reuseSgkLegacyEvidence(auditScope,endBatchProof),true);
 const g11Files=[...SGK_G11_END_FILES],g11Scope=classify(g11Files,{sgkPilot:true});
 assert.equal(g11Scope.sgk_pilot,"true");
 assert.equal(classify(g11Files).impact,"FULL");
 assert.equal(classify(g11Files,{manual:true,sgkPilot:true}).impact,"FULL");
 const g12Files=[...SGK_G12_PRACTICE_FILES],g12Scope=classify(g12Files,{sgkPilot:true});
 assert.equal(g12Scope.sgk_pilot,"true");
 assert.equal(classify(g12Files).impact,"FULL");
 assert.equal(classify(g12Files,{manual:true,sgkPilot:true}).impact,"FULL");
 assert.equal(classify(g12Files.slice(1),{sgkPilot:true}).impact,"FULL");
 for(const extra of ["mkdocs.yml","docs/assets/data/assessment/private.json","docs/assets/javascripts/firebase-gemini-v1.js"])assert.equal(classify([...g12Files,extra],{sgkPilot:true}).impact,"FULL");
 // A changed G12 adapter cannot reuse a historical proof with a missing path/blob.
 assert.equal(reuseSgkEndEvidence(g12Scope,{base:SGK_QA_VERIFIED_BASE,event:"pull_request",ancestor:true,delta:[...SGK_PRACTICE_ONLY_DELTA,"docs/assets/javascripts/thpt-g12-golden-formative-modal-v1.js"],blobProof:false}),false);
 const g12PracticeProof={base:SGK_QA_VERIFIED_BASE,event:"pull_request",ancestor:true,delta:[...SGK_G12_PRACTICE_DELTA],blobProof:true};
 assert.equal(reuseG12PracticeEvidence(g12Scope,g12PracticeProof),true);
 assert.equal(selectSgkBrowserScope(g12Scope,true),"G12_PRACTICE");
 assert.equal(selectSgkBrowserScope(g12Scope,false),"FULL");
 assert.equal(selectSgkBrowserScope({},true),"FULL");
 const supplementScope=classify([...SGK_G12_SUPPLEMENT_FILES],{sgkPilot:true}),familyProfile=SGK_AFFECTED_FAMILIES.G12_SUPPLEMENT;
 assert.equal(supplementScope.sgk_pilot,"true");
 assert.equal(classify([...SGK_G12_SUPPLEMENT_FILES,"docs/assets/javascripts/learner-evidence-v1.js"],{sgkPilot:true}).impact,"FULL");
 const familyProof={base:SGK_QA_VERIFIED_BASE,event:"pull_request",ancestor:true,delta:["scripts/test-thpt-release-impact.cjs",...Object.keys(familyProfile.blobs)],blobProof:true};
 assert.equal(reuseSgkFamilyEvidence(supplementScope,familyProfile,familyProof),true);
 assert.equal(selectSgkBrowserScope(supplementScope,false,"G12_SUPPLEMENT"),"G12_SUPPLEMENT");
 for(const change of [{blobProof:false},{ancestor:false},{base:"other"},{event:"workflow_dispatch"},{delta:[...familyProof.delta,"mkdocs.yml"]},{delta:familyProof.delta.slice(1)}])assert.equal(reuseSgkFamilyEvidence(supplementScope,familyProfile,{...familyProof,...change}),false);
 assert.equal(selectSgkBrowserScope(supplementScope,false,"unknown"),"FULL");
 assert.doesNotThrow(()=>requireActiveSgkScope(g12Scope,"G12_PRACTICE",1150));
 assert.throws(()=>requireActiveSgkScope(g12Scope,"FULL",1150),/SGK_QA_SCOPE_HOLD/);
 assert.throws(()=>requireActiveSgkScope({reason:"UNKNOWN"},"FULL",1150),/SGK_QA_SCOPE_HOLD/);
 assert.doesNotThrow(()=>requireActiveSgkScope({reason:"MANUAL_FULL_REQUEST"},"FULL",0));
 for(const change of [{blobProof:false},{ancestor:false},{event:"workflow_dispatch"},{base:"unknown"},{delta:[...g12PracticeProof.delta,"mkdocs.yml"]},{delta:g12PracticeProof.delta.slice(1)}])
  assert.equal(reuseG12PracticeEvidence(g12Scope,{...g12PracticeProof,...change}),false,"G12 Practice evidence must fail closed");
 const g11Proof={...proof,delta:[...SGK_G11_END_DELTA],blobProof:true};
 assert.equal(reuseSgkLegacyEvidence(g11Scope,g11Proof),true);
 assert.equal(reuseSgkLegacyEvidence(g11Scope,{...g11Proof,blobProof:false}),false);
 assert.equal(reuseSgkLegacyEvidence(g11Scope,{...g11Proof,delta:[...g11Proof.delta,"mkdocs.yml"]}),false);
 assert.equal(reuseSgkLegacyEvidence(auditScope,{...endBatchProof,blobProof:false}),false);
 assert.equal(reuseSgkLegacyEvidence(auditScope,{...endBatchProof,delta:[...endBatchProof.delta,"mkdocs.yml"]}),false);
 assert.equal(reuseSgkLegacyEvidence(auditScope,{...endBatchProof,event:"workflow_dispatch"}),false);
 assert.equal(reuseSgkLegacyEvidence(auditScope,{...proof,delta:[...SGK_QA_LIVE_AUDIT_DELTA,"docs/assets/javascripts/thpt-r4-preview.js"]}),false);
 for(const change of [{event:"workflow_dispatch"},{base:"other"},{ancestor:false},{delta:[]},{delta:[...proof.delta,"docs/assets/javascripts/thpt-r4-preview.js"]},{delta:proof.delta.slice(1)}])
  assert.equal(reuseSgkLegacyEvidence(scoped,{...proof,...change}),false,"Legacy scope must fail closed");
 for(const extra of ["mkdocs.yml","docs/assets/data/assessment/private.json","docs/assets/javascripts/firebase-gemini-v1.js","docs/assets/javascripts/learner-evidence-v1.js","docs/assets/branding/logo.svg","docs/thpt-preview/math-lab/index.md"])
  assert.equal(classify([...repaired,extra],{sgkPilot:true}).impact,"FULL");
 assert.equal(reuseSgkLegacyEvidence(classify(repaired,{sgkPilot:true,manual:true}),proof),false);
 const practiceProof={base:SGK_QA_VERIFIED_BASE,event:"pull_request",ancestor:true,delta:[...SGK_PRACTICE_ONLY_DELTA],blobProof:true};
 assert.equal(reuseSgkEndEvidence(g11Scope,practiceProof),true);
 for(const change of [{blobProof:false},{ancestor:false},{event:"workflow_dispatch"},{base:"unknown"},{delta:[...practiceProof.delta,"mkdocs.yml"]},{delta:practiceProof.delta.slice(1)}]){
  assert.equal(reuseSgkEndEvidence(g11Scope,{...practiceProof,...change}),false,"END regression scope must fail closed");
 }
 for(const extra of ["mkdocs.yml","docs/assets/data/assessment/private.json","docs/assets/javascripts/firebase-gemini-v1.js","docs/thcs/index.md"])assert.equal(classify([...sgkPilot,extra],{sgkPilot:true}).impact,"FULL");
 const bankIntake=[...BANK_INTAKE_PR_PATHS];
 assert.equal(classify(bankIntake,{prIntake:true}).impact,"SCOPED_SHARED_BANK_INTAKE_PR");
 assert.equal(classify(bankIntake).impact,"FULL","Push/default must retain existing deployment gates");
 assert.equal(classify(bankIntake,{prIntake:true,manual:true}).impact,"FULL");
 assert.equal(classify(bankIntake.slice(1),{prIntake:true}).impact,"FULL");
 for(const extra of ["mkdocs.yml","docs/assets/data/assessment/private.json","docs/thcs/index.md","docs/thpt-preview/chuyen-de/cd01/luyen-tap.md"])assert.equal(classify([...bankIntake,extra],{prIntake:true}).impact,"FULL");
 assert.equal(classify([fixture],{manual:true}).impact,"FULL");
 console.log("PASS scoped CI impact classifier: canonical SGK page/receipt-only fast lanes, global/unknown/assessment full, manual full");
}
if(require.main===module){
 if(process.argv.includes("--prove-w5-refresh"))proveW5Refresh();
 else if(process.argv.includes("--prove-w4-refresh"))proveW4Refresh();
 else if(process.argv.includes("--prove-w3b-refresh"))proveW3bRefresh();
 else if(process.argv.includes("--prove-w3a-refresh"))proveW3aRefresh();
 else if(process.argv.includes("--prove-w2b-refresh"))proveW2bRefresh();
 else if(process.argv.includes("--prove-w2a-refresh"))proveW2aRefresh();
 else if(process.argv.includes("--prove-g12-golden-parity"))proveG12Parity();
 else if(process.argv.includes("--prove-sgk-deploy-recovery"))proveSgkDeployRecovery();
 else if(process.argv.includes("--prove-bank-release-recovery"))proveBankReleaseRecovery();
 else if(process.argv.includes("--prove-w1-recovery"))proveW1Recovery();
 else if(process.argv.includes("--prove-topic-w1-refresh"))proveTopicW1Refresh();
 else if(process.argv.includes("--prove-topic01-refresh"))proveTopic01Refresh();
 else if(process.argv.includes("--prove-written-library-ui"))proveWrittenLibraryUI();
 else if(process.argv.includes("--prove-topic-back-top"))proveTopicBackTop();
 else if(process.argv.includes("--prove-menu-6-plus-1"))proveMenu6Plus1();
 else if(process.argv.includes("--prove-topic-disclosures"))proveTopicDisclosures();
 else if(process.argv.includes("--prove-rw3-tabs"))proveRW3Tabs();
 else if(process.argv.includes("--prove-shared-recovery"))proveSharedDeployRecovery();
 else if(process.argv.includes("--prove-r3-accepted-release"))proveR3AcceptedRelease();
  else if(process.argv.includes("--prove-r3-pr-file"))proveR3PRFile();
 else if(process.argv.includes("--self-test-local-ui"))selfTestLocalUiImpact();
 else if(process.argv.includes("--plan-local-ui")){
  assert.equal(process.argv.length,4,"Supply exact changed-paths file");
  const files=fs.readFileSync(process.argv[3],"utf8").split(/\r?\n/).filter(Boolean);
  const plan=planLocalUiImpact(files);
  process.stdout.write(JSON.stringify(plan)+"\n");
  if(plan.scope!=="UI_COMPONENT")process.exitCode=1;
 }
 else if(process.argv.includes("--self-test"))selfTest();
 else{
  assert.equal(process.argv.length,3,"Supply git diff --name-only path file");
  const activePr=activeSgkPr();
  const files=fs.readFileSync(process.argv[2],"utf8").split(/\r?\n/);
  const base=process.env.BEFORE_SHA||process.env.BASE_SHA||"";
  const sgkProductRelease=process.env.GITHUB_EVENT_NAME==="push"&&process.env.GITHUB_REF==="refs/heads/main"&&files.includes("scripts/qa-thpt-exercise-release.cjs")&&require("./qa-thpt-exercise-release.cjs").proveScope((...args)=>require("node:child_process").execFileSync("git",args,{encoding:"utf8"}).trim(),base,files.map(x=>x.trim()).filter(Boolean));
  const out=classify(files,{manual:process.env.RELEASE_QA_FORCE_FULL==="true",base,prIntake:process.env.RELEASE_QA_PR_INTAKE==="true",sgkPilot:process.env.GITHUB_EVENT_NAME==="pull_request",sgkProductRelease,r3Verified:r3AcceptedProduct(base,files.map(x=>x.trim()).filter(Boolean))});
  const sgkSourceOnly=isSgkSourceOnlyQA(files.map(x=>x.trim()).filter(Boolean),out);
  const sgkLegacyUnchanged=proveSgkLegacyEvidence(out);
  const sgkReuseVerifiedEnd=proveSgkEndEvidence(out);
  const git=(...args)=>require("node:child_process").execFileSync("git",args,{encoding:"utf8"}).trim();
  const family=proveSgkFamilyEvidence(out,git);
  const sgkBrowserScope=selectSgkBrowserScope(out,proveG12PracticeEvidence(out,git),family);
  requireActiveSgkScope(out,sgkBrowserScope,activePr);
  console.error("SGK_BROWSER_SCOPE "+sgkBrowserScope);
  if(sgkReuseVerifiedEnd)console.error("SGK_END_SCOPE_REUSE: exact prior PASS "+SGK_VERIFIED_END_HEAD);
  if(sgkLegacyUnchanged)console.error("OUT_OF_SCOPE_LEGACY_CI: verified legacy evidence baseline "+SGK_QA_VERIFIED_PRODUCT);
  const qaSmoke=needsQaSmoke(out,files);
  if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,
   "impact="+out.impact+"\nfull_suite="+out.full_suite+"\nchanged_lessons="+out.changed_lessons+
   "\nreason="+out.reason+"\nqa_smoke="+qaSmoke+"\nsgk_source_only="+sgkSourceOnly+"\nsgk_pilot="+(out.sgk_pilot||"false")+"\nsgk_legacy_qa_unchanged="+sgkLegacyUnchanged+"\nsgk_reuse_verified_end="+sgkReuseVerifiedEnd+"\nsgk_browser_scope="+sgkBrowserScope+"\n");
  else process.stdout.write("impact="+out.impact+"\nfull_suite="+out.full_suite+"\nchanged_lessons="+out.changed_lessons+"\nreason="+out.reason+"\nsgk_source_only="+sgkSourceOnly+"\nsgk_pilot="+(out.sgk_pilot||"false")+"\nsgk_legacy_qa_unchanged="+sgkLegacyUnchanged+"\nsgk_reuse_verified_end="+sgkReuseVerifiedEnd+"\nsgk_browser_scope="+sgkBrowserScope+"\n");
  console.error("RELEASE_CI_IMPACT "+JSON.stringify(out));
 }
}
module.exports={classify,planLocalUiImpact,selfTestLocalUiImpact};
