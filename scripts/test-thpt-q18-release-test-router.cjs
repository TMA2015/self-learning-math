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

module.exports={provePublishedSource,isPublishedInput,PUBLISHED_SOURCE};
if(require.main===module){
if(process.argv.includes("--self-test-published-source"))publishedSourceSelfTest();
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
