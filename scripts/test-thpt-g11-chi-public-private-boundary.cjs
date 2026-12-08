#!/usr/bin/env node
"use strict";
// Owner #662: a reviewed RD1-derived client selfcheck is public and voluntary.
// Guard against exposing the PRIVATE source/archive, unintended keys, independent readiness credit, or Mastery.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(p,"utf8"),exists=p=>fs.existsSync(p);
const publicBank="assets/data/thpt-g11-selfcheck/CHI.json";
const privateArchive=/(?:_INTERNAL_G11_CHI|Temp_G11_CHI_B01_B04_RD0_RD1|PRIVATE_RD1|20_RD1_CANONICAL_ACADEMIC)/i;
const id=/THPT[-_]G11[-_]CHI[-_]RD1[-_]\d{2}/i;
const exts=new Set([".html",".js",".json",".md",".css",".svg",".txt"]);
const book=JSON.parse(read("docs/"+publicBank));
assert.equal(book.schema,"thpt-g11-reviewed-selfcheck-v1");
assert.equal(book.scope,"SGK_CHAPTER_SELF_CHECK");
assert.equal(book.mastery_credit,false);
assert.equal(book.independent_readiness_credit,false);
assert.equal(book.persist_results,false);
assert.equal(book.public_client_answer_keys,true);
assert.equal(book.items.length,20);
assert.equal(new Set(book.items.map(q=>q.item_id)).size,20);
for(const q of book.items){
  assert(/^THPT-G11-CHI-RD1-\d{2}$/.test(q.item_id));
  assert(q.stem&&q.answer&&q.solution&&q.rubric,"Missing reviewed Written evidence");
  assert.equal(q.type,"WRITTEN_RUBRIC","Written must not be auto machine-scored");
}
const page="docs/thpt-preview/sgk/lop-11/chuong-i/tu-kiem-tra-chuong.md";
assert(read(page).includes('data-g11-chapter-selfcheck="CHI"'),"Voluntary Final Submit self-check route missing");
assert(!/CHƯA KÍCH HOẠT|Skill Mastery.*được ghi/.test(read(page)));
const js=read("docs/assets/javascripts/thpt-g11-reviewed-selfcheck-v1.js");
assert(!/localStorage\.setItem|sessionStorage\.setItem|firebase\.database|masteryCredit\s*:\s*true/.test(js));
assert(js.includes("independent_readiness_credit!==false"));
const canonicalCurrent=process.argv.includes("--canonical-current");
const endRoute="thpt-preview/sgk/lop-11/chuong-i/tu-kiem-tra-chuong/index.html";
const publicIds=book.items.map(q=>q.item_id);
const payloadRx=/<script type="application\/json" id="slm-sgk-public-bank">([\s\S]*?)<\/script>/g;
function canonicalEndOnly(html,rel){
 const matches=[...html.matchAll(payloadRx)];assert.equal(matches.length,1,"Exactly one current public projection "+rel);
 const b=JSON.parse(matches[0][1]);assert.equal(b.schema,"slm-thpt-shared-exercise-projection-v1");assert.equal(b.status,"SGK_PUBLIC_BANK");assert.equal(b.grade,11);assert.equal(b.chapter,"CHI");assert.equal(b.source_route,page);
 assert.deepEqual(Object.keys(b.placements),["SGK:G11:CHI:SELF_CHECK"]);
 const rows=b.placements["SGK:G11:CHI:SELF_CHECK"];
 assert.deepEqual(rows.map(p=>p.item_id),publicIds,"Only the 20 Owner-approved public IDs");assert.deepEqual(Object.keys(b.items).sort(),[...publicIds].sort());
 for(const p of rows){const q=b.items[p.item_id];assert.equal(q.item_id,p.item_id);assert.equal(q.exercise_type,"INTERACTIVE");assert.equal(p.role,"SGK_PUBLIC_SELF_CHECK");assert.equal(p.candidate_use.reveal,"AFTER_WHOLE_SUBMISSION");assert.equal(p.candidate_use.hints_before_submission,false);}
 assert(!id.test(html.replace(matches[0][0],"")),"Public IDs leaked outside exact canonical projection "+rel);
}
let examined=0,allowed=0;
function scan(root){
  assert(exists(root),"Missing client tree: "+root);
  function walk(folder){
    for(const entry of fs.readdirSync(folder,{withFileTypes:true})){
      const full=path.join(folder,entry.name);
      if(entry.isDirectory()){walk(full);continue;}
      if(!entry.isFile()||!exts.has(path.extname(full).toLowerCase()))continue;
      const rel=full.replaceAll(path.sep,"/");
      assert(!privateArchive.test(rel),"Private source/archive filename leaked: "+rel);
      const content=read(full);
      const sanctioned=rel.endsWith("/"+publicBank);
      if(id.test(content)){
        if(canonicalCurrent&&rel.endsWith("/"+endRoute)&&["site/"+endRoute,"site-thpt-preview/"+endRoute].includes(rel))canonicalEndOnly(content,rel);
        else assert(sanctioned,"RD1 answer/ID unexpectedly copied outside reviewed public client boundary: "+rel);
        allowed++;
      }
      examined++;
    }
  }walk(root);
}
scan("docs/thpt-preview/sgk/lop-11/chuong-i");
scan("docs/assets/javascripts");
scan("docs/assets/data");
for(const site of ["site","site-thpt-preview"]){
  scan(site);
  assert(exists(site+"/"+publicBank),"Public reviewed selfcheck book missing from site");
  assert(exists(site+"/assets/javascripts/thpt-g11-reviewed-selfcheck-v1.js"),"Selfcheck runtime missing from site");
  const html=read(site+"/thpt-preview/sgk/lop-11/chuong-i/tu-kiem-tra-chuong/index.html");
  assert(html.includes('data-g11-chapter-selfcheck="CHI"'),"Built selfcheck route missing");
  if(canonicalCurrent)canonicalEndOnly(html,site+"/"+endRoute);
  else assert(!html.includes("THPT-G11-CHI-RD1-01"),"Answer IDs pre-rendered in HTML");
}
assert.equal(allowed,canonicalCurrent?5:3,"Exact sanctioned JSON and current route-bound projections only");
console.log("PASS G11 ChI voluntary selfcheck: exactly 20 reviewed client questions; raw private archive absent, controlled JSON and current END-only canonical projection per client; no independent Readiness or Mastery credit. Inspected "+examined+" files.");
