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
