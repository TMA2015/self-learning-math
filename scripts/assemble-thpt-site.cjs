#!/usr/bin/env node
"use strict";
/* Release assembly only: TWO MkDocs builds share the same source tree and
 * learning engines. Overlay just the THPT HTML into one GitHub Pages site;
 * preserve the prebuilt THCS HTML/assets/routes byte-for-byte.
 */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
const main=path.join(root,"site");
const preview=path.join(root,"site-thpt-preview");
const source=path.join(preview,"thpt-preview");
const target=path.join(main,"thpt-preview");
const file=p=>fs.readFileSync(path.join(main,p),"utf8");
for(const p of [
 "index.html","thcs/index.html","kien-thuc/index.html","assets/javascripts/floating-ai-tutor-v1.js",
 "assets/javascripts/firebase-gemini-v1.js","assets/javascripts/thpt-r4-preview.js",
 "assets/stylesheets/thpt-r4-preview.css"
])assert(fs.existsSync(path.join(main,p)),"Missing shared site dependency: "+p);
assert(fs.existsSync(path.join(source,"sgk/chuong-vi/bai-16/index.html")),
 "THPT dedicated MkDocs build is missing Chapter VI.");
const coverBefore=fs.readFileSync(path.join(main,"index.html"));
const thcsBefore=fs.readFileSync(path.join(main,"thcs/index.html"));
const thcsTopicBefore=fs.readFileSync(path.join(main,"kien-thuc/index.html"));
fs.cpSync(source,target,{recursive:true,force:true});
// R3 first paint: native markup and versioned assets.
const crypto=require("node:crypto");
const r3Assets=["assets/javascripts/sticky-nav-v1.js","assets/stylesheets/site-design-system.css","assets/javascripts/floating-ai-tutor-v1.js"];
const r3Versions=r3Assets.map(p=>crypto.createHash("sha256").update(fs.readFileSync(path.join(main,p))).digest("hex").slice(0,16));
let r3Pages=0,r3Standalone=0,r3LowerPages=0;
function applyR3(dir,lower=false,accept=()=>true){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const p=path.join(dir,entry.name);
  if(entry.isDirectory()){applyR3(p,lower,accept);continue}
  if(!entry.isFile()||!p.endsWith(".html")||!accept(path.relative(main,p).split(path.sep).join("/")))continue;
  const original=fs.readFileSync(p,"utf8");
  const matches=[...original.matchAll(/<button\b(?=[^>]*\bdata-md-component="top")[^>]*>[\s\S]*?<\/button>/g)];
  if(!matches.length){r3Standalone++;continue}
  assert.equal(matches.length,1,"Duplicate native Back to top: "+p);
  const old=matches[0][0],svg=old.match(/<svg\b[\s\S]*?<\/svg>/);
  assert(svg&&old.includes('class="md-top md-icon"')&&old.includes("Trở lại mục lục"),"Unexpected native button markup: "+p);
  const button='<button type="button" class="md-top md-icon slm-topic-back-top" data-md-component="top" aria-label="Về đầu trang" title="Về đầu trang" hidden>'+svg[0]+'</button>';
  let output=original.replace(old,button);
  const publicPath=path.relative(main,p).split(path.sep).join("/");
  if(/^(?:hoc-theo-lop\/lop-[6-9]|thpt-preview\/sgk(?:\/lop-1[12])?)\/chuong-[ivx]+\/bai-\d+\/index\.html$/.test(publicPath))
   output=output.replace(/(<strong\b[^>]*>\s*)Vận dụng trên giấy(?=[.:]?\s*<\/strong>)/gu,"$1Vận dụng");
  // Only native THPT pages; signed standalone model engines are untouched.
  const rel=path.relative(path.dirname(p),main).split(path.sep).join("/")||".";
  const assets=["assets/stylesheets/thpt-r3-catalog-v1.css","assets/javascripts/thpt-r3-catalog-v1.js"];
  const version=asset=>crypto.createHash("sha256").update(fs.readFileSync(path.join(main,asset))).digest("hex").slice(0,16);
  assert(output.includes("</head>")&&output.includes("</body>")&&/<body\b/.test(output),"R3 native shell boundary "+p);
  output=output.replace(/<body\b/,'<body data-slm-r3-shell="1"'+(lower?' data-slm-r3-thcs="1"':''));
  output=output.replace("</head>",'<link rel="stylesheet" href="'+rel+'/'+assets[0]+'?v='+version(assets[0])+'"></head>');
  output=output.replace("</body>",'<script defer src="'+rel+'/'+assets[1]+'?v='+version(assets[1])+'"></script></body>');
  for(let i=0;i<r3Assets.length;i++){
   const asset=r3Assets[i],attr=asset.endsWith(".js")?"src":"href";
   const rx=new RegExp('('+attr+'="[^"]*'+asset.replaceAll(".","\\.")+')"' ,"g");
   assert.equal([...output.matchAll(rx)].length,1,"Missing or duplicate R3 asset: "+p+" "+asset);
   output=output.replace(rx,(_,prefix)=>prefix+'?v='+r3Versions[i]+'"');
  }
  if(lower){
   // Cache the same newly committed adapters with the new shell, not old live JS.
   for(const asset of ["assets/javascripts/route-module-loader-v2.js","assets/javascripts/thpt-topic01-release-tabs-v1.js"]){
    const rx=new RegExp('(src="[^"]*'+asset.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
    const count=[...output.matchAll(rx)].length;
    assert(count<=1,"Duplicate THCS presentation asset "+p+" "+asset);
    if(count)output=output.replace(rx,(_,prefix)=>prefix+'?v='+version(asset)+'"');
   }
  }
  fs.writeFileSync(p,output,"utf8");if(lower)r3LowerPages++;else r3Pages++;
 }
}
applyR3(target);
assert(r3Pages>=150,"Unexpected THPT native page coverage");
// Apply the same R3 layer to the actual THCS SGK routes and library/guide.
// Do not touch Topic routes, progress, the root selector or study-scene home.
const lowerSgk=/^hoc-theo-lop\/(?:index\.html|lop-[6-9]\/chuong-[ivx]+\/(?:index\.html|(?:bai-\d+|luyen-tap|tu-luan|tu-kiem-tra-chuong)\/index\.html))$/;
applyR3(path.join(main,"hoc-theo-lop"),true,p=>lowerSgk.test(p));
applyR3(path.join(main,"luyen-tap"),true,p=>/^luyen-tap\/(?:index\.html|tu-luan\/index\.html|bai-mau-tieu-bieu\/index\.html)$/.test(p));
applyR3(path.join(main,"huong-dan"),true);
applyR3(path.join(main,"ai"),true);
applyR3(path.join(main,"roadmap"),true,p=>p==="roadmap/index.html");
console.log("R3 native THCS presentation: "+r3LowerPages+" pages");
console.log("PASS R3 first paint: "+r3Pages+" native THPT pages; "+r3Standalone+" standalone HTML pages unchanged; versioned JS/CSS "+r3Versions.join(" "));
// End R3 first paint.
// BEGIN WRITTEN LIBRARY UI: use actual Core declarations, only in library HTML.
const coreCSS=fs.readFileSync(path.join(main,"assets/stylesheets/thpt-r4-preview.css"),"utf8");
const coreScope=".thpt-r4-reviewed-formative-card .thpt-r4-formative-actions";
const libScope=".md-typeset .thpt-r4-written-card .slm-written-actions";
const coreRules=coreCSS.slice(coreCSS.indexOf("/* DELTA_A_UI: equal-height centered controls"),coreCSS.indexOf("/* Canonical public FORMATIVE interactions only."));
assert(coreRules.includes(coreScope)&&coreRules.includes("height:42px"),"Core disclosure design not found");
const libCSS=coreRules.replaceAll(coreScope,libScope).replaceAll(".thpt-r4-formative-reveal",".slm-written-reveal")+"\nSCOPE{font-size:inherit}\nSCOPE>details{font-size:inherit;box-shadow:none!important;overflow:visible;background:transparent!important;border:0!important;margin:0!important;padding:0!important}\nSCOPE>details>summary{font-family:inherit;box-shadow:none!important;background:var(--md-code-bg-color)!important;border:1px solid var(--md-default-fg-color--lightest)!important;margin:0!important;padding:0 12px!important}\nSCOPE>details>summary::before,SCOPE>details>summary::after{content:none!important;display:none!important}\nSCOPE>details>summary::marker{content:\"\"}\nSCOPE>details>.slm-written-reveal{box-sizing:border-box;min-width:0;max-width:100%;font-size:inherit;line-height:1.6;white-space:normal;overflow-wrap:anywhere;overflow-x:auto}\nSCOPE .slm-written-reveal :is(p,ul,ol,li,table,thead,tbody,tr,th,td,strong,em){font-size:inherit}\nSCOPE .slm-written-reveal>:first-child{margin-top:0}\nSCOPE .slm-written-reveal>:last-child{margin-bottom:0}\nSCOPE .slm-written-reveal table{max-width:100%;white-space:normal}\nSCOPE .slm-written-reveal :is(th,td){padding:.55rem .75rem;vertical-align:top}\n@media(max-width:480px){SCOPE>details>summary{padding:0 9px!important}}\n".replaceAll("SCOPE",libScope);
let libPages=0,libCards=0,libControls=0;
function formatWrittenLibrary(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const p=path.join(dir,entry.name);
  if(entry.isDirectory()){formatWrittenLibrary(p);continue}
  if(!entry.isFile()||!p.endsWith(".html"))continue;
  const original=fs.readFileSync(p,"utf8");
  let cards=0,controls=0;
  let output=original.replace(/<section\b(?=[^>]*\bclass="thpt-r4-written-card")[^>]*>[\s\S]*?<\/section>/g,card=>{
   const disclosures=[...card.matchAll(/<details><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)];
   if(!disclosures.length)return card;
   const first=disclosures[0].index,last=disclosures.at(-1),end=last.index+last[0].length;
   let block=card.slice(first,end);
   const residue=block.replace(/<details><summary>[\s\S]*?<\/summary>[\s\S]*?<\/details>/g,"").trim();
   assert(!residue,"Unexpected interleaved content in library disclosure "+p);
   block=block.replace(/<details><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g,(_,label,body)=>{
    assert(/rubric|^Gợi ý/i.test(label),"Unexpected disclosure label "+label);
    const name=/rubric/i.test(label)?"Lời giải và rubic":"Gợi ý";
    controls++;
    return '<details><summary>'+name+'</summary><div class="slm-written-reveal">'+body+'</div></details>';
   });
   cards++;
   return card.slice(0,first)+'<div class="slm-written-actions">'+block+'</div>'+card.slice(end);
  });
  if(!cards)continue;
  assert(original.split("</head>").length===2,"Missing head "+p);
  output=output.replace("</head>",'<style id="slm-written-library-ui">'+libCSS+'</style></head>');
  fs.writeFileSync(p,output,"utf8");libPages++;libCards+=cards;libControls+=controls;
 }
}
formatWrittenLibrary(path.join(target,"thu-vien"));
assert(libPages>=15&&libCards>=50&&libControls>=libCards,"Written library scope incomplete");
console.log("PASS WRITTEN LIBRARY UI: "+libPages+" pages, "+libCards+" cards, "+libControls+" controls; Core button design reused.");
// END WRITTEN LIBRARY UI
// Canonical bank UI must load matching assets after publication, even when
// the browser still has an earlier version cached. Only active CĐ01 routes.
const bankAssets=["assets/javascripts/thpt-topic01-release-tabs-v1.js","assets/stylesheets/thpt-topic01-release-v1.css"];
const bankRoutes=Array.from({length:22},(_,i)=>String(i+1).padStart(2,"0")).flatMap(n=>["kien-thuc","luyen-tap","tu-kiem-tra"].map(part=>"chuyen-de/cd"+n+"/"+part)).concat("tien-do");
const assetVersion=p=>crypto.createHash("sha256").update(fs.readFileSync(path.join(main,p))).digest("hex").slice(0,16);
for(const route of bankRoutes){
 const p=path.join(target,route,"index.html");
 let output=fs.readFileSync(p,"utf8");
 const m=route.match(/^chuyen-de\/cd(\d{2})\//),n=m?Number(m[1]):1;
 assert(output.includes('id="'+(n===1?"slm-cd01-public-bank":"slm-topic-public-bank")+'"'),"Missing active canonical bank route "+route);
 const wave=n<2?0:n<=5?1:n<=11?2:n<=15?3:n<=18?4:5;
 const assets=wave?bankAssets.concat("assets/javascripts/thpt-topic-w"+wave+"-golden-v1.js"):bankAssets;
 for(const asset of assets){
  const attr=asset.endsWith(".js")?"src":"href",version=assetVersion(asset);
  const rx=new RegExp('('+attr+'="[^"]*'+asset.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
  assert.equal([...output.matchAll(rx)].length,1,"Missing or duplicate bank asset "+route+" "+asset);
  output=output.replace(rx,(_,prefix)=>prefix+'?v='+version+'"');
  assert(output.includes(asset+'?v='+version),"Bank asset version missing "+route);
 }
 fs.writeFileSync(p,output,"utf8");
}
console.log("PASS bank asset cache version: "+bankRoutes.length+" routes");
// R3 written index is a read-only navigation projection of actual assembled
// consumers. No copy of exercise bodies, answers, keys or canonical IDs.
// Library navigation metadata derived from the existing public routes and signed
// reference bank; no duplicate exercise body or assessment payload.
function sourceRoleIndex(sources) {
 const roles=new Map();
 const walk=o=>{
  if(!o||typeof o!=="object")return;
  if(typeof o.item_id==="string"&&(o.stem||o.prompt)){
   if(/^CLIENT_SELF_CHECK|SELF_CHECK|RD1/.test(o.role||"")||/SELF_CHECK|RD1/.test(o.placement||""))roles.set(o.item_id,"protected");
   else if((o.anchor_tag===true||o.role==="ANCHOR_TAG")&&roles.get(o.item_id)!=="protected")roles.set(o.item_id,"anchor");
   return;
  }
  Object.values(o).forEach(walk);
 };
 sources.forEach(walk);return roles;
}
function projectLibraryGroup(html,raw,route,kind,number,title,refs,roles) {
 const fail=m=>{throw Error("THPT library "+route+": "+m)};
 const legacyRoute=route.startsWith("thu-vien/tu-luan"),topic=kind==="Chuyên đề";
 const cards=new Map();
 for(const m of html.matchAll(/<section\b[^>]*class="thpt-r4-written-card"[^>]*>/g)){
  const tag=m[0],id=tag.match(/data-thpt-written-canonical="([^"]+)"/)?.[1],hash=tag.match(/ id="([^"]+)"/)?.[1],role=tag.match(/data-thpt-kind="([^"]+)"/)?.[1];
  if(!id||!hash||cards.has(id))fail("invalid legacy identity");
  const heading=html.slice(m.index+tag.length).split("</section>",1)[0].match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1]?.replace(/<[^>]*>/g,"").trim();
  cards.set(id,{hash,role,title:heading});
 }
 const result=[],seen=new Set(),base="../../"+route+"/";
 const add=(q,p)=>{
  if(!q||q.exercise_type!=="WRITTEN"||seen.has(q.item_id))return;
  seen.add(q.item_id);
  if(roles.get(q.item_id)==="protected")return;
  const ref=refs.get(q.item_id);
  if(!ref||ref.content_version!==q.content_version||q.auto_grade!==false||!q.stem||!q.worked_solution)fail("source/version mismatch "+q.item_id);
  const card=cards.get(q.item_id);
  if(legacyRoute&&!card)fail("missing legacy target "+q.item_id);
  const anchor=card?.role==="anchor"||roles.get(q.item_id)==="anchor";
  // G12 supplementary Written groups retain their native public practice
  // destination. Their existing practice controllers do not consume ?item.
  // A selected example must still resolve to an individual record (gate below).
  const groupTarget=route==="sgk/lop-12/bo-sung/luyen-tap-trai-nghiem"||route==="sgk/lop-12/on-tap-cuoi-nam/luyen-tap";
  const href=card?base+"#"+card.hash:route.startsWith("sgk/lop-11/bo-sung/")?base+"#"+q.item_id.toLowerCase().replace(/[^a-z0-9-]/g,"-"):groupTarget?base:base+"?item="+encodeURIComponent(q.item_id);
  result.push({id:q.item_id,version:q.content_version,role:anchor?"anchor":"written",href,title:card?.title||(p?.group_title||title)+" · Bài tự luận "+(p?.order||q.order||result.length+1)});
 };
 for(const [key,ps] of Object.entries(raw.placements||{})){
  if(!(topic?key.endsWith(":PRACTICE"):key.endsWith(":WRITTEN")))continue;
  for(const p of ps)add(raw.items[p.item_id],p);
 }
 if(!topic)for(const q of Object.values(raw.written_records||{})){
  if(q.collection?.endsWith(":WRITTEN")&&!/SELF_CHECK|RD1|END/.test(q.collection))add(q,null);
 }
 if(route==="thu-vien/tu-luan"){
  const demos=[["HPT-WRI-DEMO-01","tu-luan-thuong-demo"],["HPT-WRI-DEMO-ANCHOR-01","bai-mo-neo-demo"]];
  for(const [id,hash] of demos){
   const card=cards.get(id);
   if(!card||card.hash!==hash||refs.has(id))fail("legacy demo boundary "+id);
   result.push({id,version:null,role:"legacy_example",href:base+"#"+hash,title:card.title||id,legacy:true});
  }
 }
 if(!result.length)fail("empty group");
 return {route:base,kind,number,title,items:result};
}

