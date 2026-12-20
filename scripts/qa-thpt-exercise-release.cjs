"use strict";
// SLM exercise-bank release acceptance: product contracts, not historical
// chapter test fixtures. This file is the single QA entry point for #1150.
// Build/generate from the canonical bank, verify the assembled site, then
// exercise real learner controls. The previously verified product is evidence,
// never a reason to bypass a changed learner or protected boundary.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto");
const BASELINE="e22d149e3903632c2078b4e8849a712ad950d590"; // product acceptance 46686596605, 10/10 PASS
const BASE="e29ff0e16f18981d7453e12502196054c1ea8197"; // existing published Topic bank
const QA="scripts/qa-thpt-exercise-release.cjs";
const QA_PATHS=new Set([QA,".github/workflows/thpt-r4-preview-quality.yml","scripts/test-thpt-release-impact.cjs",".github/workflows/deploy.yml"]);
const EXISTING=new Set([".github/workflows/g-learning-brand-qa.yml",".github/workflows/math-lab-25-release-intake-qa.yml",".github/workflows/skill-assessment-pilot-qa.yml",".github/workflows/thpt-r4-preview-quality.yml",".github/workflows/thpt-shared-bank-topic-intake.yml",".github/workflows/thpt-topic01-source-locked-release-qa.yml","docs/assets/javascripts/thpt-g10-reviewed-selfcheck-v1.js","docs/assets/javascripts/thpt-g11-reviewed-selfcheck-v1.js","docs/assets/javascripts/thpt-g12-exp01-exp02-r01.js","docs/assets/javascripts/thpt-g12-golden-formative-modal-v1.js","docs/assets/javascripts/thpt-g12-yearend-r00.js","docs/assets/javascripts/thpt-golden-runtime-v1.js","docs/assets/javascripts/thpt-r4-preview.js","docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","hooks/topic_markdown_fixes.py","scripts/audit-thpt-shared-bank-live.py","scripts/build-thpt-shared-exercise-projection.py","scripts/test-thpt-golden-shared-runtime.cjs","scripts/test-thpt-release-impact.cjs","scripts/test-thpt-shared-bank-intake-browser.cjs","scripts/test-thpt-shared-bank-scoring.cjs"]);
// For a new public consumer, add its exact file here (not a wildcard). No
// learner-evidence, Firebase, private assessment or canonical data file is
// authorized here. The existing deploy workflow is allowed only to wire the
// exact same product gate; it cannot publish before verified PR QA.
const PRODUCT_PATHS=new Set(["docs/assets/javascripts/thpt-g11-supplement-p99-p109-r00.js",...[...EXISTING].filter(p=>p.startsWith("docs/assets/javascripts/")||p==="hooks/topic_markdown_fixes.py"||p==="scripts/build-thpt-shared-exercise-projection.py")]);
function acceptsPaths(files){
 const set=new Set(files);
 return set.size===files.length&&set.has(QA)&&[...EXISTING].every(p=>set.has(p))&&files.every(p=>EXISTING.has(p)||QA_PATHS.has(p)||PRODUCT_PATHS.has(p));
}
function proveScope(git,base,files){
 if(base!==BASE||!acceptsPaths(files))return false;
 try{
  git("merge-base","--is-ancestor",BASELINE,"HEAD");
  const delta=git("diff","--no-renames","--name-only",BASELINE,"HEAD").split("\n").filter(Boolean);
  return delta.includes(QA)&&delta.every(p=>QA_PATHS.has(p)||PRODUCT_PATHS.has(p));
 }catch{return false}
}
const read=p=>JSON.parse(fs.readFileSync(p,"utf8")),rows=b=>Object.values(b.placements).flat();
const slug=b=>"/"+b.source_route.replace(/^docs\//,"").replace(/\.md$/,"/");
const key="toan-thcs-practice-v1",seed=()=>({questions:{OLD:{attempted:5,correct:3}},tags:{OLD:{attempted:5,correct:3}},observed_signals:[]});
const root="prototypes/thpt/shared-items/exercise-bank";
const hasR5=()=>fs.existsSync(path.join(root,"items/sgk-six-chapters-r5.json"));
const isR5=b=>b?.chapter==="R5_EXP"||b?.chapter==="R5_YEAR";
const retiredR5Collection=c=>c==="SGK:G10:YEAR_END:SELF_CHECK"||/^SGK:G1[12]:SUPPLEMENT:/.test(c);
const runtime=fs.readFileSync.bind(fs);
const ordered=x=>[...x].sort();
function projections(dir){
 const names=fs.readdirSync(dir).filter(n=>/^(?:sgk-g1[012]-.*-candidate|cd(?:0[1-9]|1[0-9]|2[0-2])-adapter-candidate)\.json$/.test(n)).sort();
 const sgk=new Map(),topics=new Map();
 for(const name of names){
  const b=read(path.join(dir,name));assert.equal(b.schema,"slm-thpt-shared-exercise-projection-v1",name);
  if(name.startsWith("sgk-")){assert.equal(b.status,"SGK_CANDIDATE_NOT_PUBLIC");assert(!sgk.has(slug(b)));sgk.set(slug(b),b)}
  else topics.set(name.slice(0,4),b);
 }
 assert.equal(topics.size,22,"all previously released Topics");
 assert(sgk.size>=85,"must preserve the 85 verified SGK routes");
 assert([...sgk.values()].reduce((n,b)=>n+rows(b).length,0)>=1610,"must preserve 1610 verified placements");
 return {sgk,topics};
}
function canonical(){
 const records=new Map();
 for(const file of fs.readdirSync(path.join(root,"items")).filter(n=>n.endsWith(".json")).map(n=>path.join(root,"items",n)).concat(path.join(root,"written-references.json")))
  for(const q of read(file)){assert(!records.has(q.item_id),q.item_id);records.set(q.item_id,q)}
 const places=new Map();
 for(const name of fs.readdirSync(path.join(root,"placements")).filter(n=>n.endsWith(".json")))
  for(const p of read(path.join(root,"placements",name))){const k=p.collection+"\0"+p.item_id;assert(!places.has(k),k);places.set(k,p)}
 return {records,places};
}
function validateBank(b,canonical,where){
 const seen=new Set();
 for(const [collection,ps] of Object.entries(b.placements)){
  assert(ps.length||(isR5(b)&&collection.endsWith(":PRACTICE")&&b.groups[collection]?.length&&b.groups[collection].every(id=>b.written_records[id])),collection);
  const orders=b.source_route==="docs/thpt-preview/thu-vien/tu-luan-chuong-iv-b09-b11.md"&&collection==="SGK:G10:CHIV:WRITTEN"?[4,5,6,7]:null;
  if(orders)assert.equal(ps.length,orders.length,collection);
  for(const [i,p] of ps.entries()){
   assert.equal(p.collection,collection);assert.equal(p.order,orders?.[i]??i+1);assert(!seen.has(collection+"\0"+p.item_id),p.item_id);seen.add(collection+"\0"+p.item_id);
   const originalPlacement=canonical.places.get(collection+"\0"+p.item_id);
   const canonicalOrder=isR5(b)?b.groups[collection].indexOf(p.item_id)+1:p.order;
   assert(originalPlacement&&canonicalOrder>0&&originalPlacement.order===canonicalOrder,where+" canonical placement "+p.item_id);
   const q=b.items[p.item_id],original=canonical.records.get(p.item_id);
   assert(q&&original&&q.item_id===p.item_id,p.item_id);
   assert.equal(q.content_version,original.content_version,p.item_id);
   assert.equal(q.exercise_type,original.exercise_type,p.item_id);
   assert(q.stem&&q.worked_solution,p.item_id);
   if(q.exercise_type==="INTERACTIVE"){
    for(const f of ["stem","options","interaction","skill_ids","answer_key","worked_solution"])assert.deepEqual(q[f],original[f],where+" "+p.item_id+" "+f);
    assert(q.skill_ids.length&&q.options.length>=2,p.item_id);
   }else{assert.equal(q.auto_grade,false,p.item_id);assert(!q.interaction?.auto_grade,p.item_id)}
   if(collection.endsWith(":SELF_CHECK"))assert.equal(q.exercise_type,"INTERACTIVE",p.item_id);
  }
 }
 assert.deepEqual(ordered(Object.keys(b.items)),ordered([...new Set(rows(b).map(p=>p.item_id))]),where+" orphan records");
}
function engineRuntime(){
 const values=new Map(),location={pathname:""},window={},document={getElementById:id=>id==="slm-sgk-public-bank"&&state.bank?{textContent:JSON.stringify(state.bank),getAttribute:k=>isR5(state.bank)&&k==="data-slm-bank-profile"?"SIX_CHAPTERS_R5":null}:null},state={bank:null};
 const ctx=vm.createContext({window,location,document,localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},crypto:crypto.webcrypto,sgkActive:()=>!!state.bank,sgkRoute:null,bankTopic:"CD01"});
 for(const f of ["learner-evidence-v1.js","thpt-golden-runtime-v1.js"])vm.runInContext(runtime("docs/assets/javascripts/"+f,"utf8"),ctx);
 const gen=runtime("docs/assets/javascripts/thpt-topic01-release-tabs-v1.js","utf8").split("\n").filter(l=>l.startsWith("const bankSubmissionId="));
 assert.equal(gen.length,1,"use real UI submission ID generator");vm.runInContext(gen[0],ctx);
 return {ctx,values,location,state,g:window.THPT_GOLDEN_RUNTIME,w:window.RoadmapLearnerEvidence,id:()=>vm.runInContext("bankSubmissionId()",ctx)};
}
const wrong=q=>{const k=q.interaction.correct_option_ids,o=q.options.find(o=>!k.includes(o.id));return o?[o.id]:k.slice(0,1)};
function contract(dir){
 const inventory=projections(dir),source=canonical(),e=engineRuntime(),mixed=new Map(),covered=new Set();let attempts=0,placements=0,topicPlacements=0;
 for(const [isSgk,set] of [[true,inventory.sgk],[false,inventory.topics]])for(const [route,b] of set){
  validateBank(b,source,route);
  if(isR5(b)){
   const ids=Object.values(b.groups).flat(),written=b.written_records;
   assert.equal(new Set(ids).size,ids.length,route+" unique R5 slot");
   assert.equal(ids.length,Object.keys(b.items).length+Object.keys(written).length);
   assert.deepEqual(Object.keys(b.groups).sort(),Object.keys(b.placements).sort());
   for(const [g,group] of Object.entries(b.groups)){
    assert.deepEqual(group.filter(id=>b.items[id]),b.placements[g].map(p=>p.item_id));
    for(const [i,id] of group.entries())if(!b.items[id]){
     const q=written[id],c=source.records.get(id),p=source.places.get(g+"\0"+id);
     assert(q&&c&&p&&p.order===i+1&&q.content_version===c.content_version&&q.exercise_type==="WRITTEN"&&q.auto_grade===false&&q.stem&&q.worked_solution,id+" exact R5 Written slot");
     covered.add(g+"\0"+id);
    }
   }
  }
  for(const [id,q] of Object.entries(isR5(b)?{}:b.written_records||{})){const c=source.records.get(id),p=source.places.get(q.collection+"\0"+id);assert(c&&p&&p.order===q.order&&q.content_version===c.content_version&&q.exercise_type==="WRITTEN"&&q.auto_grade===false&&q.stem&&/rubric/i.test(q.worked_solution),id+" canonical mixed Written");assert(!b.items[id],id+" must not enter scorer");if(mixed.has(id))assert.deepEqual(mixed.get(id),q);else mixed.set(id,q)}
  if(isSgk){placements+=rows(b).length;for(const p of rows(b))covered.add(p.collection+"\0"+p.item_id);for(const q of Object.values(isR5(b)?{}:b.written_records||{}))covered.add(q.collection+"\0"+q.item_id)}else topicPlacements+=rows(b).length;
  e.values.clear();e.values.set(key,JSON.stringify(seed()));
  e.state.bank=isSgk?{...b,status:"SGK_PUBLIC_BANK"}:null;
  e.ctx.bankTopic=route.toUpperCase();
  for(const [collection,ps] of Object.entries(b.placements)){
   const mode=collection.endsWith(":SELF_CHECK")?"selfcheck":"practice";
   e.location.pathname=isSgk?route:"/thpt-preview/chuyen-de/"+route+"/"+(mode==="selfcheck"?"tu-kiem-tra":"luyen-tap")+"/";
   const c=isSgk?e.g.sgkRouteContract():null;
   if(isSgk){assert(c&&c.collections.includes(collection),route+" "+collection);e.ctx.sgkRoute=c;if(c.written)continue}
   const qs=ps.map(p=>b.items[p.item_id]).filter(q=>q.exercise_type==="INTERACTIVE");
   const submit=input=>isSgk?e.g.submitSgkChoices(input):e.g.submitTopicChoices(input);
   const run=(items,responses,expected,extra={})=>{
    const before=e.w.load(),input={mode,collection,items,responses,submissionId:e.id(),...extra};let result;try{result=submit(input)}catch(error){throw Error(route+" "+collection+" "+Object.keys(responses).join(",")+": "+error.message,{cause:error})}
    assert.equal(result.saved,true,route+" "+collection+" "+result.save_error);assert.equal(result.correct,expected);
    const after=e.w.load();
    for(const q of items){assert.equal(after.questions[q.item_id].attempted,(before.questions[q.item_id]?.attempted||0)+1,q.item_id);for(const skill of q.skill_ids)assert(after.tags[skill].attempted>(before.tags[skill]?.attempted||0),skill)}
    assert.equal(after.questions.OLD.correct,3);
    const raw=e.values.get(key);assert.equal(submit(input).duplicate,true);assert.equal(e.values.get(key),raw);
    attempts++;
   };
   if(mode==="selfcheck"){
    assert.equal(qs.length,ps.length);const responses=Object.fromEntries(qs.map(q=>[q.item_id,q.interaction.correct_option_ids]));
    const extra=isR5(b)?{completedWritten:b.groups[collection].filter(id=>b.written_records[id])}:isSgk&&c.grade===12&&c.supplement==="YEAR"?{completedWritten:read("docs/assets/data/thpt-g12-yearend-public-r00.json").items.filter(q=>q.role==="WRITTEN").map(q=>q.item_id)}:isSgk&&b.retained_written?{completedWritten:b.retained_written.map(q=>q.item_id)}:{};
    const old=e.values.get(key),partial={...responses};delete partial[qs[0].item_id];
    assert.throws(()=>submit({mode,collection,items:qs,submissionId:e.id(),responses:partial,...extra}));if(extra.completedWritten?.length)assert.throws(()=>submit({mode,collection,items:qs,submissionId:e.id(),responses}));
    assert.equal(e.values.get(key),old);
    run(qs,{...responses,[qs[0].item_id]:wrong(qs[0])},qs.length-1,extra);run(qs,responses,qs.length,extra);
    if(isSgk&&collection==="SGK:G12:CHV:SELF_CHECK"&&ps.some(p=>p.optional)){const required=ps.filter(p=>!p.optional).map(p=>b.items[p.item_id]);const optional=ps.find(p=>p.optional).item_id,before=e.w.load().questions[optional].attempted;run(required,Object.fromEntries(required.map(q=>[q.item_id,q.interaction.correct_option_ids])),required.length,extra);assert.equal(e.w.load().questions[optional].attempted,before,"optional skipped must not write");}
   }else for(const q of qs){run([q],{[q.item_id]:wrong(q)},0);run([q],{[q.item_id]:q.interaction.correct_option_ids},1,{assistance:{[q.item_id]:{hintsUsed:1,fullSolutionViewed:true}}})}
  }
 }
 e.state.bank=null;const protectedBefore=e.values.get(key);
 for(const p of ["/thpt-preview/sgk/chuong-i/readiness/","/thpt-preview/sgk/chuong-i/final-submit/","/thpt-preview/sgk/lop-12/on-tap-cuoi-nam/tram-on-tap/"]){e.location.pathname=p;assert.throws(()=>e.g.submitSgkChoices({mode:"practice",collection:"invalid",responses:{},submissionId:"thpt-protected-000001"}));assert.throws(()=>e.g.submitTopicChoices({mode:"practice",items:[],responses:{},submissionId:"thpt-protected-000001"}))}
 assert.equal(e.values.get(key),protectedBefore);
 assert.equal(topicPlacements,[...source.places.values()].filter(p=>p.collection.startsWith("TOPIC:")).length,"all Topic canonical placements");
 const expectedSgk=[...source.places.entries()].filter(([,p])=>p.collection.startsWith("SGK:")).map(([k])=>k);
 if(hasR5()){
  assert.equal(expectedSgk.length,1960+266,"existing plus exact R5 placements");
  assert.equal([...inventory.sgk.values()].filter(isR5).length,12);
  const retired=expectedSgk.filter(k=>retiredR5Collection(k.split("\0")[0]));
  assert(retired.length>0);
  for(const key of retired){assert(!covered.has(key),"old exercise collection still active");}
  expectedSgk.splice(0,expectedSgk.length,...expectedSgk.filter(k=>!retiredR5Collection(k.split("\0")[0])));
 }else{
  assert.equal(mixed.size,142,"all mixed Written records");
  assert.equal(expectedSgk.length,1960);
 }
assert.deepEqual(ordered(covered),ordered(expectedSgk),"all SGK placements from canonical");
 console.log("PASS PRODUCT CONTRACT",JSON.stringify({sgkRoutes:inventory.sgk.size,sgkPlacements:placements+mixed.size,mixedWritten:mixed.size,topicPlacements,submissions:attempts}));
}
function payload(html,id){
 const matches=[...html.matchAll(new RegExp('<script type="application/json" id="'+id+'"(?: data-slm-bank-profile="SIX_CHAPTERS_R5")?>([\\s\\S]*?)</script>','g'))];
 assert.equal(matches.length,1,id);return JSON.parse(matches[0][1]);
}
function assemble(dir,site){
 const inv=projections(dir),expected=new Set();
 for(const [route,b] of inv.sgk){const f=path.join(site,route,"index.html"),html=runtime(f,"utf8");assert.deepEqual(payload(html,"slm-sgk-public-bank"),{...b,status:"SGK_PUBLIC_BANK"},route);expected.add(path.resolve(f));
  const assets=["thpt-golden-runtime-v1.js","thpt-topic01-release-tabs-v1.js"];
  if(isR5(b)){assert(html.includes('data-slm-bank-profile="SIX_CHAPTERS_R5"'),route)}
  else if(b.grade===11&&b.chapter.startsWith("SUPPLEMENT_"))assets.push("thpt-g11-supplement-p99-p109-r00.js");else if(b.chapter==="SUPPLEMENT_EXP")assets.push("thpt-g12-exp01-exp02-r01.js");else if(b.chapter==="SUPPLEMENT_YEAR")assets.push("thpt-g12-yearend-r00.js");else{assets.push("thpt-r4-preview.js","thpt-g10-reviewed-selfcheck-v1.js","thpt-g11-reviewed-selfcheck-v1.js");if(b.grade===12&&route.endsWith("/luyen-tap/"))assets.push("thpt-g12-golden-formative-modal-v1.js")}
  for(const a of assets){const relative="assets/javascripts/"+a,hash=crypto.createHash("sha256").update(fs.readFileSync(path.join(site,relative))).digest("hex").slice(0,16);assert.equal(html.split(relative+"?v="+hash+'"').length-1,1,route+" "+relative)}
  if(b.chapter.startsWith("SUPPLEMENT_")&&family(b).endsWith(":PRACTICE")){const relative="assets/stylesheets/"+(b.grade===11?"thpt-g11-supplement-p99-p109-r00.css":"thpt-g12-exp01-exp02-r01.css"),hash=crypto.createHash("sha256").update(fs.readFileSync(path.join(site,relative))).digest("hex").slice(0,16);assert.equal(html.split(relative+"?v="+hash+'"').length-1,1,route+" "+relative)}
  if(isR5(b)){
   // R5 mounts the native grouped SGK renderer; verify its actual
   // versioned shell on all twelve pages instead of an old G12 adapter.
   for(const relative of ["assets/stylesheets/thpt-r3-catalog-v1.css","assets/javascripts/thpt-r3-catalog-v1.js"]){
    const hash=crypto.createHash("sha256").update(fs.readFileSync(path.join(site,relative))).digest("hex").slice(0,16);
    assert.equal(html.split(relative+"?v="+hash+'"').length-1,1,route+" "+relative);
   }
  }else if(b.grade===12&&family(b)==="G12:PRACTICE"){const relative="assets/stylesheets/thpt-g12-golden-formative-modal-v1.css",hash=crypto.createHash("sha256").update(fs.readFileSync(path.join(site,relative))).digest("hex").slice(0,16);assert.equal(html.split(relative+"?v="+hash+'"').length-1,1,route+" "+relative)}
 }

 // READY lower-grade routes must match the exact canonical projection too.
 const lower=JSON.parse(require("node:child_process").execFileSync("python3",["-c",`import importlib.util,json
spec=importlib.util.spec_from_file_location("slm_bank_projection","scripts/build-thpt-shared-exercise-projection.py")
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
print(json.dumps({str(p["grade"])+":"+p["roman"]:m.build_thcs_sgk(p["grade"],p["roman"])[1] for p in m.thcs_sgk_ready_profiles()},ensure_ascii=False))`],{encoding:"utf8",maxBuffer:64*1024*1024}));
 for(const [profile,banks] of Object.entries(lower))for(const [part,b] of Object.entries(banks)){
  const route="hoc-theo-lop/lop-"+b.grade+"/chuong-"+b.chapter.slice(2).toLowerCase()+"/"+part;
  assert.equal(b.source_route,"docs/"+route+".md","THCS SGK route");
  const f=path.join(site,route,"index.html");assert.deepEqual(payload(runtime(f,"utf8"),"slm-sgk-public-bank"),b,route);expected.add(path.resolve(f));
 }
 const walk=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);if(f.isDirectory())walk(p);else if(f.isFile()&&f.name.endsWith(".html")&&runtime(p,"utf8").includes('id="slm-sgk-public-bank"'))assert(expected.has(path.resolve(p)),"unexpected public bank "+p)}};
 walk(site);
 for(const [cd,b] of inv.topics)for(const part of ["kien-thuc","luyen-tap","tu-kiem-tra"]){const f=path.join(site,"thpt-preview/chuyen-de",cd,part,"index.html"),html=runtime(f,"utf8");assert.deepEqual(payload(html,cd==="cd01"?"slm-cd01-public-bank":"slm-topic-public-bank"),b,cd+" "+part)}
 console.log("PASS ASSEMBLED PRODUCT: "+expected.size+" SGK routes, all 66 Topic routes, exact projection/cache/no extra public SGK bank");
}
const special=new Set(["THPT-G12-B13-L1-01","THPT-G12-B17-L1-01","THPT-G12-B11-C04","THPT-G12-B11-A04"]);
function family(b){
 const route=slug(b);if(b.chapter.startsWith("SUPPLEMENT_"))return "G"+b.grade+":"+b.chapter+(route.includes("tu-kiem-tra")?":END":":PRACTICE");
 if(route.includes("tu-kiem-tra"))return "G"+b.grade+":END";
 if(route.includes("thu-vien"))return "WRITTEN";
 if(route.endsWith("/luyen-tap/"))return "G"+b.grade+":PRACTICE";
 return "G"+b.grade+":FIRST_TRY";
}
function selectedRoutes(current,previous){
 const result=new Map(),families=new Set();
 for(const [route,b] of current){
  const prior=previous.get(route),affected=!prior||JSON.stringify(prior)!==JSON.stringify(b),known=rows(b).some(p=>special.has(p.item_id)),kind=family(b);
  if(affected||known||!families.has(kind)){result.set(route,{b,affected,known});families.add(kind)}
 }
 for(const route of previous.keys())assert(current.has(route),"previously released route removed "+route);
 return result;
}
// Full regression uses actual canonical routes, not historic batch fixtures.
// Coverage is split by grade/viewport without changing the source contract.
function currentRoutes(current,previous,grade=null){
 assert(grade===null||[10,11,12].includes(grade),"Invalid current QA grade");
 for(const route of previous.keys())assert(current.has(route),"previously released route removed "+route);
 const selected=new Map([...current].filter(([,b])=>grade===null||b.grade===grade).map(([route,b])=>[route,{b,affected:false,known:rows(b).some(p=>special.has(p.item_id))}]));
 assert(selected.size>0,"Empty current product scope");
 return selected;
}
function practiceGroups(ps,grade){
 const groups=new Map();
 for(const p of ps){const g=p.collection.replace(/:APPLICATION$/,":PRACTICE")+(grade===12&&p.optional?":OPTIONAL":"");if(!groups.has(g))groups.set(g,[]);groups.get(g).push(p)}
 for(const items of groups.values())items.sort((a,b)=>Number(a.collection.endsWith(":APPLICATION"))-Number(b.collection.endsWith(":APPLICATION"))||a.order-b.order);
 return groups;
}
function currentCases(items,width,allPhone=false){
 assert(items.length>0,"Empty canonical UI group");
 assert([390,820,1440].includes(width),"Unsupported current QA width");
 return width===390&&allPhone?items:items.filter((p,i)=>i===0||special.has(p.item_id));
}
function currentCoverageSelfTest(){
 const p=(item_id,collection,order,optional=false)=>({item_id,collection,order,optional});
 const make=(grade,chapter,source_route,ps)=>({grade,chapter,source_route,placements:Object.fromEntries([...new Set(ps.map(x=>x.collection))].map(c=>[c,ps.filter(x=>x.collection===c)]))});
 const core="SGK:G11:CHI:B01:CORE",practice="SGK:G11:CHI:B01:PRACTICE",application="SGK:G11:CHI:B01:APPLICATION";
 const ps=[p("a",core,1),p("b",core,2),p("c",practice,1),p("d",application,1)];
 const m=new Map([["/a/",make(11,"CHI","docs/thpt-preview/sgk/lop-11/chuong-i/luyen-tap.md",ps)],["/b/",make(12,"CHI","docs/thpt-preview/sgk/lop-12/chuong-i/tu-kiem-tra-chuong.md",[p("e","SGK:G12:CHI:SELF_CHECK",1)])]]);
 assert.equal(currentRoutes(m,m).size,2);assert.equal(currentRoutes(m,m,11).size,1);
 assert.throws(()=>currentRoutes(m,m,9));assert.throws(()=>currentRoutes(new Map(),m));assert.throws(()=>currentRoutes(m,m,10));
 assert.deepEqual([...practiceGroups(ps,11).values()].map(x=>x.map(q=>q.item_id)),[["a","b"],["c","d"]]);
 assert.deepEqual(currentCases(ps,390,true),ps);assert.deepEqual(currentCases(ps,820,true),[ps[0]]);assert.deepEqual(currentCases(ps,390,false),[ps[0]]);
 assert.throws(()=>currentCases([],390));assert.throws(()=>currentCases(ps,320));
 console.log("PASS current product coverage: all canonical routes, G11 all phone practice items, each role, missing route and invalid scope rejected");
}
async function browser(dir,baselineDir,engine,parity=false){
 const full=parity==="current-full",grade=full&&process.env.SLM_CURRENT_GRADE?Number(process.env.SLM_CURRENT_GRADE):null;
 if(full)parity=false;
 const {sgk,topics}=projections(dir),previous=projections(baselineDir).sgk,supplement=parity==="supplement",selected=full?currentRoutes(sgk,previous,grade):parity?new Map([...sgk].filter(([,b])=>supplement?family(b).includes("SUPPLEMENT")&&family(b).endsWith(":PRACTICE"):family(b)==="G12:PRACTICE").map(([route,b])=>[route,{b,affected:false,known:false}])):selectedRoutes(sgk,previous),base="http://127.0.0.1:8765",pw=require("playwright"),browser=await pw[engine].launch({headless:true});
 if(parity&&parity!=="r05")assert.equal(selected.size,supplement?4:6,supplement?"all four G11/G12 supplement practice routes":"all six G12 chapter practice routes");
 const selector=id=>'[data-thpt-canonical-item="'+id+'"]';
 const visited=new Set(),practiceVisits=new Set();
 const widths=full&&process.env.SLM_CURRENT_WIDTH?[Number(process.env.SLM_CURRENT_WIDTH)]:[390,820,1440];
 assert(widths.every(w=>[390,820,1440].includes(w)),"Invalid QA viewport");
 if(full)console.log("CURRENT_PRODUCT_PLAN "+JSON.stringify({grade:grade??"ALL",routes:selected.size,widths}));
 try{for(const width of parity==="r05"?(engine==="chromium"?[820,390]:[820,1440]):widths){
  let ctx,page,expectedStorage;const errors=[];
  const newPage=async()=>{page=await ctx.newPage();page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error"&&/HOLD|GOLDEN_RUNTIME|G12 EXP RELEASE|G12 YEAR_END RELEASE/.test(m.text()))errors.push(m.text())})};
  const newContext=async storageState=>{
   ctx=await browser.newContext({viewport:{width,height:900},...(storageState?{storageState}:{})});
   await ctx.route("**/*",r=>{const u=new URL(r.request().url());if(u.origin===base)return r.continue();const pre="/npm/mathjax@3/es5/";if(u.origin==="https://cdn.jsdelivr.net"&&u.pathname.startsWith(pre)){const f=path.resolve("node_modules/mathjax/es5",u.pathname.slice(pre.length));if(f.startsWith(path.resolve("node_modules/mathjax/es5")+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({path:f})}return r.abort()});
   await newPage();
  };
  await newContext();
  const raw=()=>page.evaluate(k=>localStorage.getItem(k),key);
  // Wait for both existing local taxonomy loads before rapid QA navigation; keep page errors fatal.
  const settleObserver=async()=>{const state=await page.evaluate(async()=>{const observer=window.RoadmapTaxonomyV2Observer;if(!observer)return null;await observer.ready;const d=observer.debugSnapshot();return {ready:d.policy_ready,error:d.policy_error,extension:!!d.ct09_p1c2_extension,extensionError:d.ct09_p1c2_extension_error}});if(state)assert.deepEqual(state,{ready:true,error:null,extension:true,extensionError:null},"local taxonomy assets must load: "+page.url())};
  // WebKit hit an internal navigation error after many MathJax/D6 journeys
  // on 95b3a2c. Bound the browser document/context lifetime, not the test
  // coverage. Preserve exact learner storage and fatal page errors across
  // boundaries; no ignored navigation failure, retry, or skipped assertion.
  const recycleWebKit=async()=>{
   if(engine!=="webkit")return;
   await settleObserver();assert.deepEqual(errors,[],page.url());
   expectedStorage=await raw();assert(expectedStorage!==null,"lost learner evidence before context recycle");
   const snapshot=await ctx.storageState();
   await ctx.close();await newContext(snapshot);
  };
  const go=async url=>{
   if(page.url().startsWith(base+"/")){
    await settleObserver();assert.deepEqual(errors,[],page.url());
    if(engine==="webkit"){expectedStorage=await raw();await page.close();await newPage()}
   }
   const response=await page.goto(base+url,{waitUntil:"domcontentloaded"});assert(response?.ok(),url);
   await page.waitForFunction(()=>!!window.THPT_GOLDEN_RUNTIME&&!!window.RoadmapLearnerEvidence);await settleObserver();
   if(expectedStorage!==undefined){assert.equal(await raw(),expectedStorage,"learner evidence across WebKit page/context boundary");expectedStorage=undefined}
   await page.evaluate(({k,data})=>{if(localStorage.getItem(k)===null)localStorage.setItem(k,JSON.stringify(data))},{k:key,data:seed()})
  };
  const visible=async(card,id)=>{
   await card.waitFor({state:"visible"});
   await card.evaluate(n=>n.dataset.productQa="active");
   try{await page.waitForFunction(()=>{const n=document.querySelector('[data-product-qa="active"]');return n&&[...n.querySelectorAll(".ai-math-inline,.ai-math-display,.arithmatex")].filter(e=>e.getClientRects().length&&!e.closest("details:not([open]),[hidden]")).every(e=>e.querySelector("mjx-container")||e.closest("mjx-container"))},null,{timeout:20000});
    await card.locator("img").evaluateAll(ns=>Promise.all(ns.filter(n=>n.getClientRects().length).map(n=>n.decode())));
    const bad=await card.evaluate(n=>{const issues=[];if(n.scrollWidth>n.clientWidth+3)issues.push("card overflow "+n.scrollWidth+"/"+n.clientWidth);if(document.documentElement.scrollWidth>innerWidth+3)issues.push("page overflow");if(n.querySelector("mjx-merror,mjx-container mjx-container"))issues.push("MathJax error");for(const e of n.querySelectorAll("[data-sgk-math-scroll]"))if(e.clientWidth&&e.scrollWidth>e.clientWidth+3){const old=e.scrollLeft;e.scrollLeft=e.scrollWidth;const moved=e.scrollLeft;e.scrollLeft=old;if(!["auto","scroll"].includes(getComputedStyle(e).overflowX)||e.tabIndex!==0||moved<=0)issues.push("wide formula inaccessible");}return issues});
    assert.deepEqual(bad,[],id+" "+width);
   }finally{await card.evaluate(n=>delete n.dataset.productQa)}
  };
  const verify=async(card,q)=>{await card.waitFor({state:"visible"});assert.equal(await card.getAttribute("data-cd01-bank-version"),q.content_version,q.item_id);assert.deepEqual(await card.locator("input").evaluateAll(ns=>ns.map(n=>n.value)),q.options.map(o=>o.id),q.item_id);assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);await visible(card,q.item_id)};
  const choose=async(card,ids)=>{for(const id of ids){const input=card.locator('input[value="'+id+'"]');if(!await input.isChecked()){const label=card.locator('label').filter({has:card.page().locator('input[value="'+id+'"]')});assert.equal(await label.count(),1,id+" learner choice label");await label.click();}assert(await input.isChecked(),id+" choice did not select");}};
  const receipt=async(before,expected)=>{const a=JSON.parse(before),b=JSON.parse(await raw()),added=Object.keys(b.thpt_submission_receipts).filter(id=>!a.thpt_submission_receipts?.[id]);assert.equal(added.length,1);assert.deepEqual(b.thpt_submission_receipts[added[0]].items,expected);assert.equal(b.questions.OLD.correct,3)};
  const style=async(dialog)=>dialog.evaluate(n=>{const get=(sel,props)=>{const e=n.querySelector(sel);if(!e)throw Error("Missing Golden control "+sel);const s=getComputedStyle(e);return props.map(p=>s[p])};return {dialog:[Math.round(n.getBoundingClientRect().width),getComputedStyle(n).fontSize],body:get(".thpt-r4-modal-main",["padding","fontSize"]),nav:get(".thpt-r4-modal-question-nav button",["fontSize","padding","height","borderRadius"]),choices:get(".thpt-r4-formative-choice-group label",["fontSize","padding","lineHeight"]),submit:get(".thpt-r4-formative-submit",["fontSize","padding","minWidth","borderRadius"]),disclosure:get(".thpt-r4-formative-actions summary",["fontSize","padding","borderRadius"])}});
  const geometry=async(dialog)=>dialog.evaluate(n=>{const nav=n.querySelector(".thpt-r4-modal-question-nav,.g11-supp-deck-jump,.g12-xp-jump"),button=nav?.querySelector("button");if(!button)throw Error("Missing numbered navigation");const s=getComputedStyle(n),ns=getComputedStyle(nav),bs=getComputedStyle(button);return {width:Math.round(n.getBoundingClientRect().width),maxHeight:s.maxHeight,radius:s.borderRadius,navGap:ns.gap,wrap:ns.flexWrap,minHeight:bs.minHeight,buttonRadius:bs.borderRadius}});
  const supplementGeometry=async(dlg,reference,route)=>{await dlg.waitFor({state:"visible"});assert.equal(await dlg.getAttribute("data-sgk-supplement-golden"),"",route);assert.deepEqual(await geometry(dlg),reference,"same Golden window and numbered navigation "+route+" "+width)};
  const doPractice=async(card,q)=>{
   await verify(card,q);const button=card.locator(".thpt-r4-formative-submit"),feedback=card.locator(".cd01-submit-row [role=status]"),before=await raw();await button.click();assert.equal(await raw(),before);
   await choose(card,wrong(q));await button.click();assert.equal(await feedback.innerText(),"Sai.",q.item_id);
   await button.click();assert.equal(await card.locator("input:checked").count(),0);
   const old=await raw();await choose(card,q.interaction.correct_option_ids);await button.click();assert.equal(await feedback.innerText(),"Đúng!",q.item_id);
   await receipt(old,[{id:q.item_id,version:q.content_version,correct:true,assisted:false,selected:ordered(q.interaction.correct_option_ids)}]);assert.equal(await card.locator("[data-cd01-bank-review]").count(),0);
   const saved=await raw();await card.locator('details[data-cd01-disclosure="solution"] summary').click();const reveal=card.locator("[data-cd01-bank-review]");await reveal.waitFor({state:"visible"});assert((await reveal.innerText()).includes("Lời giải:"));if(q.check_again)assert((await reveal.innerText()).includes("Kiểm lại:"));await visible(card,q.item_id+" solution");assert.equal(await raw(),saved);return reveal;
  };
  const doWritten=async(card,q)=>{await card.waitFor({state:"visible"});assert.equal(await card.locator("input,.thpt-r4-formative-submit").count(),0);const before=await raw();await card.locator('details[data-cd01-disclosure="solution"] summary').click();const reveal=card.locator("[data-cd01-bank-review]");await reveal.waitFor({state:"visible"});assert(/rubric/i.test(await reveal.innerText()),q.item_id);await visible(card,q.item_id);assert.equal(await raw(),before)};
  const sgkReady=async(route,b)=>{await go(route);await page.locator('[data-sgk-bank-ready="1"]').waitFor({state:"attached"});assert.deepEqual(await page.locator("#slm-sgk-public-bank").evaluate(n=>JSON.parse(n.textContent)),{...b,status:"SGK_PUBLIC_BANK"})};
  const end=async(route,b,topic=false)=>{
   if(topic)await go(route);else await sgkReady(route,b);
   const ps=topic?b.placements["TOPIC:"+route.split("/")[3].toUpperCase()+":SELF_CHECK"]:rows(b);
   const year=b.grade===12&&b.chapter==="SUPPLEMENT_YEAR",xp=b.grade===12&&b.chapter==="SUPPLEMENT_EXP";
   const shell=page.locator(topic?'[data-cd01-bank-active="selfcheck"]':year?"[data-g12-ye-selfcheck]":xp?"[data-g12-xp-selfcheck]":'[data-sgk-bank-active="selfcheck"]');
   await shell.waitFor({state:"visible"});assert.equal(await page.locator("[data-floating-ai]").count(),0,"AI Tutor must not be on self-check");const nav=shell.locator(".g10sc-jump-button,button[class*='-quiz-jump'],.g12-xp-jump-button"),final=shell.getByRole("button",{name:/^(?:Final Submit — )?Nộp bài$/});
   const chi=!!b.retained_written,optional=b.grade===12&&b.chapter==="CHV"?ps.find(p=>p.optional):null,skipOptional=!!optional&&width!==820;
   const ids=year?read("docs/assets/data/thpt-g12-yearend-public-r00.json").items.map(q=>q.item_id):(optional?[...ps].sort((a,b)=>Number(!!a.optional)-Number(!!b.optional)):ps).map(p=>p.item_id).concat((b.retained_written||[]).map(q=>q.item_id));
   assert.equal(await nav.count(),ids.length,route);const before=await raw();await final.click();assert.equal(await raw(),before);
   const expected=[];
   for(const p of ps){if(p.item_id===optional?.item_id&&skipOptional)continue;const q=b.items[p.item_id];await nav.nth(ids.indexOf(p.item_id)).click();const card=shell.locator(selector(p.item_id));await verify(card,q);assert.equal(await card.locator("details,[data-cd01-bank-review]").count(),0);const correct=p!==ps[0],answer=correct?q.interaction.correct_option_ids:wrong(q);await choose(card,answer);expected.push({id:q.item_id,version:q.content_version,correct,assisted:false,selected:ordered(answer)});assert.equal(await raw(),before)}
   if(year||chi){await final.click();assert.equal(await raw(),before);for(const id of (chi?b.retained_written.map(q=>q.item_id):ids.filter(id=>id.includes("-W")))){await nav.nth(ids.indexOf(id)).click();const card=shell.locator(chi?selector(id):'[data-g12-ye-item="'+id+'"]');assert.equal(await card.locator("[data-cd01-bank-review],.g12-ye-reveal").count(),0);await card.locator("textarea").fill("Tự giải để đối chiếu.");assert.equal(await raw(),before)}}
   await final.click();await shell.locator("[data-cd01-bank-review]").first().waitFor({state:year?"attached":"visible",timeout:3000}).catch(async()=>{await nav.nth(ids.indexOf(ps[0].item_id)).click();await shell.locator("[data-cd01-bank-review]").waitFor({state:"visible"})});await receipt(before,expected);
   const post=full&&width===390?ps:[ps[0],ps.at(-1)],submitted=await raw();
   for(const p of post){await nav.nth(ids.indexOf(p.item_id)).click();await visible(shell.locator(selector(p.item_id)),p.item_id+" submitted");assert.equal(await shell.locator("[data-cd01-bank-review]").count(),1)}
   if(full){assert.equal(await raw(),submitted,"review navigation must not write evidence");assert.equal(await page.locator("[data-floating-ai]").count(),0,"AI Tutor must not appear after Final Submit");}
   if(chi){const saved=await raw();for(const q of b.retained_written){await nav.nth(ids.indexOf(q.item_id)).click();const card=shell.locator(selector(q.item_id));assert(await card.locator("textarea").isDisabled());assert((await card.locator("[data-cd01-bank-review]").innerText()).includes("Tiêu chí tự đối chiếu"));assert.equal(await card.locator("[data-cd01-bank-review]").getAttribute("data-sgk-written-version"),q.content_version);await visible(card,q.item_id+" retained Written");assert.equal(await raw(),saved)}}
   if(optional){const saved=await raw();await nav.nth(ids.indexOf(optional.item_id)).click();assert.equal(await shell.locator("[data-cd01-bank-review]").count(),1);if(skipOptional)assert((await shell.innerText()).includes("không tính điểm"));assert.equal(await raw(),saved)}
   if(year){const saved=await raw();for(const id of ids.filter(id=>id.includes("-W"))){await nav.nth(ids.indexOf(id)).click();const card=shell.locator('[data-g12-ye-item="'+id+'"]');assert(await card.locator("textarea").isDisabled());await card.getByRole("heading",{name:"Tiêu chí tự đối chiếu /5",exact:true}).waitFor({state:"visible"});assert.equal(await card.locator(".g12-ye-reveal").getAttribute("data-sgk-written-version"),b.written_records[id].content_version);await visible(card,id+" END Written");assert.equal(await raw(),saved)}console.log(new Date().toISOString()+" PASS YEAR END retained Written "+engine+" "+width)}
  };
  if(parity==="r05"){
   // Actual changed source templates, not a second geometry audit. Every
   // altered route must initialize; representative real controls exercise
   // each changed source format, including exact visual/D6 dependencies.
   const changed=require("node:child_process").execFileSync("git",["diff","--name-only","7a6053d84ce1a4fc2376629d2360bcbff8d75906","HEAD"],{encoding:"utf8"}).trim().split("\n").filter(p=>p.startsWith("docs/thpt-preview/")&&p.endsWith(".md"));
   const routeOf=p=>"/"+p.replace(/^docs\//,"").replace(/\.md$/,"/");
   if(width===820&&engine==="chromium"&&process.env.SLM_R05_REUSE_ROUTES!=="1"){
    for(const src of changed){
     const route=routeOf(src),b=sgk.get(route),m=route.match(/\/chuyen-de\/(cd\d+)\/([^/]+)\//);
     if(b){
      await sgkReady(route,b);
      if(route.includes("/thu-vien/"))for(const p of rows(b))assert.equal(await page.locator(selector(p.item_id)).count(),1,route+" "+p.item_id);
      else for(const p of rows(b))assert.equal(await page.locator('[data-sgk-first-try="'+p.item_id+'"]').count(),1,route+" "+p.item_id);
     }else if(m){
      const [,cd,part]=m,b=topics.get(cd);assert(b,route);await go(route);
      const mode=part==="kien-thuc"?"KNOWLEDGE_FIRST_TRY":part==="luyen-tap"?"PRACTICE":"SELF_CHECK",ps=b.placements["TOPIC:"+cd.toUpperCase()+":"+mode];
      if(mode==="KNOWLEDGE_FIRST_TRY"){
       await page.locator('[data-cd01-first-try]').first().waitFor({state:"attached"});
       for(const p of ps)assert.equal(await page.locator('[data-cd01-first-try="'+p.outcome_id+'"]'+selector(p.item_id)).count(),1,route+" "+p.item_id);
      }else if(mode==="PRACTICE"){
       await page.locator("[data-slm-practice-tile] button").first().waitFor({state:"visible"});
       assert.equal(await page.locator("[data-slm-practice-tile]").count(),new Set(ps.map(p=>p.group_id)).size,route+" groups");
      }else{
       const shell=page.locator('[data-cd01-bank-active="selfcheck"]');await shell.waitFor({state:"visible"});
       assert.equal(await shell.locator(".g10sc-jump-button").count(),ps.length,route);
      }
     }else{
      assert(route.endsWith("/sgk/core/ham-so-bac-hai/"),route);
      await go(route);const links=await page.locator("a[data-thpt-canonical-item]").evaluateAll(ns=>ns.map(n=>[n.dataset.thptCanonicalItem,n.href]));
      assert.equal(links.length,12);const bank=sgk.get("/thpt-preview/sgk/chuong-vi/luyen-tap/");
      for(const [id,href] of links){assert(bank.items[id],id);assert.equal(new URL(href).searchParams.get("item"),id);assert(new URL(href).pathname.endsWith("/sgk/chuong-vi/luyen-tap/"))}
     }
     assert.deepEqual(errors,[],route);console.log("PASS R05 route "+route);
    }
   }
   const topic=topics.get("cd01"),tp=topic.placements["TOPIC:CD01:PRACTICE"].find(p=>topic.items[p.item_id].exercise_type==="INTERACTIVE");
   await go("/thpt-preview/chuyen-de/cd01/luyen-tap/?item="+encodeURIComponent(tp.item_id));await doPractice(page.locator('dialog[open] '+selector(tp.item_id)),topic.items[tp.item_id]);
   await end("/thpt-preview/chuyen-de/cd01/tu-kiem-tra/",topic,true);
   await end("/thpt-preview/chuyen-de/cd22/tu-kiem-tra/",topics.get("cd22"),true);
   const t10=topics.get("cd10"),k=t10.placements["TOPIC:CD10:KNOWLEDGE_FIRST_TRY"].find(p=>p.item_id==="THPT-TOP10-KFT18");
   await go("/thpt-preview/chuyen-de/cd10/kien-thuc/?outcome="+k.outcome_id);
   const figure=page.locator('img[src$="THPT_TOPIC10_ASYMPTOTE_READING_R01.svg"]');await figure.waitFor({state:"visible"});await figure.evaluate(n=>n.decode());
   const review=await doPractice(page.locator(selector(k.item_id)),t10.items[k.item_id]);
   const d6=review.locator("[data-cd01-d6-target]").first(),target=await d6.getAttribute("data-cd01-d6-target");assert.equal(target,k.candidate_use.related_practice_item_ids[0]);await d6.click();await page.locator("dialog[open] "+selector(target)).waitFor({state:"visible"});
   const radar=topics.get("cd18").items["THPT-TOP18-W07"];await go("/thpt-preview/chuyen-de/cd18/luyen-tap/?item="+radar.item_id);
   const radarCard=page.locator("dialog[open] "+selector(radar.item_id));await doWritten(radarCard,radar);
   const radarFig=radarCard.locator('img[src$="FIG-TOP18-RADAR-TRAJECTORY-OXYZ-R00.svg"]');await radarFig.waitFor({state:"visible"});await radarFig.evaluate(n=>n.decode());
   for(const route of ["/thpt-preview/sgk/chuong-i/bai-1/","/thpt-preview/sgk/chuong-iii/bai-5/","/thpt-preview/sgk/chuong-v/bai-12/","/thpt-preview/sgk/chuong-vii/bai-22/","/thpt-preview/sgk/chuong-ix/bai-26/","/thpt-preview/sgk/lop-11/chuong-i/bai-1/","/thpt-preview/sgk/lop-11/chuong-i/bai-2/","/thpt-preview/sgk/lop-12/chuong-vi/bai-18/"]){
    const b=sgk.get(route);await sgkReady(route,b);const p=rows(b).find(x=>x.first_try_binding!=="ADDITIVE"),card=page.locator(selector(p.item_id));
    if(!await card.isVisible()){const targets=await card.evaluate(n=>{const out=[];for(let block=n.closest(".tabbed-block");block;block=block.parentElement?.closest(".tabbed-block")){const set=block.parentElement.parentElement,i=[...block.parentElement.children].indexOf(block);out.unshift(set.querySelector(":scope > .tabbed-labels").children[i].htmlFor)}return out});for(const id of targets)await page.locator('label[for="'+id+'"]').click()}
    await doPractice(card,b.items[p.item_id]);
    if(route.includes("/chuong-vii/bai-22/"))for(const f of ["THPT_G10_CHVII_ELLIPSE_TRANSFER_D5_R00.svg","THPT_G10_CHVII_HYPERBOLA_TRANSFER_D5_R00.svg"])assert.equal(await page.locator('img[src$="'+f+'"]').count(),1);
   }
   for(const route of ["/thpt-preview/thu-vien/tu-luan-chuong-i/","/thpt-preview/thu-vien/tu-luan-chuong-vii/","/thpt-preview/thu-vien/tu-luan-g11-chuong-iv/"]){
    const b=sgk.get(route);await sgkReady(route,b);const p=rows(b)[0];await doWritten(page.locator(selector(p.item_id)),b.items[p.item_id]);
   }
   await go("/thpt-preview/sgk/core/ham-so-bac-hai/");const alias=page.locator('a[data-thpt-canonical-item="THPT-CORE-QF01"]');await alias.click();const b16=sgk.get("/thpt-preview/sgk/chuong-vi/luyen-tap/");await doPractice(page.locator("dialog[open] "+selector("THPT-CORE-QF01")),b16.items["THPT-CORE-QF01"]);
   assert.deepEqual(errors,[]);await ctx.close();console.log("PASS R05 real learner controls "+engine+" "+width);continue;
  }
  // Known-good published Topic controls serve as a real reference, not a
  // separate historical suite. Sample shared formative and whole-submit.
  await go("/thpt-preview/chuyen-de/cd10/luyen-tap/?item=THPT-G12-CHI-B01-C01");const goldenDialog=page.locator("dialog[open]");await goldenDialog.waitFor({state:"visible"});const goldenStyle=await style(goldenDialog),goldenGeometry=await geometry(goldenDialog);
  const topic=topics.get("cd01"),tp=topic.placements["TOPIC:CD01:PRACTICE"].find(p=>topic.items[p.item_id].exercise_type==="INTERACTIVE");
  await go("/thpt-preview/chuyen-de/cd01/luyen-tap/?item="+encodeURIComponent(tp.item_id));await doPractice(page.locator('dialog[open] '+selector(tp.item_id)),topic.items[tp.item_id]);
  await end("/thpt-preview/chuyen-de/cd01/tu-kiem-tra/",topic,true);
  // Run the changed YEAR renderer first, including the 16 retained Written records.
  for(const [route,{b,affected,known}] of [...selected].sort((a,b)=>Number(b[1].b.chapter==="SUPPLEMENT_YEAR")-Number(a[1].b.chapter==="SUPPLEMENT_YEAR"))){
   await recycleWebKit();
   const kind=family(b),ps=rows(b),representatives=full?currentCases(ps,width):affected&&width===820?ps:ps.filter((p,i)=>i===0||special.has(p.item_id));
   if(kind.endsWith(":END")){await end(route,b);assert.deepEqual(errors,[],route);visited.add(width+" "+route);console.log(new Date().toISOString()+" PASS PRODUCT UI "+engine+" "+width+" "+route);continue}
   if(b.grade===11&&kind.includes("SUPPLEMENT")){
    await sgkReady(route,b);
    for(const [collection,group] of Object.entries(b.placements)){
     const [,scope,role]=collection.match(/:SUPPLEMENT:(?:EXP|YEAR):([^:]+):([^:]+)$/);
     if(b.chapter==="SUPPLEMENT_YEAR")await page.locator("#g11-supp-topic-button-"+scope.toLowerCase()).click();
     await page.locator('[data-g11-supp-open="'+scope+'-SGK_'+role+'"]').click();
     const dlg=page.locator("dialog.g11-supp-dialog[open]"),nav=dlg.locator(".g11-supp-deck-number");assert.equal(await nav.count(),group.length);if(supplement)await supplementGeometry(dlg,goldenGeometry,route);
     for(const p of (affected&&width===820?group:group.slice(0,1))){await nav.nth(group.indexOf(p)).click();await doPractice(dlg.locator(selector(p.item_id)),b.items[p.item_id]);const link=dlg.locator(selector(p.item_id)+" > .thpt-r4-formative-actions .thpt-r4-remediation-link");assert((await link.getAttribute("href")).endsWith("#"+p.candidate_use.legacy_d6_return_item.toLowerCase()));}
     await dlg.locator(".g11-supp-modal-close").click();
    }
    const legacy=read("docs/assets/data/thpt-g11-supplement-p99-p109-public-r00.json");
    const written=legacy.written.filter(q=>b.chapter==="SUPPLEMENT_EXP"?q.item_id.includes("-SUPP-"):q.item_id.includes("-YR-"));
    const scope=b.chapter==="SUPPLEMENT_EXP"?"E01":"TRIG";
    if(scope==="TRIG")await page.locator("#g11-supp-topic-button-trig").click();
    await page.locator('[data-g11-supp-open="'+scope+'-SGK_WRITTEN"]').click();const dlg=page.locator("dialog.g11-supp-dialog[open]"),card=dlg.locator("[data-thpt-canonical-item]:visible"),saved=await raw();if(supplement)assert.equal(await dlg.getAttribute("data-sgk-supplement-golden"),null,"Written retains its own modal");assert.equal(await card.getAttribute("data-thpt-canonical-item"),written[0].item_id);await card.locator(".g11-supp-submit").click();assert.equal(await card.locator(".g11-supp-solution h4").count(),0);await card.locator("textarea").fill("Tự giải để đối chiếu.");await card.locator(".g11-supp-submit").click();await card.getByRole("heading",{name:"Rubric tự đối chiếu /4",exact:true}).waitFor({state:"visible"});assert.equal(await card.locator(".g11-supp-solution").getAttribute("data-sgk-written-version"),b.written_records[written[0].item_id].content_version);await visible(card,written[0].item_id+" canonical Written");assert.equal(await raw(),saved);await dlg.locator(".g11-supp-modal-close").click();
   }else if(kind.includes("SUPPLEMENT")){
    await sgkReady(route,b);
    for(const [collection,group] of Object.entries(b.placements)){
     const [,scope,role]=collection.match(/:SUPPLEMENT:([^:]+):([^:]+)$/),xp=b.chapter==="SUPPLEMENT_EXP";
     const trigger=xp?'[data-g12-xp-open="'+scope+'-'+(role==="CORE"?"CORE":"SGK_"+role)+'"]':'[data-g12-ye-open="MCQ_'+role+'"]';
     await page.locator(trigger).click();const dlg=page.locator("dialog.g12-xp-dialog[open]"),nav=dlg.locator(".g12-xp-jump-button");assert.equal(await nav.count(),group.length);if(supplement)await supplementGeometry(dlg,goldenGeometry,route);
     for(const p of (affected&&width===820?group:group.slice(0,1))){await nav.nth(group.indexOf(p)).click();await doPractice(dlg.locator(selector(p.item_id)),b.items[p.item_id])}
     await dlg.locator(".g12-xp-close").click();
    }
    // Retained Written is still a real task, never a scored choice.
    const xp=b.chapter==="SUPPLEMENT_EXP",legacy=read("docs/assets/data/"+(xp?"thpt-g12-exp01-exp02-public-r01.json":"thpt-g12-yearend-public-r00.json"));
    const trigger=xp?'[data-g12-xp-open="EXP01-SGK_WRITTEN"]':'[data-g12-ye-open="WRITTEN"]';
    await page.locator(trigger).click();const dlg=page.locator("dialog.g12-xp-dialog[open]"),card=dlg.locator("[data-thpt-canonical-item]"),before=await raw();
    if(supplement)assert.equal(await dlg.getAttribute("data-sgk-supplement-golden"),null,"Written retains its own modal");
    const written=legacy.items.filter(q=>xp?q.role==="SGK_WRITTEN"&&q.lesson_id==="EXP01":q.role==="WRITTEN"),nav=dlg.locator(".g12-xp-jump-button");
    assert.equal(await nav.count(),written.length);
    for(const source of (xp?written.slice(0,1):written)){
    await nav.nth(written.indexOf(source)).click();const ident=source.item_id;assert.equal(await card.getAttribute("data-thpt-canonical-item"),ident);
    await visible(card,ident+" Written stem");
    assert(source?.rubric&&["SGK_WRITTEN","WRITTEN"].includes(source.role),ident+" source rubric");
    await card.locator(".g12-xp-submit").click();assert.equal(await card.locator(".g12-xp-reveal h4").count(),0,ident+" empty draft cannot reveal");assert.equal(await raw(),before);
    await card.locator("textarea").fill("Tự giải để đối chiếu.");await card.locator(".g12-xp-submit").click();
    const reveal=card.locator(".g12-xp-reveal"),heading=reveal.getByRole("heading",{name:xp?"Tiêu chí tự đối chiếu /5":"Rubric tự đối chiếu /5",exact:true});
    await heading.waitFor({state:"visible"});
    const canonical=b.written_records[ident];assert(canonical&&canonical.auto_grade===false,ident);assert.equal(await reveal.getAttribute("data-sgk-written-version"),canonical.content_version);assert.equal(await card.locator(".g12-xp-question-stem").getAttribute("data-sgk-written-version"),canonical.content_version);assert(/rubric/i.test(await reveal.innerText()),ident+" canonical rubric");
    await visible(reveal,ident+" Written");await visible(card,ident+" Written card");assert.equal(await raw(),before);
    }
    console.log(new Date().toISOString()+" PASS retained Written "+b.chapter+" "+(xp?1:written.length)+" items "+engine+" "+width);
    await dlg.locator(".g12-xp-close").click();
   }else if(kind.endsWith(":PRACTICE")){
    await sgkReady(route,b);
    const groups=practiceGroups(ps,b.grade);
    for(const [group,items] of groups){
     const chosen=full?currentCases(items,width,b.grade===11):parity?items.slice(0,1):items.filter(p=>representatives.includes(p));if(!chosen.length)continue;
     const [,lesson,role]=group.match(/:B(\d{2}):(CORE|PRACTICE)/),grade=b.grade;
     const button=grade===12?'[data-g12-golden-open="b'+lesson+'-'+(group.endsWith(":OPTIONAL")?"optional":role.toLowerCase())+'"]':'[data-thpt-open-quiz="'+(grade===11?"g11-":"")+"b"+Number(lesson)+"-"+role.toLowerCase()+'"]';
     await page.locator(button).click();const dlg=page.locator("dialog.thpt-r4-practice-dialog[open]"),nav=dlg.locator(".thpt-r4-modal-question-nav button");await dlg.waitFor({state:"visible"});if(grade!==12||parity)assert.deepEqual(await style(dlg),goldenStyle,"same accepted Topic Golden controls "+route+" "+group+" "+width);if(parity){assert.equal(await dlg.locator("[data-thpt-modal-close]").count(),1,"shared close control");assert.equal(await dlg.locator(".topic-w1-stem-label").count(),1,"shared stem label")}
     // The UI includes retained Written in G12; the canonical interactive order is tested, not a guessed total.
     for(const p of chosen){await nav.nth(items.indexOf(p)).click();const card=dlg.locator(selector(p.item_id));await doPractice(card,b.items[p.item_id]);const saved=await raw();assert((await card.locator(".thpt-r4-remediation-link").first().getAttribute("href")).length);assert.equal(await raw(),saved)}
     const stored=await raw();await page.keyboard.press("Escape");await dlg.waitFor({state:"hidden"});assert.equal(await raw(),stored);
     if(full)for(const p of chosen)practiceVisits.add(width+" "+route+" "+group+" "+p.item_id);
    }
    if(b.grade===12){const q=Object.values(b.written_records)[0];await sgkReady(route+"?item="+encodeURIComponent(q.item_id),b);const card=page.locator("dialog[open] "+selector(q.item_id));await card.waitFor({state:"visible"});assert.equal(await card.locator("h3[data-sgk-written-version]").getAttribute("data-sgk-written-version"),q.content_version);const saved=await raw();await card.locator("textarea").fill("Tự giải để đối chiếu.");await card.locator(".thpt-r4-formative-submit").click();const review=card.locator(".thpt-g12-golden-solution [data-sgk-written-version]");await review.waitFor({state:"visible"});assert.equal(await review.getAttribute("data-sgk-written-version"),q.content_version);assert(/rubric/i.test(await review.innerText()));assert.equal(await raw(),saved);await page.keyboard.press("Escape")}
   }else{
    await sgkReady(route,b);
    if(b.grade===10&&rows(b).some(p=>p.preserve_intervening_knowledge)){for(const file of ["THPT_G10_CHVII_ELLIPSE_TRANSFER_D5_R00.svg","THPT_G10_CHVII_HYPERBOLA_TRANSFER_D5_R00.svg"]){const figure=page.locator('figure img[src$="'+file+'"]');assert.equal(await figure.count(),1,"preserve teaching figure");}const headings=await page.locator(".md-content__inner h4").allTextContents();for(const title of ["Minh họa có lời giải — Tính chiều cao tại vị trí tính từ chân mái","Minh họa có lời giải — Khi biết trạm nào đến trước"])assert(headings.some(h=>h.includes(title)),"preserve independent worked example "+title)}
    for(const p of representatives){const q=b.items[p.item_id],card=page.locator(selector(p.item_id));if(kind.endsWith(":FIRST_TRY")&&!await card.isVisible()){const targets=await card.evaluate(n=>{const result=[];for(let block=n.closest(".tabbed-block");block;block=block.parentElement?.closest(".tabbed-block")){const set=block.parentElement.parentElement,index=[...block.parentElement.children].indexOf(block),labels=set.querySelector(":scope > .tabbed-labels");const label=labels?.children[index];if(!label?.htmlFor)throw Error("Missing knowledge tab boundary");result.unshift(label.htmlFor)}return result});for(const id of targets)await page.locator('label[for="'+id+'"]').click()}if(q.exercise_type==="WRITTEN"){await doWritten(card,q);const link=await card.locator(".thpt-r4-remediation-link").first().getAttribute("href");if(p.remediation_lesson)assert(link.endsWith("/bai-"+p.remediation_lesson+"/"),p.item_id+" Written D6");if(b.grade===11)assert(link.includes("/sgk/lop-11/"),p.item_id+" G11 Written D6")}else{const review=await doPractice(card,q),targets=p.candidate_use?.related_practice_item_ids||[];if(targets.length){assert.deepEqual(await review.locator("[data-cd01-d6-target]").evaluateAll(ns=>ns.map(n=>n.dataset.cd01D6Target)),targets);const links=await review.locator("[data-cd01-d6-target]").evaluateAll(ns=>ns.map(n=>n.getAttribute("href")));assert.deepEqual(links,targets.map((id,i)=>{const targetChapter=p.candidate_use.practice_collections[i].split(":")[2];return (targetChapter===b.chapter?"../luyen-tap/":"../../chuong-"+targetChapter.slice(2).toLowerCase()+"/luyen-tap/")+"?item="+encodeURIComponent(id)}));if(b.grade!==10||["CHI","CHII"].includes(b.chapter)||p===representatives[0]){const before=await raw();await review.locator("[data-cd01-d6-target]").first().click();await page.locator("dialog[open] "+selector(targets[0])).waitFor({state:"visible"});assert.equal(await raw(),before);await sgkReady(route,b)}}}}
   }
   assert.deepEqual(errors,[],route);visited.add(width+" "+route);console.log(new Date().toISOString()+" PASS PRODUCT UI "+engine+" "+width+" "+route);
  }
  assert.deepEqual(errors,[],page.url());await ctx.close();
 }
 }finally{await browser.close()}
 if(full){
  const expected=widths.flatMap(w=>[...selected.keys()].map(r=>w+" "+r));
  assert.deepEqual(ordered([...visited]),ordered(expected),"Full current route/viewport evidence incomplete");
  const expectedPractice=widths.flatMap(w=>[...selected].flatMap(([route,{b}])=>family(b).endsWith(":PRACTICE")&&!family(b).includes("SUPPLEMENT")?[...practiceGroups(rows(b),b.grade)].flatMap(([group,items])=>currentCases(items,w,b.grade===11).map(p=>w+" "+route+" "+group+" "+p.item_id)):[]));
  assert.deepEqual(ordered([...practiceVisits]),ordered(expectedPractice),"Full current practice item/role evidence incomplete");
  console.log("PASS CURRENT_PRODUCT_ROUTES "+engine+" "+JSON.stringify({grade:grade??"ALL",routes:selected.size,routeViews:visited.size,practiceCases:practiceVisits.size,widths}));return;
 }
 console.log(supplement?"PASS SGK SUPPLEMENT GOLDEN GEOMETRY "+engine+" selected="+selected.size+"; four supplement practice routes, scoring, Written":parity?"PASS G12 GOLDEN UI PARITY "+engine+" selected="+selected.size+"; six chapters and shared controls, scoring, Written": "PASS PRODUCT BROWSER "+engine+" selected="+selected.size+"; all changed projections plus representative existing families and known regressions");
}

const SGK_FLAGS=["--sgk-g10-chi","--sgk-g10-chii","--sgk-g10-end-batch","--sgk-g11-end-batch","--sgk-g12-end-batch","--sgk-g10-practice-batch","--sgk-g11-practice-batch","--sgk-g12-practice-batch","--sgk-g12-supplement-stage","--sgk-g11-supplement-stage","--sgk-g10-first-try-stage","--sgk-g11-first-try-stage","--sgk-written-library-stage","--sgk-g12-first-try-stage"];
const SGK_PREVIEW_ENV={SLM_SGK_PUBLIC_BANK:"1"};
function releaseProfile(mode,dir){
 const exec=require("node:child_process").execFileSync,run=(cmd,args,env=process.env)=>exec(cmd,args,{stdio:"inherit",env});
 if(mode==="generate"){
  fs.mkdirSync(dir,{recursive:true});
  const builder="scripts/build-thpt-shared-exercise-projection.py";
  const flags=hasR5()?SGK_FLAGS.filter(f=>!/^--sgk-g1[12]-supplement-stage$/.test(f)):SGK_FLAGS;
  run("python3",[builder,"--output",dir,...flags]);
  if(hasR5())run("python3",[builder,"--output",dir,"--sgk-r5-stage"]);
  run("python3",[builder,"--output",dir,"--topic-release",...Array.from({length:22},(_,i)=>"CD"+String(i+1).padStart(2,"0"))]);
  contract(dir);
 }else if(mode==="build"){
  run("mkdocs",["build","--strict"]);
  run("mkdocs",["build","--strict","--config-file","mkdocs.thpt-preview.yml","--site-dir","site-thpt-preview"],{...process.env,...SGK_PREVIEW_ENV});
  // Preserve previously published library metadata, without placing a
  // historical question or runtime on any R5 learner page.
  const legacy=path.resolve(dir,"legacy-library");
  if(hasR5()){
   run("python3",["scripts/build-thpt-shared-exercise-projection.py","--output",legacy,"--sgk-g11-supplement-stage","--sgk-g12-supplement-stage"]);
  }
  run("node",["scripts/assemble-thpt-site.cjs"],{...process.env,...(hasR5()?{SLM_R5_LEGACY_LIBRARY:legacy}:{})});
  run("node",["scripts/guard-w9-candidate-publication-r1.js","--release-check"]);
  assemble(dir,"site");
 }else throw Error("unknown release profile");
}
// R02 actual assembled routes. Verify healthy source selection and corrupt/missing
// payload handling without repeating the previously accepted R3 geometry matrix.
async function canonicalBoundaryBrowser(engine){
 const {chromium,webkit}=require("playwright"),browser=await ({chromium,webkit}[engine]).launch({headless:true});
 const ctx=await browser.newContext({viewport:{width:820,height:900},serviceWorkers:"block"});
 const base="http://127.0.0.1:8765/",routes=[
  ["sgk/chuong-i/bai-1/","knowledge"],["sgk/chuong-i/luyen-tap/","practice"],["sgk/lop-11/chuong-ii/tu-kiem-tra-chuong/","end"],
  ["sgk/lop-12/chuong-i/luyen-tap/","practice"],["sgk/lop-11/bo-sung/luyen-tap-trai-nghiem/","supp"],["sgk/lop-12/on-tap-cuoi-nam/tu-kiem-tra/","supp"],
  ["thu-vien/tu-luan-chuong-i/","written"],["chuyen-de/cd01/luyen-tap/","practice"],["chuyen-de/cd07/kien-thuc/","knowledge"],["chuyen-de/cd22/tu-kiem-tra/","end"]
 ];
 const rx=/<script type="application\/json" id="slm-(?:sgk|cd01|topic)-public-bank"(?: data-slm-bank-profile="SIX_CHAPTERS_R5")?>([\s\S]*?)<\/script>/;
 try{
  for(const [route,kind] of routes){
   const page=await ctx.newPage(),url=base+"thpt-preview/"+route;
   let fault=null;
   await page.route("**/*",async req=>{
    const u=req.request().url();
    if(u===url&&req.request().resourceType()==="document"&&fault){
     const response=await req.fetch(),html=await response.text();assert(rx.test(html),route);
     const corrupt=fault==="missing"?html.replace(rx,""):html.replace(rx,m=>m.replace(/>[\s\S]*<\/script>$/,'>{"schema":"invalid"}</script>'));
     await req.fulfill({response,body:corrupt});return;
    }
    if(!u.startsWith(base)){
     if(u.includes("mathjax")&&u.includes("/es5/")){const suffix=u.split("/es5/")[1].split("?")[0];const f=path.join(process.cwd(),"node_modules/mathjax/es5",suffix);if(fs.existsSync(f)){await req.fulfill({path:f});return;}}
     await req.abort();return;
    }
    await req.continue();
   });
   assert((await page.goto(url,{waitUntil:"domcontentloaded"}))?.ok(),route);
   await page.locator('body[data-slm-canonical-bank-state="ready"]').waitFor();
   if(kind==="practice"){const b=page.locator("[data-slm-practice-tile] button").first();await b.waitFor({state:"visible"});await b.click();await page.locator("dialog[open] [data-thpt-canonical-item]").first().waitFor({state:"visible"});}
   if(kind==="end")await page.locator("[data-slm-r3-end-question]").waitFor({state:"visible"});
   if(kind==="knowledge"||kind==="written")await page.locator("article.md-typeset").waitFor({state:"visible"});
   if(kind==="supp"&&hasR5())await page.locator('article[data-sgk-bank-ready="1"] [data-slm-chapter-group]:enabled').first().waitFor({state:"visible"});
   else if(kind==="supp")await page.locator("[data-slm-r3-supp-grid]:visible,[data-slm-r3-end-surface]:visible").first().waitFor({state:"visible"});
   const before=await page.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1"));
   for(fault of ["missing","invalid"]){
    assert((await page.goto(url,{waitUntil:"load"}))?.ok(),route);
    await page.locator('body[data-slm-canonical-bank-state="unavailable"]').waitFor();
    const article=page.locator("article.md-typeset");
    assert.equal(await article.locator('[role="alert"]').textContent(),"Không tải được kho bài tập đã kiểm duyệt. Vui lòng tải lại trang.");
    assert.equal(await article.locator("input,textarea,button,details,[data-thpt-canonical-item],[data-canonical-item]").count(),0,route+" "+fault+" no fallback");
    assert.equal(await page.locator("dialog[open]").count(),0,route+" "+fault);
    assert.equal(await page.evaluate(()=>localStorage.getItem("toan-thcs-practice-v1")),before,route+" "+fault+" no write");
   }
   await page.close();
   console.log("PASS R02 canonical boundary "+engine+" "+route);
  }
 }finally{await ctx.close();await browser.close()}
}

module.exports={BASELINE,BASE,acceptsPaths,proveScope,selectedRoutes,family,currentRoutes,practiceGroups,currentCases};
if(require.main===module){
 const [mode,dir,arg,engine]=process.argv.slice(2);
 if(mode==="self-test-current-coverage")currentCoverageSelfTest();
 else if(mode==="current-full")browser(dir,arg,engine,"current-full").catch(e=>{console.error(e.stack||e);process.exitCode=1});
 else if(mode==="generate"||mode==="build")releaseProfile(mode,dir);
 else if(mode==="canonical-boundary")canonicalBoundaryBrowser(dir).catch(e=>{console.error(e.stack||e);process.exitCode=1});
 else if(mode==="contract")contract(dir);
 else if(mode==="assembled")assemble(dir,arg);
 else if(mode==="browser"||mode==="ui-parity"||mode==="supplement-parity"||mode==="r05-browser")browser(dir,arg,engine,mode==="r05-browser"?"r05":mode==="supplement-parity"?"supplement":mode==="ui-parity").catch(e=>{console.error(e.stack||e);process.exitCode=1});
 else throw Error("contract | assembled | browser");
}
