#!/usr/bin/env node
"use strict";
/*
 * Restrict automatic Pages deployment to pushes with a real site/runtime
 * impact. This does NOT skip a site regression gate: every unsafe/unknown
 * path demands deploy and must pass all existing deployment QA.
 * Use git diff --no-renames so a LIVE site file moved into a metadata
 * directory is still seen as a site deletion; default rename detection may
 * report only the safe new path and accidentally skip deployment.
 * Full push diff from github.event.before to github.sha avoids incorrectly
 * skipping a multi-commit push whose last commit happens to be metadata-only.
 */
const assert=require("node:assert/strict");
const cp=require("node:child_process");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
// Canonical management documents live outside MkDocs docs_dir. No directory-wide
// exemption: unfamiliar files, mixed learner/runtime diffs and site deletions
// retain their existing protection. The QA paths below are the scoped readers
// for this contract; their own safety fixtures still run.
const SLM_GOVERNANCE_DOCS=new Set([
 "AGENTS.md","README.md","governance/TOAN_THCS_MASTER_PLAN.md",
 "governance/SLM_CONTENT_STANDARD.md","governance/SLM_TECHNICAL_STANDARD.md",
 "governance/SLM_PROJECT_INSTRUCTIONS.md","governance/SLM_TRANSITION.md"
]);
// Retired non-site records: distinct from required canonical files.
// Exact paths verified outside docs_dir; never exempt a directory or arbitrary Markdown.
const SLM_RETIRED_GOVERNANCE_DOCS=new Set([
 "CURRENT_PROJECT_CHECKPOINT_20261021_W8_W9.md",
 "PROJECT_OWNER_DIRECTION_20261021.md",
 "governance/SELF_LEARNING_MATH_REPOSITORY_RENAME_RUNBOOK_20261028.md"
]);
const SLM_GOVERNANCE_QA=new Set([
 "scripts/test-thpt-push-deploy-scope.cjs","scripts/test-thpt-release-impact.cjs",
 ".github/workflows/qa-pr.yml",".github/workflows/thpt-r4-preview-quality.yml",
 ".github/workflows/thpt-scoped-release-qa.yml",".github/workflows/thpt-topic-rw1-math-qa.yml"
]);
function isSlmGovernanceOnly(files){
 return Array.isArray(files)&&files.length>0&&new Set(files).size===files.length&&
  files.some(p=>SLM_GOVERNANCE_DOCS.has(p)||SLM_RETIRED_GOVERNANCE_DOCS.has(p))&&
  files.every(p=>SLM_GOVERNANCE_DOCS.has(p)||SLM_RETIRED_GOVERNANCE_DOCS.has(p)||SLM_GOVERNANCE_QA.has(p));
}
function isNonSiteFile(p) {
 if(typeof p!=="string"||!p||p.startsWith("/")||p.includes("..")||p.includes("\\"))return false;
 const nonSiteThptMetadata=[
   "prototypes/thpt/release-queue/",
   "prototypes/thpt/release-handoffs/",
   "prototypes/thpt/review-packets/",
   "prototypes/thpt/content-drafts/",
   "prototypes/thpt/standard-changes/",
   "prototypes/thpt/notebooklm-permanent-sources/"
 ];
 const normativeDocs=[
   "prototypes/thpt/THPT_UNIFIED_LEARNING_CONTENT_STANDARD_v1.0_20261102.md",
   "prototypes/thpt/SGK_11_12_AUTHORING_CHECKLIST_OWNER_RESET_20261122.md", // existing authoring-only checklist, never published
   "prototypes/thpt/THPT_TWO_LANE_SOURCE_LOCKED_HANDOFF_CONTRACT_v2_20261102.md",
   "prototypes/thpt/THPT_TOPIC_AUTHORING_CHECKLIST.md", // non-site governance checklist
   "check_roadmap_dependencies.py", // read-only QA, never website code
   "AGENTS.md"
 ];
 return p.startsWith(".github/")||
   nonSiteThptMetadata.some(dir=>p.startsWith(dir))||
   (normativeDocs.includes(p)||SLM_GOVERNANCE_DOCS.has(p)||SLM_RETIRED_GOVERNANCE_DOCS.has(p))||
   // Exact, read-only governance census; output is ephemeral CI report, never a site asset.
   p==="scripts/audit-thpt-sgk-79-editorial.cjs"||
   p.startsWith("review-packets/")||
   /^scripts\/test-[^/]+\.(?:js|cjs|py)$/.test(p);
}
function decide(files) {
 assert(Array.isArray(files)&&files.length>0,"Empty/unknown push diff: HOLD, never silently skip deploy");
 assert(files.every(x=>typeof x==="string"&&x.length>0),"Malformed push diff: HOLD");
 const changed=[...new Set(files)];
 const site=changed.filter(p=>!isNonSiteFile(p));
 return {deploy:site.length>0,changed:changed.length,siteChanges:site.length,
  sample:site.slice(0,8),reason:site.length?"SITE_OR_UNKNOWN_CHANGE_REQUIRES_FULL_DEPLOY_QA":"VERIFIED_QA_GOVERNANCE_ONLY_NO_SITE_CHANGE"};
}
function selfTest(){
 const safe=[".github/workflows/deploy.yml",".github/workflows/thpt-topic-intake-qa.yml",
   "scripts/test-thpt-handoff-gate-v2.cjs","prototypes/thpt/standard-changes/README.md",
   "prototypes/thpt/content-drafts/topic-functions/R18.md",
   "prototypes/thpt/release-queue/REGISTER.md","AGENTS.md","scripts/test-thpt-knowledge-model-v3.cjs",
   "scripts/audit-thpt-sgk-79-editorial.cjs",
   "prototypes/thpt/SGK_11_12_AUTHORING_CHECKLIST_OWNER_RESET_20261122.md",
   "prototypes/thpt/THPT_TOPIC_AUTHORING_CHECKLIST.md","check_roadmap_dependencies.py"];
 assert.equal(decide(safe).deploy,false,"Known non-site QA/governance changes must not auto-deploy");
 for(const p of ["docs/thpt-preview/sgk/chuong-vi/bai-18.md","docs/thpt-preview/chuyen-de/ham-so/kien-thuc.md",
   "docs/assets/javascripts/firebase-gemini-v1.js","docs/assets/data/thpt-g10-readiness/CHVI.json",
   "mkdocs.yml","mkdocs.thpt-preview.yml","hooks/topic_markdown_fixes.py",
   "scripts/assemble-thpt-site.cjs","scripts/audit-thpt-unrecognized.cjs",
   "scripts/new-unknown-release-code.cjs","prototypes/thpt/unknown-runtime.js","prototypes/thpt/SGK_11_12_AUTHORING_CHECKLIST_UNKNOWN.md"]){
   assert.equal(decide([...safe,p]).deploy,true,"Must deploy when touched real/unknown site path "+p);
 }
 // A rename from the live website to metadata must see BOTH deletion and
 // addition. Git diff --no-renames will report both paths independently.
 const moved=["docs/thpt-preview/chuyen-de/ham-so/kien-thuc.md",
   "prototypes/thpt/content-drafts/topic-functions/kien-thuc.md"];
 assert.equal(decide([...safe,...moved]).deploy,true,"Site-to-metadata relocation must deploy");
 assert.equal(decide([...safe,...safe]).changed,safe.length);
 const gov=[...SLM_GOVERNANCE_DOCS,...SLM_RETIRED_GOVERNANCE_DOCS],govQA=[...gov,...SLM_GOVERNANCE_QA];
 assert(isSlmGovernanceOnly(gov));assert(isSlmGovernanceOnly(govQA));
 assert.equal(decide(govQA).deploy,false);
 for(const p of gov) {assert(isSlmGovernanceOnly([p]));assert.equal(decide([p]).deploy,false);}
 for(const p of ["docs/index.md","docs/assets/javascripts/learner-evidence-v1.js","docs/assets/data/assessment/private.json","scripts/assemble-thpt-site.cjs","mkdocs.yml","governance/unrecognized.md","governance/SLM_CONTENT_STANDARD.md.js"]){
  assert(!isSlmGovernanceOnly([...govQA,p]),"Mixed/unknown path "+p);
  assert.equal(decide([...govQA,p]).deploy,true,"Must retain deployment protection "+p);
 }
 assert(!isSlmGovernanceOnly([]));assert(!isSlmGovernanceOnly([...SLM_GOVERNANCE_QA]));
 assert.throws(()=>decide([]));
 assert.equal(decide(["../docs/index.md"]).deploy,true,"Unsafe relative path cannot skip deployment");
 console.log("PASS deploy scope: metadata-only safe; 10 site/unknown negative cases; multi-file pushes and empty diff fail-closed.");
}
module.exports={isSlmGovernanceOnly,SLM_GOVERNANCE_DOCS,SLM_RETIRED_GOVERNANCE_DOCS,decide};
if(require.main===module){
if(process.argv.includes("--self-test"))selfTest();
else{
 const before=process.env.BEFORE_SHA,head=process.env.HEAD_SHA;
 assert(/^[a-f0-9]{40}$/.test(before||"")&&before!=="0".repeat(40),"Valid complete push BEFORE_SHA required");
 assert(/^[a-f0-9]{40}$/.test(head||"")&&head!=="0".repeat(40),"Valid HEAD_SHA required");
 const actual=cp.execFileSync("git",["rev-parse","HEAD"],{cwd:root,encoding:"utf8"}).trim();
 assert.equal(actual,head,"Checkout HEAD does not match pushed HEAD");
 const raw=cp.execFileSync("git",["diff","--no-renames","--name-only","-z",before,head],{cwd:root,encoding:"utf8"});
 const files=raw.split("\0").filter(Boolean);
 const result=decide(files);
 console.log("PUSH_DEPLOY_SCOPE "+JSON.stringify(result));
 process.stdout.write(result.deploy?"DEPLOY_REQUIRED\n":"NO_DEPLOY_METADATA_ONLY\n");
}

}
