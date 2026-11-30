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
 const persistChoices=({mode,submissionId,items,responses,assistance={}})=>{
  if(!Array.isArray(items)||!items.length||(mode==="practice"&&items.length!==1)||new Set(items.map(q=>q.item_id)).size!==items.length)fail("invalid item set");
  if(!responses||Object.keys(responses).length!==items.length)fail("complete every interactive question before submitting");
  const entries=items.map(item=>{
   const selected=responses[item.item_id],correct=scoreChoice(item,selected);
   const assist=assistance[item.item_id]||{};
   return {question:{id:item.item_id,content_version:item.content_version,tags:{skill:[...new Set(item.skill_ids||[])]}},correct,selected:[...selected],hintsUsed:Number(assist.hintsUsed||0),fullSolutionViewed:!!assist.fullSolutionViewed};
  });
  const writer=window.RoadmapLearnerEvidence?.recordTHPTSubmission;
  if(!writer)fail("existing learner evidence writer unavailable");
  const persistence=writer({submissionId,entries});
  return {correct:entries.filter(e=>e.correct).length,total:entries.length,results:entries.map(e=>({item_id:e.question.id,correct:e.correct})),saved:persistence.saved,duplicate:!!persistence.duplicate,save_error:persistence.save_error||null};
 };
 const submitTopicChoices=input=>{topicRoute(input.mode);return persistChoices(input)};
 // SGK R01 staged pilot: only exact already-public Chapter I routes,
 // with a generated route-specific projection. Never use caller-supplied
 // items/keys or relax publicOnly/Topic/protected assessment route guards.
 const sgkPilotRoutes=Object.freeze({
  "bai-1":{mode:"practice",collections:["B01:KNOWLEDGE_FIRST_TRY"]},
  "bai-2":{mode:"practice",collections:["B02:KNOWLEDGE_FIRST_TRY"]},
  "luyen-tap":{mode:"practice",collections:["B01:CORE","B01:PRACTICE","B02:CORE","B02:PRACTICE"]},
  "tu-kiem-tra-chuong":{mode:"selfcheck",collections:["SELF_CHECK"]}
 });
 const submitSgkChoices=({mode,collection,submissionId,responses,assistance={}})=>{
  const route=location.pathname.match(/\/thpt-preview\/sgk\/chuong-i\/(bai-1|bai-2|luyen-tap|tu-kiem-tra-chuong)\/?(?:index\.html)?$/);
  if(!route)fail("not an enabled public SGK learning route");
  const contract=sgkPilotRoutes[route[1]],prefix="SGK:G10:CHI:";
  const allowed=contract.collections.map(k=>prefix+k);
  if(mode!==contract.mode||!allowed.includes(collection))fail("SGK route/collection mismatch");
  const node=document.getElementById("slm-sgk-public-bank");
  if(!node)fail("SGK canonical projection unavailable");
  const bank=JSON.parse(node.textContent);
  if(bank.schema!=="slm-thpt-shared-exercise-projection-v1"||bank.status!=="SGK_PUBLIC_BANK"||
     bank.grade!==10||bank.chapter!=="CHI"||bank.source_route!=="docs/thpt-preview/sgk/chuong-i/"+route[1]+".md"||
     !bank.placements||!bank.items||Object.keys(bank.placements).length!==allowed.length||
     !allowed.every(k=>Object.prototype.hasOwnProperty.call(bank.placements,k)))fail("SGK public projection mismatch");
  const rows=bank.placements[collection];
  if(!Array.isArray(rows)||!rows.length||rows.some((p,i)=>p.collection!==collection||p.order!==i+1)||
     new Set(rows.map(p=>p.item_id)).size!==rows.length)fail("invalid SGK placements");
  if(!responses||typeof responses!=="object"||Array.isArray(responses))fail("invalid SGK responses");
  let selectedRows;
  if(mode==="selfcheck"){
   if(rows.some(p=>p.role!=="SGK_PUBLIC_SELF_CHECK"||p.candidate_use?.mode!=="INTERACTIVE_SELF_CHECK"||
     p.candidate_use?.reveal!=="AFTER_WHOLE_SUBMISSION"||p.candidate_use?.hints_before_submission!==false)||
     Object.keys(assistance).length)fail("SGK selfcheck boundary");
   selectedRows=rows;
  }else{
   const ids=Object.keys(responses);
   if(ids.length!==1)fail("SGK formative submission requires one response");
   selectedRows=rows.filter(p=>p.item_id===ids[0]);
   if(selectedRows.length!==1||selectedRows[0].candidate_use?.mode!=="INTERACTIVE_PRACTICE")fail("SGK formative placement mismatch");
  }
  const items=selectedRows.map(p=>{
   const item=bank.items[p.item_id];
   if(!item||item.item_id!==p.item_id||typeof item.content_version!=="string"||!item.content_version||!item.skill_ids?.length)fail("SGK canonical item missing");
   return item;
  });
  return persistChoices({mode,submissionId,items,responses,assistance});
 };
 window.THPT_GOLDEN_RUNTIME=Object.freeze({version:"1.2.0",bindDialog,renderNav,bindPager,publicOnly,scoreChoice,submitTopicChoices,submitSgkChoices});
})();
