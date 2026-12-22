/* R3 presentation adapter, native THPT only. Existing routes and filter engines retain ownership. */
(()=>{"use strict";
 const m=location.pathname.match(/\/thpt-preview\/(.*?)(?:index\.html)?$/),article=document.querySelector("article.md-typeset");
 const topicWritten=document.getElementById("slm-r3-lower-topic-projection");
 const lower=!m&&(document.body.hasAttribute("data-slm-r3-thcs")||topicWritten)&&location.pathname.match(/^(.*?\/)(hoc-theo-lop|luyen-tap|huong-dan|ai|roadmap|kien-thuc)(\/.*)?$/);
 if((!m&&!lower)||!article)return;
 const native=lower?(lower[2]+(lower[3]||"")).replace(/\/index\.html$/,"").replace(/\/$/,""):"";
 const route=lower?native.replace(/^hoc-theo-lop/,"sgk").replace(/^luyen-tap/,"thu-vien"):m[1].replace(/\/$/,""),root=article.querySelector("[data-thpt-r4]")||article;
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const txt=(n,s)=>n.querySelector(s)?.textContent.trim()||"";
 function tile(a,num,kind,title,desc,cta){
  if(a.dataset.slmR3CatalogCard)return;
  const old=a.textContent.trim();a.dataset.slmR3CatalogCard="1";
  if(a.hasAttribute("data-thpt-filter-item"))a.dataset.thptFilterText=((a.dataset.thptFilterText||"")+" "+old).trim();
  const head=el("span","slm-r3-catalog-head"),copy=el("span","slm-r3-catalog-copy"),foot=el("span","slm-r3-catalog-foot");
  head.append(el("span","slm-r3-catalog-num",num));if(kind)copy.append(el("small","",kind));copy.append(el("strong","",title||old));head.append(copy);
  if(desc)foot.append(el("small","",desc));foot.append(el("span","slm-r3-catalog-cta",cta));a.replaceChildren(head,foot);
 }
 const mark=()=>article.dataset.slmR3Catalog="1";
 // The same grade rail design as the SGK catalog, with native buttons and
 // roving keyboard focus. Grade filtering changes visibility only.
 function writtenGradeRail(grid,cards,grades){
  const rail=el("div","slm-r3-catalog-tabs");rail.dataset.slmWrittenGradeRail="1";
  rail.setAttribute("role","group");rail.setAttribute("aria-label","Chọn lớp");
  let active=String(grades[0]);
  const sync=()=>{for(const a of cards)a.hidden=a.dataset.slmWrittenGrade!==active;
   for(const b of rail.children){const on=b.dataset.grade===active;b.setAttribute("aria-pressed",String(on));b.tabIndex=on?0:-1}};
  for(const g of grades){
   const b=el("button","","Lớp "+g);b.type="button";b.dataset.grade=String(g);b.onclick=()=>{active=b.dataset.grade;sync()};
   b.onkeydown=e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const bs=[...rail.children],i=bs.indexOf(b),n=e.key==="Home"?0:e.key==="End"?bs.length-1:(i+(e.key==="ArrowLeft"?-1:1)+bs.length)%bs.length;bs[n].click();bs[n].focus()};
   rail.append(b);
  }
  grid.before(rail);sync();
 }
 function cleanWrittenOpening(grid){
  const title=article.querySelector(":scope > h1");if(!title)return;
  // Remove only the obsolete introductory chrome before the grade grid.
  for(let n=title.nextElementSibling;n&&n!==grid;){
   const next=n.nextElementSibling;
   if(n.matches("p")&&(n.querySelector(":scope > strong")?.textContent.trim()==="Cách làm:"||[...n.querySelectorAll("a")].some(a=>a.textContent.includes("Giới thiệu thư viện"))))n.remove();
   else if(n.matches("h2")&&n.textContent.trim()==="Theo SGK KNTT")n.remove();
   n=next;
  }
 }
 function mountLibraryCatalog(source,models,lowerPilot=false){
  const data=JSON.parse(source.textContent),{groups}=data;
  if(lowerPilot&&(data.program!=="THCS"||groups.length!==64))throw Error("THCS_LIBRARY_PROJECTION");
  if(!Array.isArray(groups)||!groups.length||groups.some(g=>!Array.isArray(g.items)||g.items.some(q=>!["written","anchor"].includes(q.role)||q.model!==(q.role==="anchor"))))throw Error("LIBRARY_ROLE_PROJECTION");
  const heading=article.querySelector(":scope > h1");if(!heading)throw Error("THPT_LIBRARY_HEADING");
  const grades=lowerPilot?[6,7,8,9]:[10,11,12];
  const gradeOf=g=>g.kind.match(/^SGK · Toán (\d+)$/)?.[1];
  const sgk=groups.filter(g=>grades.includes(Number(gradeOf(g)))),topics=groups.filter(g=>g.kind==="Chuyên đề");
  if(sgk.length+topics.length!==groups.length||!sgk.length||!topics.length)throw Error("THPT_LIBRARY_GROUPS");
  const section=el("section","slm-library-catalog");section.dataset.slmLibraryCatalog=models?"models":"written";
  const gradeGrid=el("div","thpt-r4-grid"),topicGrid=el("div","thpt-r4-grid");
  gradeGrid.dataset.slmR3WrittenIndex="1";topicGrid.dataset.slmWrittenTopicGrid="1";
  const status=el("p","slm-library-status");status.setAttribute("role","status");
  const controls=el("div","slm-library-controls"),chapterSlot=el("div","");
  const params=new URLSearchParams(location.search);
  const a25Consolidated=lowerPilot&&models&&data.a25Consolidated===true;
  let a25Mode=a25Consolidated&&["representative","all"].includes(params.get("a25"))?params.get("a25"):"";
  const requestId=lowerPilot?(params.get("pilotItem")||location.hash.slice(1).toUpperCase()):null;
  const linked=lowerPilot?groups.flatMap(g=>g.items).find(q=>q.id===requestId&&q.origin==="legacy"):null;
  const requestedTopic=lowerPilot?(linked?.primaryTopic||params.get("topic")?.match(/^CT(\d{2})$/)?.[1]||(a25Mode?"25":null)):null;
  if(lowerPilot&&linked&&linked.role!==(models?"anchor":"written")){
   const u=new URL(location.href);u.pathname=lower[1]+"luyen-tap/"+(linked.role==="anchor"?"bai-mau-tieu-bieu/":"tu-luan/");
   for(const key of [...u.searchParams.keys()])u.searchParams.delete(key);
   u.searchParams.set("topic","CT"+linked.primaryTopic);u.searchParams.set("pilotItem",linked.id);u.hash="";
   location.replace(u.href);return;
  }
  if(lowerPilot&&!models&&!linked&&params.get("kind")==="anchor"){
   const u=new URL(location.href);u.pathname=u.pathname.replace(/tu-luan\/(?:index\.html)?$/,"bai-mau-tieu-bieu/");location.replace(u.href);return;
  }
  const romans=["I","II","III","IV","V","VI","VII","VIII","IX","X"];
  const requestedGrade=lowerPilot&&grades.includes(Number(params.get("grade")))?params.get("grade"):null;
  let mode=requestedTopic&&topics.some(g=>g.number===requestedTopic)?"topic":"sgk",grade=String(requestedGrade||(lowerPilot?6:10)),topic=mode==="topic"?requestedTopic:topics[0].number,chapter="all";
  if(lowerPilot&&requestedGrade&&!requestedTopic){
   const ch=params.get("chapter"),roman=romans[Number(ch)-1]||ch;
   if(sgk.some(g=>gradeOf(g)===grade&&g.number===roman))chapter=roman;
  }
  let linkedFilters=lowerPilot&&(["kind","level","type","lesson"].some(k=>params.get(k)&&params.get(k)!=="all")||Boolean(requestedGrade&&requestedTopic));
  const legacyFilter=q=>!linkedFilters||q.origin==="legacy"&&
   (!params.get("kind")||params.get("kind")==="all"||q.role===(params.get("kind")==="anchor"?"anchor":"written"))&&
   (!params.get("level")||params.get("level")==="all"||q.difficulty===params.get("level"))&&
   (!params.get("type")||params.get("type")==="all"||q.groupKey===params.get("type"))&&
   (!requestedGrade||!requestedTopic||q.legacyPlacements?.some(p=>String(p.grade)===requestedGrade&&(!params.get("chapter")||params.get("chapter")==="all"||[String(p.chapter),romans[p.chapter-1]].includes(params.get("chapter")))))&&
   (!params.get("lesson")||params.get("lesson")==="all"||q.legacyPlacements?.some(p=>String(p.grade)===grade&&(!params.get("chapter")||[String(p.chapter),romans[p.chapter-1]].includes(params.get("chapter")))&&p.lesson===params.get("lesson")));
  if(linkedFilters&&!requestedGrade&&!requestedTopic){const first=topics.find(g=>g.items.some(legacyFilter));if(first){mode="topic";topic=first.number;}}
  const saveSelection=()=>{
   if(!lowerPilot)return;
   const u=new URL(location.href);u.hash="";for(const k of ["pilot","pilotItem","legacy","grade","chapter","topic"])u.searchParams.delete(k);
   if(mode==="sgk"){u.searchParams.set("grade",grade);if(chapter!=="all")u.searchParams.set("chapter",chapter);}
   else {u.searchParams.set("topic","CT"+topic);if(linkedFilters&&requestedGrade){u.searchParams.set("grade",requestedGrade);if(params.get("chapter"))u.searchParams.set("chapter",params.get("chapter"));}}
   if(!linkedFilters)for(const k of ["kind","level","type","lesson"])u.searchParams.delete(k);
   if(a25Consolidated){if(mode==="topic"&&a25Mode)u.searchParams.set("a25",a25Mode);else u.searchParams.delete("a25");}
   history.replaceState(history.state,"",u.href);
  };
  const order=n=>["I","II","III","IV","V","VI","VII","VIII","IX","X","EXP","YEAR"].indexOf(n);
  const safeHref=href=>{
   const url=new URL(href,location.href),base=location.pathname.slice(0,location.pathname.indexOf("/thpt-preview/")+13);
   if(lowerPilot){
    const prefix=lower[1],p=url.pathname.slice(prefix.length),params=[...url.searchParams.keys()],id=url.searchParams.get("pilotItem");
    const sgk=/^hoc-theo-lop\/lop-[6-9]\/chuong-[ivx]+\/tu-luan\/$/.test(p)&&params.every(k=>k==="pilotItem")&&id&&/^THCS-G[6-9]-CH[IVX]+-B\d+-W\d+$/.test(id);
    const legacy=/^kien-thuc\/\d{2}-[a-z0-9-]+\/bai-tap\/$/.test(p)&&!params.length&&/^#wx[a-z0-9-]+$/.test(url.hash);
    const anchor=/^kien-thuc\/25-tong-hop-on-thi-10\/(?:anchor-25-\d+\/|bai-toan-kinh-dien\/)$/.test(p)&&!params.length;
    if(url.origin!==location.origin||!url.pathname.startsWith(prefix)||!(sgk||legacy||anchor)||(id&&url.hash!=="#"+id.toLowerCase()))throw Error("THCS_LIBRARY_DESTINATION "+href);
    return href;
   }
   if(url.origin!==location.origin||!url.pathname.startsWith(base+"/")||!/^(?:thu-vien\/tu-luan[^/]*|sgk\/.*\/luyen-tap[^/]*|chuyen-de\/cd\d{2}\/luyen-tap)\/$/.test(url.pathname.slice(base.length+1))||/tu-kiem-tra|readiness|rd1/i.test(url.pathname))throw Error("THPT_LIBRARY_DESTINATION "+href);
   return href;
  };
  // Use the established Golden dialog lifecycle for a group chooser. Actual
  // exercise rendering remains in its canonical native destination.
  let chooser=null,groupTrigger=null;
  // Native full-page cards use their existing canonical anchor. WX has no
  // separate learner page: open one reviewed card on this catalog.
  function nativeHref(q){
   const u=new URL(safeHref(q.href),location.href);
   if(q.origin==="sgk")u.searchParams.delete("pilotItem");
   if(q.origin==="legacy"&&q.role==="written"&&!models&&document.body.hasAttribute("data-slm-r3-thcs"))u.pathname=u.pathname.replace(/\/bai-tap\/$/,"/tu-luan/");
   if(q.origin==="legacy"&&models){
    u.pathname=location.pathname.replace(/\/index\.html$/,"/");u.searchParams.set("topic","CT"+q.primaryTopic);u.searchParams.set("pilotItem",q.id);
    return u.href;
   }
   return q.origin==="sgk"||q.origin==="legacy"&&!models?u.href:q.href;
  }
  function followItem(a,q,trigger){
   a.href=nativeHref(q);a.dataset.slmLibraryItem=q.id;
   if((q.origin==="legacy"||q.origin==="anchor25")&&models){
    a.addEventListener("click",e=>{
     if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
     e.preventDefault();
     if(chooser?.dialog.open){
      chooser.dialog.addEventListener("close",()=>openLowerWritten(q,trigger,models),{once:true});
      chooser.lifecycle.close();
     }else openLowerWritten(q,trigger,models);
    });
   }else if(chooser)a.addEventListener("click",()=>{if(chooser.dialog.open)chooser.lifecycle.close()});
  }
  function chooseGroup(items,title,trigger){
   if(!chooser){
    const runtime=window.THPT_GOLDEN_RUNTIME;
    if(!runtime?.bindDialog)throw Error("THCS_LIBRARY_GOLDEN_DIALOG");
    const dialog=el("dialog","thpt-r4-practice-dialog"),bar=el("div","thpt-r4-modal-top"),heading=el("div","thpt-r4-modal-heading"),h=el("h2","");
    const close=el("button","topic01-close","Đóng ×");close.type="button";close.dataset.thptModalClose="";close.setAttribute("aria-label","Đóng");
    heading.append(h);bar.append(heading,close);
    const body=el("div","thpt-r4-modal-main"),list=el("div","thpt-r4-grid");body.append(list);dialog.append(bar,body);
    dialog.dataset.slmLowerLibraryChooser="1";dialog.setAttribute("aria-label","Chọn bài tự luận");document.body.append(dialog);
    chooser={dialog,h,list,lifecycle:runtime.bindDialog({dialog,closeButton:close})};
   }
   groupTrigger=trigger;chooser.h.textContent=title;chooser.list.replaceChildren();
   for(const q of items){
    const a=el("a","thpt-r4-tile");followItem(a,q,groupTrigger);
    tile(a,"≡",q.origin==="sgk"?"SGK":q.origin==="legacy"?"Chuyên đề":"Ôn thi vào lớp 10",q.title,"","Mở bài");chooser.list.append(a);
   }
   chooser.lifecycle.open(trigger);
  }
  const add=(g,q,groupItems=null)=>{
   const a=el("a","thpt-r4-tile"),isTopic=g.kind==="Chuyên đề";
   if(lowerPilot&&groupItems)a.dataset.slmLowerGroupCount=String(groupItems.length);
   const regular=g.items.filter(i=>!i.legacy);
   // Written groups use their original group page, not the mixed-practice
   // modal of an arbitrary first record. The root ChVI still needs its hash.
   const destination=lowerPilot?(q||groupItems[0]).href:q?.href||(g.route==="../../thu-vien/tu-luan/"?(regular[0]||g.items[0]).href:g.route);
   a.href=safeHref(destination);
   if(lowerPilot){
    if(groupItems?.length>1)a.addEventListener("click",e=>{e.preventDefault();chooseGroup(groupItems,groupItems[0].groupTitle,a)});
    else followItem(a,q||groupItems[0],a);
   }
   if(lowerPilot&&groupItems)a.dataset.slmLowerGroup=groupItems[0].groupKey;
   if(isTopic)a.dataset.slmLibraryTopic=g.number;else{a.dataset.slmWrittenGrade=gradeOf(g);a.dataset.slmLibraryChapter=g.number;}
   if(q){a.dataset.slmLibraryItem=q.id;
    if(a25Consolidated&&q.origin==="anchor25"){if(!Array.isArray(q.relatedTopics)||!q.relatedTopics.length)throw Error("THCS_LIBRARY_A25_RELATIONS");a.dataset.slmA25Related=q.relatedTopics.join(",");a.dataset.slmA25Representative=String(q.representative);}
    const a25Label=a25Consolidated&&q.origin==="anchor25"?" · "+(q.representative?"Bài tiêu biểu":"Bài bổ sung"):"";
    tile(a,isTopic?"CĐ"+g.number:g.number,g.kind,q.title,g.title+" · "+(q.depth==="overview_pending_deep_solution"?"Tổng quan · chưa có lời giải sâu":q.role==="anchor"?"Bài mỏ neo":"Bài mẫu")+a25Label,"Xem mẫu");}
   else if(lowerPilot)tile(a,isTopic?"CĐ"+g.number:g.number,g.kind,groupItems[0].groupTitle,g.title+" · "+groupItems.length+" bài tự luận","Làm bài");
   else tile(a,isTopic?"CĐ"+g.number:g.number,g.kind,g.title,g.items.length+" bài tự luận","Làm bài");
   (isTopic?topicGrid:gradeGrid).append(a);
  };
  function renderGroup(g){
   const items=g.items.filter(q=>q.role===(models?"anchor":"written")&&legacyFilter(q));
   if(models){items.forEach(q=>add(g,q));return}
   if(!items.length)return;
   if(!lowerPilot){add({...g,items});return}
   const sets=new Map();
   for(const q of items){if(!sets.has(q.groupKey))sets.set(q.groupKey,[]);sets.get(q.groupKey).push(q)}
   for(const groupItems of sets.values())add(g,null,groupItems);
  }
  function rebuild(){
   gradeGrid.replaceChildren();topicGrid.replaceChildren();
   for(const g of [...sgk].sort((a,b)=>Number(gradeOf(a))-Number(gradeOf(b))||order(a.number)-order(b.number)))renderGroup(g);
   for(const g of topics)renderGroup(g);
  }
  rebuild();
  function rail(label,options,initial,onSelect,attr){
   const bar=el("div","slm-r3-catalog-tabs slm-library-scroll");bar.setAttribute("role","group");bar.setAttribute("aria-label",label);bar.setAttribute(attr,"");
   const buttons=[];let active=initial;
   const sync=()=>buttons.forEach(b=>{const on=b.dataset.value===active;b.setAttribute("aria-pressed",String(on));b.tabIndex=on?0:-1});
   options.forEach(([value,name])=>{const b=el("button","",name);b.type="button";b.dataset.value=value;if(attr==="data-slm-written-grade-rail")b.dataset.grade=value;
    b.onclick=()=>{active=value;sync();onSelect(value);if(b.offsetLeft<bar.scrollLeft)bar.scrollLeft=b.offsetLeft;else if(b.offsetLeft+b.offsetWidth>bar.scrollLeft+bar.clientWidth)bar.scrollLeft=b.offsetLeft+b.offsetWidth-bar.clientWidth};
    b.onkeydown=e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const i=buttons.indexOf(b),next=e.key==="Home"?0:e.key==="End"?buttons.length-1:(i+(e.key==="ArrowLeft"?-1:1)+buttons.length)%buttons.length;buttons[next].click();buttons[next].focus()};buttons.push(b);bar.append(b);
   });sync();return bar;
  }
  const gradeRail=rail("Chọn lớp",grades.map(g=>[String(g),"Lớp "+g]),grade,v=>{grade=v;chapter="all";chapters();render();saveSelection()},"data-slm-written-grade-rail");
  const topicRail=rail("Chọn chuyên đề",topics.map(g=>[g.number,"CĐ"+g.number]),topic,v=>{topic=v;render();saveSelection()},"data-slm-library-topic-rail");
  const pathRail=rail("Học theo",[["sgk","SGK"],["topic","Chuyên đề"]],mode,v=>{mode=v;render();saveSelection()},"data-slm-library-path-rail");
  const a25Rail=a25Consolidated?rail("Bài mẫu ôn thi",[["","Tất cả bài mẫu"],["representative","A25 tiêu biểu"],["all","Toàn bộ A25"]],a25Mode,v=>{a25Mode=v;render();saveSelection()},"data-slm-a25-rail"):null;
  function chapters(){
   if(!models&&!lowerPilot)return;
   const options=[...new Set(sgk.filter(g=>gradeOf(g)===grade).map(g=>g.number))].sort((a,b)=>order(a)-order(b));
   chapterSlot.replaceChildren(rail("Chọn chương",[["all","Tất cả"],...options.map(n=>[n,n==="EXP"?"Trải nghiệm":n==="YEAR"?"Ôn tập cuối năm":"Chương "+n])],chapter,v=>{chapter=v;render();saveSelection()},"data-slm-library-chapter-rail"));
  }
  function render(){
   gradeRail.hidden=gradeGrid.hidden=mode!=="sgk";chapterSlot.hidden=(!models&&!lowerPilot)||mode!=="sgk";topicRail.hidden=topicGrid.hidden=mode!=="topic";
   for(const a of gradeGrid.children)a.hidden=a.dataset.slmWrittenGrade!==grade||((models||lowerPilot)&&chapter!=="all"&&a.dataset.slmLibraryChapter!==chapter);
   let relatedA25=false;
   for(const a of topicGrid.children){
    const isA25=a25Consolidated&&a.hasAttribute("data-slm-a25-related");
    const belongs=a.dataset.slmLibraryTopic===topic||(isA25&&a.dataset.slmA25Related.split(",").includes(topic));
    if(isA25&&belongs)relatedA25=true;
    a.hidden=!belongs||Boolean(a25Mode&&(!isA25||(a25Mode==="representative"&&a.dataset.slmA25Representative!=="true")));
   }
   if(a25Rail)a25Rail.hidden=mode!=="topic"||(!relatedA25&&!a25Mode);
   const visible=[...(mode==="sgk"?gradeGrid:topicGrid).children].filter(a=>!a.hidden),count=visible.length;
   status.textContent=count?count+(models?" bài mẫu":" nhóm bài tự luận")+(lowerPilot&&!models?" · "+visible.reduce((n,a)=>n+Number(a.dataset.slmLowerGroupCount),0)+" bài":""):(models?"Chưa có bài mẫu được tuyển chọn trong mục này.":"Chưa có bài tự luận trong mục này.");
  }
  controls.append(pathRail,gradeRail,chapterSlot,topicRail);if(a25Rail)controls.append(a25Rail);section.append(controls,status,gradeGrid,topicGrid);
  if(lowerPilot){
   // Only one learner catalog. Old query/hash entries resolve here; source
   // records are obtained from the existing renderer, not an old screen.
   for(const n of [...article.children])if(n!==heading)n.remove();
   heading.after(section);mark();chapters();render();
   if(linkedFilters){const clear=el("button","slm-r3-exercise-btn","Xem tất cả bài");clear.type="button";status.after(clear);
    clear.onclick=()=>{linkedFilters=false;clear.remove();rebuild();render();saveSelection();};}
   if(linked&&!models){
    location.replace(nativeHref(linked));return;
   }
   if(linked){
    const target=[...topicGrid.children].find(n=>!n.hidden&&n.dataset.slmLibraryItem===linked.id)||[...topicGrid.children].find(n=>!n.hidden&&n.dataset.slmLowerGroup===linked.groupKey)||topicRail.querySelector('[aria-pressed="true"]');
    openLowerWritten(linked,target,models||linked.model,saveSelection);
   }
   return;
  }
  const oldScreen=models?article.querySelector(":scope > .math-library-entry-grid"):article.querySelector(":scope > .thpt-r4-screen[data-thpt-r4]");
  if(oldScreen){oldScreen.dataset.slmLibraryLegacy="1";
   const after=oldScreen.nextElementSibling;if(after?.matches("p")){after.dataset.slmLibraryLegacy="1";after.hidden=true;}
   const syncLegacy=()=>{
    let id="";try{id=decodeURIComponent(location.hash.slice(1))}catch{}
    const target=id&&document.getElementById(id),show=!models&&target&&oldScreen.contains(target);
    oldScreen.hidden=!show;
    if(show){const input=oldScreen.querySelector("[data-thpt-filter-input]"),select=oldScreen.querySelector("[data-thpt-kind-filter]");
     if(input?.value){input.value="";input.dispatchEvent(new Event("input",{bubbles:true}));}
     if(select&&select.value!=="all"){select.value="all";select.dispatchEvent(new Event("change",{bubbles:true}));}
     requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
    }
   };
   if(!models)window.addEventListener("hashchange",syncLegacy);syncLegacy();
  }
  const oldHeading=models?article.querySelector("#bai-tieu-bieu-trong-thu-vien"):null;
  // Clean the original opening before inserting the new catalog immediately after h1.
  cleanWrittenOpening(oldScreen||oldHeading||null);
  (oldHeading||heading).after(section);mark();chapters();render();
 }
 // Native legacy cards retain their exact anchors; separate the learner views.
 function installNativeWrittenRoles(){
  const raw=document.getElementById("slm-r3-library-role-map"),list=article.querySelector('[data-thpt-filter-list="written"]');
  if(!raw||!list)return;
  const roles=JSON.parse(raw.textContent),cards=[...list.querySelectorAll("[data-thpt-written-canonical]")];if(!cards.length)return;
  for(const card of cards){
   const role=roles[card.dataset.thptWrittenCanonical]||(card.dataset.thptKind==="normal"?"written":card.dataset.thptKind==="anchor"?"anchor":null);
   if(!["written","anchor"].includes(role))throw Error("UNCLASSIFIED_NATIVE_WRITTEN "+card.dataset.thptWrittenCanonical);
   card.dataset.slmWrittenRole=role;
  }
  const rail=el("div","slm-r3-catalog-tabs");rail.dataset.slmNativeWrittenRoles="1";rail.setAttribute("role","group");rail.setAttribute("aria-label","Loại bài");
  const buttons=new Map(),select=role=>{
   list.dataset.slmWrittenView=role;
   for(const [key,b] of buttons){b.setAttribute("aria-pressed",String(role===key));b.tabIndex=role===key?0:-1;}
   for(const c of cards){if(c.dataset.slmWrittenRole!==role)c.style.setProperty("display","none","important");else c.style.removeProperty("display");}
   const nav=document.querySelector(".md-sidebar--secondary .md-nav--secondary");
   for(const link of nav?.querySelectorAll('a[href^="#"]')||[]){const c=cards.find(n=>"#"+n.id===link.getAttribute("href"));if(c){const li=link.closest("li");if(li)li.hidden=c.dataset.slmWrittenRole!==role;}}
  };
  for(const role of ["written","anchor"]){
   if(!cards.some(c=>c.dataset.slmWrittenRole===role))continue;
   const b=el("button","",role==="anchor"?"Bài mẫu tiêu biểu":"Bài tập tự luận");b.type="button";b.dataset.value=role;b.onclick=()=>select(role);
   b.onkeydown=e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const bs=[...buttons.values()],i=bs.indexOf(b),n=e.key==="Home"?0:e.key==="End"?bs.length-1:(i+(e.key==="ArrowLeft"?-1:1)+bs.length)%bs.length;bs[n].click();bs[n].focus();};
   buttons.set(role,b);rail.append(b);
  }
  list.before(rail);
  const sync=()=>{let hash="";try{hash=decodeURIComponent(location.hash.slice(1))}catch{}
   const target=cards.find(c=>c.id===hash);select(target?.dataset.slmWrittenRole||buttons.keys().next().value);
   if(target)requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
  };
  const legacyKind=list.parentElement.querySelector("[data-thpt-kind-filter]");
  if(legacyKind){legacyKind.value="all";legacyKind.hidden=true;for(const label of list.parentElement.querySelectorAll("label"))if(label.htmlFor===legacyKind.id)label.hidden=true;}
  for(const note of list.parentElement.querySelectorAll(":scope > .thpt-r4-lead"))if(/tự làm|tự giải|trên giấy/iu.test(note.textContent))note.remove();
  const nav=document.querySelector(".md-sidebar--secondary .md-nav--secondary");
  if(nav)new MutationObserver(()=>select(list.dataset.slmWrittenView)).observe(nav,{childList:true,subtree:true});
  sync();window.addEventListener("hashchange",sync);
 }
 if(!lower&&route!=="thu-vien/tu-luan"&&route.startsWith("thu-vien/tu-luan"))installNativeWrittenRoles();
 async function renderLowerAnchor25(q){
  // Follow only the canonical public route already present in the catalog.
  // Keep the source article authoritative, including the overview-only items.
  if(!/^A25-(?:00[1-9]|01[01])$/.test(q.id)||!lower)throw Error("THCS_A25_ID");
  const n=q.id.slice(-3),source=new URL(q.href,location.href),prefix=lower[1]+"kien-thuc/25-tong-hop-on-thi-10/";
  const deep=source.pathname===prefix+"anchor-25-"+n+"/"&&!source.hash;
  const overview=source.pathname===prefix+"bai-toan-kinh-dien/"&&source.hash==="#anchor-25-"+n;
  if(source.origin!==location.origin||source.search||(!deep&&!overview))throw Error("THCS_A25_SOURCE");
  const response=await fetch(source.href,{credentials:"same-origin",redirect:"error"});
  if(!response.ok)throw Error("THCS_A25_FETCH");
  const doc=new DOMParser().parseFromString(await response.text(),"text/html"),src=doc.querySelector("article.md-typeset");
  if(!src||src.querySelector("[data-slm-paper-final],[data-readiness-check-v1],template"))throw Error("THCS_A25_BOUNDARY");
  let nodes=[];
  if(deep){
   if(!src.querySelector(":scope > h1")?.textContent.includes(q.id))throw Error("THCS_A25_TITLE");
   nodes=[...src.children].filter(e=>!e.matches("h1,[data-slm-anchor-source-nav]"));
  }else{
   const marker=doc.getElementById("anchor-25-"+n),head=marker?.parentElement?.nextElementSibling;
   if(!marker||marker.parentElement.parentElement!==src||!head?.matches("h2"))throw Error("THCS_A25_FRAGMENT");
   for(let e=head;e;e=e.nextElementSibling){
    if(e!==head&&(e.matches("hr,h2")||e.querySelector('a[id^="anchor-25-"]')))break;
    nodes.push(e);
   }
  }
  if(!nodes.length)throw Error("THCS_A25_EMPTY");
  const card=el("section","md-typeset slm-r3-anchor-content");card.dataset.slmAnchor25=q.id;
  const permitted=new Set(["H2","H3","H4","P","BLOCKQUOTE","STRONG","EM","BR","SPAN","DIV","OL","UL","LI","IMG","DETAILS","SUMMARY","A","HR"]);
  // Strict public static content, no document scripts, forms or event handlers.
  for(const node of nodes){
   for(const item of [node,...node.querySelectorAll("*")]){
    if(!permitted.has(item.tagName)||[...item.attributes].some(a=>/^on/i.test(a.name)||["srcdoc","srcset","style"].includes(a.name)))throw Error("THCS_A25_ELEMENT");
    for(const attr of ["href","src"]){
     if(!item.hasAttribute(attr))continue;
     const url=new URL(item.getAttribute(attr),source.href);
     if(url.origin!==location.origin||!url.pathname.startsWith(lower[1])||!["http:","https:"].includes(url.protocol))throw Error("THCS_A25_LINK");
     item.setAttribute(attr,url.href);
    }
    // The historical IDs remain on the source page. Avoid collisions with
    // the open library; local links still address their original source.
    if(item.id)item.id="slm-modal-"+q.id.toLowerCase()+"-"+item.id;
   }
   card.append(document.importNode(node,true));
  }
  const children=[...card.children];
  const start=deep?children.findIndex(e=>e.matches("h2")&&/^Đề/u.test(e.textContent.trim())):children.findIndex(e=>e.matches("p")&&e.textContent.trim()==="Bài mẫu");
  if(start<0)throw Error("THCS_A25_STEM");
  let stop=start+1;
  for(;stop<children.length;stop++){
   const e=children[stop];
   if(deep?e.matches("h2"):e.matches("p")&&e.firstElementChild?.matches("strong")&&/^(Cách nghĩ|Ý tưởng cốt lõi|Lời giải|Điều cần rút ra)/u.test(e.textContent.trim()))break;
  }
  if(stop<=start+1)throw Error("THCS_A25_STEM_EMPTY");
  const stem=el("div","slm-r3-anchor-stem");stem.dataset.slmTutorPublicStem="1";
  children[start].before(stem);for(const node of children.slice(start,stop))stem.append(node);
  // Canonical public stem only: snapshot before MathJax replaces TeX with
  // rendered/accessibility nodes. Keep block boundaries and original math.
  stem.dataset.slmTutorSourceText=[...stem.children].map(n=>n.textContent.trim()).join(" ").replace(/\s+/g," ").trim();
  return card;
 }
 // One Golden dialog for WX, native Written and canonical A25 models.
 let lowerWrittenDialog=null;
 function openLowerWritten(q,trigger,models=false,onClose,nativeNode=null){
  const native=!!nativeNode&&q?.origin==="sgk"&&/^THCS-G[6-9]-CH[IVX]+-B\d+-W\d+$/.test(q.id);
  const a25=models&&q?.origin==="anchor25"&&/^A25-(?:00[1-9]|01[01])$/.test(q.id);
  if(!native&&!a25&&(q?.origin!=="legacy"||!/^WX[A-Z0-9-]+$/.test(q.id)))throw Error("THCS_WRITTEN_ID");
  const runtime=window.THPT_GOLDEN_RUNTIME,renderer=window.SLMWrittenLibraryV1;
  if(!runtime?.bindDialog||(!native&&!a25&&!renderer?.renderItem))throw Error("THCS_WRITTEN_RENDERER");
  if(!lowerWrittenDialog){
   const dialog=el("dialog","thpt-r4-practice-dialog"),bar=el("div","thpt-r4-modal-top"),head=el("div","thpt-r4-modal-heading"),h=el("h2"),close=el("button","topic01-close","Đóng ×"),body=el("div","thpt-r4-modal-main");
   close.type="button";close.dataset.thptModalClose="";close.setAttribute("aria-label","Đóng bài");
   head.append(h);bar.append(head,close);dialog.append(bar,body);document.body.append(dialog);
   const d={dialog,h,body,sequence:0,after:null,restore:null};
   d.lifecycle=runtime.bindDialog({dialog,closeButton:close,onClose:()=>{d.sequence++;if(d.restore){d.restore();d.restore=null;}else{try{window.MathJax?.typesetClear?.([body]);}catch{}}body.replaceChildren();const fn=d.after;d.after=null;fn?.();}});
   lowerWrittenDialog=d;
  }
  const d=lowerWrittenDialog;if(d.dialog.open)throw Error("THCS_WRITTEN_ALREADY_OPEN");const token=++d.sequence;
  d.after=onClose;d.dialog.dataset.slmLowerItemModal=q.id;
  const dedicated=!models&&!!article.querySelector("[data-slm-written-uniform]");
  d.dialog.toggleAttribute("data-slm-dedicated-written",dedicated);
  const polish=card=>{
   if(!dedicated)return;
   for(const n of card.querySelectorAll(".written-help-action,.written-exercise-links a,.thpt-r4-formative-actions summary,.thpt-r4-remediation-link")){
    const label=n.textContent.trim();
    const clean=label.replace(/^[💡📖↶]\s*/u,"").replace(/\s*→$/u,"").replace(/^Đáp án \/ Lời giải$/u,"Lời giải").replace(/^Hướng dẫn$/u,"Lời giải").replace(/^Rubric\s*·/u,"Tự đối chiếu ·").replace(/Practice Room/g,"Luyện tập");
    if(clean!==label)n.textContent=clean;
   }
  };
  d.dialog.setAttribute("aria-label",models?"Bài mẫu tiêu biểu":"Bài tự luận");
  d.h.textContent=q.title;
  if(native){const parent=nativeNode.parentNode,next=nativeNode.nextSibling;d.restore=()=>parent.insertBefore(nativeNode,next?.parentNode===parent?next:null);polish(nativeNode);d.body.replaceChildren(nativeNode);d.lifecycle.open(trigger);return;}
  d.body.replaceChildren(el("p","","Đang tải bài…"));d.lifecycle.open(trigger);
  // Render to a detached staging host so a slow request cannot reopen a
  // closed/replaced item. Attach only the current reviewed card.
  const host=el("div");
  (a25?renderLowerAnchor25(q):renderer.renderItem(q.id,host)).then(card=>{
   if(d.sequence!==token||!d.dialog.open)return;
   polish(card);d.body.replaceChildren(card);if(window.MathJax?.typesetPromise)window.MathJax.typesetPromise([card]).catch(()=>{});
  }).catch(()=>{
   if(d.sequence!==token||!d.dialog.open)return;
   d.body.replaceChildren(el("p","","Không tải được bài. Đóng cửa sổ và thử lại."));
   if(a25){const fallback=el("a","slm-r3-exercise-btn","Mở trang bài mẫu");fallback.href=q.href;d.body.append(fallback);}
  });
 }
 // Cross-path navigation is scoped to published THCS Written pages.
 const writtenReturnKey="slm-written-return-v1";
 function writtenRoute(url){
  return url.origin===location.origin&&url.pathname.startsWith(lower[1])&&/^(?:kien-thuc\/\d{2}-[a-z0-9-]+\/tu-luan|hoc-theo-lop\/lop-[6-9]\/chuong-[ivx]+\/tu-luan)\/$/.test(url.pathname.slice(lower[1].length));
 }
 function bindWrittenCross(a,q){
  a.addEventListener("click",e=>{
   if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   const from=new URL(location.href),to=new URL(a.href);
   if(!writtenRoute(from)||!writtenRoute(to)||from.pathname===to.pathname||to.searchParams.get("pilotItem")!==q.id)return;
   try{
    const token=crypto.randomUUID(),state={token,from:from.href,to:to.pathname,item:q.id,scroll:Math.max(0,scrollY)};
    sessionStorage.setItem(writtenReturnKey,JSON.stringify(state));
    history.replaceState({...history.state,slmWrittenOrigin:state},"",from.href);
    to.searchParams.set("slmReturn",token);
    e.preventDefault();location.assign(to.href);
   }catch{} // Link remains a normal navigation if storage is unavailable.
  });
 }
 function closeWrittenReturn(id){
  // A direct link or reload closes locally and consumes only its item address.
  const clearAddress=()=>{
   const u=new URL(location.href),match=u.searchParams.get("pilotItem")===id||u.hash.slice(1).toUpperCase()===id;
   if(!writtenRoute(u)||!match)return;
   if(u.searchParams.get("pilotItem")===id)u.searchParams.delete("pilotItem");
   if(u.hash.slice(1).toUpperCase()===id)u.hash="";
   u.searchParams.delete("slmReturn");history.replaceState(history.state,"",u.href);
  };
  try{
   const current=new URL(location.href),token=current.searchParams.get("slmReturn");
   if(!token||!writtenRoute(current)||!document.referrer||history.length<2||performance.getEntriesByType("navigation")[0]?.type!=="navigate"){clearAddress();return;}
   const state=JSON.parse(sessionStorage.getItem(writtenReturnKey)||"null");
   if(!state||state.token!==token||state.item!==id||state.to!==current.pathname||current.searchParams.get("pilotItem")!==id){clearAddress();return;}
   const origin=new URL(state.from),referrer=new URL(document.referrer);
   if(!writtenRoute(origin)||origin.origin!==referrer.origin||origin.pathname!==referrer.pathname||origin.search!==referrer.search||origin.pathname===current.pathname){clearAddress();return;}
   sessionStorage.removeItem(writtenReturnKey);
   history.back();
  }catch{try{clearAddress()}catch{}} // Direct links, reload and invalid context close at the destination.
 }
 function restoreWrittenOrigin(grid){
  const restore=e=>{
   const state=history.state?.slmWrittenOrigin;
   if(!state||state.from!==location.href||(!e?.persisted&&performance.getEntriesByType("navigation")[0]?.type!=="back_forward"))return;
   try{const pending=JSON.parse(sessionStorage.getItem(writtenReturnKey)||"null");if(pending?.token===state.token)sessionStorage.removeItem(writtenReturnKey);}catch{}
   const target=[...grid.querySelectorAll("[data-slm-library-item]")].find(a=>a.dataset.slmLibraryItem===state.item);
   requestAnimationFrame(()=>{target?.focus({preventScroll:true});if(Number.isFinite(state.scroll))scrollTo(0,state.scroll);});
  };
  window.addEventListener("pageshow",restore);restore();
 }
 function writtenCard(grid,q,index,href,handler){
  const a=el("a","thpt-r4-tile");a.href=href;a.dataset.slmLibraryItem=q.id;
  tile(a,String(index+1).padStart(2,"0"),"",q.origin==="sgk"?q.groupTitle+" · "+q.title:q.title,"","Mở bài");
  if(handler)a.addEventListener("click",e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();handler(a);});
  grid.append(a);return a;
 }
 function mountDedicatedTopic(data){
  const topic=route.match(/^kien-thuc\/(\d{2})-[a-z0-9-]+\/tu-luan$/)?.[1],section=article.querySelector("[data-slm-lower-topic-written]");
  if(!section||topic!==data.topic||!Array.isArray(data.items)||!data.items.every(q=>(q.primaryTopic===topic||q.origin==="legacy"&&q.relatedTopics?.includes(topic))&&q.role==="written"&&["legacy","sgk"].includes(q.origin)))throw Error("THCS_WRITTEN_PILOT_ROUTE");
  mark();const grid=el("div","thpt-r4-grid");grid.dataset.slmWrittenUniform="1";section.querySelector("[data-slm-lower-topic-items]").append(grid);
  const base=location.origin+lower[1]+"luyen-tap/tu-luan/",local=new Map();
  data.items.forEach((q,i)=>{
   if(q.origin==="legacy"&&q.primaryTopic===topic){
    const a=writtenCard(grid,q,i,"#"+q.id.toLowerCase(),trigger=>openLowerWritten(q,trigger,false,()=>closeWrittenReturn(q.id)));
    local.set(q.id,{q,a});
   }else{
    const u=new URL(q.href,base);if(q.origin==="legacy"&&q.relatedTopics?.includes(topic)){u.pathname=u.pathname.replace(/\/bai-tap\/$/,"/tu-luan/");u.searchParams.set("pilotItem",q.id);}
    if(!writtenRoute(u)||u.searchParams.get("pilotItem")!==q.id)throw Error("THCS_WRITTEN_SGK_TARGET");
    bindWrittenCross(writtenCard(grid,q,i,u.href),q);
   }
  });
  if(!data.items.length)section.append(el("p","","Chưa có bài tự luận."));
  section.dataset.ready="1";restoreWrittenOrigin(grid);
  const id=new URLSearchParams(location.search).get("pilotItem")||location.hash.slice(1).toUpperCase(),hit=local.get(id);
  if(hit)openLowerWritten(hit.q,hit.a,false,()=>closeWrittenReturn(hit.q.id));
 }
 function mountDedicatedChapter(items,topics,raw){
  const run=()=>{
   if(article.dataset.sgkBankReady!=="1")return false;
   const ordinary=items.filter(q=>q.role==="written"),native=new Map();
   for(const q of ordinary.filter(q=>q.origin==="sgk")){
    const card=document.getElementById(q.id.toLowerCase()),content=card?.querySelector(":scope > .thpt-r4-reviewed-formative-card");
    if(!content||card.dataset.thptWrittenCanonical!==q.id||raw.items[q.id]?.exercise_type!=="WRITTEN"||raw.items[q.id]?.interaction?.auto_grade!==false)throw Error("THCS_WRITTEN_NATIVE_TARGET");
    native.set(q.id,{card,content});
   }
   mark();const grid=el("div","thpt-r4-grid");grid.dataset.slmWrittenUniform="1";
   const first=[...native.values()][0]?.card;if(first)first.before(grid);else article.append(grid);
   if(!ordinary.length)grid.after(el("p","","Chưa có bài tự luận."));
   const local=new Map(),base=location.origin+lower[1]+"luyen-tap/tu-luan/";
   ordinary.forEach((q,i)=>{
    if(q.origin==="sgk"){
     const entry=native.get(q.id);entry.card.hidden=true;entry.card.style.setProperty("display","none","important");
     const open=trigger=>openLowerWritten(q,trigger,false,()=>closeWrittenReturn(q.id),entry.content);
     const a=writtenCard(grid,q,i,"#"+q.id.toLowerCase(),open);local.set(q.id,{a,open});
    }else{
     const u=new URL(q.href,base);
     if(u.origin!==location.origin||!u.pathname.startsWith(lower[1]+"kien-thuc/"))throw Error("THCS_WRITTEN_LEGACY_TARGET");
     if(topics.includes(q.primaryTopic)){u.pathname=u.pathname.replace(/\/bai-tap\/$/,"/tu-luan/");u.searchParams.set("pilotItem",q.id);if(!writtenRoute(u))throw Error("THCS_WRITTEN_TOPIC_TARGET");bindWrittenCross(writtenCard(grid,q,i,u.href),q);}
     else writtenCard(grid,q,i,u.href);
    }
   });
   // Historical fragment targets remain; the native public body is moved into the same dialog only on demand.
   restoreWrittenOrigin(grid);
   const id=new URLSearchParams(location.search).get("pilotItem")||location.hash.slice(1).toUpperCase(),hit=local.get(id);
   if(hit)hit.open(hit.a);
   return true;
  };
  if(!run()){const observer=new MutationObserver(()=>{if(run())observer.disconnect();});observer.observe(article,{subtree:true,childList:true,attributes:true,attributeFilter:["data-sgk-bank-ready"]});}
 }
 function scrollNativeWritten(id){
  if(!/^THCS-G[6-9]-CH[IVX]+-B\d+-W\d+$/.test(id||""))return;
  const ready=()=>{
   const card=document.getElementById(id.toLowerCase());
   if(article.dataset.sgkBankReady!=="1"||card?.dataset.thptWrittenCanonical!==id)return false;
   requestAnimationFrame(()=>card.scrollIntoView({block:"start"}));return true;
  };
  if(!ready()){const o=new MutationObserver(()=>{if(ready())o.disconnect()});o.observe(article,{subtree:true,childList:true,attributes:true,attributeFilter:["data-sgk-bank-ready"]});}
 }
 // SGK THCS only: adapt the existing error headings to the Golden disclosure
 // contract. Move original DOM nodes, not re-rendered math or rewritten text.
 function normalizeLowerMistakes(){
  const set=article.querySelector(".tabbed-set");
  const labels=[...(set?.querySelectorAll(":scope > .tabbed-labels > label")||[])];
  const panes=[...(set?.querySelectorAll(":scope > .tabbed-content > .tabbed-block")||[])];
  if(labels.length!==4||panes.length!==4||labels[3].textContent.trim()!=="Lỗi thường gặp")return;
  const pane=panes[3];
  for(const h of [...pane.querySelectorAll(":scope > h3")]){
   const d=el("details","tip"),summary=el("summary","");
   d.dataset.slmR3Mistake="1";
   for(const attr of [...h.attributes])if(attr.name!=="class")summary.setAttribute(attr.name,attr.value);
   summary.append(...h.childNodes);
   h.before(d);d.append(summary);
   let n=h.nextSibling;h.remove();
   while(n){
    if(n.nodeType===1&&(n.matches("h2,h3")||n.matches("details.tip")))break;
    const next=n.nextSibling;d.append(n);n=next;
   }
  }
  pane.dataset.slmR3MistakePane="1";
 }
 function openMistakeHash(){
  if(!location.hash)return;
  let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
  const target=document.getElementById(id),d=target?.closest("details[data-slm-r3-mistake]");
  if(!d||!article.contains(d))return;
  const pane=d.closest(".tabbed-block"),set=pane?.closest(".tabbed-set");
  const panes=[...(set?.querySelectorAll(":scope > .tabbed-content > .tabbed-block")||[])];
  const input=set?.querySelectorAll(":scope > input[type=radio]")[panes.indexOf(pane)];
  d.open=true;
  if(input&&!input.checked)input.click();
  requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
 }
 const syncLessonTabs=()=>{
   for(const rail of article.querySelectorAll("[data-slm-r3-tab-rail]")){
    for(const c of rail.querySelectorAll(":scope > label,:scope > button")){
     if(c.dataset.slmR3LessonTab)continue;
     // Inline priority beats historical per-renderer !important geometry without changing selection.
     const props={"box-sizing":"border-box","height":"42px","min-height":"42px","max-height":"42px","font-size":rail.dataset.slmR3TabRail==="secondary"?"12px":"13px","line-height":"1.4","padding":"9px 12px","white-space":"nowrap","max-width":"none","flex":"1 0 auto"};
     for(const [k,v] of Object.entries(props))c.style.setProperty(k,v,"important");
     c.dataset.slmR3LessonTab="1";
    }
   }
 };
 // Reuse the learning-page heading and page-navigation skin for these
 // unnumbered curriculum units. This does not change route or data ownership.
 const r5Theory=/^sgk\/(?:lop-(?:10|11|12)\/bo-sung\/ly-thuyet|lop-10\/on-tap-cuoi-nam\/kien-thuc|lop-12\/on-tap-cuoi-nam\/tram-on-tap|lop-11\/bo-sung\/on-tap-cuoi-nam\/ly-thuyet)$/.test(route);
 const supplementLesson=/^sgk\/lop-(?:10|11|12)\/(?:bo-sung|on-tap-cuoi-nam)(?:\/[^/]+)?$/.test(route);
 if(supplementLesson||r5Theory){
  article.dataset.slmR3LessonHeader="1";
  article.dataset.slmR3SupplementPage="1";
  const title=article.querySelector(":scope > h1");
  if(title){
   title.dataset.slmR3LessonTitle="1";
   if(/^Toán (?:11|12) · Bài tập ôn tập cuối năm$/u.test(title.textContent.trim()))
    title.textContent=title.textContent.replace("Bài tập ôn tập","Ôn tập");
  }
  for(const nav of article.querySelectorAll("nav.thpt-r4-lesson-tabs")){
   nav.classList.add("thpt-sgk-lesson-nav");
   nav.dataset.sgkLessonNav="1";
   for(const n of nav.querySelectorAll(":scope > span[aria-disabled=true]"))n.classList.add("thpt-sgk-nav-unavailable");
  }
  for(const eyebrow of article.querySelectorAll(".thpt-r4-screen > .thpt-r4-eyebrow"))
   if(/^SGK KẾT NỐI TRI THỨC · TẬP HAI · HOẠT ĐỘNG THỰC HÀNH TRẢI NGHIỆM$/u.test(eyebrow.textContent.trim()))eyebrow.hidden=true;
 }
 if(r5Theory||/^sgk\/(?:lop-10\/bo-sung\/(?:tai-chinh|mang-xa-hoi|hinh-hoc|uoc-tinh-quan-the)|lop-11\/bo-sung\/(?:tai-chinh-tich-luy|cang-mat-ngoai)|lop-12\/bo-sung\/(?:khao-sat-do-thi|tong-ba-vecto|do-gang-tay))$/.test(route)){
  syncLessonTabs();
  new MutationObserver(syncLessonTabs).observe(article,{childList:true,subtree:true,attributes:true,attributeFilter:["data-slm-r3-tab-rail"]});
 }
 if(route==="sgk/lop-11/bo-sung/on-tap-cuoi-nam"){
  const restoreYearTheory=()=>{
   const match=/^#g11-supp-(trig|sequence|limit|explog|deriv|space|volume|stat|prob|integrate)$/i.exec(location.hash);
   if(match)location.replace("ly-thuyet/#m2-"+match[1].toUpperCase());
  };
  restoreYearTheory();window.addEventListener("hashchange",restoreYearTheory);
 }
 if(r5Theory){
  const followTheoryHeading=()=>{
   if(!location.hash)return;
   let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
   const target=document.getElementById(id),pane=target?.closest(".tabbed-block"),set=pane?.closest(".tabbed-set");
   if(!set||!article.contains(set))return;
   const panes=[...set.querySelectorAll(":scope > .tabbed-content > .tabbed-block")];
   const input=set.querySelectorAll(":scope > input[type=radio]")[panes.indexOf(pane)];
   const details=target.closest("details");if(details)details.open=true;
   if(input&&!input.checked)input.click();
   requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
  };
  followTheoryHeading();window.addEventListener("hashchange",followTheoryHeading);
 }
 // Owner 05/12 R3 supplement R3: one learning-page header across both paths.
 const sgkLesson=/^sgk\/(?:lop-([6-9]|11|12)\/)?chuong-[ivx]+\/bai-\d+$/.exec(route);
 const lowerTopicLesson=!!lower&&/^kien-thuc\/\d{2}-[a-z0-9-]+$/.test(route)&&!!article.querySelector("[data-thcs-cd-golden-start]");
 const topicLesson=lowerTopicLesson||/^chuyen-de\/cd(?:0[1-9]|1[0-9]|2[0-2])\/kien-thuc$/.test(route);
 if(sgkLesson||topicLesson){
  article.dataset.slmR3LessonHeader="1";
  const sync=()=>{
   // Presentation-only wording. Keep the signed source, prompt and original
   // disclosure, math DOM and all IDs intact.
   if(sgkLesson)for(const label of article.querySelectorAll("p > strong:first-child")){
    if(/^Vận dụng trên giấy[.:]?$/u.test(label.textContent.trim()))label.textContent=label.textContent.replace("Vận dụng trên giấy","Vận dụng");
   }
   const nav=article.querySelector(sgkLesson?"nav[data-sgk-lesson-nav]":".topic01-release-nav nav.thpt-sgk-lesson-nav,.topic-w1-release-nav nav.thpt-sgk-lesson-nav");
   const hero=nav?.closest(lowerTopicLesson?".topic01-release-nav":".thpt-r4-screen");
   const title=[...article.querySelectorAll(":scope > h1")].find(n=>sgkLesson?/^(?:Toán (?:[6-9]|10|11|12)\s*·\s*)?Bài \d+/u.test(n.textContent.trim()):/^Chuyên đề \d{2}\s*(?:·|–)/u.test(n.textContent.trim()));
   if(title&&nav&&hero){
    if(sgkLesson&&/^Bài \d+/u.test(title.textContent.trim()))title.prepend("Toán "+(sgkLesson[1]||"10")+" · ");
    title.dataset.slmR3LessonTitle="1";
    if(lowerTopicLesson){
     const label=title.textContent.replace(/^(Chuyên đề \d{2})\s*–\s*/u,"$1 · ");
     if(label!==title.textContent)title.textContent=label;
     if(title.nextElementSibling!==hero)title.after(hero);
     let back=hero.querySelector("[data-slm-r3-lesson-back]");
     if(!back){back=el("p","");back.dataset.slmR3LessonBack="1";const a=el("a","","← Tổng quan chuyên đề");a.href=new URL("../",location.href).href;back.append(a);nav.after(back);}
    }else if(title.nextElementSibling!==hero)hero.before(title);
    for(const e of hero.querySelectorAll(":scope > .thpt-r4-eyebrow"))if(!e.hidden)e.hidden=true;
    if(sgkLesson){
     let back=hero.querySelector(":scope > [data-slm-r3-lesson-back]");
     if(!back){back=el("p","slm-r3-lesson-back");back.dataset.slmR3LessonBack="1";const a=el("a","","← Tổng quan chương");a.href=new URL("../",location.href).href;back.append(a);}
     const lead=hero.querySelector(":scope > .thpt-r4-lead");
     if(lead&&lead.nextElementSibling===nav)lead.before(nav);
     if(nav.nextElementSibling!==back)nav.after(back);
    }else{
     const back=hero.querySelector(":scope > .topic01-back,:scope > .topic-w1-back");
     if(back){back.dataset.slmR3LessonBack="1";if(nav.nextElementSibling!==back)nav.after(back);}
     for(const h of article.querySelectorAll(":scope > h1#kien-thuc"))if(h.textContent.trim()==="Kiến thức"&&!h.hidden){h.hidden=true;h.dataset.slmR3RedundantTitle="1";}
    }
   }
   syncLessonTabs();
  };
  sync();
  if(lower&&sgkLesson){normalizeLowerMistakes();openMistakeHash();window.addEventListener("hashchange",openMistakeHash);}
  const observer=new MutationObserver(sync);observer.observe(article,{childList:true,subtree:true,attributes:true,attributeFilter:["data-slm-r3-tab-rail"]});
  return;
 }
 // R3 complete Practice / END page shell. Public canonical routes.
 const exSgk=/^sgk\/(?:lop-([6-9]|11|12)\/)?chuong-([ivx]+)\/(luyen-tap|tu-kiem-tra-chuong)$/.exec(route);
 const exTopic=/^chuyen-de\/cd(0[1-9]|1[0-9]|2[0-2])\/(luyen-tap|tu-kiem-tra)$/.exec(route);
 const annualEnd=route==="sgk/lop-10/on-tap-cuoi-nam/tu-kiem-tra";
 if(exSgk||exTopic||annualEnd){
  const rawNode=document.querySelector("#slm-sgk-public-bank,#slm-cd01-public-bank,#slm-topic-public-bank");
  if(!rawNode)return;
  const raw=JSON.parse(rawNode.textContent),practice=(exSgk?exSgk[3]:exTopic?.[2])==="luyen-tap";
  const roman=["i","ii","iii","iv","v","vi","vii","viii","ix","x"],grade=exSgk?Number(exSgk[1]||10):null;
  const number=exSgk?exSgk[2].toUpperCase():exTopic?.[1],scope=exSgk?"Chương "+number:"CĐ"+number;
  // pathname may include a repository prefix, not just a domain root.
  const site=lower?lower[1]:location.pathname.slice(0,location.pathname.indexOf("/thpt-preview/"))+"/thpt-preview/";
  const part=practice?"luyen-tap":exSgk?"tu-kiem-tra-chuong":"tu-kiem-tra";
  const sgkBase=lower?"hoc-theo-lop/lop-"+grade+"/":grade===10?"sgk/":"sgk/lop-"+grade+"/";
  const here=(lower?native:route).replace(/[^/]+$/,""),target=(n)=>exSgk?site+sgkBase+"chuong-"+roman[n]+"/"+part+"/":site+"chuyen-de/cd"+String(n+1).padStart(2,"0")+"/"+part+"/";
  const index=exSgk?roman.indexOf(exSgk[2]):Number(exTopic?.[1])-1,total=exSgk?(grade===12?6:grade>=7&&grade<=9?10:9):22;
  const hide=n=>{if(n&&!n.hidden){n.dataset.slmR3ExerciseLegacy="1";n.hidden=true}};
  const makeLink=(text,href)=>{const n=el(href?"a":"span","slm-r3-exercise-btn",text);if(href)n.href=href;else n.setAttribute("aria-disabled","true");return n};
  const sync=()=>{
   const surface=practice?article.querySelector('[data-slm-practice-hub="1"]'):article.querySelector('[data-slm-r3-end="1"]');
   if(!surface||(!practice&&!surface.querySelector("[data-slm-r3-end-question]")))return false;
   // The old heading is reused so public anchors remain valid.
   let title=article.querySelector(":scope > h1");
   if(!title){title=el("h1","");article.prepend(title);}
   title.textContent=annualEnd?"Tự kiểm tra cuối năm · Toán 10":(practice?"Luyện tập":"Tự kiểm tra")+" · "+scope;title.dataset.slmR3ExerciseTitle="1";title.hidden=false;
   if(article.firstElementChild!==title)article.prepend(title);
   article.dataset.slmR3ExercisePage=practice?"practice":"end";
   const nav=el("nav","slm-r3-exercise-nav");nav.dataset.slmR3ExerciseNav="1";nav.setAttribute("aria-label","Điều hướng "+scope);
   const prev=makeLink(exTopic&&index>0?"← Chuyên đề trước":"← Trước",index>0?target(index-1):null);
   const next=makeLink(exTopic&&index<total-1?"Chuyên đề sau →":"Sau →",index<total-1?target(index+1):null);
   if(annualEnd){
    nav.append(makeLink("← Tổng quan ôn tập",site+here),makeLink("Ôn lại kiến thức",site+here+"kien-thuc/"),makeLink("Tự luận tổng hợp",site+here+"tu-luan/"));
   }else if(lower){
    nav.append(makeLink("← Tổng quan chương",site+here));
    if(!practice)nav.append(makeLink("Core và Luyện tập",site+here+"luyen-tap/"));
    nav.append(makeLink("Tự luận",site+here+"tu-luan/"));
    if(practice)nav.append(makeLink("Tự kiểm tra",site+here+"tu-kiem-tra-chuong/"));
   }else{
    nav.append(prev,next);
    if(practice){nav.append(makeLink(exSgk?"Tổng quan chương":"Kiến thức",site+here+(exTopic?"kien-thuc/":"")),makeLink("Tự kiểm tra",site+here+(exSgk?"tu-kiem-tra-chuong/":"tu-kiem-tra/")));}
    else nav.append(makeLink("Luyện tập",site+here+"luyen-tap/"));
   }
   title.after(nav);
   // Old chrome is hidden, never remove item nodes, IDs, source shelves or handlers.
   for(const n of article.querySelectorAll(":scope > .topic01-release-nav,:scope > .topic-w1-release-nav,:scope > .topic01-end-nav,:scope > .topic-w1-end-nav"))hide(n);
   for(const n of article.querySelectorAll(":scope > .thpt-r4-screen")){
    if(n===surface||n.contains(surface)){
     for(const e of n.querySelectorAll(":scope > .thpt-r4-eyebrow,:scope > .thpt-r4-lead,:scope > nav.thpt-r4-lesson-tabs"))hide(e);
    }else if(n.querySelector(".thpt-r4-eyebrow,.thpt-r4-lead,nav.thpt-r4-lesson-tabs"))hide(n);
   }
   for(const h of article.querySelectorAll(":scope > h1,.topic-w1-practice-hub > h1,.topic01-golden-hub > h1"))if(h!==title&&!h.closest("[hidden]"))hide(h);
   if(practice){
    // Source-linked Written library navigation for G10/11: generated only from the existing canonical index.
    if(lower){
     const card=el("a","thpt-r4-tile");card.href=site+here+"tu-luan/";tile(card,"≡","","Bài tự luận","","Mở bài tự luận");mark();surface.after(card);
    }
    const data=document.getElementById("slm-r3-practice-written-links");
    if(data){
     const rows=JSON.parse(data.textContent);
     if(rows.length){
      const tile=el("section","slm-r3-written-entry");tile.dataset.slmR3WrittenEntry="1";tile.dataset.slmR3WrittenCount=String(rows.reduce((n,x)=>n+x.count,0));
      const head=el("div","slm-r3-written-head"),copy=el("div","");
      head.append(el("span","slm-r3-written-num","≡"),copy);copy.append(el("small","","Thư viện"),el("h3","","Bài tự luận "+scope));
      const foot=el("div","slm-r3-written-foot"),links=el("div","slm-r3-written-links");foot.append(el("span","",tile.dataset.slmR3WrittenCount+" bài"),links);
      for(const row of rows){const a=makeLink(rows.length===1?"Mở bài tự luận":"Mở "+row.title,site+row.route.replace(/^\.\.\/\.\.\//,""));links.append(a);}
      tile.append(head,foot);surface.after(tile);
     }
    }
    if(!lower){
     const entry=surface.parentElement.querySelector("[data-slm-r3-written-entry] [data-slm-r3-written-open]");
     const writtenLinks=data?article.querySelector("[data-slm-r3-written-entry] .slm-r3-written-links"):null;
     const links=[...writtenLinks?.querySelectorAll("a")||[]];
     if(entry||links.length===1){
      const action=entry||links[0],card=action.closest("[data-slm-r3-written-entry]");
      action.classList.add("slm-r3-exercise-btn");action.dataset.slmR3WrittenNav="1";action.textContent="Tự luận";
      nav.insertBefore(action,nav.lastElementChild);card.remove();
     }else if(links.length>1){
      const card=writtenLinks.closest("[data-slm-r3-written-entry]");
      card.id="bai-tu-luan-chuong";card.tabIndex=-1;
      const action=makeLink("Tự luận","#"+card.id);action.dataset.slmR3WrittenNav="1";
      nav.insertBefore(action,nav.lastElementChild);
     }
    }
    // Exact route duplicates and the old intro above the Topic grid are not learning items.
    for(const p of article.querySelectorAll(":scope > p")){
     const links=[...p.querySelectorAll("a")];
     if(links.length&&links.every(a=>/\/thu-vien\/tu-luan[^/]*\/?$|\/tu-kiem-tra-chuong\/?$|\/tu-kiem-tra\/?$/.test(a.pathname)))hide(p);
     else if(!links.length&&/^(Hãy tự làm bài, kiểm điều kiện|Tự giải và kiểm điều kiện trước khi mở lời giải)/u.test(p.textContent.trim()))hide(p);
    }
    for(const n of article.querySelectorAll(":scope > nav.thpt-r4-lesson-tabs"))hide(n);
   }else{
    surface.dataset.slmR3EndSurface="1";
    // Standard END remains one actual question/card. Keep mixed/optional information visible.
    const mixed=!!raw.retained_written?.length||Object.values(raw.placements||{}).flat().some(p=>p.optional===true);
    surface.dataset.slmR3EndMixed=String(mixed);
    const pager=surface.querySelector("[data-slm-r3-end-pager]"),progress=pager?.previousElementSibling;
    if(progress)progress.dataset.slmR3EndProgress="1";
    for(const n of surface.children){
     if(n===progress||n.matches("[data-slm-r3-end-pager],[data-slm-r3-end-question],[data-slm-r3-end-actions]"))continue;
     if(n.matches("h2,h3")&&/^Tự kiểm tra/u.test(n.textContent.trim()))hide(n);
     else if(n.matches("p")&&/^(Chọn đáp án|Học liệu được xây dựng dựa trên)/u.test(n.textContent.trim()))hide(n);
    }
    // The G12 mixed END preamble is retained in DOM for source parity; remove only
    // the legacy duplicate heading and pre-submit hints, not the special instructions or review.
    for(const n of article.querySelectorAll(":scope > h2"))if(/^Bộ tự kiểm tra cuối chương$/u.test(n.textContent.trim()))hide(n);
    for(const p of article.querySelectorAll(":scope > p"))if(/^(Bài 1: ghi miền xác định, đạo hàm|Vì sao cần phần này\?|Chỉ ghi dự đoán; không mở đáp án trước lượt nộp cuối)/u.test(p.textContent.trim()))hide(p);
   }
   return true;
  };
  if(!sync()){const observer=new MutationObserver(()=>{if(sync())observer.disconnect()});observer.observe(article,{childList:true,subtree:true,attributes:true,attributeFilter:["data-slm-practice-hub","data-slm-r3-end"]});}
  return;
 }
 // Eight canonical supplementary practice/END pages use the same R3 presentation.
 // Retain their activity/station tabs and separate role groups; do not invent
 // an ordinary chapter sequence or merge distinct Written groups.
 const supplement=/^sgk\/lop-(11|12)\/(bo-sung|on-tap-cuoi-nam)\/(luyen-tap(?:-trai-nghiem|-on-tap-cuoi-nam)?|tu-kiem-tra(?:-trai-nghiem)?)$/.exec(route);
 if(supplement&&document.getElementById("slm-sgk-public-bank")){
  const [,grade,unit,part]=supplement,experience=part.endsWith("-trai-nghiem"),practice=part.startsWith("luyen-tap");
  const is11=grade==="11",scope="Toán "+grade+" · "+(experience?"Trải nghiệm":"Ôn tập cuối năm");
  const surfaceSelector=is11?'[data-g11-supp-view]':experience?practice?'[data-g12-xp-practice]':'[data-g12-xp-selfcheck]':practice?'[data-g12-ye-practice]':'[data-g12-ye-selfcheck]';
  const surface=article.querySelector(surfaceSelector);
  if(!surface)return;
  const hide=n=>{if(n&&!n.hidden){n.dataset.slmR3ExerciseLegacy="1";n.hidden=true}};
  const makeLink=(text,href)=>{const a=el("a","slm-r3-exercise-btn",text);a.href=href;return a};
  const apply=()=>{
   const grids=[...surface.querySelectorAll(".thpt-r4-practice-card-grid")];
   const pager=surface.querySelector("[data-slm-r3-end-pager],.g12-xp-end-nav"),question=surface.querySelector("[data-slm-r3-end-question],.g12-xp-end-stage"),actions=surface.querySelector("[data-slm-r3-end-actions],.g12-xp-end-controls");
   if(practice?(!grids.length||!window.SLMR3PracticePresentation):(!pager||!question||!actions||!question.childElementCount))return false;
   const title=article.querySelector(":scope > h1");if(!title)return false;
   article.dataset.slmR3ExercisePage=practice?"practice":"end";article.dataset.slmR3Supplement="1";
   title.textContent=(practice?"Luyện tập":"Tự kiểm tra")+" · "+scope;title.dataset.slmR3ExerciseTitle="1";
   const nav=el("nav","slm-r3-exercise-nav");nav.dataset.slmR3ExerciseNav="1";nav.setAttribute("aria-label","Điều hướng "+scope);
   nav.append(makeLink("Tổng quan","../"));
   if(experience){
    nav.append(makeLink("Kiến thức 1",is11?"../trai-nghiem-e01/":"../trai-nghiem-1/"),makeLink("Kiến thức 2",is11?"../trai-nghiem-e02/":"../trai-nghiem-2/"));
   }else nav.append(makeLink("Kiến thức",is11?"../on-tap-cuoi-nam/":"../tram-on-tap/"));
   nav.append(makeLink(practice?"Tự kiểm tra":"Luyện tập",practice?(experience?"../tu-kiem-tra-trai-nghiem/":"../tu-kiem-tra/"):(experience?"../luyen-tap-trai-nghiem/":is11?"../luyen-tap-on-tap-cuoi-nam/":"../luyen-tap/")));
   title.after(nav);
   surface.dataset.slmR3SuppSurface="1";
   for(const n of article.querySelectorAll(":scope > .thpt-r4-screen")){
    if(n===surface||n.contains(surface)){
     if(n!==surface)n.dataset.slmR3SuppSurface="1";
     for(const e of n.querySelectorAll(":scope > .thpt-r4-eyebrow,:scope > .thpt-r4-lead,:scope > nav.thpt-r4-lesson-tabs"))hide(e);
    }else if(n.querySelector(".thpt-r4-eyebrow,.thpt-r4-lead,nav.thpt-r4-lesson-tabs"))hide(n);
   }
   for(const n of surface.querySelectorAll(":scope > .thpt-r4-eyebrow,:scope > .g11-supp-section-title,:scope > .g11-supp-local-nav"))hide(n);
   if(practice){
    for(const p of surface.querySelectorAll(":scope > p"))if(/^Chọn chủ điểm và thẻ/u.test(p.textContent.trim()))hide(p);
    for(const grid of grids){
     const wrap=grid.closest(".thpt-r4-practice-lesson"),header=wrap?.querySelector(":scope > .thpt-r4-practice-lesson-header");
     if(!header)continue;
     const number=txt(header,".thpt-r4-lesson-number"),groupTitle=txt(header,"h2");
     grid.dataset.slmPracticeHub="1";grid.dataset.slmR3SuppGrid="1";
     for(const card of grid.querySelectorAll(":scope > .thpt-r4-practice-card")){
      const button=card.querySelector("button.thpt-r4-practice-open"),kind=txt(card,".thpt-r4-practice-card-kind"),count=Number(txt(card,"small").match(/^(\d+) câu/)?.[1]);
      if(!button||!kind||!count)throw Error("R3_SUPPLEMENT_TILE_INPUT "+route);
      window.SLMR3PracticePresentation.tile(card,button,number,kind,groupTitle,count);
      const written=kind==="Tự luận";if(written){card.dataset.slmR3SuppWritten="1";button.textContent="Mở bài tự luận";card.querySelector(".slm-r3-tile-count").textContent=count+" bài";}
     }
     header.hidden=false; // legitimate activity/station heading; the tabs retain their original groups.
    }
   }else{
    surface.dataset.slmR3EndSurface="1";surface.dataset.slmR3EndMixed=String(!is11&&!experience);
    pager.dataset.slmR3EndPager="1";question.dataset.slmR3EndQuestion="1";actions.dataset.slmR3EndActions="1";
    const progress=pager.previousElementSibling;if(progress)progress.dataset.slmR3EndProgress="1";
    const steps=[...actions.querySelectorAll("button")].slice(0,2);steps.forEach(b=>b.dataset.slmR3EndStep="1");
    const submit=[...actions.querySelectorAll("button")].find(b=>/^Final Submit|^Nộp bài/u.test(b.textContent.trim()));if(submit)submit.textContent="Nộp bài";
    if(is11)for(const p of surface.querySelectorAll(":scope > p"))if(/^Hoàn thành 11 câu rồi nộp bài/u.test(p.textContent.trim()))hide(p);
    // The G12 XP/YE stage owns its live card. Render only its missing question
    // number; never rebuild answer/draft/submit handlers.
    if(!is11){
     const normalizeQuestion=()=>{
      const card=question.querySelector(":scope > .g12-xp-end-card");if(!card)return;
      if(card.querySelector(".g12-xp-question-number,[data-slm-r3-supp-question-number]"))return;
      const label=progress?.textContent.match(/^Câu \d+/u)?.[0];if(!label)return;
      const h=el("h3","",label);h.dataset.slmR3SuppQuestionNumber="1";card.prepend(h);
     };
     normalizeQuestion();new MutationObserver(normalizeQuestion).observe(question,{childList:true,subtree:true});
    }
   }
   return true;
  };
  if(!apply()){const observer=new MutationObserver(()=>{if(apply())observer.disconnect()});observer.observe(surface,{childList:true,subtree:true,attributes:true,attributeFilter:["data-slm-r3-end"]});}
  return;
 }
 const pilotEnd=lower&&route.match(/^kien-thuc\/(\d{2}-[a-z0-9-]+)\/tu-kiem-tra$/);
 if(pilotEnd){
  const title=article.querySelector(":scope > h1"),marker=article.querySelector("[data-readiness-check-v1]");
  if(title&&marker){
   const choice=article.querySelector("[data-slm-r3-paper-choice]");
   if(choice){
    const start=choice.querySelector("[data-slm-paper-start]"),paper=choice.querySelector("[data-slm-paper-open]");
    if(!start||!paper||!start.dataset.slmAssessmentMeta)throw Error("THCS_PAPER_CHOICE");
    tile(start,"01",start.dataset.slmAssessmentMeta,pilotEnd[1].startsWith("02-")?"Tự kiểm tra tương tác · Lớp 6":"Tự kiểm tra tương tác","Chọn đáp án trực tiếp trên trang.","Bắt đầu làm bài");
    tile(paper,"02","","Đề ôn tập tổng hợp","Làm trên giấy và đối chiếu lời giải, thang điểm.","Mở đề");
   }
   const label="Tự kiểm tra · CĐ"+pilotEnd[1].slice(0,2);
   const text=[...title.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(text)text.textContent=label;
   title.dataset.slmR3ExerciseTitle="1";
   const sync=()=>{
    const time=marker.querySelector(".readiness-time"),progress=marker.querySelector(".readiness-progress");
    if(!time||!progress||!marker.hasAttribute("data-slm-r3-end-surface"))return false;
    progress.before(time);return true;
   };
   if(!sync()){const observer=new MutationObserver(()=>{if(sync())observer.disconnect()});observer.observe(marker,{childList:true,subtree:true,attributes:true,attributeFilter:["data-slm-r3-end-surface"]});}
  }
  return;
 }
 const writtenAlias=document.getElementById("slm-r3-lower-topic-written-alias");
 if(writtenAlias){
  const data=JSON.parse(writtenAlias.textContent),match=route.match(/^kien-thuc\/(\d{2})-[a-z0-9-]+\/bai-tap$/);
  if(!match||match[1]!==data.topic||!Array.isArray(data.items))throw Error("THCS_WRITTEN_ALIAS");
  for(const a of article.querySelectorAll("a[href]")){
   const u=new URL(a.href,location.href);
   if(u.origin===location.origin&&(u.hash==="#bai-tu-luan"||u.pathname===lower[1]+"luyen-tap/tu-luan/"&&u.searchParams.get("topic")==="CT"+data.topic)){a.href="../tu-luan/";a.textContent="Tự luận";}
  }
  const redirect=()=>{
   const hash=location.hash.slice(1).toLowerCase(),item=data.items.find(q=>q.id.toLowerCase()===hash);
   if(hash==="slm-bai-mo-neo"||item?.role==="anchor"){
    const u=new URL(lower[1]+"luyen-tap/bai-mau-tieu-bieu/",location.origin);u.searchParams.set("topic","CT"+data.topic);if(item)u.searchParams.set("pilotItem",item.id);location.replace(u.href);return;
   }
   if(hash==="bai-tu-luan"||item?.role==="written"){
    const u=new URL("../tu-luan/",location.href);if(item){u.searchParams.set("pilotItem",item.id);u.hash=item.id.toLowerCase();}location.replace(u.href);
   }
  };redirect();window.addEventListener("hashchange",redirect);
  const progress=()=>{const summary=article.querySelector("dialog[data-thcs-cd-practice-dialog] .practice-stats-panel > summary");if(!summary)return false;if(summary.textContent!=="Xem tiến độ theo kỹ năng")summary.textContent="Xem tiến độ theo kỹ năng";return true;};
  if(!progress()){const observer=new MutationObserver(()=>{if(progress())observer.disconnect()});observer.observe(article,{childList:true,subtree:true});}
  return;
 }
 if(topicWritten){
  const data=JSON.parse(topicWritten.textContent);
  if(data.dedicated){mountDedicatedTopic(data);return;}
  const topic=route.match(/^kien-thuc\/(\d{2})-[a-z0-9-]+\/bai-tap$/)?.[1];
  const sections={written:article.querySelector("[data-slm-lower-topic-written]"),anchor:article.querySelector("[data-slm-lower-topic-models]")};
  if(!sections.written||topic!==data.topic||!Array.isArray(data.items)||!data.items.every(q=>q.primaryTopic===topic&&["written","anchor"].includes(q.role)&&q.model===(q.role==="anchor")))throw Error("THCS_TOPIC_WRITTEN_ROUTE");
  const pilot=Boolean(article.querySelector(`[data-thcs-cd-golden-page="${topic}:bai-tap"]`));
  if(pilot){
   // Keep the existing catalog as the only place where models are organized.
   // Old links into a model open the exact same item in the model library.
   const anchors=data.items.filter(q=>q.role==="anchor");
   const redirectModel=()=>{
    const hash=location.hash.slice(1).toLowerCase(),item=anchors.find(q=>q.id.toLowerCase()===hash&&q.origin==="legacy");
    if(!item&&hash!=="slm-bai-mo-neo")return false;
    const u=new URL(lower[1]+"luyen-tap/bai-mau-tieu-bieu/",location.origin);
    u.searchParams.set("topic","CT"+topic);if(item)u.searchParams.set("pilotItem",item.id);
    location.replace(u.href);return true;
   };
   if(redirectModel())return;
   window.addEventListener("hashchange",redirectModel);
   sections.anchor?.remove();sections.anchor=null;
   data.items=data.items.filter(q=>q.role==="written");
  }
  const renderer=window.SLMWrittenLibraryV1;
  if(!renderer?.renderItem)throw Error("THCS_WRITTEN_RENDERER");
  const base=location.origin+lower[1]+"luyen-tap/tu-luan/";
  let shortcut=false;
  for(const a of article.querySelectorAll("a[href]")){
   const u=new URL(a.href,location.href);
   if(u.origin===location.origin&&u.pathname===lower[1]+"luyen-tap/tu-luan/"&&u.searchParams.get("topic")==="CT"+topic&&!u.hash){
    if(u.searchParams.get("kind")==="anchor"&&sections.anchor){a.href="#slm-bai-mo-neo";a.textContent="Bài mẫu tiêu biểu";}
    else{a.href="#bai-tu-luan";a.textContent="Bài tập tự luận";shortcut=true;}
   }
   if(a.getAttribute("href")==="#bai-tu-luan")shortcut=true;
  }
  // The Golden banner is intentionally removed. If it held the only
  // Written entry, restore the ordinary jump (not a fifth navigation
  // button or a model group) from the actual canonical role projection.
  if(pilot&&!shortcut&&data.items.some(q=>q.role==="written")){
   const nav=article.querySelector(".topic01-release-nav");
   if(!nav)throw Error("THCS_TOPIC_WRITTEN_NAV");
   const p=el("p",""),a=el("a","","Bài tập tự luận");
   a.href="#bai-tu-luan";p.append(a);nav.after(p);
  }
  if(!pilot&&(!shortcut||sections.anchor)){
   const p=el("p","");
   if(!shortcut){const a=el("a","md-button","Bài tập tự luận");a.href="#bai-tu-luan";p.append(a);}
   if(sections.anchor){const a=el("a","md-button","Bài mẫu tiêu biểu");a.href="#slm-bai-mo-neo";p.append(a);}
   article.querySelector(":scope > h1")?.after(p);
  }
  const renderRole=async(role)=>{
   const section=sections[role],items=data.items.filter(q=>q.role===role);
   if(!section){if(items.length)throw Error("THCS_TOPIC_MISSING_ROLE "+role);return [];}
   const host=section.querySelector("[data-slm-lower-topic-items]");if(!host)throw Error("THCS_TOPIC_ROLE_HOST");
   if(!items.length){host.append(el("p","","Chưa có bài tự luận trong mục này."));section.dataset.ready="1";return [];}
   const own=items.filter(q=>q.origin==="legacy"),linked=items.filter(q=>q.origin!=="legacy");
   const content=el("div","slm-topic-written-cards");host.append(content);
   if(linked.length){
    const h=el("h3","",role==="anchor"?"Bài mẫu liên quan":"Bài tự luận liên quan"),grid=el("div","thpt-r4-grid");host.append(h,grid);
    for(const q of linked){
     const u=new URL(q.href,base);if(u.origin!==location.origin||!u.pathname.startsWith(lower[1]))throw Error("THCS_TOPIC_WRITTEN_LINK");
     if(q.origin==="sgk")u.searchParams.delete("pilotItem");
     const a=el("a","thpt-r4-tile");a.href=u.href;a.dataset.slmLibraryItem=q.id;
     tile(a,role==="anchor"?"✦":"≡",q.origin==="sgk"?"SGK":"Ôn thi vào lớp 10",q.origin==="sgk"?q.groupTitle+" · "+q.title:q.title,q.depth==="overview_pending_deep_solution"?"Chưa có lời giải sâu":"",role==="anchor"?"Xem mẫu":"Mở bài");grid.append(a);
    }
   }
   const cards=await Promise.all(own.map(async q=>{
    const slot=el("div","slm-topic-written-slot");slot.dataset.slmTopicWrittenId=q.id;slot.dataset.slmWrittenRole=role;content.append(slot);
    const h=el("h3","",q.title);slot.append(h);const cardHost=el("div");slot.append(cardHost);return renderer.renderItem(q.id,cardHost);
   }));
   if(window.MathJax?.typesetPromise&&cards.length)await window.MathJax.typesetPromise(cards).catch(()=>{});
   section.dataset.ready="1";return cards;
  };
  Promise.all(["written","anchor"].map(renderRole)).then(results=>{
   const cards=results.flat();
   let stopHashAlignment=()=>{};
   const scroll=()=>{
    stopHashAlignment();
    const hash=location.hash,id=hash.slice(1).toLowerCase(),target=cards.find(n=>n.id===id),slot=target?.closest(".slm-topic-written-slot");
    if(!slot)return;
    // Native hash targets are inserted asynchronously. Practice, MathJax and
    // fonts can still move the card after renderRole resolves. Avoid competing
    // smooth animations and align again only if the target leaves the viewport.
    const inputEvents=["wheel","touchstart","pointerdown","keydown"];
    let active=true,frame=0,timer=0,observer=null,first=true;
    const stop=()=>{
     if(!active)return;active=false;
     if(frame)cancelAnimationFrame(frame);
     clearTimeout(timer);observer?.disconnect();
     for(const event of inputEvents)window.removeEventListener(event,stop,true);
    };
    stopHashAlignment=stop;
    const align=()=>{
     frame=0;
     if(!active||location.hash!==hash||!slot.isConnected){stop();return;}
     const rect=slot.getBoundingClientRect();
     if(first||rect.top>=innerHeight||rect.bottom<=0){
      first=false;slot.scrollIntoView({block:"start",behavior:"instant"});
     }
    };
    const schedule=()=>{if(active&&!frame)frame=requestAnimationFrame(align);};
    // A bounded initial alignment only; any learner interaction cancels it.
    for(const event of inputEvents)window.addEventListener(event,stop,{capture:true,passive:true});
    if(typeof ResizeObserver==="function"){
     observer=new ResizeObserver(schedule);
     observer.observe(article);observer.observe(slot);observer.observe(document.documentElement);
    }
    if(document.fonts?.ready)document.fonts.ready.then(schedule,()=>{});
    window.MathJax?.startup?.promise?.then(schedule,()=>{});
    timer=setTimeout(stop,5000);
    schedule();
   };
   scroll();window.addEventListener("hashchange",scroll);
  }).catch(()=>{for(const section of Object.values(sections).filter(Boolean)){section.dataset.ready="error";section.querySelector("[data-slm-lower-topic-items]").replaceChildren(el("p","","Không tải được bài tập. Vui lòng tải lại trang."));}});
  return;
 }
 if(lower&&route==="sgk"){
  const hub=article.querySelector("[data-class-hub]");if(!hub)return;
  const ready=[...hub.querySelectorAll("a[data-class-sgk-chapter]")];if(!ready.length)return;mark();
  const rail=hub.querySelector(".class-grade-tabs");if(rail)rail.classList.add("slm-r3-catalog-tabs");
  for(const a of ready){const kind="Toán "+a.closest("[data-grade-panel]").dataset.gradePanel;tile(a,txt(a,"span"),kind,txt(a,"strong"),txt(a,"small"),"Mở chương");}
  if(ready.length===hub.querySelectorAll(".class-chapter").length){
   for(const n of hub.querySelectorAll(".class-hub-note,.class-grade-intro,.class-hub-footer,.thpt-r4-search>small"))n.hidden=true;
  }
 }else if(lower&&["thu-vien/tu-luan","thu-vien/bai-mau-tieu-bieu"].includes(route)&&document.getElementById("slm-r3-library-projection")){
  mountLibraryCatalog(document.getElementById("slm-r3-library-projection"),route.endsWith("bai-mau-tieu-bieu"),true);
 }else if(lower&&route==="thu-vien"){
  const grid=article.querySelector(".math-library-entry-grid");if(!grid)return;mark();
  const meta=[["≡","Bài tập tự luận","Làm bài"],["✦","Bài mẫu tiêu biểu","Xem mẫu"],["▦","Bản đồ kỹ năng","Xem bản đồ"]];
  const cards=[...grid.querySelectorAll(":scope > a")];if(cards.length===3)cards.forEach((a,i)=>tile(a,meta[i][0],"",meta[i][1],"",meta[i][2]));
 }else if(lower&&/^sgk\/lop-[6-9]\/chuong-[ivx]+\/tu-luan$/.test(route)){
  const title=article.querySelector(":scope > h1");if(title){article.dataset.slmR3ExercisePage="written";title.dataset.slmR3ExerciseTitle="1";}
  const params=new URLSearchParams(location.search),projection=document.getElementById("slm-r3-lower-chapter-projection");
  if(projection){
   const {items,dedicatedTopics=[],dedicated=false}=JSON.parse(projection.textContent),item=params.get("pilotItem")||location.hash.slice(1).toUpperCase();
   const raw=JSON.parse(document.getElementById("slm-sgk-public-bank").textContent);
   if(dedicated||items.some(q=>q.role==="written"&&dedicatedTopics.includes(q.primaryTopic))){mountDedicatedChapter(items,dedicatedTopics,raw);return;}
   if(item&&items.some(q=>q.id===item&&q.origin==="sgk")&&raw.items[item]?.exercise_type==="WRITTEN"&&raw.items[item]?.interaction?.auto_grade===false)scrollNativeWritten(item);
   for(const role of ["written","anchor"]){
    const extra=items.filter(q=>q.origin==="legacy"&&q.role===role);if(!extra.length)continue;
    const section=el("section","");section.setAttribute(role==="anchor"?"data-slm-lower-model-supplement":"data-slm-lower-written-supplement","1");section.append(el("h2","",role==="anchor"?"Bài mẫu tiêu biểu từ Chuyên đề":"Bài tự luận bổ sung từ Chuyên đề"));
    const grid=el("div","thpt-r4-grid");for(const q of extra){
     const u=new URL(q.href,location.origin+lower[1]+"luyen-tap/tu-luan/"),link=el("a","thpt-r4-tile");
     if(u.origin!==location.origin||!u.pathname.startsWith(lower[1]+"kien-thuc/")||!/^\/(?:[^/]+\/)?kien-thuc\/\d{2}-[a-z0-9-]+\/bai-tap\/$/.test(u.pathname)||u.hash!=="#"+q.id.toLowerCase())throw Error("THCS_LIBRARY_SUPPLEMENT_DESTINATION");
     link.href=u.href;link.dataset.slmLibraryItem=q.id;tile(link,role==="anchor"?"✦":"≡","Chuyên đề",q.title,q.groupTitle,role==="anchor"?"Xem mẫu":"Mở bài");grid.append(link);
    }
    section.append(grid);article.append(section);
   }
  }
 }else if(route==="home"){
  const hero=root.querySelector(".thpt-r4-home-hero"),grid=root.querySelector(".thpt-r4-grid"),as=[...grid?.querySelectorAll(":scope > a.thpt-r4-tile")||[]],h=hero?.querySelector("h1");
  if(as.length!==6||!h)return;mark();h.textContent="Hiểu sâu kiến thức. Vững vàng từng chương.";root.prepend(h);
  const illustration=hero.querySelector(".thpt-r4-home-illustration");
  if(illustration){illustration.dataset.slmR3HomeIllustration="1";h.after(illustration);}
  hero.remove();
  root.querySelector(".thpt-r4-home-stats")?.remove();root.querySelector(".thpt-r4-home-subheading")?.remove();
  const meta=[["01","Hành trình học","Lớp → Chương → Bài","Học"],["02","Hành trình học","Kiến thức · Luyện tập · Tự kiểm tra","Học"],["≡","Tài nguyên","Tự luận · Bài mẫu · Bản đồ kỹ năng","Mở thư viện"],["ƒ","Tài nguyên","Mô hình tương tác","Khám phá"],["◷","Theo dõi","Toán THPT","Xem tiến độ"],["?","Hỗ trợ","Cách sử dụng SLM","Mở hướng dẫn"]];
  as.forEach((a,i)=>{const [n,k,d,c]=meta[i];tile(a,n,k,txt(a,"strong"),d,c)});
  const note=root.querySelector(".thpt-r4-footnote"),back=note?.querySelector("a");if(back)note.replaceChildren(back);
 }else if(route===""){
  const as=[...root.querySelectorAll(".thpt-r4-cover > a")];if(as.length!==2)return;mark();const h=root.querySelector("h1");if(h)h.textContent="Chọn chương trình";
  root.querySelector(".thpt-r4-eyebrow")?.remove();root.querySelector(".thpt-r4-lead")?.remove();
  as.forEach((a,i)=>tile(a,i?"THPT":"THCS","Chương trình",txt(a,"strong"),i?"Lớp 10–12":"Lớp 6–9",i?"Mở THPT":"Mở THCS"));
 }else if(!lower&&root.hasAttribute("data-slm-sgk-extension-hub")){
  mark();
  for(const a of root.querySelectorAll(".thpt-r4-grid > a.thpt-r4-tile")){
   tile(a,txt(a,":scope > span"),"",txt(a,"strong"),txt(a,"small"),txt(a,"em"));
   a.querySelector(".slm-r3-catalog-num").setAttribute("aria-hidden","true");
  }
 }else if(route==="sgk"||route==="chuyen-de"||(lower&&route==="kien-thuc")){
  const sgk=route==="sgk",list=root.querySelector("[data-thpt-filter-list]"),input=root.querySelector("[data-thpt-filter-input]");if(!list||!input)return;mark();
  root.querySelector(".thpt-r4-lead")?.remove();root.querySelector(".thpt-r4-search > small")?.remove();
  for(const group of list.querySelectorAll("[data-thpt-filter-group]")){
   const kind=sgk?"Toán "+group.dataset.thptGrade:txt(group,".library-cluster-info strong");
   if(sgk)for(const a of group.querySelectorAll("a[data-thpt-sgk-extension-card]")){
    tile(a,txt(a,".library-topic-number"),kind,txt(a,".library-topic-name"),txt(a,"small"),txt(a,"em"));
    // These cards use symbols, not chapter numbers or additional spoken labels.
    a.querySelector(".slm-r3-catalog-num").setAttribute("aria-hidden","true");
   }
   for(const a of group.querySelectorAll("a[data-thpt-filter-item]")){
    const raw=txt(a,".library-topic-name"),search=a.hasAttribute("data-thpt-search-only"),parts=sgk&&!search?raw.split(" · Bài "):[raw];
    tile(a,txt(a,".library-topic-number"),kind,parts[0],sgk?(parts.length>1?"Bài "+parts.slice(1).join(" · Bài "):"Kiến thức"):(lower?"":"Kiến thức · Luyện tập · Tự kiểm tra"),sgk&&!search?"Mở chương":"Học");
   }
  }
  if(sgk){
   const grades=[...list.querySelectorAll(":scope > details[data-thpt-grade]")];if(grades.length===3){
    const rail=el("div","slm-r3-catalog-tabs");rail.setAttribute("role","tablist");rail.setAttribute("aria-label","Chọn lớp");let active="10";
    const quick=[...article.querySelectorAll(":scope > p")].find(p=>p.textContent.trim().startsWith("Liên kết nhanh Toán 10"));
    const sync=()=>{const searching=!!input.value.trim();list.dataset.r3Searching=String(searching);list.dataset.slmR3SearchGrade=active;
     if(quick)quick.hidden=searching||active!=="10";
     grades.forEach(g=>{g.dataset.r3GradeActive=String(g.dataset.thptGrade===active);g.open=true;
      for(const extra of g.querySelectorAll("[data-thpt-sgk-supplement]"))extra.hidden=searching;});
     [...rail.children].forEach(b=>{const on=b.dataset.grade===active;b.setAttribute("aria-selected",String(on));b.tabIndex=on?0:-1})};
    for(const g of grades){const b=el("button","","Lớp "+g.dataset.thptGrade);b.type="button";b.dataset.grade=g.dataset.thptGrade;b.setAttribute("role","tab");g.id=g.id||"slm-grade-"+g.dataset.thptGrade;b.setAttribute("aria-controls",g.id);b.onclick=()=>{active=b.dataset.grade;input.value=input.value.replace(/\bl[ớo]p\s*(10|11|12)\b/iu,"").replace(/^\s*[,;·]\s*/u,"").trim();sync();list.dispatchEvent(new Event("slm:filter-sgk"));};b.onkeydown=e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const bs=[...rail.children],i=bs.indexOf(b),n=e.key==="Home"?0:e.key==="End"?bs.length-1:(i+(e.key==="ArrowLeft"?-1:1)+bs.length)%bs.length;bs[n].click();bs[n].focus()};rail.append(b)}
    list.addEventListener("slm:select-sgk-grade",e=>{if(grades.some(g=>g.dataset.thptGrade===e.detail)){active=e.detail;sync()}});
    list.before(rail);input.addEventListener("input",sync);sync();list.dispatchEvent(new Event("slm:filter-sgk"));
   }
  }else{
   // One real grid of the original links, not nested details content boxes.
   // The native filter retains the same item nodes/attributes/search text.
   // Group labels have already been copied into each card by tile().
   const cards=[...list.querySelectorAll("a[data-thpt-filter-item]")];
   if(cards.length===(lower?25:22)&&cards.every((card,i)=>Number(card.dataset.thptTopic)===i+1)){
    list.dataset.slmR3TopicList="1";list.replaceChildren(...cards);
   }
  }
  const counter=root.querySelector("[data-thpt-filter-count]");if(counter){const clean=()=>{const v=counter.textContent.replace(/ · Chỉ mục có học liệu hoặc đang đối chiếu$/,"");if(v!==counter.textContent)counter.textContent=v};new MutationObserver(clean).observe(counter,{childList:true,characterData:true,subtree:true});clean()}
 }else if(/^sgk\/(?:lop-(?:[6-9]|1[12])\/)?chuong-[ivx]+$/.test(route)){
  const grid=root.querySelector(".thpt-r4-grid");if(!grid)return;mark();root.querySelector(".thpt-r4-eyebrow")?.remove();const nav=root.querySelector("nav.thpt-r4-lesson-tabs");if(nav)grid.before(nav);
  for(const a of grid.querySelectorAll(":scope > a.thpt-r4-tile")){
   const title=txt(a,"strong"),lesson=/^Bài (\d+)\s*[·.—]\s*(.+)$/u.exec(title);
   tile(a,txt(a,":scope > span"),lesson?"Bài "+lesson[1]:"",lesson?lesson[2]:title,lesson?"Kiến thức":txt(a,"small"),lesson?"Học":txt(a,"em").replace(/\s*→$/,"")||"Mở");
  }
 }else if(!lower&&(route==="thu-vien/tu-luan"||route==="thu-vien/bai-mau-tieu-bieu")){
  const source=document.getElementById("slm-r3-library-projection");if(!source)return;
  mountLibraryCatalog(source,route.endsWith("bai-mau-tieu-bieu"));
  if(route==="thu-vien/tu-luan")installNativeWrittenRoles();
 }else if(route==="thu-vien"){
  const grid=article.querySelector(".math-library-entry-grid");if(!grid)return;mark();const library=route==="thu-vien";
  const as=[...grid.querySelectorAll(":scope > a")];as.forEach((a,i)=>tile(a,i?"✦":"≡",library?(i?"Bài mẫu":"Tự luận"):"Bài mẫu",library?(i?"Bài mẫu tiêu biểu":"Bài tập tự luận"):txt(a,"strong"),library?(i?"Cách giải từng bước":"SGK và Chuyên đề"):txt(a,"span"),i||!library?"Xem mẫu":"Làm bài"));
  if(library){const a=[...article.querySelectorAll("a")].find(a=>/\/ban-do-ky-nang\/?$/.test(a.pathname));if(a&&!grid.contains(a)){const p=a.closest("p");grid.append(a);tile(a,"▦","Kỹ năng","Bản đồ kỹ năng","Kỹ năng đã luyện","Xem bản đồ");if(p)p.remove()}
   // Hide superseded hard-coded inventory, retaining its original DOM links.
   for(const p of article.querySelectorAll(":scope > p"))if(["Bài tập tự luận:","Toán 11:"].includes(p.querySelector(":scope > strong")?.textContent.trim())){p.dataset.slmLibraryLegacy="1";p.hidden=true;}
   for(const li of article.querySelectorAll(":scope > ol > li"))if(li.textContent.trim()==="Dùng bộ lọc theo lớp, chuyên đề, dạng bài, mức độ.")li.textContent="Chọn SGK hoặc Chuyên đề, rồi chọn lớp/chương hoặc chuyên đề phù hợp.";
  }
 }else if(route==="math-lab"){
  const lab=article.querySelector("[data-math-lab-catalog]");if(!lab)return;mark();lab.querySelector(".ml-overline")?.remove();lab.querySelector(".ml-note")?.remove();lab.querySelector(".ml-model-desc")?.remove();
  for(const a of lab.querySelectorAll("[data-ml-card]"))tile(a,String(a.dataset.order).padStart(2,"0"),txt(a,".ml-label"),txt(a,"strong"),txt(a,".ml-desc"),"Khám phá");
 }
})();