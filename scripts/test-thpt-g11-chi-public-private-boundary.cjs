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
// Current published R3 progress/skill pages have a read-only ID index,
// not a question bank. Permit only exact public IDs in their SGK G11 CHI
// chapter/skill memberships; all other paths and all question fields fail closed.
const progressRoutes=["thpt-preview/tien-do/index.html","thpt-preview/thu-vien/ban-do-ky-nang/index.html"];
const progressRx=/<script type="application\/json" id="slm-r3-progress-index">([\s\S]*?)<\/script>/g;
const isProgressRoute=rel=>["site","site-thpt-preview"].some(root=>progressRoutes.some(route=>rel===root+"/"+route));
function canonicalProgressOnly(html,rel){
 const matches=[...html.matchAll(progressRx)];
 assert.equal(matches.length,1,"Exactly one read-only progress index "+rel);
 const raw=matches[0][1], p=JSON.parse(raw);
 assert(!privateArchive.test(raw),"Private archive marker in progress index "+rel);
 assert(!id.test(html.replace(matches[0][0],"")),"RD1 outside read-only progress index "+rel);
 const keys=(o,k)=>{assert(o&&typeof o==="object"&&!Array.isArray(o));assert.deepEqual(Object.keys(o).sort(),k.split(" ").sort());};
 const str=v=>assert(typeof v==="string"&&!id.test(v)&&!privateArchive.test(v),"RD1 or archive marker outside ID membership");
 const arr=v=>assert(Array.isArray(v));
 let chapterSeen=0, occurrences=0;
 function members(list,allow){
  arr(list);assert.equal(new Set(list).size,list.length,"Duplicate membership");
  const found=[];
  for(const v of list){assert(typeof v==="string");if(id.test(v)){assert(allow&&publicIds.includes(v),"Unexpected RD1 membership "+rel);found.push(v);occurrences++;}else str(v);}
  return found;
 }
 function skills(list,allow){arr(list);for(const s of list){keys(s,"ids title");str(s.title);members(s.ids,allow);}}
 keys(p,"sgk topic");arr(p.sgk);arr(p.topic);
 assert.deepEqual(p.sgk.map(g=>g.grade),[10,11,12]);
 for(const g of p.sgk){keys(g,"chapters grade");arr(g.chapters);
  for(const c of g.chapters){keys(c,"ids key lessons route skills title");str(c.key);str(c.route);str(c.title);
   const allow=g.grade===11&&c.key==="CHI";
   const found=members(c.ids,allow);
   if(allow){chapterSeen++;assert.deepEqual([...found].sort(),[...publicIds].sort(),"Exact public chapter membership");}
   skills(c.skills,allow);arr(c.lessons);
   for(const l of c.lessons){keys(l,"ids number route title");assert(Number.isInteger(l.number));str(l.route);str(l.title);members(l.ids,false);}
  }
 }
 for(const t of p.topic){keys(t,"ids key route skills title");str(t.key);str(t.route);str(t.title);members(t.ids,false);skills(t.skills,false);}
 assert.equal(chapterSeen,1,"Exact G11 CHI chapter");
 assert.equal(occurrences,[...raw.matchAll(new RegExp(id.source,"gi"))].length,"RD1 references must be exact ID memberships");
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
        else if(canonicalCurrent&&isProgressRoute(rel))canonicalProgressOnly(content,rel);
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
  if(canonicalCurrent){canonicalEndOnly(html,site+"/"+endRoute);for(const route of progressRoutes)canonicalProgressOnly(read(site+"/"+route),site+"/"+route); }
  else assert(!html.includes("THPT-G11-CHI-RD1-01"),"Answer IDs pre-rendered in HTML");
}
assert.equal(allowed,canonicalCurrent?9:3,"Exact sanctioned JSON, END and read-only progress projections only");
console.log("PASS G11 ChI voluntary selfcheck: exactly 20 reviewed client questions; raw private archive absent, controlled JSON, current END and read-only public ID projections per client; no independent Readiness or Mastery credit. Inspected "+examined+" files.");
