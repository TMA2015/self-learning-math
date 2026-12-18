/* Current product: §5–6 are canonical reference material, not learner UI.
 * Verify the real annotation hook, all destinations and the published boundary.
 */
"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const canonical=JSON.parse(cp.execFileSync("python3",["-c",String.raw`
import sys,json,re,pathlib
sys.path.insert(0,"hooks")
import entrance10_links_r20 as r
out={}
for folder in sorted(pathlib.Path("docs/kien-thuc").glob("[0-9][0-9]-*")):
    if not folder.is_dir(): continue
    topic="CT"+folder.name[:2]
    md=(folder/"index.md").read_text(encoding="utf8")
    marker="\n## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }"
    assert md.count(marker)==1,topic
    reference=marker+md.split(marker,1)[1]
    assert r._HEAD6.search(reference),topic
    ids=re.findall(r"(?m)^#{1,6} [^\n]*\{\s*#([a-z0-9_-]+)\s*\}[ \t]*$",reference)
    assert len(ids)==len(set(ids)) and ids,topic
    view=r.augment_exam_links(reference,topic,end_of_document=True) if topic not in ("CT01","CT10") else reference
    out[topic]={"slug":folder.name,"ids":ids,"view":view,"rows":len(r.PLANS[topic][1]) if topic in r.PLANS else 10 if topic=="CT10" else 0}
