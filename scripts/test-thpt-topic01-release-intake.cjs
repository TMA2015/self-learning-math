#!/usr/bin/env node
"use strict";
// Historical intake receipt remains immutable. Current learner templates are
// locked to the approved #1164 canonical-only source boundary; exercises are
// resolved by the shared canonical projection, not reconstructed from Markdown.
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto"),assert=require("node:assert/strict");
const ROOT=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(ROOT,p),"utf8");
const blob=s=>{const b=Buffer.from(s,"utf8");return crypto.createHash("sha1").update(Buffer.from("blob "+b.length+"\0")).update(b).digest("hex")};
const sourceSHA="e93f1253ac0acb3e19547665a67d64344527e601";
const receiptSHA="36e61918b988f287edb68d628df2a2451bc9f2e4";
const modelId="SLM-TOP01-TRUTH-01";
const paths=["kien-thuc","luyen-tap","tu-kiem-tra"].map(x=>"docs/thpt-preview/chuyen-de/cd01/"+x+".md");
// #1164 merged b331317064c84c405c5de8d0a6da9d41e43cc7eb: exact three approved template blobs, in path order.
const templatePins=["1f77266796fead36e521106ae58c3437cad6efe2","d8fae5b5c8e81fd00dc3e5ad9ed7a271de87bd9e","03582fdc166a691d3dea77a7b91f5965bc5acce9"];
const start="<!-- TOPIC01_APPROVED_SOURCE_START -->\n\n";
const end="\n<!-- TOPIC01_APPROVED_SOURCE_END -->";
const sections=paths.map((x,i)=>{
 const raw=read(x),a=raw.indexOf(start),z=raw.indexOf(end);
 assert.equal(blob(raw),templatePins[i],"CĐ01 differs from approved canonical-only template "+x);
 assert(a>=0&&z>a,"Missing unique canonical content delimiters "+x);
 assert.equal(raw.split(start).length,2,"Duplicate canonical start "+x);
 assert.equal(raw.split(end).length,2,"Duplicate canonical end "+x);
 assert(raw.includes('aria-label="Ba phần học của Chuyên đề 01"'),"Missing 3-part navigation "+x);
 assert(raw.includes('href="../../"'),"Missing overview link "+x);
 assert(!raw.includes("data-thpt-readiness")&&!raw.includes("data-mastery-credit"),"Unauthorised official assessment "+x);
 return raw.slice(a+start.length,z);
});
// The pre-cutover source SHA remains provenance, not the active template hash.
const refs=(s,collection)=>[...s.matchAll(/<!-- SLM_EXERCISE_REF: ([A-Z0-9-]+); COLLECTION: (TOPIC:CD01:[A-Z_]+) -->/g)].map(m=>{assert.equal(m[2],collection,"Wrong collection");return m[1]});
const knowledgeRefs=refs(sections[0],"TOPIC:CD01:KNOWLEDGE_FIRST_TRY"),practiceRefs=refs(sections[1],"TOPIC:CD01:PRACTICE"),selfRefs=refs(sections[2],"TOPIC:CD01:SELF_CHECK");
for(const [ids,n] of [[knowledgeRefs,11],[practiceRefs,24],[selfRefs,11]]){assert.equal(ids.length,n,"Missing canonical references");assert.equal(new Set(ids).size,n,"Duplicate canonical references");}
assert(selfRefs.every(id=>practiceRefs.includes(id)),"Public replay must resolve to canonical Practice ID");
const manifest=read("scripts/topic01-release-intake-manifest.tsv");
assert(manifest.includes(sourceSHA)&&manifest.includes(receiptSHA)&&manifest.includes("36943dfa13e919baa99d94f8613f4d4e8beb4041")&&manifest.includes("c60012fca079ad89d52c62a229a6ce5e895df734")&&manifest.includes(modelId)&&manifest.includes("CLIENT_SELF_CHECK_NO_MASTERY"),"Missing source/receipt/V2/READY/model/Q16 manifest");
assert.equal((sections[0].match(/^## \d+\./gm)||[]).length,3,"Knowledge math groups not 3");
assert.equal((sections[0].match(/^### \d+\.\d+\./gm)||[]).length,11,"Knowledge outcomes not 11");
assert.deepEqual([...sections[1].matchAll(/\*\*Bài\s+(\d+)/g)].map(m=>Number(m[1])),Array.from({length:24},(_,i)=>i+1),"Practice missing/reordered original 24");
assert.deepEqual([...sections[2].matchAll(/\*\*Câu\s+(\d+)/g)].map(m=>Number(m[1])),Array.from({length:11},(_,i)=>i+1),"Self-check missing/reordered 11 public replay questions");
assert.equal(sections.join("").match(/<details markdown="1">/g)?.length,12,"Unexpected canonical template disclosure shells");
assert.equal(sections.join("").match(/<summary>/g)?.length,12,"Unexpected template reveal captions");
const images=[
 ["THPT_G10_B01_IMPLICATION_DIVISIBILITY_D5_R01.svg","40b53b26deb48a7cfdff91be5fe01d12a67bebeb"],
 ["THPT_G10_B02_VENN_TWO_CLUBS_D5_R01.svg","ea84ee68187e83aa4bc6b14e49a965b3d7da5a11"],
 ["THPT_TOPIC01_INTERVAL_INTERSECTION_UNION.svg","f405493bc6eefedc2106bb93316d981eb36931ce"]
];
for(const [file,sha] of images){assert.equal(blob(read("docs/assets/visuals/"+file)),sha,"Altered canonical diagram "+file);assert(sections[0].includes("../../../assets/visuals/"+file),"Missing expected diagram "+file)}
const overview=read("docs/thpt-preview/chuyen-de/index.md");
assert(overview.includes('href="cd01/kien-thuc/"'),"Missing CĐ01 catalog entry");
// Owner-authorized retired pilot redirect, PR #1051. Preserve safe deep links,
// not the removed noncanonical catalog entry or demo questions.
assert(!overview.includes('href="ham-so/kien-thuc/"'),"Retired pilot must not return to canonical catalog");
for(const part of ["kien-thuc","luyen-tap","tu-kiem-tra"]){
 const legacy=read("docs/thpt-preview/chuyen-de/ham-so/"+part+".md");
 assert(legacy.includes("RETIRED_PILOT_REDIRECT_ONLY")&&legacy.includes('window.location.replace("../../")'),"Retired pilot safe redirect missing "+part);
 assert(!legacy.includes("data-thpt-practice")&&!legacy.includes("data-thpt-readiness")&&!legacy.includes("data-mastery-credit"),"Retired demo assessment must not return "+part);
}
for(const config of ["mkdocs.yml","mkdocs.thpt-preview.yml"]){const text=read(config);assert(!text.includes("thpt-preview/chuyen-de/ham-so/"),"Retired pilot must not return to nav "+config);for(const file of paths)assert(text.includes(file.replace(/^docs\//,"")),"Missing official three-page nav in "+config);
 assert(text.includes("thpt-topic01-release-tabs-v1.js")&&text.includes("thpt-topic01-release-v1.css"),"Missing two-level tab assets in "+config);
}
const approvedIDs=[...sections[1].matchAll(/<!-- DISPLAY_ONLY_CANONICAL:\s*([A-Z0-9-]+);/g)].map(m=>m[1]);
assert.equal(approvedIDs.length,24,"Original CĐ01 item ID annotations disappeared");
assert.equal(new Set(approvedIDs).size,24,"Duplicate CĐ01 Practice ID annotations");
assert.deepEqual(practiceRefs,approvedIDs,"Canonical practice references must preserve signed item order");
const js=read("docs/assets/javascripts/thpt-topic01-release-tabs-v1.js");
assert(js.includes("const approvedIds="+JSON.stringify(approvedIDs)),"CĐ01 modal Q15 ID placements differ from original source");
assert(js.includes("golden.bindDialog")&&js.includes("golden.renderNav")&&js.includes("golden.bindPager"),"CĐ01 Practice must use one-question Golden shared modal");
assert(read(paths[1]).includes("data-topic01-practice-start")&&read(paths[1]).includes("data-topic01-practice-end"),"Missing public Practice source shelf markers");
assert(js.includes("data-topic01-module-layout")&&js.includes("aria-selected"),"Missing accessible adaptive knowledge tabs");
assert(js.includes("math-lab/models/slm-top01-truth-01/"),"Missing optional existing Math Lab link");
assert(!/localStorage|sessionStorage|indexedDB|XMLHttpRequest|WebSocket/.test(js),"Topic UI unexpectedly writes user data");
assert.equal((js.match(/\bfetch\s*\(/g)||[]).length,1,"Only one same-origin read of existing public practice source");
assert(js.includes('new URL("../luyen-tap/",location.href)')&&js.includes('url.origin!==location.origin')&&js.includes('url.pathname.endsWith("/chuyen-de/cd01/luyen-tap/")')&&js.includes('fetch(url,{method:"GET",credentials:"omit",redirect:"error"})'),"Q16 public-only source read must remain exact and credential-free");
assert(js.includes('PUBLIC_REPLAY_ONLY:')&&js.includes("bank.size!==24")&&js.includes('dataset.thptCanonicalSolution=q.id'),"Selfcheck answer must resolve only current approved canonical ID");
assert(read(paths[2]).includes("data-topic01-selfcheck-start")&&read(paths[2]).includes("data-topic01-selfcheck-end"),"Public replay source delimiters missing");
if(process.argv.includes("--built")){
 let count=0;
 for(const site of ["site","site-thpt-preview"]){
  if(!fs.existsSync(path.join(ROOT,site)))continue;count++;
  const siteDir=path.join(ROOT,site),base=path.join(siteDir,"thpt-preview/chuyen-de/cd01");
  for(const name of ["kien-thuc","luyen-tap","tu-kiem-tra"]){
   const html=fs.readFileSync(path.join(base,name,"index.html"),"utf8");
   assert(html.includes("Ba phần học của Chuyên đề 01"),"Built topic nav missing "+site+"/"+name);
   assert(html.includes("TOPIC01_APPROVED_SOURCE_START")||html.includes("TOPIC01_APPROVED_SOURCE_END")||html.includes("topic01-"),"Built topic content unavailable "+site+"/"+name);
   assert(!/<form[^>]*data-(?:thpt-readiness|mastery)/i.test(html),"Built official Readiness leaked");
  }
  const knowledge=fs.readFileSync(path.join(base,"kien-thuc/index.html"),"utf8");
  assert(knowledge.includes("data-topic01-knowledge-start"),"Built knowledge marker missing");
  assert(knowledge.includes("Mệnh đề, tập hợp"),"Built learner explanation missing");
  const practice=fs.readFileSync(path.join(base,"luyen-tap/index.html"),"utf8");
  assert(practice.includes("Bài 24"),"Built Practice missing last question");
  const quiz=fs.readFileSync(path.join(base,"tu-kiem-tra/index.html"),"utf8");
  assert(quiz.includes("Câu 11"),"Built public SelfCheck missing last prompt");
  for(const [name] of images)assert(fs.existsSync(path.join(siteDir,"assets/visuals",name)),"Built diagram absent "+name);
  const model=path.join(siteDir,"thpt-preview/math-lab/models/slm-top01-truth-01/index.html");
  assert(fs.existsSync(model),"Optional Math Lab model deep-link missing");
  console.log("PASS "+site+" all 3 topic pages + 3 source SVG + 1 Math Lab route");
 }
 assert(count>=1,"No built site directory tested");
}
console.log("PASS Topic01 #1164 canonical-only template locks; original receipt SHA="+sourceSHA+"; Knowledge=11 Practice=24 SelfCheck=11; Q16 client-only");