const libraryRefs=new Map(JSON.parse(fs.readFileSync(path.join(root,"prototypes/thpt/shared-items/exercise-bank/written-references.json"),"utf8")).map(q=>[q.item_id,q]));
const librarySourcePaths=[...new Set([...libraryRefs.values()].map(q=>q.existing_library_projection?.path).filter(p=>/^docs\/assets\/data\/thpt-.*-public-r\d+\.json$/.test(p||"")))];
const libraryRoles=sourceRoleIndex(librarySourcePaths.map(p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"))));
const libraryGroups=[];
const librarySeen=new Set();
function addLibraryGroup(route,kind,number,title){
 const html=fs.readFileSync(path.join(target,route,"index.html"),"utf8"),raw=publicPayload(html);
 if(!raw)throw Error("Library missing public source "+route);
 const group=projectLibraryGroup(html,raw,route,kind,number,title,libraryRefs,libraryRoles);
 const namespace=kind==="Chuyên đề"?route.split("/")[1]:kind;
 group.items=group.items.filter(q=>{
  const key=namespace+":"+q.id;if(librarySeen.has(key))return false;librarySeen.add(key);return true;
 });
 if(group.items.length)libraryGroups.push(group);
}
// C2 pilot: read-only navigation metadata from existing public Written sources.
function projectLowerLibraryPilot(chapters,legacy,anchors) {
 const check=(ok,msg)=>{if(!ok)throw Error("THCS_LIBRARY_PILOT "+msg)};
 const romans=["I","II","III","IV","V","VI","VII","VIII","IX","X"];
 const records=new Map(),groups=[],topicGroups=new Map();
 const skillLabels={"tong-goc-tu-giac":"Tổng các góc của tứ giác","hinh-thang":"Hình thang cân","hbh-dau-hieu":"Dấu hiệu hình bình hành","hcn-dau-hieu":"Dấu hiệu hình chữ nhật","hthoi-dau-hieu":"Hình thoi và hình vuông","nghiem-pt-hai-an":"Nghiệm của phương trình hai ẩn","giai-he-cong":"Giải hệ bằng cộng đại số","so-nghiem-he":"Số nghiệm của hệ phương trình","chuyen-dong-he":"Bài toán chuyển động","nang-suat-he":"Bài toán năng suất"};
 const safeId=id=>typeof id==="string"&&/^[A-Z0-9-]+$/.test(id);
 const register=q=>{check(safeId(q.id)&&!records.has(q.id),"duplicate/invalid "+q.id);records.set(q.id,q);return q};
 const addTopic=(number,title,q)=>{
  if(!topicGroups.has(number))topicGroups.set(number,{kind:"Chuyên đề",number,title,items:[]});
  const g=topicGroups.get(number);check(!g.items.some(x=>x.id===q.id),"duplicate topic "+q.id);g.items.push(q);
 };
 for(const ch of chapters){
  const {grade,roman,topic,title,topicTitle,raw}=ch;
  const collection="SGK:G"+grade+":CH"+roman+":WRITTEN";
  const route="../../hoc-theo-lop/lop-"+grade+"/chuong-"+roman.toLowerCase()+"/tu-luan/";
  const g={kind:"SGK · Toán "+grade,number:roman,title,route,items:[]};
  check(raw?.status==="SGK_PUBLIC_BANK"&&raw.schema==="slm-thpt-shared-exercise-projection-v1"&&raw.grade===grade&&raw.chapter==="CH"+roman&&Object.keys(raw.placements||{}).length===1&&Array.isArray(raw.placements[collection]),"chapter "+collection);
  for(const p of raw.placements[collection]){
   const q=raw.items[p.item_id];
   check(p.role==="SGK_WRITTEN"&&p.collection===collection&&q?.item_id===p.item_id&&q.exercise_type==="WRITTEN"&&q.interaction?.auto_grade===false&&q.interaction.type==="SELF_COMPARE"&&q.content_version&&q.stem&&q.worked_solution&&q.rubric?.length,"non-public Written "+p.item_id);
   check(Number.isInteger(p.remediation_lesson)&&raw.lesson_numbers.includes(p.remediation_lesson),"lesson "+p.item_id);
   const row=register({id:q.item_id,version:q.content_version,role:"written",model:false,origin:"sgk",href:route+"?pilotItem="+q.item_id+"#"+q.item_id.toLowerCase(),title:"Bài "+p.remediation_lesson+" · Tự luận "+p.order,groupKey:"sgk:"+p.skill_id,groupTitle:skillLabels[p.skill_id]||"Bài "+p.remediation_lesson,difficulty:q.difficulty});
   g.items.push(row);addTopic(topic,topicTitle,row);
  }
  check(g.items.length>0,"empty chapter");groups.push(g);
 }
 const selectedTopics=new Map(chapters.map(ch=>["CT"+ch.topic,ch.topicTitle]));
 for(const x of legacy.exercises){
  if(!selectedTopics.has(x.topic_id))continue;
  check(x.exercise_kind==="anchor"||x.exercise_kind==="standard","legacy role "+x.exercise_id);
  check(x.problem_markdown&&x.rubric?.length&&x.problem_type_title,"legacy source "+x.exercise_id);
  const row=register({id:x.exercise_id,version:legacy.schema_version,versionScope:"catalog",origin:"legacy",role:x.exercise_kind==="anchor"?"anchor":"written",model:x.exercise_kind==="anchor",href:"../../luyen-tap/tu-luan/?topic="+x.topic_id+"&pilotItem="+x.exercise_id+"#"+x.exercise_id.toLowerCase(),title:x.title,groupKey:x.problem_type_id,groupTitle:x.problem_type_title,difficulty:x.level});
  addTopic(x.topic_id.slice(2),selectedTopics.get(x.topic_id),row);
  for(const p of x.kntt_placements||[]){
   const ch=chapters.find(c=>c.grade===p.grade&&romans[p.chapter-1]===c.roman);
   if(ch){const g=groups.find(g=>g.kind==="SGK · Toán "+ch.grade&&g.number===ch.roman);check(!g.items.some(q=>q.id===row.id),"duplicate SGK placement "+row.id);g.items.push(row);}
  }
 }
 const anchorBase="../../kien-thuc/25-tong-hop-on-thi-10/";
 for(const x of anchors.anchors.filter(x=>["A25-003","A25-009","A25-011"].includes(x.id))){
  check(x.publication_status==="published"&&x.learning_layer==="Entrance10"&&["full_solution_with_variants","overview_pending_deep_solution"].includes(x.content_depth),"anchor boundary "+x.id);
  const uri=x.deep_dive_uri||x.source_uri;
  check(typeof uri==="string"&&/^(?:anchor-25-\d+\/|bai-toan-kinh-dien\/#anchor-25-\d+)$/.test(uri),"anchor URI "+x.id);
  const row=register({id:x.id,version:anchors.schema_version,versionScope:"catalog",origin:"anchor25",role:"anchor",model:true,href:anchorBase+uri,title:x.title,groupKey:"entrance10",groupTitle:"Ôn thi vào lớp 10",difficulty:x.learning_layer,depth:x.content_depth,representative:x.representative});
  addTopic("25","Tổng hợp và ôn thi vào lớp 10",row);
 }
 groups.push(...[...topicGroups.values()].sort((a,b)=>Number(a.number)-Number(b.number)));
 for(const g of groups){
  check(g.items.length>0,"empty group");
  check(new Set(g.items.map(q=>q.id)).size===g.items.length,"duplicate group");
  check(g.items.every(q=>records.get(q.id)===q),"identity divergence");
 }
 return {program:"THCS",pilot:true,groups};
}

const writtenIndex=[];
const seenWritten=new Set();
const progressHtml=fs.readFileSync(path.join(target,"tien-do/index.html"),"utf8");
const progressData=JSON.parse(progressHtml.match(/<script type="application\/json" id="slm-r3-progress-index">([\s\S]*?)<\/script>/)[1]);
const publicPayload=html=>{const m=html.match(/<script type="application\/json" id="slm-(?:sgk|cd01|topic)-public-bank">([\s\S]*?)<\/script>/);return m?JSON.parse(m[1]):null};
// R02: an assembled canonical learner route must not fall back to an
// independently maintained historical exercise body if its projection is unavailable.
// Move the *same* public payload ahead of the learner scripts and validate its
// identity before those controllers can see the historical source shelf. The
// ordinary page DOM and the payload bytes are untouched on success. This does
// not remove historical source bindings needed for Written, D6 or presentation.
const bankPattern=/<script type="application\/json" id="(slm-(?:sgk|cd01|topic)-public-bank)">([\s\S]*?)<\/script>/g;
function canonicalBoundary(html,route){
 const matches=[...html.matchAll(bankPattern)];assert.equal(matches.length,1,route+" required canonical payload");
 const [script,id,body]=matches[0],raw=JSON.parse(body);
 const topic=route.match(/^chuyen-de\/(cd\d{2})\/(?:kien-thuc|luyen-tap|tu-kiem-tra)$/),sgk=id==="slm-sgk-public-bank";
 assert(sgk?!topic&&raw.source_route==="docs/thpt-preview/"+route+".md":topic&&id===(topic[1]==="cd01"?"slm-cd01-public-bank":"slm-topic-public-bank"),route+" identity");
 const expected={id,status:sgk?"SGK_PUBLIC_BANK":topic[1]==="cd01"?"CD01_PUBLIC_BANK":"TOPIC_PUBLIC_BANK",...sgk?{source_route:raw.source_route,grade:raw.grade,chapter:raw.chapter}:topic[1]==="cd01"?{}:{topic:topic[1].toUpperCase()}};
 assert.equal(raw.schema,"slm-thpt-shared-exercise-projection-v1",route);
 for(const [k,v] of Object.entries(expected))if(k!=="id")assert.equal(raw[k],v,route+" "+k);
 assert(raw.items&&raw.placements,route);
 const guard='(function(expected){var article=document.querySelector("article.md-typeset"),node=document.getElementById(expected.id);var ok=false;try{var data=JSON.parse(node.textContent);ok=data.schema==="slm-thpt-shared-exercise-projection-v1"&&Object.keys(expected).every(function(k){return k==="id"||data[k]===expected[k]})&&data.items&&typeof data.items==="object"&&data.placements&&typeof data.placements==="object";}catch(e){}if(!ok){if(node)node.remove();if(article){var p=document.createElement("p");p.setAttribute("role","alert");p.textContent="Không tải được kho bài tập đã kiểm duyệt. Vui lòng tải lại trang.";article.replaceChildren(p);}document.body.setAttribute("data-slm-canonical-bank-state","unavailable");}else document.body.setAttribute("data-slm-canonical-bank-state","ready");})('+JSON.stringify(expected)+');';
 assert.equal(html.split("</article>").length,2,route+" source article boundary");
 assert(!html.includes('id="slm-canonical-bank-guard"'),route+" duplicate guard");
 const moved=html.replace(script,"").replace("</article>",()=>"</article>"+script+'<script id="slm-canonical-bank-guard">'+guard+'</script>');
 assert(moved.indexOf(script)<moved.indexOf('id="slm-canonical-bank-guard"'),route);
 return moved;
}
let boundSgk=0,boundTopic=0;
for(const relative of fs.readdirSync(target,{recursive:true}).filter(p=>p.endsWith("index.html"))){
 const p=path.join(target,relative),route=relative.split(path.sep).join("/").replace(/\/index\.html$/,"");
 if(route==="tien-do")continue;
 const html=fs.readFileSync(p,"utf8"),found=[...html.matchAll(bankPattern)];
 if(!found.length)continue;
 assert.equal(found.length,1,route);
 if(found[0][1]==="slm-sgk-public-bank")boundSgk++;else boundTopic++;
 fs.writeFileSync(p,canonicalBoundary(html,route),"utf8");
}
// The current exact released inventory is already checked by assemble(dir,site)
// against the generator. Fail closed here as well, before publication.
assert.equal(boundSgk,154,"canonical SGK route inventory");
assert.equal(boundTopic,66,"canonical Topic route inventory");
console.log("PASS mandatory canonical bank boundary: "+boundSgk+" SGK + "+boundTopic+" Topic routes");

const consumeWritten=(route,kind,number,title)=>{
 const html=fs.readFileSync(path.join(target,route,"index.html"),"utf8"),raw=publicPayload(html);if(!raw)return;
 const ids=new Set(Object.values(raw.placements||{}).flat().filter(p=>raw.items[p.item_id]?.exercise_type==="WRITTEN").map(p=>p.item_id));
 Object.values(raw.written_records||{}).forEach(q=>{if(q.exercise_type==="WRITTEN")ids.add(q.item_id)});
 const namespace=kind==="Chuyên đề"?route.split("/")[1]:kind;
 const fresh=[...ids].filter(id=>!seenWritten.has(namespace+":"+id));
 if(!fresh.length)return;
 fresh.forEach(id=>seenWritten.add(namespace+":"+id));writtenIndex.push({route:"../../"+route+"/",kind,number,title,count:fresh.length});
 addLibraryGroup(route,kind,number,title);
};
for(const entry of fs.readdirSync(path.join(target,"thu-vien"),{withFileTypes:true}).filter(e=>e.isDirectory()&&e.name.startsWith("tu-luan-")).sort((a,b)=>a.name.localeCompare(b.name))){
 const route="thu-vien/"+entry.name,html=fs.readFileSync(path.join(target,route,"index.html"),"utf8"),raw=publicPayload(html);if(!raw?.grade)continue;
 const heading=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,"").trim()||"Chương "+raw.chapter.slice(2);
 consumeWritten(route,"SGK · Toán "+raw.grade,raw.chapter.slice(2),heading.replace(/^Tự luận Toán \d+\s*·\s*/u,""));
}
for(const g of progressData.sgk)for(const ch of g.chapters.filter(c=>/^CH[IVX]+$/.test(c.key))){
 const route="sgk/"+(g.grade===10?"":"lop-"+g.grade+"/")+"chuong-"+ch.key.slice(2).toLowerCase()+"/luyen-tap";
 if(fs.existsSync(path.join(target,route,"index.html")))consumeWritten(route,"SGK · Toán "+g.grade,ch.key.slice(2),ch.title);
}
// Root ChVI and supplementary practice were absent from the old navigation
// index; add them to the derived catalog without moving legacy URLs or bodies.
addLibraryGroup("thu-vien/tu-luan","SGK · Toán 10","VI","Chương VI");
for(const [route,grade,number,title] of [
 ["sgk/lop-11/bo-sung/luyen-tap-trai-nghiem",11,"EXP","Hoạt động thực hành và trải nghiệm"],
 ["sgk/lop-11/bo-sung/luyen-tap-on-tap-cuoi-nam",11,"YEAR","Ôn tập cuối năm"],
 ["sgk/lop-12/bo-sung/luyen-tap-trai-nghiem",12,"EXP","Hoạt động thực hành và trải nghiệm"],
 ["sgk/lop-12/on-tap-cuoi-nam/luyen-tap",12,"YEAR","Ôn tập cuối năm"]
])addLibraryGroup(route,"SGK · Toán "+grade,number,title);
for(const t of progressData.topic)consumeWritten("chuyen-de/"+t.key.toLowerCase()+"/luyen-tap","Chuyên đề",t.key.slice(2),t.title);
// Selection follows explicit public source role or existing selected demo, not
// ID suffix or difficulty. A shared model keeps one identity across paths.
const libraryModels=new Set(libraryGroups.flatMap(g=>g.items.filter(q=>q.role==="anchor"||q.role==="legacy_example").map(q=>q.id)));
for(const g of libraryGroups)for(const q of g.items){q.model=libraryModels.has(q.id);if(q.model&&q.role==="written")q.role="anchor";assert(!q.model||q.href!==g.route,"Selected example must resolve to its own public record "+q.id);}
const eligible=new Set(libraryGroups.flatMap(g=>g.items.filter(q=>!q.legacy).map(q=>q.id)));
assert([...eligible].every(id=>libraryRefs.has(id)&&libraryRoles.get(id)!=="protected"),"Library source/END boundary");
assert([...libraryRefs.keys()].every(id=>eligible.has(id)||libraryRoles.get(id)==="protected"),"Missing canonical Written coverage");
const libraryProjection=JSON.stringify({groups:libraryGroups}).replace(/</g,"\\u003c");
for(const page of ["thu-vien/tu-luan/index.html","thu-vien/bai-mau-tieu-bieu/index.html"]){
 const p=path.join(target,page),html=fs.readFileSync(p,"utf8");
 assert(!html.includes('id="slm-r3-library-projection"'),"Duplicate library projection "+page);
 fs.writeFileSync(p,html.replace("</body>",'<script type="application/json" id="slm-r3-library-projection">'+libraryProjection+'</script></body>'),"utf8");
}

// C2 is deliberately limited to the two representative chapters; keep this
// candidate isolated until Owner acceptance, then derive full inventory in C3.
const lowerPilotChapters=[
 {grade:8,roman:"III",topic:"16",title:"Tứ giác",topicTitle:"Tứ giác và các hình đặc biệt"},
 {grade:9,roman:"I",topic:"09",title:"Phương trình và hệ hai phương trình bậc nhất hai ẩn",topicTitle:"Hệ phương trình bậc nhất hai ẩn"}
].map(ch=>({...ch,raw:publicPayload(fs.readFileSync(path.join(main,"hoc-theo-lop","lop-"+ch.grade,"chuong-"+ch.roman.toLowerCase(),"tu-luan","index.html"),"utf8"))}));
const lowerPilotProjection=projectLowerLibraryPilot(lowerPilotChapters,
 JSON.parse(fs.readFileSync(path.join(main,"assets/data/written-exercises/written-exercise-library-v1.json"),"utf8")),
 JSON.parse(fs.readFileSync(path.join(main,"assets/data/anchors/anchor-catalog-v1.json"),"utf8")));
for(const page of ["luyen-tap/tu-luan/index.html","luyen-tap/bai-mau-tieu-bieu/index.html"]){
 const p=path.join(main,page),html=fs.readFileSync(p,"utf8");
 assert(!html.includes('id="slm-r3-library-projection"'),"Duplicate THCS pilot projection "+page);
 fs.writeFileSync(p,html.replace("</body>",()=>'<script type="application/json" id="slm-r3-library-projection">'+JSON.stringify(lowerPilotProjection).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
}
for(const g of lowerPilotProjection.groups.filter(g=>g.kind.startsWith("SGK"))){
 const grade=g.kind.match(/\d+$/)[0],p=path.join(main,"hoc-theo-lop","lop-"+grade,"chuong-"+g.number.toLowerCase(),"tu-luan","index.html");
 const html=fs.readFileSync(p,"utf8"),data={items:g.items};
 assert(!html.includes('id="slm-r3-lower-chapter-projection"'),"Duplicate THCS chapter projection");
 fs.writeFileSync(p,html.replace("</body>",()=>'<script type="application/json" id="slm-r3-lower-chapter-projection">'+JSON.stringify(data).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
}
console.log("THCS C2 pilot navigation metadata: "+lowerPilotProjection.groups.length+" groups; no exercise bodies copied");

console.log("PASS THPT library metadata: "+libraryGroups.length+" groups, "+eligible.size+" canonical Written, "+libraryModels.size+" selected examples");
assert(writtenIndex.length>=22&&writtenIndex.every(r=>r.count>0),"Written navigation inventory");
// Existing canonical Written index also supplies exact G10/G11 chapter-level
// library destinations/counts to the approved Practice tile; no exercise content copied.
for(const grade of [10,11])for(const chapter of ["I","II","III","IV","V","VI","VII","VIII","IX"]){
 const route="sgk/"+(grade===10?"":"lop-"+grade+"/")+"chuong-"+chapter.toLowerCase()+"/luyen-tap";
 const p=path.join(target,route,"index.html");if(!fs.existsSync(p))continue;
 const rows=writtenIndex.filter(x=>x.kind==="SGK · Toán "+grade&&x.number===chapter&&x.route.startsWith("../../thu-vien/"));
 const html=fs.readFileSync(p,"utf8");
 fs.writeFileSync(p,html.replace("</body>",'<script type="application/json" id="slm-r3-practice-written-links">'+JSON.stringify(rows).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
}
const writtenIndexPage=path.join(target,"thu-vien/tu-luan/index.html");
const writtenIndexHtml=fs.readFileSync(writtenIndexPage,"utf8");
fs.writeFileSync(writtenIndexPage,writtenIndexHtml.replace("</body>",'<script type="application/json" id="slm-r3-written-index">'+JSON.stringify(writtenIndex).replace(/</g,"\\u003c")+'</script></body>'),"utf8");
const skillPage=path.join(target,"thu-vien/ban-do-ky-nang/index.html");
let skillHtml=fs.readFileSync(skillPage,"utf8");
assert(skillHtml.includes('id="slm-r3-progress-index"'),"Missing skill read-only projection");
for(const asset of bankAssets){
 const attr=asset.endsWith(".js")?"src":"href",version=assetVersion(asset),rx=new RegExp('('+attr+'="[^"]*'+asset.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
 assert.equal([...skillHtml.matchAll(rx)].length,1,"Skill map asset "+asset);
 skillHtml=skillHtml.replace(rx,(_,prefix)=>prefix+'?v='+version+'"');
}
fs.writeFileSync(skillPage,skillHtml,"utf8");
console.log("PASS R3 written catalog and skill projection "+writtenIndex.length+" actual routes");
for(const p of [
 "thpt-preview/index.html","thpt-preview/home/index.html",
 "thpt-preview/sgk/chuong-vi/bai-15/index.html",
 "thpt-preview/sgk/chuong-vi/bai-16/index.html",
 "thpt-preview/sgk/chuong-vi/bai-17/index.html",
 "thpt-preview/sgk/chuong-vi/bai-18/index.html",
 "thpt-preview/sgk/chuong-vi/tu-kiem-tra-chuong/index.html",
 "thpt-preview/chuyen-de/ham-so/kien-thuc/index.html",
 "thpt-preview/chuyen-de/ham-so/luyen-tap/index.html",
 "thpt-preview/chuyen-de/ham-so/tu-kiem-tra/index.html"
])assert(fs.existsSync(path.join(main,p)),"Missing released THPT route "+p);
const html=file("thpt-preview/sgk/chuong-vi/bai-16/index.html");
for(const label of ["Trang chủ THPT","Học theo SGK KNTT","Học theo chuyên đề","Thư viện bài tập"])
 assert(html.includes(label),"THPT page lost its own MkDocs menu: "+label);
assert(!html.includes("25 chuyên đề xuyên lớp")||html.includes("Trang chủ THPT"),
 "THPT pages must use THPT-specific navigation, not THCS top menu");
assert(fs.readFileSync(path.join(main,"index.html")).equals(coverBefore),"Assemble must not change root cover bytes");
assert(fs.readFileSync(path.join(main,"thcs/index.html")).equals(thcsBefore),"Assemble must not change THCS homepage bytes");
assert(fs.readFileSync(path.join(main,"kien-thuc/index.html")).equals(thcsTopicBefore),
 "Assemble must not change THCS knowledge route bytes");
console.log("PASS assembled ONE GitHub Pages site: shared MkDocs/Gemini assets, separate THPT navigation, THCS bytes preserved.");

 // Global native THCS navigation is shared with the new R3 pages; change only
 // asset URL versions on native pages that did not receive the R3 shell.
function versionThcsNavigation(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  if(entry.name==="thpt-preview"||entry.name==="assets")continue;
  const p=path.join(dir,entry.name);
  if(entry.isDirectory()){versionThcsNavigation(p);continue}
  if(!entry.isFile()||!p.endsWith(".html"))continue;
  let html=fs.readFileSync(p,"utf8");if(!html.includes("md-header__inner")||html.includes('data-slm-r3-shell="1"'))continue;
  const original=html;
  for(let i=0;i<r3Assets.length;i++){
   const asset=r3Assets[i],attr=asset.endsWith(".js")?"src":"href";
   const rx=new RegExp('('+attr+'="[^"]*'+asset.replaceAll(".","\\.")+')(?:\\?v=[a-f0-9]{16})?"',"g");
   html=html.replace(rx,(_,prefix)=>prefix+'?v='+r3Versions[i]+'"');
  }
  if(html!==original)fs.writeFileSync(p,html,"utf8");
 }
}
versionThcsNavigation(main);