assert len(out)==25 and len(r.PLANS)==23
print(json.dumps(out,ensure_ascii=False))
`],{encoding:"utf8",maxBuffer:8*1024*1024}));
const read=p=>JSON.parse(fs.readFileSync(p,"utf8"));
const root="docs/assets/data/practice/",versions={CT02:"v4",CT03:"v4",CT04:"v6",CT21:"v2"};
const banks=new Map(),written=new Map(read("docs/assets/data/written-exercises/written-exercise-library-v1.json").exercises.map(q=>[q.exercise_id,q]));
function bank(topic){
 if(!banks.has(topic)){
  const slug=canonical[topic].slug,m=read(root+slug+"-"+(versions[topic]||"v1")+".manifest.json");
  banks.set(topic,{m,items:m.sources.flatMap(s=>read(root+s).questions)});
 }
 return banks.get(topic);
}
const libHtml=fs.readFileSync("site/luyen-tap/bai-mau-tieu-bieu/index.html","utf8");
const projection=JSON.parse(libHtml.match(/<script type="application\/json" id="slm-r3-library-projection">([\s\S]*?)<\/script>/)[1]);
const library=projection.groups.flatMap(g=>g.items);
assert.equal(projection.a25Consolidated,true);
let rows=0,practice=0,models=0,ordinary=0,pending=0;
for(const [topic,{slug,ids,view,rows:n}] of Object.entries(canonical)){
 const html=fs.readFileSync("site/kien-thuc/"+slug+"/index.html","utf8");
 assert(!/class="math-topic-exam-link |class="math-knowledge-exam-actions"|class="math-topic-exam-pending"/.test(html),topic+" draft-only reference leaked");
 for(const id of ids){const matches=[...html.matchAll(new RegExp('\\bid="'+id+'"',"g"))];assert.equal(matches.length,1,topic+" legacy reference alias "+id);}
 if(topic==="CT01")continue;
 const actionRows=(view.match(/class="math-knowledge-exam-actions"|class="math-topic-exam-actions"/g)||[]).length;
 const missing=(view.match(/class="math-topic-exam-pending"/g)||[]).length;
 assert.equal(actionRows+missing,n,topic+" source row annotations");
 rows+=n;pending+=missing;
 for(const [,role,raw] of view.matchAll(/<a\s+class="math-topic-exam-link (practice|written)"\s+href="([^"]+)"/g)){
  const url=new URL(raw.replaceAll("&amp;","&"),"https://example.invalid/kien-thuc/"+slug+"/");
  assert.equal(url.host,"example.invalid");
  assert(fs.existsSync(path.join("site",url.pathname.slice(1),"index.html")),url.href);
  if(role==="practice"){
   const dest=url.pathname.match(/^\/kien-thuc\/(\d\d)-[^/]+\/bai-tap\/$/);assert(dest,url.href);
   const {m,items}=bank("CT"+dest[1]),skill=url.searchParams.get("focus");
   assert.equal(url.searchParams.get("mode"),"remediation");assert(m.skill_labels[skill],url.href);
   assert(items.some(q=>(Array.isArray(q.tags.skill)?q.tags.skill:[q.tags.skill]).includes(skill)),url.href+" has no real item");
   practice++;
  }else{
   const anchor=url.pathname==="/luyen-tap/bai-mau-tieu-bieu/";
   assert(anchor||url.pathname==="/luyen-tap/tu-luan/",url.href);
   const id=anchor?url.searchParams.get("pilotItem"):decodeURIComponent(url.hash.slice(1)).toUpperCase();
   const q=written.get(id);assert(q&&q.academic_review.status==="APPROVED",id);
   assert.equal(q.exercise_kind,anchor?"anchor":"standard");assert.equal(url.searchParams.get("topic"),q.topic_id);
   assert(library.some(x=>x.id===id&&x.role===(anchor?"anchor":"written")),id+" absent from actual library projection");
   if(anchor)models++;else ordinary++;
  }
 }
}
const ct10=canonical.CT10.view;
assert.equal((ct10.match(/class="math-topic-exam-link practice"/g)||[]).length,10);
for(const skill of ["tham-so-duong-thang-qua-diem","tham-so-he-so-goc","mo-hinh-do-thi-thuc-te"])assert(ct10.includes("focus="+skill));
assert(ct10.includes('../12-phuong-trinh-bac-hai-viete/bai-tap/?mode=remediation&amp;focus=lien-he-do-thi'));
console.log("PASS current draft-only §5–6 custody, exact source rows",rows,"practice",practice,"ordinary",ordinary,"models",models,"honest pending",pending);

// Knowledge-to-Practice/Written links are in the published teaching material,
// outside the hidden reference tables. Check the actual destinations and identities.
const coveragePractice={
 CT02:[["tim-so-mu-tu-bcnn","NUM02-COV1217-001"]],
 CT07:[["tong-phan-thuc-triet-tieu","RAT07-COV1217-001"],["tim-phan-thuc-con-thieu","RAT07-COV1217-002"]],
 CT08:[["khu-mau-tich-ba-nhan-tu","EQ08-COV1217-001"]]
};
const coverageWritten={
 CT07:["THCS-G8-CHVI-B23-W01","THCS-G8-CHVI-B24-W02"],
 CT09:["THCS-G9-CHI-B03-W01","THCS-G9-CHI-B03-W02"],
 CT16:["THCS-G8-CHIII-B14-W02"],CT17:["THCS-G8-CHIV-B17-W02"],
 CT20:["THCS-G9-CHX-B31-W03","THCS-G9-CHX-B32-W02","THCS-G9-CHX-B32-W03"],
 CT21:["THCS-G9-CHVII-B24-W02","THCS-G9-CHVII-B24-W03"],
 CT23:["THCS-G9-CHVIII-B26-W02","THCS-G9-CHVIII-B26-W04"]
};
let exactPractice=0, exactWritten=0;
for(const [topic,{slug}] of Object.entries(canonical)){
 const html=fs.readFileSync("site/kien-thuc/"+slug+"/index.html","utf8");
 const hrefs=[...html.matchAll(/href="([^"]+)"/g)].map(x=>x[1].replaceAll("&amp;","&"));
 for(const [skill,id] of coveragePractice[topic]||[]){
  assert(hrefs.includes("bai-tap/?mode=remediation&focus="+skill),slug+" missing practice entry "+id);
  const {m,items}=bank(topic), matches=items.filter(q=>q.tags.skill===skill||Array.isArray(q.tags.skill)&&q.tags.skill.includes(skill));
  assert.deepEqual(matches.map(q=>q.id),[id]);
  assert.equal(matches[0].auto_readiness_credit,false);
  assert(m.practice_levels.apply.includes(id)&&!m.practice_levels.core.includes(id));
  exactPractice++;
 }
 for(const id of coverageWritten[topic]||[]){
  const [,grade,ch]=id.match(/^THCS-G([89])-CH([IVX]+)-/);
  const route="hoc-theo-lop/lop-"+grade+"/chuong-"+ch.toLowerCase()+"/tu-luan/";
  const href="../../"+route+"?pilotItem="+id+"#"+id.toLowerCase();
  assert(hrefs.includes(href),slug+" missing exact Written entry "+id);
  const h=fs.readFileSync("site/"+route+"index.html","utf8");
  const readProjection=name=>JSON.parse(h.match(new RegExp('<script type="application/json" id="'+name+'">([\\s\\S]*?)<\\/script>'))[1]);
  const chapter=readProjection("slm-r3-lower-chapter-projection");
  const item=readProjection("slm-sgk-public-bank").items[id];
  assert(chapter.items.some(q=>q.id===id&&q.origin==="sgk"&&q.role==="written"),id+" missing Written consumer");
  assert.equal(item.exercise_type,"WRITTEN");assert.equal(item.interaction.auto_grade,false);
  exactWritten++;
 }
}
assert.equal(exactPractice,4);assert.equal(exactWritten,13);
console.log("PASS exact #1217 learner entries:",exactPractice,"focused practice items and",exactWritten,"existing canonical Written");
