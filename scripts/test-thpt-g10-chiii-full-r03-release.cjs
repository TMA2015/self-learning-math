#!/usr/bin/env node
"use strict";
// The original Q18 receipts remain locked below; current learner content is the
// accepted canonical-only successor from #1091 R04, not the old duplicated body.
/* UX795 G10 ChIII: approved four-tab Delta C learner presentation.
 * The original source/AUTHORING receipts remain historical, immutable;
 * revised Knowledge requires new exact Git snapshots and Q01–Q18 gates.
 * This checks Q15/16 and mathematical scope, not an independent PED verdict.
 */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
const sha1=s=>crypto.createHash("sha1").update("blob "+Buffer.byteLength(s)+"\0").update(s).digest("hex");
const labels=["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"];
// #1091 R04 e91f23381ce3c3b2146534d61f387ca227d1d3e9: exact released
// successors, preserving First Try IDs, transfer illustrations and D6.
const accepted={5:"b3d99e730a239f13b52d41b7c29a06af19da0d12",6:"91177f18e95ccd701ffdeac571fe49c2c072d6d6"};
const historical=[
 ["prototypes/thpt/ux795/G10_B05_B11_MATH_WORDING_Q18_DELTA_1132_20261128.md","ee74bcc16d3d46f93f653e1d93c9ca0be8db55d0"],
 ["prototypes/thpt/ux795/G10_CHIII_B05_S1_OWNER_Q18_ENRICHMENT_DELTA_R01_20261116.md","5ba9449dd97386362fccc4bc4c64b9199e2b377f"],
 ["prototypes/thpt/ux795/G10_CHIII_B06_S1_OWNER_Q18_ENRICHMENT_DELTA_R01_20261116.md","0b48d755e891c3a88be7c40c3d755aab055d1ad4"],
 ["prototypes/thpt/content-drafts/THPT_G10_CHIII_B05_B06_NOTEBOOKLM_D1D6_R01_PASS_RECEIPT_20261029.md","3fb823c4353d368ae5a9c14f03c7309933d47e6f"]
];
for(const [p,sha] of historical)assert.equal(sha1(read(p)),sha,"Immutable original academic/Q18 receipt "+p);
const bankText=read("prototypes/thpt/shared-items/exercise-bank/items/g10-chiii.json");
assert.equal(sha1(bankText),"7bdaa327c3d72b1a14e7544b40ad4a253c3b4869","Exact approved canonical chapter bank");
const bank=new Map(JSON.parse(bankText).map(q=>[q.item_id,q]));
const lessons=[
 {n:5,start:1,sha:"dd1a9ecaa51a6ad1da0a6d86d6ac39847be68140",helps:["HELP-G10-B05-01","HELP-G10-B05-02","HELP-G10-B05-03"],figs:1, concepts:["\\sin","\\cos","\\tan","\\cot","180"]},
 {n:6,start:6,sha:"0806c3f48c0b99109ff1b2531f9a839a3a16ec8c",helps:["HELP-G10-B06-01","HELP-G10-B06-02"],figs:2,concepts:["\\cos","\\sin","Heron","diện tích","bán kính"]}
];
const all=[];
for(const c of lessons){
 const p="docs/thpt-preview/sgk/chuong-iii/bai-"+c.n+".md",txt=read(p);
 assert.equal(sha1(txt),accepted[c.n],"B"+c.n+": exact approved R04 learner source changed");
 assert.deepEqual([...txt.matchAll(/^=== "([^"]+)"$/gm)].map(x=>x[1]),labels,
  "B"+c.n+": four L1 tabs, no nested L2 tabs");
 assert(!/^    === "/m.test(txt),"B"+c.n+": no Level 2 tabs during Phase 1");
 const ids=[...txt.matchAll(/data-thpt-first-try-id="([^"]+)"/g)].map(x=>x[1]);
 const expected=Array.from({length:5},(_,i)=>"THPT-G10-CHIII-TRY"+String(c.start+i).padStart(2,"0"));
 if(c.n===5)expected.push("THPT-G10-CHIII-TRY11"); // owner-P2 B05 public calculator First Try
 if(c.n===6)expected.splice(2,3,"THPT-G10-CHIII-TRY10",
  "THPT-G10-CHIII-TRY08","THPT-G10-CHIII-TRY09"); // B06 canonical ID set unchanged; true S1 placement order
 assert.deepEqual(ids,expected,"B"+c.n+": Q15 canonical First Try IDs: B05 six, B06 five reorganized by S1 parents");
 assert.deepEqual([...txt.matchAll(/data-slm-exercise-ref="([^"]+)"/g)].map(m=>m[1]),ids,"Exact canonical references B"+c.n);
 for(const id of ids){const q=bank.get(id);assert(q&&q.exercise_type==="INTERACTIVE"&&q.content_version&&q.stem&&q.worked_solution,"Canonical item/solution "+id);}
 all.push(...ids);
 const helps=[...txt.matchAll(/data-thpt-help-id="([^"]+)"/g)].map(x=>x[1]);
 assert.deepEqual(helps,c.helps,"B"+c.n+": D6 HELP IDs unchanged, Q15");
 assert.equal((txt.match(/^    \?\?\? (?:question|tip) "/gm)||[]).length,c.n===5?9:7,
  "B"+c.n+": closed self-reveal/remediation blocks match source");
 assert.equal((txt.match(/<figure\b/g)||[]).length,c.figs,"B"+c.n+": mathematically matched SVG figure count");
 for(const term of c.concepts)assert(txt.includes(term),"B"+c.n+": mathematical concept absent: "+term);
 assert.equal((txt.match(/\\\(/g)||[]).length,(txt.match(/\\\)/g)||[]).length,"B"+c.n+": inline TeX delimiters");
 assert.equal((txt.match(/\\\[/g)||[]).length,(txt.match(/\\\]/g)||[]).length,"B"+c.n+": block TeX delimiters");
 assert(!/PREREQUISITE_CONFIRMED|NOTEBOOKLM_PENDING|REVIEW_RECEIPT|CONTENT_READY:/.test(txt),
  "B"+c.n+": no QA vocabulary leaked to learner");
 assert(txt.includes("luyen-tap.md")&&txt.includes("tu-kiem-tra-chuong.md"),
  "B"+c.n+": Core/Final Submit links must resolve from actual Markdown location");
}
assert.equal(all.length,11);assert.equal(new Set(all).size,11);
const b06=read("docs/thpt-preview/sgk/chuong-iii/bai-6.md");
for(const key of ["b=6","c=8","150^\\circ","10\\sqrt2"])
  assert(b06.includes(key),"B06 critical original/transfer theory lost: "+key);
// The three original practice examples now reside in their canonical items,
// not duplicated static answer bodies in the learner Markdown.
for(const [id,keys] of [
 ["THPT-G10-CHIII-TRY08",["b=6","c=8","30^\\circ","150^\\circ"]],
 ["THPT-G10-CHIII-TRY09",["3,4,5","2,3,6"]],
 ["THPT-G10-CHIII-TRY10",["10\\sqrt2"]]
]){
 const q=bank.get(id);assert(q&&b06.includes('data-slm-exercise-ref="'+id+'"'),"Missing canonical transfer reference "+id);
 for(const key of keys)assert((q.stem+"\n"+q.worked_solution).includes(key),"Canonical transfer payload lost "+id+" "+key);
}
const practice=read("docs/thpt-preview/sgk/chuong-iii/luyen-tap.md");
const self=read("docs/thpt-preview/sgk/chuong-iii/tu-kiem-tra-chuong.md");
assert(practice.includes("data-thpt-practice-hub")&&practice.includes("data-thpt-open-quiz"),
 "Golden practice and quiz mount must remain unchanged");
assert(self.includes('data-g10-chapter-selfcheck="CHIII"')&&self.includes("Final Submit"),
 "Q16 independent final-submission route must survive");
assert(!self.includes("data-mastery-credit=")&&!practice.includes("data-mastery-credit="),
 "No formative Mastery credit");
console.log("PASS G10 ChIII UX795: exact B05/B06 SHA, four tabs, 11 First Try (10 original+1 B05 DEG), 5 HELP, 3 SVG and protected Core/Q16.");
