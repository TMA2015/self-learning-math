/* SLM THPT Golden R4 shared interaction runtime v1.
 * Shared public-learning scoring functions use the existing RoadmapLearnerEvidence
 * writer; no private assessment, Firebase, or direct storage access.
 * Grade/role-specific renderers own content and Submit/Final Submit boundaries.
 */
(()=>{"use strict";
 if(window.THPT_GOLDEN_RUNTIME)return;
 const fail=message=>{throw Error("GOLDEN_RUNTIME_V1: "+message)};
 const isProtected=()=>/(?:^|\/)(?:tu-kiem-tra(?:-chuong|-trai-nghiem)?|readiness|final-submit)(?:\/|$)/i.test(location.pathname);
 const publicOnly=()=>{if(isProtected())fail("protected assessment route cannot open formative modal")};
 const bindDialog=({dialog,closeButton,getReturnFocus,onClose,backdrop=true})=>{
  if(!(dialog instanceof HTMLDialogElement))fail("dialog element required");
  if(dialog.dataset.thptGoldenSharedBound==="1")fail("duplicate dialog binding");
  publicOnly();
  dialog.dataset.thptGoldenSharedBound="1";
  let lastFocus=null;
  const close=()=>{if(dialog.open)dialog.close()};
  closeButton?.addEventListener("click",close);
  if(backdrop)dialog.addEventListener("click",event=>{if(event.target===dialog)close()});
  dialog.addEventListener("close",()=>{
   onClose?.();
   const focus=getReturnFocus?.()||lastFocus;
   if(focus?.isConnected&&typeof focus.focus==="function")focus.focus({preventScroll:true});
   lastFocus=null;
  });
  return Object.freeze({
   open:(trigger)=>{
    publicOnly();
    if(trigger?.isConnected)lastFocus=trigger;
    if(!dialog.open)dialog.showModal();
   },
   close,
   get isOpen(){return dialog.open}
  });
 };
 /* One canonical record is rendered by its academic adapter. The shared nav
  * owns the one-active-question selection UI, not the answer reveal rules. */
 const renderNav=({container,count,index,onSelect,buttonClass="",activeClass="active",label=(i)=>"Câu "+(i+1),
  ariaCurrent="true",allAriaCurrent=true})=>{
  publicOnly();
  if(!container||!Number.isSafeInteger(count)||count<1||!Number.isSafeInteger(index)||index<0||index>=count||
     typeof onSelect!=="function")fail("invalid question navigation");
  container.replaceChildren();
  const buttons=[];
  for(let i=0;i<count;i++){
   const current=i===index;
   const button=document.createElement("button");button.type="button";
   button.className=[buttonClass,current?activeClass:""].filter(Boolean).join(" ");
   button.textContent=String(label(i));
   button.setAttribute("aria-label","Chọn câu "+(i+1));
   if(allAriaCurrent)button.setAttribute("aria-current",current?ariaCurrent:"false");
   else if(current)button.setAttribute("aria-current",ariaCurrent);
   button.addEventListener("click",()=>onSelect(i));
   container.append(button);buttons.push(button);
  }
  return buttons;
 };
 const bindPager=({prev,next,getIndex,getCount,go})=>{
  if(!prev||!next||typeof getIndex!=="function"||typeof getCount!=="function"||typeof go!=="function")fail("invalid pager");
  const advance=delta=>{
   const at=getIndex(),count=getCount(),to=at+delta;
   if(to>=0&&to<count)go(to);
  };
  prev.addEventListener("click",()=>advance(-1));
  next.addEventListener("click",()=>advance(1));
  const sync=()=>{
   const at=getIndex(),count=getCount();
   prev.disabled=at<=0;next.disabled=at>=count-1;
  };
  sync();
  return Object.freeze({sync});
 };
 // Explicit public Topic routes only. Never relax the existing protected route
 // guard or authorize official RD1/Final Submit through this API.
 const topicRoute=mode=>{
  const part=mode==="practice"?"(?:luyen-tap|kien-thuc)":mode==="selfcheck"?"tu-kiem-tra":"(?!)";
  if(!new RegExp("/thpt-preview/chuyen-de/cd(?:0[1-9]|1[0-9]|2[0-2])/"+part+"/?$").test(location.pathname))fail("not a public Topic learning route");
 };
 const scoreChoice=(item,selected)=>{
  if(item?.exercise_type!=="INTERACTIVE"||!["SINGLE_CHOICE","MULTIPLE_CHOICE"].includes(item.interaction?.type)||item.interaction.scoring_rule!=="EXACT_OPTION_SET")fail("not a scoreable choice");
  const ids=item.options?.map(o=>o.id)||[],key=item.interaction.correct_option_ids;
  if(ids.length<2||new Set(ids).size!==ids.length||!Array.isArray(key)||!key.length||new Set(key).size!==key.length||key.some(id=>!ids.includes(id))||(item.interaction.type==="SINGLE_CHOICE"&&key.length!==1))fail("invalid choice definition");
  if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||selected.some(id=>!ids.includes(id))||(item.interaction.type==="SINGLE_CHOICE"&&selected.length!==1))fail("incomplete/invalid choice response");
  return selected.length===key.length&&selected.every(id=>key.includes(id));
 };
 const persistChoices=({mode,submissionId,items,responses,assistance={},scope=null})=>{
  if(!Array.isArray(items)||!items.length||(mode==="practice"&&items.length!==1)||new Set(items.map(q=>q.item_id)).size!==items.length)fail("invalid item set");
  if(!responses||Object.keys(responses).length!==items.length)fail("complete every interactive question before submitting");
  const entries=items.map(item=>{
   const selected=responses[item.item_id];
   let correct;
   if(/^SGK:G[6-9]:CH(?:I|II|III|IV|V|VI|VII|VIII|IX|X)$/.test(scope||"")&&item.interaction?.type==="NUMERIC_INPUT"){
    if(mode!=="practice")fail("numeric input outside formative practice");
    const result=window.RoadmapRichPracticeAnswerV1?.grade(item.rich_source,selected);
    if(!result||!["CORRECT","INCORRECT"].includes(result.status))fail("invalid numeric response");
    correct=result.status==="CORRECT";
   }else correct=scoreChoice(item,selected);
   const assist=assistance[item.item_id]||{};
   return {question:{id:item.item_id,content_version:item.content_version,tags:{skill:[...new Set(item.skill_ids||[])]},...(/^SGK:G[6-9]:CH(?:I|II|III|IV|V|VI|VII|VIII|IX|X)$/.test(scope||"")?{evidence_role:item.evidence_role||null}:{})},correct,selected:[...selected],hintsUsed:Number(assist.hintsUsed||0),fullSolutionViewed:!!assist.fullSolutionViewed};
  });
  const writer=window.RoadmapLearnerEvidence?.recordTHPTSubmission;
  if(!writer)fail("existing learner evidence writer unavailable");
  const persistence=writer({submissionId,entries,...(scope?{scope,activity:mode}:{})});
  return {correct:entries.filter(e=>e.correct).length,total:entries.length,results:entries.map(e=>({item_id:e.question.id,correct:e.correct})),saved:persistence.saved,duplicate:!!persistence.duplicate,save_error:persistence.save_error||null};
 };
 const submitTopicChoices=input=>{topicRoute(input.mode);return persistChoices(input)};
 // SGK R01 staged pilot: only exact already-public Chapter I routes,
 // with a generated route-specific projection. Never use caller-supplied
 // items/keys or relax publicOnly/Topic/protected assessment route guards.
 // Explicit enabled-route whitelist, shared with the renderer.
 const R5_CHAPTER_ROUTES=Object.freeze([
  [10,"EXP","bo-sung/luyen-tap","bo-sung/tu-kiem-tra","bo-sung/ly-thuyet"],
  [10,"YEAR","on-tap-cuoi-nam/luyen-tap","on-tap-cuoi-nam/tu-kiem-tra","on-tap-cuoi-nam/kien-thuc"],
  [11,"EXP","bo-sung/luyen-tap-trai-nghiem","bo-sung/tu-kiem-tra-trai-nghiem","bo-sung/ly-thuyet"],
  [11,"YEAR","bo-sung/luyen-tap-on-tap-cuoi-nam","bo-sung/tu-kiem-tra","bo-sung/on-tap-cuoi-nam/ly-thuyet"],
  [12,"EXP","bo-sung/luyen-tap-trai-nghiem","bo-sung/tu-kiem-tra-trai-nghiem","bo-sung/ly-thuyet"],
  [12,"YEAR","on-tap-cuoi-nam/luyen-tap","on-tap-cuoi-nam/tu-kiem-tra","on-tap-cuoi-nam/tram-on-tap"]
 ]);
 const r5ChapterContract=pathname=>{
  const node=globalThis.document?.getElementById("slm-sgk-public-bank");
  if(node?.getAttribute?.("data-slm-bank-profile")!=="SIX_CHAPTERS_R5")return null;
  for(const [grade,unit,practice,end,theory] of R5_CHAPTER_ROUTES){
   const stem="/thpt-preview/sgk/lop-"+grade+"/";
   const found=[practice,end].find(x=>pathname.endsWith(stem+x+"/")||pathname.endsWith(stem+x+"/index.html"));
   if(!found)continue;
   const mode=found===end?"selfcheck":"practice",chapter="R5_"+unit,prefix="SGK:G"+grade+":"+chapter+":";
   const path="docs"+stem+found+".md",bank=JSON.parse(node.textContent),groups=bank.groups;
   if(!groups||typeof groups!=="object"||Array.isArray(groups)||Object.keys(groups).length===0)fail("R5 groups missing");
   const collections=Object.keys(groups);
   if(collections.some(k=>!k.startsWith(prefix)||!new RegExp("^[A-Za-z0-9]+:"+(mode==="practice"?"PRACTICE":"SELF_CHECK")+"$").test(k.slice(prefix.length))))fail("R5 invalid group scope");
   return {r5:true,grade,chapter,path,prefix,mode,theory:stem+theory+"/",part:found.split("/").at(-1),collections,written:false,supplement:false,roman:unit.toLowerCase(),groups};
  }
  fail("R5 data outside approved chapter routes");
 };
 const sgkRouteContract=(pathname=location.pathname)=>{
  const r5=r5ChapterContract(pathname);if(r5)return r5;
  // Route profiles are generated from the same locked catalog/ready manifest.
  // Unregistered or mismatched routes never get the lower-school writer.
  const lower=pathname.match(/\/hoc-theo-lop\/lop-([6-9])\/chuong-(i|ii|iii|iv|v|vi|vii|viii|ix|x)\/(bai-\d+|luyen-tap|tu-kiem-tra-chuong|tu-luan)\/(?:index\.html)?$/);
  if(lower){
   const [,rawGrade,roman,part]=lower,grade=Number(rawGrade),chapter="CH"+roman.toUpperCase(),prefix="SGK:G"+grade+":"+chapter+":",written=part==="tu-luan",mode=written?"written":part==="tu-kiem-tra-chuong"?"selfcheck":"practice";
   const path="docs/hoc-theo-lop/lop-"+grade+"/chuong-"+roman+"/"+part+".md";
   let bank;try{bank=JSON.parse(document.getElementById("slm-sgk-public-bank")?.textContent||"null")}catch(_){return null}
   if(!bank||bank.schema!=="slm-thpt-shared-exercise-projection-v1"||bank.status!=="SGK_PUBLIC_BANK"||bank.grade!==grade||bank.chapter!==chapter||bank.source_route!==path)return null;
   const lessons=bank.lesson_numbers;
   if(!Array.isArray(lessons)||!lessons.length||lessons.some((n,i)=>!Number.isInteger(n)||n<1||n>99||(i>0&&n!==lessons[i-1]+1)))return null;
   if(part.startsWith("bai-")&&!lessons.some(n=>part==="bai-"+n))return null;
   const suffixes=written?["WRITTEN"]:mode==="selfcheck"?["SELF_CHECK"]:part==="luyen-tap"?lessons.flatMap(n=>["CORE","PRACTICE"].map(role=>"B"+String(n).padStart(2,"0")+":"+role)):["B"+part.slice(4).padStart(2,"0")+":FIRST_TRY"];
   const collections=suffixes.map(k=>prefix+k);
   if(!bank.placements||!bank.items||Object.keys(bank.placements).length!==collections.length||collections.some(k=>!Array.isArray(bank.placements[k])||!bank.placements[k].length))return null;
   return {grade,chapter,roman,lessons,part,written,prefix,mode,collections,path};
  }
  const profiles=[{chapter:"CHI",roman:"i",lessons:[1,2]},{chapter:"CHII",roman:"ii",lessons:[3,4]}];
  for(const p of profiles){
   const route=pathname.match(new RegExp("/thpt-preview/(?:sgk/chuong-"+p.roman+"/(bai-(?:"+p.lessons.join("|")+")|luyen-tap|tu-kiem-tra-chuong)|thu-vien/(tu-luan-chuong-"+p.roman+"))/?(?:index\\.html)?$"));
   if(!route)continue;
   const part=route[1]||route[2],written=!!route[2],prefix="SGK:G10:"+p.chapter+":";
   const mode=written?"written":part==="tu-kiem-tra-chuong"?"selfcheck":"practice";
   const suffixes=written?["WRITTEN"]:mode==="selfcheck"?["SELF_CHECK"]:part==="luyen-tap"?p.lessons.flatMap(n=>["CORE","PRACTICE"].map(role=>"B"+String(n).padStart(2,"0")+":"+role)):["B"+part.slice(4).padStart(2,"0")+":KNOWLEDGE_FIRST_TRY"];
   return {...p,grade:10,part,written,prefix,mode,collections:suffixes.map(k=>prefix+k),path:"docs/thpt-preview/"+(written?"thu-vien/":"sgk/chuong-"+p.roman+"/")+part+".md"};
  }
  // Source-locked public Written library only, not an assessment route.
  const writtenProfiles=[
   ["tu-luan",10,"CHVI","vi",[15,16,17,18],[1,2,3,4,5,6,7,8]],
   ["tu-luan-chuong-iii",10,"CHIII","iii",[5,6],[1,2]],
   ["tu-luan-chuong-iv-b07-b08",10,"CHIV","iv",[7,8],[1,2,3]],
   ["tu-luan-chuong-iv-b09-b11",10,"CHIV","iv",[9,10,11],[4,5,6,7]],
   ["tu-luan-chuong-v-b13-b14",10,"CHV","v",[12,13,14],[1,2,3]],
   ["tu-luan-chuong-vii",10,"CHVII","vii",[19,20,21,22],[1,2,3,4,5,6]],
   ["tu-luan-chuong-viii",10,"CHVIII","viii",[23,24,25],[1,2,3]],
   ["tu-luan-chuong-ix",10,"CHIX","ix",[26,27],[1,2]],
   ["tu-luan-g11-chuong-i-b01-b02",11,"CHI","i",[1,2,3,4],[1,2,3,4]],
   ["tu-luan-g11-chuong-ii",11,"CHII","ii",[5,6,7],[1,2,3,4,5,6]],
   ["tu-luan-g11-chuong-iii",11,"CHIII","iii",[8,9],[1,2,3,4]],
   ["tu-luan-g11-chuong-iv",11,"CHIV","iv",[10,11,12,13,14],[1,2,3,4,5,6,7,8,9,10]],
   ["tu-luan-g11-chuong-v",11,"CHV","v",[15,16,17],[1,2,3,4,5,6]],
   ["tu-luan-g11-chuong-vi",11,"CHVI","vi",[18,19,20,21],[1,2,3,4,5,6,7,8]],
   ["tu-luan-g11-chuong-vii",11,"CHVII","vii",[22,23,24,25,26,27],[1,2,3,4,5,6,7,8,9,10,11,12]],
   ["tu-luan-g11-chuong-viii",11,"CHVIII","viii",[28,29,30],[1,2,3,4,5,6,7,8]],
   ["tu-luan-g11-chuong-ix",11,"CHIX","ix",[31,32,33],[1,2,3,4,5,6,7,8,9]]
  ];
  for(const [part,grade,chapter,roman,lessons,writtenOrders] of writtenProfiles){
   if(!new RegExp("/thpt-preview/thu-vien/"+part+"/?(?:index\\.html)?$").test(pathname))continue;
   const prefix="SGK:G"+grade+":"+chapter+":";
   return {grade,chapter,roman,lessons,part,written:true,prefix,mode:"written",collections:[prefix+"WRITTEN"],writtenOrders,path:"docs/thpt-preview/thu-vien/"+part+".md"};
  }
  const practiceProfiles=[["CHIII","iii",[5,6]],["CHIV","iv",[7,8,9,10,11]],["CHV","v",[12,13,14]],["CHVI","vi",[15,16,17,18]],["CHVII","vii",[19,20,21,22]],["CHVIII","viii",[23,24,25]],["CHIX","ix",[26,27]]];
  for(const [chapter,roman,lessons] of practiceProfiles){
   const knowledge=pathname.match(new RegExp("/thpt-preview/sgk/chuong-"+roman+"/bai-("+lessons.join("|")+")/?(?:index\\.html)?$"));
   if(knowledge){
    const part="bai-"+knowledge[1],prefix="SGK:G10:"+chapter+":",collection=prefix+"B"+knowledge[1].padStart(2,"0")+":"+(chapter==="CHVII"?"FIRST_TRY":"KNOWLEDGE_FIRST_TRY");
    return {grade:10,chapter,roman,lessons,part,written:false,prefix,mode:"practice",collections:[collection],path:"docs/thpt-preview/sgk/chuong-"+roman+"/"+part+".md"};
   }
   if(new RegExp("/thpt-preview/sgk/chuong-"+roman+"/luyen-tap/?(?:index\\.html)?$").test(pathname)){
    const prefix="SGK:G10:"+chapter+":";
    return {grade:10,chapter,roman,lessons,part:"luyen-tap",written:false,prefix,mode:"practice",
      collections:lessons.flatMap(n=>(["CHVII","CHVIII","CHIX"].includes(chapter)?["CORE","PRACTICE","APPLICATION"]:["CORE","PRACTICE"]).map(role=>prefix+"B"+String(n).padStart(2,"0")+":"+role)),
      path:"docs/thpt-preview/sgk/chuong-"+roman+"/luyen-tap.md"};
   }
  }
  // Only public END routes for the additional seven chapters. No implicit
  // authorization of their practice, knowledge, Written, or official assessment.
  const ends=[["CHIII","iii",[5,6]],["CHIV","iv",[7,8,9,10,11]],["CHV","v",[12,13,14]],["CHVI","vi",[15,16,17,18]],["CHVII","vii",[19,20,21,22]],["CHVIII","viii",[23,24,25]],["CHIX","ix",[26,27]]];
  for(const [chapter,roman,lessons] of ends){
   if(new RegExp("/thpt-preview/sgk/chuong-"+roman+"/tu-kiem-tra-chuong/?(?:index\\.html)?$").test(pathname)){
    const prefix="SGK:G10:"+chapter+":";
    return {grade:10,chapter,roman,lessons,part:"tu-kiem-tra-chuong",written:false,prefix,mode:"selfcheck",collections:[prefix+"SELF_CHECK"],path:"docs/thpt-preview/sgk/chuong-"+roman+"/tu-kiem-tra-chuong.md"};
   }
  }
  const g11=[["CHI","i",[1,2,3,4]],["CHII","ii",[5,6,7]],["CHIII","iii",[8,9]],["CHIV","iv",[10,11,12,13,14]],["CHV","v",[15,16,17]],["CHVI","vi",[18,19,20,21]],["CHVII","vii",[22,23,24,25,26,27]],["CHVIII","viii",[28,29,30]],["CHIX","ix",[31,32,33]]];
  for(const [chapter,roman,lessons] of g11){
   const knowledge=pathname.match(new RegExp("/thpt-preview/sgk/lop-11/chuong-"+roman+"/bai-("+lessons.join("|")+")/?(?:index\\.html)?$"));
   if(knowledge){
    const part="bai-"+knowledge[1],prefix="SGK:G11:"+chapter+":",collection=prefix+"B"+knowledge[1].padStart(2,"0")+":KNOWLEDGE_FIRST_TRY";
    return {grade:11,chapter,roman,lessons,part,written:false,prefix,mode:"practice",collections:[collection],path:"docs/thpt-preview/sgk/lop-11/chuong-"+roman+"/"+part+".md"};
   }
   if(new RegExp("/thpt-preview/sgk/lop-11/chuong-"+roman+"/luyen-tap/?(?:index\\.html)?$").test(pathname)){
    const prefix="SGK:G11:"+chapter+":";
    return {grade:11,chapter,roman,lessons,part:"luyen-tap",written:false,prefix,mode:"practice",
      collections:lessons.flatMap(n=>(chapter==="CHVI"?["CORE","PRACTICE","APPLICATION"]:["CORE","PRACTICE"]).map(role=>prefix+"B"+String(n).padStart(2,"0")+":"+role)),
      path:"docs/thpt-preview/sgk/lop-11/chuong-"+roman+"/luyen-tap.md"};
   }
   if(new RegExp("/thpt-preview/sgk/lop-11/chuong-"+roman+"/tu-kiem-tra-chuong/?(?:index\\.html)?$").test(pathname)){
    const prefix="SGK:G11:"+chapter+":";
    return {grade:11,chapter,roman,lessons,part:"tu-kiem-tra-chuong",written:false,prefix,mode:"selfcheck",collections:[prefix+"SELF_CHECK"],path:"docs/thpt-preview/sgk/lop-11/chuong-"+roman+"/tu-kiem-tra-chuong.md"};
   }
  }
  const g12Practice=[["CHI","i",[1,2,3,4,5]],["CHII","ii",[6,7,8]],["CHIII","iii",[9,10]],["CHIV","iv",[11,12,13]],["CHV","v",[14,15,16,17]],["CHVI","vi",[18,19]]];
  for(const [chapter,roman,lessons] of g12Practice){
   const knowledge=pathname.match(new RegExp("/thpt-preview/sgk/lop-12/chuong-"+roman+"/bai-("+lessons.join("|")+")/?(?:index\\.html)?$"));
   if(knowledge){
    const part="bai-"+knowledge[1],prefix="SGK:G12:"+chapter+":",collection=prefix+"B"+knowledge[1].padStart(2,"0")+":KNOWLEDGE_FIRST_TRY";
    return {grade:12,chapter,roman,lessons,part,written:false,prefix,mode:"practice",collections:[collection],path:"docs/thpt-preview/sgk/lop-12/chuong-"+roman+"/"+part+".md"};
   }
   if(new RegExp("/thpt-preview/sgk/lop-12/chuong-"+roman+"/luyen-tap/?(?:index\\.html)?$").test(pathname)){
    const prefix="SGK:G12:"+chapter+":";
    return {grade:12,chapter,roman,lessons,part:"luyen-tap",written:false,prefix,mode:"practice",
      collections:lessons.flatMap(n=>(chapter==="CHII"?["CORE","PRACTICE"]:["CORE","PRACTICE","APPLICATION"]).map(role=>prefix+"B"+String(n).padStart(2,"0")+":"+role)),
      path:"docs/thpt-preview/sgk/lop-12/chuong-"+roman+"/luyen-tap.md"};
   }
  }
  const g12=g12Practice;
  for(const [chapter,roman,lessons] of g12){
   if(new RegExp("/thpt-preview/sgk/lop-12/chuong-"+roman+"/tu-kiem-tra-chuong/?(?:index\\.html)?$").test(pathname)){
    const prefix="SGK:G12:"+chapter+":";
    return {grade:12,chapter,roman,lessons,part:"tu-kiem-tra-chuong",written:false,prefix,mode:"selfcheck",collections:[prefix+"SELF_CHECK"],path:"docs/thpt-preview/sgk/lop-12/chuong-"+roman+"/tu-kiem-tra-chuong.md"};
   }
  }
  const g11Supp={"EXP":["E01:APPLICATION","E01:CORE","E01:PRACTICE","E02:CORE","E02:PRACTICE"],"YEAR":["DERIV:APPLICATION","DERIV:PRACTICE","EXPLOG:PRACTICE","INTEGRATE:APPLICATION","LIMIT:PRACTICE","PROB:CORE","PROB:PRACTICE","SEQUENCE:APPLICATION","SEQUENCE:CORE","SEQUENCE:PRACTICE","SPACE:CORE","SPACE:PRACTICE","STAT:CORE","STAT:PRACTICE","TRIG:CORE","TRIG:PRACTICE","VOLUME:CORE","VOLUME:PRACTICE"]};
  for(const [group,practice,end] of [["EXP","luyen-tap-trai-nghiem","tu-kiem-tra-trai-nghiem"],["YEAR","luyen-tap-on-tap-cuoi-nam","tu-kiem-tra"]]){
   const match=pathname.match(new RegExp("/thpt-preview/sgk/lop-11/bo-sung/("+practice+"|"+end+")/?(?:index\\.html)?$"));if(!match)continue;
   const part=match[1],mode=part===end?"selfcheck":"practice",prefix="SGK:G11:SUPPLEMENT:"+group+":";
   return {grade:11,chapter:"SUPPLEMENT_"+group,roman:group.toLowerCase(),lessons:[],part,written:false,prefix,mode,supplement:group,collections:mode==="selfcheck"?[prefix+"SELF_CHECK"]:g11Supp[group].map(k=>prefix+k),path:"docs/thpt-preview/sgk/lop-11/bo-sung/"+part+".md"};
  }
  const supplements=[
   ["EXP","bo-sung","luyen-tap-trai-nghiem","tu-kiem-tra-trai-nghiem",["EXP01","EXP02"],["CORE","PRACTICE","APPLICATION"]],
   ["YEAR","on-tap-cuoi-nam","luyen-tap","tu-kiem-tra",["YEAR"],["PRACTICE","APPLICATION"]]
  ];
  for(const [group,folder,practice,end,scopes,roles] of supplements){
   const match=pathname.match(new RegExp("/thpt-preview/sgk/lop-12/"+folder+"/("+practice+"|"+end+")/?(?:index\\.html)?$"));
   if(!match)continue;
   const part=match[1],mode=part===end?"selfcheck":"practice",prefix="SGK:G12:SUPPLEMENT:";
   return {grade:12,chapter:"SUPPLEMENT_"+group,roman:group.toLowerCase(),lessons:[],part,written:false,prefix,mode,supplement:group,
    collections:mode==="selfcheck"?[prefix+group+":SELF_CHECK"]:scopes.flatMap(s=>roles.map(role=>prefix+s+":"+role)),
    path:"docs/thpt-preview/sgk/lop-12/"+folder+"/"+part+".md"};
  }
  if(/\/thpt-preview\/sgk\/lop-10\/on-tap-cuoi-nam\/tu-kiem-tra\/(?:index\.html)?$/.test(pathname)){
   const prefix="SGK:G10:YEAR_END:";
   return {grade:10,chapter:"YEAR_END",roman:"",part:"tu-kiem-tra-chuong",written:false,prefix,mode:"selfcheck",
    collections:[prefix+"SELF_CHECK"],path:"docs/thpt-preview/sgk/lop-10/on-tap-cuoi-nam/tu-kiem-tra.md",lessons:[]};
  }
  return null;
 };
 const submitSgkChoices=({mode,collection,submissionId,responses,assistance={},completedWritten=[]})=>{
  const contract=sgkRouteContract();
  if(!contract||contract.written)fail("not an enabled public SGK learning route");
  // YEAR is a mixed public self-check. Keep its whole 31-response gate;
  // only completed IDs, never Written drafts or scores, enter the choice API.
  if(contract.r5&&mode==="selfcheck"){
   const projection=JSON.parse(document.getElementById("slm-sgk-public-bank").textContent);
   const groups=contract.groups[collection];
   const expected=Array.isArray(groups)?groups.filter(id=>Object.prototype.hasOwnProperty.call(projection.written_records||{},id)):[];
   if(!Array.isArray(completedWritten)||completedWritten.length!==expected.length||new Set(completedWritten).size!==expected.length||expected.some(id=>!completedWritten.includes(id)))fail("complete all approved R5 Written responses");
  }else if(mode==="selfcheck"&&(contract.grade===12&&(contract.supplement==="YEAR"||contract.chapter==="CHI"))){
   const expected=contract.supplement==="YEAR"?Array.from({length:16},(_,i)=>"THPT-G12-YE-W"+String(i+1).padStart(2,"0")):["THPT-G12-CHI-END-W01","THPT-G12-CHI-END-W02"];
   if(!Array.isArray(completedWritten)||completedWritten.length!==expected.length||new Set(completedWritten).size!==expected.length||expected.some(id=>!completedWritten.includes(id)))fail("complete all required Written responses before submitting");
  }else if(!Array.isArray(completedWritten)||completedWritten.length)fail("unexpected Written completion data");
  const allowed=contract.collections;
  if(mode!==contract.mode||!allowed.includes(collection))fail("SGK route/collection mismatch");
  const node=document.getElementById("slm-sgk-public-bank");
  if(!node)fail("SGK canonical projection unavailable");
  const bank=JSON.parse(node.textContent);
  if(bank.schema!=="slm-thpt-shared-exercise-projection-v1"||bank.status!=="SGK_PUBLIC_BANK"||
     bank.grade!==contract.grade||bank.chapter!==contract.chapter||bank.source_route!==contract.path||
     !bank.placements||!bank.items||Object.keys(bank.placements).length!==allowed.length||
     !allowed.every(k=>Object.prototype.hasOwnProperty.call(bank.placements,k)))fail("SGK public projection mismatch");
  const rows=bank.placements[collection];
  if(!Array.isArray(rows)||!rows.length||(contract.firstTryOrders&&rows.length!==contract.firstTryOrders.length)||rows.some((p,i)=>p.collection!==collection||p.order!==(contract.firstTryOrders?.[i]??i+1))||
     new Set(rows.map(p=>p.item_id)).size!==rows.length)fail("invalid SGK placements");
  if(!responses||typeof responses!=="object"||Array.isArray(responses))fail("invalid SGK responses");
  let selectedRows;
  if(mode==="selfcheck"){
   if(rows.some(p=>p.role!=="SGK_PUBLIC_SELF_CHECK"||p.candidate_use?.mode!=="INTERACTIVE_SELF_CHECK"||
     p.candidate_use?.reveal!=="AFTER_WHOLE_SUBMISSION"||p.candidate_use?.hints_before_submission!==false)||
     Object.keys(assistance).length)fail("SGK selfcheck boundary");
   if(contract.grade===12&&contract.chapter==="CHV"){
    const optional=rows.filter(p=>p.optional===true);if(optional.length!==1||optional[0].item_id!=="THPT-G12-B14-A07")fail("CHV optional placement mismatch");
    selectedRows=rows.filter(p=>!p.optional||Object.hasOwn(responses,p.item_id));
   }else selectedRows=rows;
  }else{
   const ids=Object.keys(responses);
   if(ids.length!==1)fail("SGK formative submission requires one response");
   selectedRows=rows.filter(p=>p.item_id===ids[0]);
   if(selectedRows.length!==1||selectedRows[0].candidate_use?.mode!=="INTERACTIVE_PRACTICE")fail("SGK formative placement mismatch");
  }
  const items=selectedRows.map(p=>{
   const item=bank.items[p.item_id];
   const lessonLocal=contract.grade>=6&&contract.grade<=9&&item?.evidence_role==="LESSON_LOCAL_CORE_FORMATIVE"&&Array.isArray(item.skill_ids)&&item.skill_ids.length===0;
   if(!item||item.item_id!==p.item_id||typeof item.content_version!=="string"||!item.content_version||(!item.skill_ids?.length&&!lessonLocal))fail("SGK canonical item missing");
   return item;
  });
  return persistChoices({mode,submissionId,items,responses,assistance,scope:contract.grade>=6&&contract.grade<=9?contract.prefix.slice(0,-1):null});
 };
 window.THPT_GOLDEN_RUNTIME=Object.freeze({version:"1.2.0",bindDialog,renderNav,bindPager,publicOnly,scoreChoice,submitTopicChoices,submitSgkChoices,sgkRouteContract});
})();
