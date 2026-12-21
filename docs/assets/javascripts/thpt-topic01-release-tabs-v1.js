/* RELEASE CĐ01: adaptive 2-level knowledge tabs; DOM-only visual grouping.
   No academic text rewrite, grading, network, storage, Tutor or Mastery writes. */
(()=>{"use strict";

const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const topic01TabNames={
 modules:["1. Mệnh đề và lập luận","2. Tập hợp","3. Khoảng và sơ đồ Ven"],
 subs:[["1.1. Mệnh đề và biến","1.2. Phủ định","1.3. Điều kiện cần, đủ","1.4. Tương đương","1.5. Lượng từ"],
 ["2.1. Phần tử và tập con","2.2. Giao và hợp","2.3. Hiệu tập hợp","2.4. Phần bù"],
 ["3.1. Khoảng số","3.2. Đếm phần hợp"]]
};
const displayShortTopic01=(button,label,full)=>{
 if(!label||!full||label.length>=full.length)throw Error("TOP01_SHORT_TAB_SOURCE_HOLD");
 button.textContent=label;button.title=full;button.setAttribute("aria-label",full);
};
const topic01Ready=part=>{document.documentElement.classList.remove("topic01-boot-pending-"+part);document.documentElement.classList.remove("topic01-boot-fallback-"+part);};
const topicRoute=location.pathname.match(/\/thpt-preview\/chuyen-de\/cd(0[1-9]|1[0-9]|2[0-2])\/(?:kien-thuc|luyen-tap|tu-kiem-tra)\/(?:index\.html)?$/);
const bankTopic=topicRoute?"CD"+topicRoute[1]:"CD01";
const sgkRoute=window.THPT_GOLDEN_RUNTIME?.sgkRouteContract?.();
const sgkActive=()=>!!sgkRoute&&!!document.getElementById("slm-sgk-public-bank");
const rw1Math=()=>sgkActive()?null:bankTopic!=="CD01"?(window.SLMTHPTKnowledgeMath||window.SLMTopicRW1Math):window.SLMTopicRW1Math;
// SGK pilot: serialize per-wrapper MathJax work as in the Topic renderer.
// Review creation and disclosure toggle can request the same panel.
let sgkMathChain=Promise.resolve();
const sgkTypeset=root=>{
 sgkMathChain=sgkMathChain.then(async()=>{
  if(!root.isConnected)return;
  if(!window.MathJax?.startup?.promise&&!window.MathJax?.typesetPromise&&document.readyState!=="complete")
   await new Promise(resolve=>window.addEventListener("load",resolve,{once:true}));
  const m=window.MathJax;
  if(m?.startup?.promise)await m.startup.promise;
  if(!root.isConnected)return;
  const pending=[...root.querySelectorAll(".arithmatex")].filter(n=>n.isConnected&&!n.closest("mjx-container")&&!n.querySelector("mjx-container"));
  if(pending.length){
   if(!m?.typesetPromise)throw Error("MathJax unavailable");
   await m.typesetPromise(pending);
  }
 }).catch(error=>console.error("SGK_BANK_MATH_HOLD",error));
 return sgkMathChain;
};
const typeset=n=>{if(sgkActive())return sgkTypeset(n);if(rw1Math())return rw1Math().typeset(n);const m=window.MathJax;if(m?.typesetPromise)m.typesetPromise([n]).catch(()=>{});else if(m?.startup?.promise)m.startup.promise.then(()=>{if(n.isConnected)return m.typesetPromise([n])}).catch(()=>{})};
// CĐ01: keep source inert; never clone rendered MathJax output.
// If startup won the race, recover only the registered original TeX input.
function cloneSource(node){
 if(node.nodeType!==1)return node.cloneNode(false);
 if(node.matches("mjx-container")){
  const item=[...(window.MathJax?.startup?.document?.math||[])].find(i=>i.typesetRoot===node);
  if(!item||typeof item.math!=="string"||item.inputJax?.name!=="TeX")throw Error("TOPIC01_SOURCE_TEX_UNAVAILABLE");
  return document.createTextNode((item.display?"\\[":"\\(")+item.math+(item.display?"\\]":"\\)"));
 }
 const copy=node.cloneNode(false);
 for(const child of node.childNodes)copy.append(cloneSource(child));
 return copy;
}
function parkSource(shelf,nodes){
 const template=el("template");shelf.append(template);
 window.MathJax?.typesetClear?.(nodes.filter(n=>n.nodeType===1));
 template.content.append(...nodes);
}
function clearMath(root){window.MathJax?.typesetClear?.([root])}
function solutionContent(details){
 const out=el("div","thpt-r4-formative-reveal"),clone=cloneSource(details);
 rw1Math().disclosure(clone);
 clone.querySelector(":scope > summary")?.remove();
 out.append(...clone.childNodes);
 return out;
}
function knowledgeStyle(root,pilot=false){
 for(const q of root.querySelectorAll("blockquote")){
  const label=(q.querySelector("strong")?.textContent||"").trim().toLocaleUpperCase("vi");
  const roles={"ĐỊNH NGHĨA":["concept","thpt-r4-knowledge-conclusion thpt-r4-concept-card"],"TÍNH CHẤT":["rule","thpt-r4-knowledge-conclusion thpt-r4-rule-card"],"CÔNG THỨC":["formula","thpt-r4-key-formula"],"KIẾN THỨC CẦN GHI NHỚ":["recap","thpt-r4-knowledge-conclusion"]};
  if(pilot){roles["QUY TẮC"]=roles["TÍNH CHẤT"];roles["HỆ THỨC"]=roles["CÔNG THỨC"];}
  if(!roles[label])continue;const [role,cls]=roles[label],box=el("div",cls);box.dataset.topic01Callout=role;box.setAttribute("role","note");box.append(...q.childNodes);q.replaceWith(box)
 }
 // R-W1: retain complete inline paragraphs and recover source TeX for Knowledge only.
 if(!pilot){if(!rw1Math())throw Error("TOPIC_RW1_MATH_HELPER_MISSING");rw1Math().prepare(root);}
 for(const p of root.querySelectorAll("p")){if(p.querySelector(":scope > strong")?.textContent.trim()!=="Lời giải.")continue;const box=el("div","thpt-g10-example-solution");p.before(box);box.append(p);let n=box.nextElementSibling;while(n&&!n.matches("h2,h3,h4,details,.thpt-r4-knowledge-conclusion,.thpt-r4-key-formula")&&!/^(Vận dụng|Kiểm lại|Ví dụ|Kiểm lỗi|Khám phá kiến thức)/.test(n.textContent.trim())){const following=n.nextElementSibling;box.append(n);n=following}}
}

const thcsPilotRoute=()=>{
 const match=location.pathname.match(/\/kien-thuc\/(01-ban-do-chuong-trinh|02-so-va-phep-tinh|03-ti-le-ti-le-thuc|04-bieu-thuc-dai-so|05-7-hang-dang-thuc|06-phan-tich-da-thuc|07-phan-thuc-dai-so|08-phuong-trinh-bat-phuong-trinh|09-he-phuong-trinh|10-ham-so-do-thi|11-can-thuc|12-phuong-trinh-bac-hai-viete|13-goc-va-duong-thang|14-tam-giac|15-duong-dong-quy|16-tu-giac|17-thales-dong-dang|18-he-thuc-luong|19-duong-tron|20-hinh-hoc-tong-hop|21-thong-ke|22-dai-luong-dac-trung|23-xac-suat|24-bai-toan-thuc-te|25-tong-hop-on-thi-10)\/(?:index\.html)?$/);
 const marker=document.querySelector("[data-thcs-cd-golden-start]");
 return match&&marker?.dataset.thcsCdGoldenStart===match[1].slice(0,2)?marker:null;
};
const init=()=>{
 const pilotStart=thcsPilotRoute(),pilot=!!pilotStart;
 const start=pilotStart||document.querySelector("[data-topic01-knowledge-start]");
 if(!start||start.dataset.ready==="1")return;
 const article=start.closest(".md-typeset"),end=article?.querySelector(pilot?"[data-thcs-cd-golden-end]":"[data-topic01-knowledge-end]");
 if(!article||!end)return;
 let groups;
 if(pilot){
  if(start.parentElement!==article||end.parentElement!==article||end.dataset.thcsCdGoldenEnd!==start.dataset.thcsCdGoldenStart)return;
  const nodes=[];let cursor=start.nextElementSibling;
  while(cursor&&cursor!==end){nodes.push(cursor);cursor=cursor.nextElementSibling}
  if(cursor!==end)return;
  groups=nodes.filter(n=>n.tagName==="H2"&&/^\d+\.\s/.test(n.textContent));
  const expected={"01":[2,1,2],"02":[2,3,2,3,3],"03":[2,2,2,3],"04":[2,3,2,4],"05":[3,4,3],"06":[1,2,3,3],"07":[2,3,2,3],"08":[3,2,2,3,2],"09":[2,4,4,3],"10":[2,2,3,1,1],"11":[3,3,3,2,1],"12":[3,4,3,3,1],"13":[3,4,3,2],"14":[2,3,2,4],"15":[2,3,2,2,2],"16":[4,2,2,2,2],"17":[2,2,4,3],"18":[2,2,4,3,2],"19":[2,3,1,1,2,2,2],"20":[3,5,2,2,3,2],"21":[2,4,2,2,2],"22":[3,1,3,2],"23":[2,2,2,2,3],"24":[2,2,2,2,2,2],"25":[3,3,3,2]}[start.dataset.thcsCdGoldenStart];
  if(groups.length!==expected.length||!groups.every((g,i)=>g.textContent.trim().startsWith((i+1)+". ")))return;
  for(let i=0;i<groups.length;i++){
   const g=groups[i],limit=groups[i+1]||end,subs=[];let n=g.nextElementSibling;
   while(n&&n!==limit){if(n.tagName==="H3")subs.push(n);n=n.nextElementSibling}
   if(n!==limit||subs.length!==expected[i]||!subs.every((h,j)=>h.textContent.trim().startsWith((i+1)+"."+(j+1)+". ")))return;
  }
 }else{
  groups=[...article.children].filter(el=>el.tagName==="H2"&&/^[123]\.\s/.test(el.textContent));
  if(groups.length!==3)return; // progressive enhancement: no learner content hidden on failure
 }
 start.dataset.ready="1";
 article.classList.add("thpt-g10-knowledge-ap1","thpt-g10-first-six-golden","topic01-golden-knowledge");
 document.body.classList.add("thpt-r4-topic-knowledge");
 const root=document.createElement("div");root.className="topic01-knowledge-layout";root.setAttribute("data-topic01-module-layout","true");
 const tabs=document.createElement("nav");tabs.className="thpt-r4-knowledge-tabs thpt-r4-knowledge-modules";
 tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label",pilot?"Mảng kiến thức chuyên đề":"Ba mảng kiến thức Chuyên đề 01");
 article.insertBefore(root,groups[0]);root.appendChild(tabs);
 const outerButtons=[],outerPanels=[];let rw1Prepared=false;
 function activate(buttons,panels,n){
  buttons.forEach((b,i)=>{const selected=i===n;b.classList.toggle("is-active",selected);b.setAttribute("aria-selected",String(selected));b.tabIndex=selected?0:-1;panels[i].hidden=!selected;});
  const active=panels[n];if(active&&rw1Prepared){if(pilot)typeset(active);else if(rw1Math())rw1Math().typeset(active);}
 }
 function bind(buttons,panels){
  buttons.forEach((b,i)=>{
   b.addEventListener("click",()=>activate(buttons,panels,i));
   b.addEventListener("keydown",event=>{const k=event.key;if(!["ArrowLeft","ArrowRight","Home","End"].includes(k))return;event.preventDefault();const next=k==="Home"?0:k==="End"?buttons.length-1:(i+(k==="ArrowRight"?1:-1)+buttons.length)%buttons.length;activate(buttons,panels,next);buttons[next].focus();});
  });activate(buttons,panels,0);
 }
 for(let n=0;n<groups.length;n++){
  const heading=groups[n],next=groups[n+1]||end,id=String(n+1);
  const button=document.createElement("button");button.type="button";
  button.className="thpt-r4-knowledge-tab thpt-r4-knowledge-module-tab";
  button.id="topic01-group-tab-"+id;button.setAttribute("role","tab");
  button.dataset.topic01ModuleTab=id;button.setAttribute("aria-controls","topic01-group-"+id);
  if(pilot){button.textContent=heading.textContent.trim();button.setAttribute("aria-label",button.textContent);}else displayShortTopic01(button,topic01TabNames.modules[n],heading.textContent);
  const panel=document.createElement("section");panel.className="thpt-r4-knowledge-panel thpt-r4-knowledge-module-panel";heading.classList.add("thpt-g10-section-heading");
  panel.id="topic01-group-"+id;panel.dataset.topic01ModulePanel=id;
  panel.setAttribute("role","tabpanel");panel.setAttribute("aria-labelledby",button.id);
  let node=heading;
  while(node&&node!==next){const following=node.nextSibling;panel.appendChild(node);node=following;}
  tabs.appendChild(button);root.appendChild(panel);outerButtons.push(button);outerPanels.push(panel);
  const subHeads=[...panel.children].filter(el=>el.tagName==="H3"&&new RegExp("^"+id+"\\.\\d+\\.").test(el.textContent));
  if(!subHeads.length)continue;
  const wrapper=document.createElement("div");wrapper.className="thpt-r4-knowledge-subgroup";
  const subTabs=document.createElement("nav");subTabs.className="thpt-r4-knowledge-tabs thpt-r4-knowledge-subtabs";
  subTabs.setAttribute("role","tablist");subTabs.setAttribute("aria-label","Nội dung trong mảng "+id);
  panel.insertBefore(wrapper,subHeads[0]);wrapper.appendChild(subTabs);
  const buttons=[],panels=[];
  for(let j=0;j<subHeads.length;j++){
   const header=subHeads[j],until=subHeads[j+1]||null,tabId=id+"-"+(j+1);
   const b=document.createElement("button");b.type="button";b.className="thpt-r4-knowledge-tab";
   b.dataset.topic01Subtab=tabId;b.id="topic01-subtab-"+tabId;b.setAttribute("role","tab");
   b.setAttribute("aria-controls","topic01-content-"+tabId);
   if(pilot){b.textContent=header.textContent.trim();b.setAttribute("aria-label",b.textContent);}else displayShortTopic01(b,topic01TabNames.subs[n]?.[j],header.textContent);
   const p=document.createElement("section");p.className="thpt-r4-knowledge-panel thpt-r4-knowledge-content-panel";
   p.id="topic01-content-"+tabId;p.setAttribute("role","tabpanel");p.setAttribute("aria-labelledby",b.id);
   let child=header;while(child&&child!==until){const nextChild=child.nextSibling;p.appendChild(child);child=nextChild;}
   subTabs.appendChild(b);wrapper.appendChild(p);buttons.push(b);panels.push(p);
  }
  bind(buttons,panels);
 }
 if(pilot){
  // Same Golden controller and classes; no THPT bank, model, scoring or storage.
  knowledgeStyle(root,true);
  // Reuse the approved R3 3+1 shell rather than the old flat callout.
  // Titles are display-only names of the existing mathematical statements.
  const explicit=["01","02","03","04","05","06","07","08","09","11","12","13","14","15","16","17","18","20","21","22","23","24","25"].includes(start.dataset.thcsCdGoldenStart);
  const pilotTitles=start.dataset.thcsCdGoldenStart==="10"?{
   "1-1":["Hàm số"],"1-2":["Đồ thị của hàm số"],"2-1":["Hàm số bậc nhất"],"2-2":["Vẽ đồ thị hàm số bậc nhất"],"4-1":["Hàm số y = ax²","Đỉnh, trục đối xứng và hướng mở"]
  }:{
   "1-1":["Đường tròn"],"2-2":["Tiếp tuyến và bán kính"],"3-1":["Độ dài cung và diện tích hình quạt","Diện tích vành khuyên"],"4-1":["Góc nội tiếp"],"5-2":["Hai góc đối của tứ giác nội tiếp"],"7-2":["Hai dây cắt nhau","Tiếp tuyến và cát tuyến"]
  };
  for(const panel of root.querySelectorAll(".thpt-r4-knowledge-content-panel")){
   if(explicit){
    for(const quote of panel.querySelectorAll("blockquote")){
     const label=quote.querySelector(":scope > p:first-child > strong:first-child");
     if(label&&/^(ĐỊNH NGHĨA|TÍNH CHẤT|QUY TẮC|CÔNG THỨC) — /.test(label.textContent)&&!r3ExplicitKnowledge(quote))
      throw Error("THCS_CD_R3_EXPLICIT_BOX");
    }
    continue;
   }
   const key=panel.id.replace("topic01-content-",""),titles=pilotTitles[key]||[];
   const boxes=[...panel.querySelectorAll("[data-topic01-callout]")];
   if(boxes.length!==titles.length)throw Error("THCS_CD_R3_BOX_COUNT "+key);
   for(const [i,box] of boxes.entries()){
    const label=box.querySelector(":scope > p:first-child > strong:first-child,:scope > strong:first-child");
    const source=label?.textContent.trim(),role=source&&r3Kinds[source.toLocaleLowerCase("vi")];
    if(!role||label.children.length)throw Error("THCS_CD_R3_BOX_LABEL "+key);
    label.textContent=titles[i];r3KnowledgeShell(box,role[0],role[1],label,source);
   }
   // Two existing plain notes, not additional instructional content.
   for(const quote of panel.querySelectorAll("blockquote")){
    const label=quote.querySelector(":scope > p:first-child > strong:first-child");
    if(key==="4-1"&&start.dataset.thcsCdGoldenStart==="10"&&label?.textContent.trim()==="Phạm vi:"){
     label.remove();r3KnowledgeShell(quote,"recap","Lưu ý",el("strong","","Phạm vi áp dụng"),"Phạm vi:");
    }else if(key==="3-1"&&start.dataset.thcsCdGoldenStart==="19"&&!label&&quote.textContent.trim().startsWith("Cả độ dài cung và diện tích hình quạt")){
     r3KnowledgeShell(quote,"recap","Kiến thức cần nhớ",el("strong","","Độ dài cung và diện tích hình quạt"),"Ghi nhớ");
    }
   }
  }
  for(const rail of root.querySelectorAll(".thpt-r4-knowledge-tabs")){
   if(rail.children.length>1){rail.dataset.slmR3TabRail=rail.classList.contains("thpt-r4-knowledge-subtabs")?"secondary":"primary";r3RailColors(rail);}
  }
  rw1Prepared=true;bind(outerButtons,outerPanels);
  const reveal=()=>{
   let id;try{id=decodeURIComponent(location.hash.slice(1))}catch(_){return}
   if(!id)return;
   const target=document.getElementById(id);
   if(!target||!root.contains(target))return;
   const module=target.closest(".thpt-r4-knowledge-module-panel");
   if(module)outerButtons[outerPanels.indexOf(module)]?.click();
   const sub=target.closest(".thpt-r4-knowledge-content-panel");
   if(sub)root.querySelector('[aria-controls="'+sub.id+'"]')?.click();
   requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
  };
  window.addEventListener("hashchange",reveal);
  reveal();typeset(root);start.dataset.r3Ready="1";return;
 }
 // Optional model is additional practice of the visible logic ideas, never a replacement for knowledge.
 const note=document.createElement("aside");note.className="thpt-r4-knowledge-note topic01-model-note";
 note.append("Thử khám phá: ");
 const link=document.createElement("a");link.href="../../../math-lab/models/slm-top01-truth-01/";link.textContent="Mô hình chân trị và mệnh đề trong Math Lab";
 note.appendChild(link);note.append(". Em có thể quay lại học tiếp mà không cần đăng nhập hoặc chấm điểm.");
 const firstSub=outerPanels[0].querySelector(".thpt-r4-knowledge-subgroup");
 if(firstSub)outerPanels[0].insertBefore(note,firstSub);
 // Bind raw FirstTry boundaries before RW1 groups disclosures into SGK pairs.
 if(bankPreview())bankKnowledge(root);
 knowledgeStyle(root);r3TopicKnowledge(root);rw1Prepared=true;
 bind(outerButtons,outerPanels);
 if(bankPreview()){const wanted=new URLSearchParams(location.search).get("outcome");const target=root.querySelector('[data-cd01-first-try="'+(wanted&&/^TOP01-O\d{2}$/.test(wanted)?wanted:"none")+'"]');if(target){const outer=target.closest(".thpt-r4-knowledge-module-panel"),sub=target.closest(".thpt-r4-knowledge-content-panel");outerButtons[outerPanels.indexOf(outer)]?.click();root.querySelector('[aria-controls="'+sub.id+'"]')?.click();}}
 rw1Math().typeset(root);
 topic01Ready("knowledge");
};

/* CĐ01 public Practice ONLY. The existing approved Markdown body remains
   a single source; cards show one original item at a time in shared Golden R4. */

// R01 CD01 pre-cutover adapter: enabled only by the generated preview projection.
// No public route enables this yet. Existing approved DOM stays unchanged otherwise.
let builtBank;
const bankPreview=()=>{
 if(builtBank!==undefined)return builtBank;
 const source=document.getElementById(bankTopic==="CD01"?"slm-cd01-public-bank":"slm-topic-public-bank");
 if(!source)return null;
 const p=JSON.parse(source.textContent);
 if(p.schema!=="slm-thpt-shared-exercise-projection-v1"||(bankTopic==="CD01"?p.status!=="CD01_PUBLIC_BANK":p.status!=="TOPIC_PUBLIC_BANK"||p.topic!==bankTopic))throw Error("TOPIC_BUILD_BANK_HOLD "+bankTopic);
 return builtBank=p;
};
const bankRecord=id=>{const q=bankPreview()?.items[id];if(!q||q.item_id!==id||!q.content_version)throw Error("CD01_CANONICAL_BINDING_HOLD "+id);return q};
const bankPlacements=mode=>{const ps=bankPreview()?.placements["TOPIC:"+bankTopic+":"+mode];if(!Array.isArray(ps)||ps.some((p,i)=>p.order!==i+1))throw Error("CD01_PLACEMENT_HOLD");return ps};
const bankRich=(target,value)=>{
 const r=window.RoadmapRichMath;if(!r)throw Error("CD01_RICH_MATH_HOLD");
 const raw=String(value??"");
 if(sgkRoute?.r5&&/^\[R5-FIGURE:r5-[0-9a-f]{20}\]$/m.test(raw)){
  const refs=JSON.parse(document.getElementById("slm-sgk-public-bank").textContent).figures||{};
  for(const part of raw.split(/(^\[R5-FIGURE:r5-[0-9a-f]{20}\]$)/m)){
   if(!part.trim())continue;
   const name=/^\[R5-FIGURE:(r5-[0-9a-f]{20})\]$/.exec(part);
   if(!name){const block=el("div");bankRich(block,part);target.append(...block.childNodes);continue;}
   const fig=refs[name[1]],site=location.pathname.split("/thpt-preview/")[0];
   if(!fig||!new RegExp("^"+name[1]+"\\.(?:png|svg)$").test(fig.file)||!fig.alt||!fig.caption)throw Error("SGK R5 FIGURE HOLD");
   const figure=el("figure","thpt-r4-plot g12-xp-original-figure"),img=el("img");
   img.src=site+"/assets/images/thpt/six-chapters/"+fig.file;img.alt=fig.alt;img.loading="lazy";
   figure.append(img,el("figcaption","",fig.caption));target.append(figure);
  }
  return target;
 }
 // The canonical bank includes Markdown data tables (e.g. TOP22-T07).
 // Keep the existing safe text/math renderer for cells and all other blocks.
 const lines=raw.split(/\r?\n/),cells=line=>line.trim().replace(/^\||\|$/g,"").split(/(?<!\\)\|/).map(x=>x.trim()),row=line=>/^\s*\|.*\|\s*$/.test(line),separator=line=>row(line)&&cells(line).every(x=>/^:?-{3,}:?$/.test(x));
 if((bankTopic==="CD01"&&!sgkActive())||!lines.some((l,i)=>row(l)&&separator(lines[i+1]||"")))r.render(raw,target);
 else{
  let pending=[];const flush=()=>{if(pending.length){const div=el("div");r.render(pending.join("\n"),div);target.append(...div.childNodes);pending=[]}};
  for(let i=0;i<lines.length;i++){
   if(!row(lines[i])||!separator(lines[i+1]||"")){pending.push(lines[i]);continue}
   flush();const head=cells(lines[i]),table=el("table"),thead=el("thead"),body=el("tbody"),tr=el("tr");
   for(const cell of head){const th=el("th");r.render(cell,th);tr.append(th)}
   thead.append(tr);table.append(thead,body);i+=2;
   for(;i<lines.length&&row(lines[i]);i++){
    const values=cells(lines[i]);if(values.length!==head.length)throw Error("TOPIC_TABLE_COLUMN_HOLD");
    const tr=el("tr");for(const cell of values){const td=el("td");r.render(cell,td);tr.append(td)}body.append(tr)
   }
   i--;target.append(table);
  }flush();
 }
 for(const n of target.querySelectorAll(".ai-math-inline,.ai-math-display"))n.classList.add("arithmatex");
 // R01 G12 mixed Golden practice only. No global CSS, font scaling,
 // clipping, changes to Written/END/Topic, or opt-out markup.
 if(sgkActive()&&(sgkRoute.supplement||sgkRoute.grade>=11&&sgkRoute.part.startsWith("bai-")||sgkRoute.grade===12&&(sgkRoute.mode==="practice"&&sgkRoute.part==="luyen-tap"||sgkRoute.mode==="selfcheck"&&["CHI","CHV"].includes(sgkRoute.chapter)))&&
    ["DIV","H3","P"].includes(target.tagName)&&target.querySelector(".arithmatex")){
  target.dataset.sgkMathScroll="1";
  Object.assign(target.style,{minWidth:"0",maxWidth:"100%",boxSizing:"border-box",overflowX:"auto"});
  // Focusable at creation: layout/MathJax/font changes can create overflow
  // after typesetting or after a previously hidden solution opens.
  target.tabIndex=0;
  target.setAttribute("aria-label","Nội dung toán học — có thể cuộn ngang khi cần");
 }
 return target;
};
// Written display only: keep the canonical payload intact, including TeX and rubric.
// Split only recognized top-level source labels; never guess a hint from solution prose.
const writtenMathPattern=()=>/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/g;
const writtenMask=raw=>raw.replace(writtenMathPattern(),m=>m.replace(/[^\n]/g," "));
const writtenSections=value=>{
 const raw=String(value??""),masked=writtenMask(raw);
 const pattern=/^[ \t]*(?:[-*][ \t]+)?\*\*((?:Gợi ý|Hint|Đáp án|Answer|Lời giải|Bài giải|Solution|Đối chiếu|Author-key|Rubric|Kiểm lỗi|Kiểm lại|D6|Misconception|Khi làm sai|Các bước cần đối chiếu|Xem lời giải|Điều kiện\/giới hạn|Depth note|Written|Chế độ|Không tự cấp điểm Mastery)[^*\n]*)\*\*[ \t]*(?::[ \t]*)?/gim;
 const markers=[...raw.matchAll(pattern)].filter(m=>masked.slice(m.index,m.index+m[0].length).includes("**")&&(/:\s*$/.test(m[1])||/:\s*$/.test(m[0])||/^[ \t]*(?:\n|$)/.test(raw.slice(m.index+m[0].length))));
 const parts=[];
 if(!markers.length||markers[0].index>0){
  const end=markers[0]?.index??raw.length,chunk=raw.slice(0,end);
  if(chunk)parts.push({kind:"solution",label:"",body:chunk,raw:chunk});
 }
 for(let i=0;i<markers.length;i++){
  const m=markers[i],end=markers[i+1]?.index??raw.length;
  const label=raw.slice(m.index,m.index+m[0].length).match(/\*\*([^*\n]+)\*\*/)[1].trim();
  const kind=/^(?:Gợi ý|Hint)\b/iu.test(label)||/^Gợi ý(?:[:\s(]|$)/iu.test(label)?"hint":
   /^Rubric/i.test(label)?"rubric":/^(?:Kiểm lỗi|Kiểm lại|D6|Misconception|Khi làm sai)/i.test(label)?"check":
   /^(?:Điều kiện\/giới hạn|Depth note|Written|Chế độ|Không tự cấp điểm Mastery)/i.test(label)?"note":
   /rubric/i.test(label)?"combined":/^(?:Đáp án|Answer|Author-key)/i.test(label)&&!/lời giải/i.test(label)?"answer":"solution";
  parts.push({kind,label,body:raw.slice(m.index+m[0].length,end),raw:raw.slice(m.index,end)});
 }
 return parts;
};
// Put genuine ordered subparts on separate paragraphs; do not split TeX,
// references such as "ở (b)", or isolated mathematical point labels.
const writtenLayout=(value,numeric=false,afterLabel=false)=>{
 const raw=String(value??""),masked=writtenMask(raw);
 const pattern=numeric?/\(([1-9][0-9]?)\)/g:/\(([a-h])\)|\b([a-h])\)/gi;
 const markers=[...masked.matchAll(pattern)].filter(m=>{
  if(!/^[ \t]+\S/.test(raw.slice(m.index+m[0].length)))return false;
  const before=raw.slice(0,m.index);
  return !before.trim()||/\n[ \t]*$/.test(before)||/(?:[.!?;:]|\\\))[ \t]+$/.test(before)||(afterLabel&&m[1]?.toLowerCase()==="a"&&/\bPhát biểu[ \t]+$/iu.test(before));
 });
 const starts=[];
 for(let i=0;i<markers.length;i++){
  const first=(markers[i][1]||markers[i][2]).toLowerCase();
  if(first!==(numeric?"1":"a"))continue;
  const group=[markers[i]];let next=numeric?2:98;
  for(let j=i+1;j<markers.length;j++){
   const key=(markers[j][1]||markers[j][2]).toLowerCase(),n=numeric?Number(key):key.charCodeAt(0);
   if(n===next){group.push(markers[j]);next++}
   else if(key===first)break;
  }
  if(group.length>1)starts.push(...group.map(m=>m.index));
 }
 let out=raw;
 for(const i of [...new Set(starts)].sort((a,b)=>b-a))if(i>0)out=out.slice(0,i)+"\n\n"+out.slice(i);
 return out;
};
const bankWrittenSection=(part)=>{
 const node=el("section");node.dataset.cd01WrittenSection=part.kind;
 if(part.label){const title=el("p");title.append(el("strong","",part.label));node.append(title)}
 else if(part.kind==="solution"&&part.body.trim()){const title=el("p");title.append(el("strong","","Lời giải:"));node.append(title)}
 // The eight reviewed CĐ12/13 records contain one nested Markdown disclosure.
 // Its existing outer Golden solution panel supplies the disclosure; display the
 // inner summary as a heading, never inject HTML or discard the actual solution.
 const body=part.body.replace(/^[ \t]*<details markdown="1"><summary>([^<]+)<\/summary>[ \t]*$/gm,"**$1**").replace(/^[ \t]*<\/details>[ \t]*$/gm,"");
 if(body.trim())node.append(bankRich(el("div"),writtenLayout(body,part.kind==="rubric")));
 return node;
};
const bankSubmissionId=()=>{const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);return "thpt-"+(sgkActive()?"sgk-g"+sgkRoute.grade+"-"+sgkRoute.chapter.toLowerCase().replace(/_/g,"-"):bankTopic.toLowerCase())+"-"+Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("")};
// Visual R3: one presentation policy for canonical public answer groups.
// Preserve native inputs, option order, callbacks and scorer. No evidence writes.
const boundChoiceLayouts=new WeakSet();
const bankChoiceLayout=group=>{
 group.dataset.slmAnswerLayout="1";
 if(boundChoiceLayouts.has(group))return;
 boundChoiceLayouts.add(group);
 let frame=0;
 const labels=()=>[...group.children].filter(n=>n.matches("label,button.practice-option,button.topic-micro-option"));
 const measure=()=>{
  frame=0;
  if(!group.isConnected){resize.disconnect();mathChanges.disconnect();boundChoiceLayouts.delete(group);return}
  const width=group.clientWidth,opts=labels();
  if(!width)return;
  let cols=1;
  if(opts.length===4&&!opts.some(n=>n.querySelector('mjx-container[display="true"],table,img,br'))){
   const widths=opts.map(n=>{
    const original=n.getAttribute("style");
    n.style.setProperty("width","max-content","important");
    n.style.setProperty("max-width","none","important");
    n.style.setProperty("white-space","nowrap","important");
    const rect=n.getBoundingClientRect();
    const size=Math.max(rect.width,n.scrollWidth+2);
    if(original===null)n.removeAttribute("style");else n.setAttribute("style",original);
    return size;
   });
   const max=Math.max(...widths),gap=7;
   // Owner 14/12: same 4 / 2 / 1 fit policy for public choice surfaces.
   if(max+2<=(width-3*gap)/4)cols=4;
   else if(max+2<=(width-gap)/2)cols=2;
  }
  if(group.style.getPropertyValue("--slm-answer-cols")!==String(cols))
   group.style.setProperty("--slm-answer-cols",String(cols));
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure)};
 const resize=new ResizeObserver(schedule);
 const mathChanges=new MutationObserver(schedule);
 resize.observe(group);
 mathChanges.observe(group,{childList:true,subtree:true,characterData:true});
 document.fonts?.ready.then(schedule);
 schedule();
};
// The existing presentation policy is shared by public SGK, Topic practice, applications and END.
window.SLMTopicPilotAnswerLayout=bankChoiceLayout;
const bankChoices=(root,item,selected,onChange,disabled=false,sgkEnd=false,renderText=bankRich)=>{
 // The existing SGK END shell uses its own answer and choice styling,
 // not the Golden Practice modal fieldset. The canonical input and scorer stay shared.
 const group=el(sgkEnd?"div":"fieldset",sgkEnd?"g10sc-answer":"thpt-r4-formative-choice-group");
 if(sgkActive()&&sgkRoute.grade<=9&&item.interaction.type==="NUMERIC_INPUT"){
  if(sgkEnd)throw Error("numeric formative item in END");
  const label=el("label","","Kết quả"),input=el("input");input.type="text";input.inputMode="decimal";input.autocomplete="off";input.maxLength=120;input.value=selected[0]||"";input.disabled=disabled;label.append(input);group.append(label);root.append(group);input.addEventListener("input",()=>onChange(input.value.trim()?[input.value]:[]));return group;
 }
 group.append(el(sgkEnd?"p":"legend","",item.interaction.type==="MULTIPLE_CHOICE"?"Chọn tất cả đáp án đúng":"Chọn một đáp án"));
 const r3Lower=sgkActive()&&sgkRoute.grade<=9&&document.body.hasAttribute("data-slm-r3-thcs");
 const r3End=(root.hasAttribute("data-slm-r3-end-question")||root.matches(".g12-xp-end-card"))&&(r3Lower||sgkRoute?.r5||/\/thpt-preview\/(?:sgk\/(?:lop-1[12]\/)?chuong-[ivx]+\/tu-kiem-tra-chuong|chuyen-de\/cd\d{2}\/tu-kiem-tra|sgk\/(?:lop-10\/on-tap-cuoi-nam|lop-1[12]\/(?:bo-sung|on-tap-cuoi-nam))\/tu-kiem-tra(?:-trai-nghiem)?)\/(?:index\.html)?$/.test(location.pathname));
 const r3Modal=r3Lower&&root.matches(".topic-w1-question-body")&&sgkRoute.mode==="practice";
 const r3Badge=r3End||r3Modal||root.hasAttribute("data-slm-public-formative");
 if(r3Badge&&item.interaction.type!=="MULTIPLE_CHOICE")group.firstElementChild.dataset.slmR3ChoiceInstruction="single";
 for(const o of item.options){const label=el("label",sgkEnd?"g10sc-choice":"thpt-r4-formative-choice"),input=el("input");input.type=item.interaction.type==="MULTIPLE_CHOICE"?"checkbox":"radio";input.name="cd01-"+item.item_id;input.value=o.id;input.checked=selected.includes(o.id);input.disabled=disabled;const text=el("div","cd01-choice-text");renderText(text,r3Badge?o.text:o.id+". "+o.text);label.append(input);if(r3Badge){const badge=el("span","",o.id);badge.dataset.slmR3AnswerBadge="1";label.append(badge)}label.append(text);group.append(label);input.addEventListener("change",()=>onChange([...group.querySelectorAll("input:checked")].map(n=>n.value)))}
 root.append(group);bankChoiceLayout(group);return group;
};
// R3 display numbering: retain signed source headings, outcome IDs and old anchors.
const singletonKnowledgeRefs=Object.freeze({
 CD02:{number:"1",item:"THPT-TOP02-KFT01",title:"Biến đổi bất phương trình"},
 CD18:{number:"8",item:"THPT-TOP18-T23",title:"Mặt cắt và khoảng cách đến mặt cầu"}
});
function singletonKnowledgeReference(item,value){
 const spec=!sgkActive()&&singletonKnowledgeRefs[bankTopic];
 if(!spec||item.item_id!==spec.item||typeof value!=="string")return value;
 return value.replaceAll("Kiến thức "+spec.number+".1","Kiến thức mục "+spec.number);
}
function normalizeSingletonKnowledge(layout){
 const spec=singletonKnowledgeRefs[bankTopic];
 for(const module of layout.querySelectorAll(".thpt-r4-knowledge-module-panel")){
  const wrapper=module.querySelector(":scope > .thpt-r4-knowledge-subgroup");
  if(!wrapper)continue;
  const panels=wrapper.querySelectorAll(":scope > .thpt-r4-knowledge-content-panel");
  if(panels.length!==1)continue;
  const rail=wrapper.querySelector(":scope > .thpt-r4-knowledge-subtabs"),panel=panels[0];
  const heading=panel.querySelector(":scope > h3");
  // Do not flatten an unreviewed singleton merely because it has one child.
  if(!spec||module.dataset.topicW1ModulePanel!==spec.number||!heading||heading.textContent.trim()!==spec.number+".1. "+spec.title||!rail||rail.children.length!==1)continue;
  // The legacy anchor and hidden programmatic tab remain valid for D6 links.
  heading.textContent=spec.title;
  rail.hidden=true;
  rail.style.setProperty("display","none","important");
  panel.hidden=false;
  panel.setAttribute("role","region");
  if(heading.id)panel.setAttribute("aria-labelledby",heading.id);
  module.dataset.slmSingletonKnowledge="1";
 }
}
const bankReview=(root,item,result,placement=null,includeLink=true,sgkEnd=false,skin=null)=>{
 const review=el("section",skin?skin+"-answer":sgkEnd?"g10sc-review":"thpt-r4-formative-reveal");review.dataset.cd01BankReview="1";
 if(result!==undefined)review.append(el("p",sgkEnd?"g10sc-verdict":"thpt-r4-formative-feedback",result?"Đúng!":"Chưa đúng."));
 if(item.exercise_type==="INTERACTIVE")review.append(bankRich(el("div"),"**Đáp án:** "+(sgkActive()&&sgkRoute.grade<=9&&item.interaction.type==="NUMERIC_INPUT"?item.answer_key:item.interaction.correct_option_ids.join(", "))));
 if(item.exercise_type==="WRITTEN"){
  for(const part of writtenSections(item.worked_solution))if(part.kind!=="hint"&&(part.label||part.body.trim()))review.append(bankWrittenSection(part));
  if(sgkActive()&&sgkRoute.grade<=9&&Array.isArray(item.rubric)){
   const rubric=el("section");rubric.dataset.cd01WrittenSection="rubric";rubric.append(el("h4","","Rubric tự đối chiếu ("+item.rubric_total+" điểm)"));const ul=el("ul");for(const row of item.rubric)ul.append(el("li","",row.criterion+" — "+row.points+" điểm"));rubric.append(ul);review.append(rubric);
  }
 }else{
  const body=bankTopic==="CD01"?writtenLayout(item.worked_solution,false,true):singletonKnowledgeReference(item,item.worked_solution);
  const section=el("div");if(bankTopic==="CD01")section.dataset.cd01ExerciseSolution="1";
  review.append(bankRich(section,"**Lời giải:**"+(body!==item.worked_solution?"\n\n":"\n")+body));
 }
 const remediation=singletonKnowledgeReference(item,placement?.candidate_use?.remediation||item.remediation);
 if(remediation)review.append(bankRich(el("div"),"**Kiểm lỗi:** "+remediation));
 if(sgkActive()&&item.exercise_type==="INTERACTIVE"){
  if(item.check_again)review.append(bankRich(el("div"),"**Kiểm lại:** "+item.check_again));
  if(item.rubric)review.append(bankRich(el("div"),"**Rubric tự đối chiếu:** "+item.rubric));
 }
 if(placement){const cu=placement.candidate_use,targets=cu?.related_practice_item_ids||[];for(let i=0;i<targets.length;i++){const id=targets[i],a=el("a","thpt-r4-remediation-link",sgkActive()?"Luyện "+(cu.practice_collections[i].endsWith(":CORE")?"Core":"Bài")+" "+cu.practice_orders[i]:"Luyện Bài "+cu.practice_orders[i]);const targetChapter=sgkActive()?cu.practice_collections[i].split(":")[2]:null;const targetPath=targetChapter&&targetChapter!==sgkRoute.chapter?"../../chuong-"+targetChapter.slice(2).toLowerCase()+"/luyen-tap/":"../luyen-tap/";a.href=targetPath+"?item="+encodeURIComponent(id);a.dataset.cd01D6Target=id;review.append(a);}}
 if(includeLink)review.append(bankReviewLink(item,placement));root.append(review);typeset(review);return review;
};
const bankReviewLink=(item,placement=null)=>{
 if(sgkActive()){
  if(sgkRoute.r5){
   const a=el("a","thpt-r4-remediation-link","↶ Ôn lại kiến thức");
   const collection=placement?.collection||sgkRoute.collections.find(k=>sgkRoute.groups[k].includes(item.item_id));
   const group=collection?.slice(sgkRoute.prefix.length).split(":")[0];
   const site=location.pathname.split("/thpt-preview/")[0];
   a.href=site+sgkRoute.theory+(group&&group!=="all"?"#m2-"+encodeURIComponent(group):"");return a;
  }
  if(sgkRoute.grade===11&&sgkRoute.supplement){const target=placement?.candidate_use?.legacy_d6_return_item;if(!target)throw Error("SGK G11 supplement D6 missing");const a=el("a","thpt-r4-remediation-link","↶ Ôn lại cách làm");a.href="../"+(sgkRoute.supplement==="EXP"?"luyen-tap-trai-nghiem":"luyen-tap-on-tap-cuoi-nam")+"/#"+target.toLowerCase();return a;}
  if(sgkRoute.supplement){
   const a=el("a","thpt-r4-remediation-link","↶ Ôn lại kiến thức và hướng dẫn D6");
   if(sgkRoute.supplement==="EXP"){
    const m=/^THPT-G12-(EXP0[12])-[CPA](0[1-5])$/.exec(item.item_id);
    if(!m)throw Error("SGK EXP D6 item mismatch");
    a.href="../luyen-tap-trai-nghiem/#"+m[1].toLowerCase()+"-"+Number(m[2]);
   }else{
    const m=/^G12-SGK-YE-O(0[1-6])$/.exec(placement?.legacy_outcome_id||"");
    if(!m)throw Error("SGK YEAR D6 outcome mismatch");
    a.href="../tram-on-tap/#tram-"+m[1];
   }
   return a;
  }
  if(sgkRoute.grade===12&&sgkRoute.mode==="practice"&&placement?.optional){
   const a=el("a","thpt-r4-remediation-link","↶ Ôn lại kiến thức mở rộng sau Bài 17");
   a.href="../mo-rong-sau-bai-17/";return a;
  }
  if(sgkRoute.grade===12&&sgkRoute.chapter==="CHV"&&placement?.optional){const a=el("a","thpt-r4-remediation-link","↶ Ôn lại phần mở rộng sau Bài 17");a.href="../luyen-tap/#b14-optional";return a;}
  const target=placement?.candidate_use?.legacy_d6_return_item;
  if(sgkRoute.grade===12&&target){
   const a=el("a","thpt-r4-remediation-link","↶ Ôn lại Core và hướng dẫn D6");
   a.href="../luyen-tap/#"+target.toLowerCase().replace(/[^a-z0-9-]/g,"-");a.dataset.sgkLegacyD6Target=target;return a;
  }
  const allowed=sgkRoute.lessons.map(String),asLesson=m=>m?String(Number(m[1])):null,lessons=[...new Set((item.skill_ids||[]).map(s=>asLesson(new RegExp("^G"+sgkRoute.grade+"-B(\\d{2})-").exec(s))).filter(s=>allowed.includes(s)))];
  const candidate=placement?.remediation_lesson?String(placement.remediation_lesson):asLesson(/:B(\d{2}):/.exec(placement?.collection||""))||asLesson(new RegExp("^THPT-G"+sgkRoute.grade+"-(?:"+sgkRoute.chapter+"-)?B(\\d{2})-").exec(item.item_id))||asLesson(new RegExp("^THPT-G10-"+sgkRoute.chapter+"-W(\\d{2})").exec(item.item_id))||(lessons.length===1?lessons[0]:null);
  const lesson=allowed.includes(candidate)?candidate:null;
  const a=el("a","thpt-r4-remediation-link","↶ Ôn lại kiến thức"+(lesson?" Bài "+lesson:""));
  a.href=(sgkRoute.written&&sgkRoute.grade>=10?"../../sgk/"+(sgkRoute.grade===11?"lop-11/":"")+"chuong-"+sgkRoute.roman+"/":"../")+(lesson?"bai-"+lesson+"/":"");return a;
 }
 const p=placement||bankPlacements("PRACTICE").find(p=>p.item_id===item.item_id);
 const candidates=bankPlacements("KNOWLEDGE_FIRST_TRY"),exact=candidates.find(x=>x.outcome_id===p?.outcome_id),related=candidates.find(x=>x.candidate_use?.related_practice_item_ids?.includes(item.item_id));
 const outcome=(exact||related)?.outcome_id;
 const link=el("a","thpt-r4-remediation-link","↶ Ôn lại kiến thức");link.href="../kien-thuc/"+(outcome?"?outcome="+encodeURIComponent(outcome):"");return link;
};
// Reuse the native SGK disclosure contract, including open/close and the
// shared .thpt-r4-formative-reveal panel. Render only on deliberate opening.
const bankDisclosure=(label,kind,onOpen)=>{
 const d=el("details","");d.dataset.cd01Disclosure=kind;d.dataset.topicRw1Managed="1";
 d.append(el("summary","",label));
 d.addEventListener("toggle",()=>{if(d.open){onOpen(d);const panel=d.querySelector(".thpt-r4-formative-reveal");if(panel)typeset(panel)}});
 return d;
};
const bankFormativeSubmitRow=(card,label)=>{
 const submitRow=el("div","cd01-submit-row"),submit=el("button","thpt-r4-formative-submit",label),feedback=el("span","thpt-r4-formative-feedback");
 submit.type="button";feedback.setAttribute("role","status");
 submitRow.append(submit,feedback);card.append(submitRow);
 return {submit,feedback};
};
const bankPracticeCard=(card,item,state,rerender,placement=null,reviewExtras=[])=>{
 card.dataset.cd01BankVersion=item.content_version;
 // One public SGK formative control skin, regardless of lesson/grade/modal.
 // END has a separate renderer and never enters this method.
 const sharedSkin=sgkActive()&&item.exercise_type==="INTERACTIVE"&&document.body.hasAttribute("data-slm-r3-shell");
 if(sharedSkin)card.dataset.slmPublicFormative="1";
 const stem=el("div");stem.dataset.slmTutorPublicStem="1";if(item.exercise_type==="WRITTEN")stem.dataset.cd01WrittenStem="1";
 if(sgkActive()&&sgkRoute.supplement)stem.dataset.sgkSupplementStem="1";
 if(bankTopic==="CD01"&&item.exercise_type==="INTERACTIVE")stem.dataset.cd01ExerciseStem="1";
 card.append(bankRich(stem,item.exercise_type==="WRITTEN"?writtenLayout(item.stem):bankTopic==="CD01"?writtenLayout(item.stem,false,true):item.stem));
 const actions=el("div","thpt-r4-formative-actions");
 if(item.exercise_type==="WRITTEN"){
  const hints=writtenSections(item.worked_solution).filter(p=>p.kind==="hint");
  if(hints.length)actions.append(bankDisclosure("💡 Gợi ý","hint",d=>{
   if(!d.querySelector(".thpt-r4-formative-reveal")){const panel=el("div","thpt-r4-formative-reveal");for(const part of hints)panel.append(bankWrittenSection(part));d.append(panel)}
  }));
  actions.append(bankDisclosure("📖 Đáp án / Lời giải","solution",d=>{if(!d.querySelector("[data-cd01-bank-review]")){const review=bankReview(d,item,undefined,placement,false);for(const node of reviewExtras)review.append(node.cloneNode(true))}}),bankReviewLink(item,placement));card.append(actions);return;
 }
 const a=state[item.item_id]??=({selected:[],hints:0,viewed:false,result:null,id:bankSubmissionId(),done:false});
 const group=bankChoices(card,item,a.selected,v=>{a.selected=v},a.done);
 const {submit,feedback}=bankFormativeSubmitRow(card,a.done?"Làm lại":sharedSkin?"Nộp đáp án":"Nộp");
 const showResult=()=>{feedback.textContent=a.done?(a.result?"Đúng!":"Sai."):"";feedback.dataset.result=a.done?(a.result?"correct":"incorrect"):"";};
 showResult();
 submit.onclick=()=>{
  if(a.done){a.done=false;a.result=null;a.selected=[];a.id=bankSubmissionId();rerender();return}
  if(!a.selected.length){feedback.textContent=item.interaction.type==="NUMERIC_INPUT"?"Em hãy nhập kết quả.":"Em hãy chọn đáp án.";return}
  try{
   const input={mode:"practice",submissionId:a.id,items:[item],responses:{[item.item_id]:a.selected},assistance:{[item.item_id]:{hintsUsed:a.hints,fullSolutionViewed:a.viewed}}};
   const r=sgkActive()?window.THPT_GOLDEN_RUNTIME.submitSgkChoices({...input,collection:placement.collection}):window.THPT_GOLDEN_RUNTIME.submitTopicChoices(input);
   if(!r.saved){feedback.textContent="Chưa lưu được kết quả. Em hãy thử lại.";return}
   a.result=r.correct===1;a.done=true;
   for(const input of group.querySelectorAll("input"))input.disabled=true;
   submit.textContent="Làm lại";showResult();
  }catch(e){feedback.textContent="Chưa thể chấm bài. Em hãy kiểm tra lại đáp án."}
 };
 if(item.hints?.length){
  actions.append(bankDisclosure("💡 Gợi ý","hint",d=>{
   // All supplied hints are visible in this disclosure; record actual exposure
   // once, never for a closed panel or solely because the learner submitted.
   a.hints=item.hints.length;
   if(!d.querySelector(".thpt-r4-formative-reveal"))d.append(bankRich(el("div","thpt-r4-formative-reveal"),item.hints.join("\n\n")));
  }));
 }
 actions.append(bankDisclosure("📖 Đáp án / Lời giải","solution",d=>{
  a.viewed=true;
  if(!d.querySelector("[data-cd01-bank-review]")){
   const review=bankReview(d,item,undefined,placement,false);
   const figure=placement?.candidate_use?.solution_figure;
   if(sgkActive()&&figure){
    const match=location.pathname.match(/^(.*?\/)(?:thpt-preview|thpt)\//);
    if(!match||!/^THPT_G10_[A-Z0-9_]+\.svg$/.test(figure.file)||!figure.alt)throw Error("SGK_BANK_FIGURE_HOLD "+item.item_id);
    const img=el("img","thpt-r4-reviewed-solution-figure");img.alt=figure.alt;
    img.src=match[1]+"assets/images/thpt/"+figure.file;img.dataset.thptReviewedFigure=item.item_id;
    review.append(img,el("p","thpt-r4-reviewed-solution-caption","Hình minh họa lời giải"));
   }
  }
 }),bankReviewLink(item,placement));
 card.append(actions);
};

// One learner-facing application shell for canonical FirstTry in both paths.
function bankApplicationShell(label,card){
 const strong=label.querySelector(":scope > strong");
 if(!strong||label.nextElementSibling!==card)throw Error("R3_APPLICATION_BOUNDARY");
 strong.textContent="Vận dụng";
 const shell=el("section","slm-r3-application");shell.dataset.slmApplication="1";
 label.classList.add("slm-r3-app-head");card.classList.add("slm-r3-app-body");
 label.before(shell);shell.append(label,card);
}
// Presentation-only adapter for existing THCS Micro items. The caller owns
// original indices, assistance, grading and persistence; no new bank.
window.SLMGoldenFormativeUI=Object.freeze({
 choices:(root,item,selected,onChange,disabled=false)=>bankChoices(root,item,selected,onChange,disabled,false,(target,value)=>{target.textContent=value;}),
 submitRow:bankFormativeSubmitRow,disclosure:bankDisclosure,applicationShell:bankApplicationShell
});
// R3 static self-check group pilot: native disclosure, original prompt/list
// and answer nodes, no bank item or evidence. Match only audited B17/B18.
// One visual component. All mathematical/text body nodes are moved, not copied.
function r3KnowledgeShell(box,kind,type,label,source){
 const header=el("div","slm-r3-box-head"),body=el("div","slm-r3-box-body");
 box.dataset.slmR3Knowledge=kind;box.dataset.slmR3SourceLabel=source;
 label.classList.add("slm-r3-box-title");header.append(el("span","slm-r3-box-type",type),label);
 body.append(...box.childNodes);
 // A separate source heading paragraph becomes empty when its label moves.
 for(const p of [...body.children])if(p.matches("p")&&!p.textContent.trim()&&!p.children.length)p.remove();
 box.append(header,body);
}
const r3Kinds={"khái niệm":["definition","Khái niệm"],"định nghĩa":["definition","Định nghĩa"],"tính chất":["rule","Tính chất"],"tính chất thừa nhận":["rule","Tính chất thừa nhận"],"cách xác định":["rule","Cách xác định"],"chú ý":["recap","Chú ý"],"định lý":["rule","Định lý"],"định lí":["rule","Định lý"],"quy tắc":["rule","Quy tắc"],"phương pháp":["rule","Phương pháp"],"công thức":["formula","Công thức"],"hệ thức":["formula","Hệ thức"],"kí hiệu":["formula","Kí hiệu"],"ký hiệu":["formula","Ký hiệu"],"kiến thức":["recap","Kiến thức"],"quy tắc kiểm tra":["rule","Quy tắc kiểm tra"],"kiến thức cần ghi nhớ":["recap","Kiến thức cần nhớ"],"kiến thức cần nhớ":["recap","Kiến thức cần nhớ"],"ghi nhớ":["recap","Kiến thức cần nhớ"],"lưu ý":["recap","Lưu ý"]};
function r3ExplicitKnowledge(box){
 const label=box.querySelector(":scope > strong:first-child,:scope > p:first-child > strong:first-child");
 const first=label?.firstChild;
 if(!first||first.nodeType!==3)return false;
 const match=first.nodeValue.match(/^\s*([^—·]+?)\s*[—·]\s*/u),role=match&&r3Kinds[match[1].trim().toLocaleLowerCase("vi")];
 if(!role)return false;
 const source=label.textContent.trim();
 if(!first.nodeValue.slice(match[0].length).trim()&&!label.children.length)return false;
 first.nodeValue=first.nodeValue.slice(match[0].length);
 // Trim a trailing title punctuation only; never serialize MathJax title nodes.
 const last=label.lastChild;
 if(last?.nodeType===3)last.nodeValue=last.nodeValue.replace(/[.:]\s*$/u,"");
 r3KnowledgeShell(box,role[0],role[1],label,source);
 return true;
}
// Legacy SGK semantic cards already carry a reviewed semantic class or
// explicit heading. Preserve title nodes and all formula/body nodes.
function sgkR3LegacyKnowledge(box){
 const label=box.querySelector(":scope > strong:first-child,:scope > p:first-child > strong:first-child");
 const source=label?.textContent.trim();if(!source)return false;
 const text=source.replace(/[.:]\s*$/u,""),bare=r3Kinds[text.toLocaleLowerCase("vi")];
 let role=bare;
 if(!role){
  const prefix=Object.keys(r3Kinds).sort((a,b)=>b.length-a.length).find(k=>text.toLocaleLowerCase("vi").startsWith(k+" "));
  role=prefix?r3Kinds[prefix]:box.matches(".thpt-r4-key-formula")?["formula","Công thức"]:box.matches(".thpt-r4-concept-card")?["definition","Khái niệm"]:box.matches(".thpt-r4-rule-card")?["rule","Tính chất"]:box.matches(".thpt-r4-recap-card")?["recap","Kiến thức cần nhớ"]:null;
 }
 if(!role)return false;
 if(bare&&!label.children.length){
  const pane=box.closest(".tabbed-block");const hs=[...pane?.querySelectorAll("h3,h4")||[]].filter(h=>h.compareDocumentPosition(box)&Node.DOCUMENT_POSITION_FOLLOWING&&!h.querySelector("mjx-container,.arithmatex"));
  const title=hs.at(-1)?.textContent.trim().replace(/^\d+(?:\.\d+)*\.?\s*/u,"");
  if(title)label.textContent=title;
 }
 r3KnowledgeShell(box,role[0],role[1],label,source);return true;
}
// R3 tab chrome is only a visual adapter of the existing native controls.
// R3 Written: the canonical placement order is the learner-visible number.
 // Reuse the existing Material TOC, linking existing canonical card anchors.
 // Never modify the source title, bank ID, answer, rubric or reveal logic.
function sgkR3WrittenChrome(article,jobs){
 const nav=document.querySelector('.md-sidebar--secondary .md-nav--secondary');
 if(!nav||!jobs.length)return;
 const allCards=[...article.querySelectorAll("[data-thpt-written-canonical]")];
 const jobCards=new Set(jobs.map(j=>j.card)),extras=allCards.filter(card=>!jobCards.has(card));
 // The mixed library landing has two legacy illustrations outside the bank.
 // Preserve their content and anchors without inventing placement numbers.
 const legacyLanding=/\/thpt-preview\/thu-vien\/tu-luan\/(?:index\.html)?$/.test(location.pathname);
 const legacyAnchors=new Map([["HPT-WRI-DEMO-01","tu-luan-thuong-demo"],["HPT-WRI-DEMO-ANCHOR-01","bai-mo-neo-demo"]]);
 const validExtras=legacyLanding?extras.length===legacyAnchors.size&&new Set(extras.map(n=>n.dataset.thptWrittenCanonical)).size===legacyAnchors.size&&extras.every(n=>legacyAnchors.get(n.dataset.thptWrittenCanonical)===n.id):extras.length===0;
 const cards=allCards.filter(card=>jobCards.has(card));
 if(!validExtras||cards.length!==jobs.length||jobs.some(({p,card,h},i)=>cards[i]!==card||!card.id||document.getElementById(card.id)!==card||!Number.isInteger(p.order)||p.order<1||!h))throw Error("R3_WRITTEN_TOC_BOUNDARY");
 const title=el("label","md-nav__title","Mục lục");title.htmlFor="__toc";title.prepend(el("span","md-nav__icon md-icon"));
 const list=el("ul","md-nav__list");list.dataset.mdComponent="toc";list.setAttribute("data-md-scrollfix","");
 for(const {p,card,h} of jobs){
  const roleMap=document.getElementById("slm-r3-library-role-map");
  const role=roleMap?JSON.parse(roleMap.textContent)[p.item_id]:null;
  const label=((role?role==="anchor":card.dataset.thptKind==="anchor")?"Bài mỏ neo ":"Bài ")+p.order;
  card.dataset.slmR3Written="1";h.dataset.slmR3SourceTitle=h.textContent.trim();h.textContent=label;
  const eyebrow=card.querySelector(":scope > .thpt-r4-eyebrow");if(eyebrow)eyebrow.hidden=true;
  const li=el("li","md-nav__item"),a=el("a","md-nav__link");a.href="#"+card.id;a.append(el("span","md-ellipsis",label));li.append(a);list.append(li);
 }
 nav.dataset.slmR3WrittenToc="1";nav.replaceChildren(title,list);
}
// Legacy renderers have theme-specific !important rules. Own only the
// approved color properties of marked controls, using CSS state variables
// rather than a second tab controller or a copied selection state.
function r3RailColors(rail){
 for(const control of rail.querySelectorAll(":scope > label,:scope > button")){
  control.style.setProperty("background","var(--r3-tab-control-bg, transparent)","important");
  control.style.setProperty("color","var(--r3-tab-control-ink, var(--r3-tab-muted))","important");
  control.style.setProperty("border-color","var(--r3-tab-control-line, transparent)","important");
  control.style.setProperty("font-weight","var(--r3-tab-control-weight, 500)","important");
 }
}
function sgkR3TabRail(article){
 const set=article.querySelector(":scope > .tabbed-set"),rail=set?.querySelector(":scope > .tabbed-labels");
 const inputs=[...(set?.querySelectorAll(':scope > input[type="radio"]')||[])],labels=[...(rail?.querySelectorAll(":scope > label")||[])];
 const names=["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"];
 if(inputs.length!==4||labels.length!==4||!labels.every((l,i)=>l.htmlFor===inputs[i].id&&l.textContent.trim()===names[i]))return;
 set.dataset.slmR3SgkTabs="1";rail.dataset.slmR3TabRail="primary";r3RailColors(rail);
}
function r3TopicKnowledge(root){
 if(!/^CD(?:0[1-9]|1[0-9]|2[0-2])$/.test(bankTopic))return;
 for(const rail of root.querySelectorAll(".thpt-r4-knowledge-tabs")){
  if(rail.children.length>1){rail.dataset.slmR3TabRail=rail.classList.contains("thpt-r4-knowledge-subtabs")?"secondary":"primary";r3RailColors(rail);}
 }
 const boxes=[...root.querySelectorAll(bankTopic==="CD01"?"[data-topic01-callout]":"[data-topic-w1-callout]")];
 const titles=["Nhận biết mệnh đề và mệnh đề chứa biến","Phủ định đúng nghĩa","Điều kiện cần, đủ và kéo theo","Hai chiều của tương đương","Lượng từ mọi và tồn tại","Phần tử, tập con, hai tập bằng nhau","Giao và hợp tập hợp","Hiệu của hai tập hợp","Tập bù theo vũ trụ U","Khoảng và dấu ngoặc","Đếm phần hợp không lặp","Mệnh đề và tập hợp"];
 if(["CD01","CD02"].includes(bankTopic)&&boxes.length!==(bankTopic==="CD01"?12:21))throw Error("R3_TOPIC_KNOWLEDGE_COUNT "+bankTopic+" "+boxes.length);
 for(const [i,box] of boxes.entries()){
  const label=box.querySelector(":scope > p:first-child > strong:first-child,:scope > strong:first-child");
  if(!label){
   if(bankTopic==="CD08"&&box.closest(".thpt-r4-knowledge-content-panel")?.querySelector("h3")?.textContent.trim().startsWith("2.3. Giới hạn vô cực gần điểm")&&box.dataset.topicW1Callout==="concept"){
    const heading=el("strong","","Điều kiện định nghĩa giới hạn vô cực");
    r3KnowledgeShell(box,"definition","Định nghĩa",heading,"CD08 §2.3: unlabelled formal definition");continue;
   }
   if(["CD01","CD02"].includes(bankTopic))throw Error("R3_TOPIC_KNOWLEDGE_LABEL "+bankTopic+" "+i);
   // Never let an unrecognized legacy quote abort the remaining page.
   continue;
  }
  if(bankTopic!=="CD01"&&r3ExplicitKnowledge(box))continue;
  const source=label.textContent.trim(),role=r3Kinds[source.toLocaleLowerCase("vi")];
  if(!role){
   // Preserve any legacy callout with a non-category source label verbatim.
   // Do not infer classification from old CSS or discard the original text.
   if(["CD01","CD02"].includes(bankTopic))throw Error("R3_TOPIC_KNOWLEDGE_LABEL "+bankTopic+" "+i+" "+source);
   continue;
  }
  const outcome=box.closest(".thpt-r4-knowledge-content-panel")?.querySelector(":scope > h3");
  const topicTitle=box.closest(".md-typeset")?.querySelector("h1.topic-w1-topic-heading")?.textContent.replace(/^Chuyên đề \d{2}\s*·\s*/u,"").trim();
  // The terminal topic recap is global except CD18, whose 40 recap cards
  // belong to individual outcomes. Other bare labels use existing headings.
  const globalRecap=role[0]==="recap"&&i===boxes.length-1&&bankTopic!=="CD18";
  const title=bankTopic==="CD01"?titles[i]:globalRecap?topicTitle:outcome?.textContent.trim().replace(/^\d+\.\d+\.\s*/u,"");
  if(!title){if(["CD01","CD02"].includes(bankTopic))throw Error("R3_TOPIC_KNOWLEDGE_TITLE "+bankTopic);continue;}
  label.textContent=title;r3KnowledgeShell(box,role[0],role[1],label,source);
 }
}
function sgkR3KnowledgeCards(article,lesson){
 // Exact audited pilot mapping, not a class-name heuristic or math rewrite.
 const map={"5":[["Khái niệm — sin và cos của một góc:","definition","Khái niệm","Sin và cos của một góc"],["Ghi nhớ từ hình:","recap","Kiến thức cần nhớ","Từ hình"],["Khái niệm — tan và cot:","definition","Khái niệm","Tan và cot"],["Quy tắc sử dụng công cụ:","rule","Quy tắc","Sử dụng công cụ"],["Ghi nhớ:","recap","Kiến thức cần nhớ","Mối quan hệ giữa các giá trị lượng giác của hai góc bù nhau"]],"6":[["Định lí côsin:","rule","Định lý","Côsin"],["Kiểm phương pháp:","recap","Kiến thức cần nhớ","Kiểm phương pháp"],["Định lí sin:","rule","Định lý","Sin"],["Ghi nhớ:","recap","Kiến thức cần nhớ","Định lí sin"],["Ghi nhớ đo đạc:","recap","Kiến thức cần nhớ","Đo đạc"],["Diện tích theo sin góc xen giữa:","formula","Công thức","Diện tích theo sin góc xen giữa"],["Công thức Heron:","formula","Công thức","Heron"],["Bản đồ lựa chọn:","recap","Kiến thức cần nhớ","Bản đồ lựa chọn"]]};
 const specs=map[lesson],pane=article.querySelector(":scope > .tabbed-set > .tabbed-content > .tabbed-block:nth-child(2)");
 if(!specs||!pane)throw Error("R3_KNOWLEDGE_PILOT_BOUNDARY");
 const boxes=[...pane.querySelectorAll(".thpt-r4-knowledge-conclusion")];
 if(boxes.length!==specs.length)throw Error("R3_KNOWLEDGE_PILOT_COUNT "+lesson+" "+boxes.length);
 const jobs=boxes.map((box,i)=>{
  const [source,kind,type,title]=specs[i],label=box.querySelector(":scope > strong");
  if(!label||label.firstElementChild||label.textContent.trim()!==source)throw Error("R3_KNOWLEDGE_PILOT_LABEL "+lesson+" "+i);
  return {box,label,source,kind,type,title};
 });
 for(const {box,label,source,kind,type,title} of jobs){
  label.textContent=title;r3KnowledgeShell(box,kind,type,label,source);
 }
}
function sgkStaticApplicationGroup(article){
 const set=article.querySelector(":scope > .tabbed-set"),pane=set?.querySelector(":scope > .tabbed-content > .tabbed-block");
 if(!pane)throw Error("R3_STATIC_DISCOVERY_MISSING");
 const jobs=[...pane.querySelectorAll("details.question")].filter(d=>{
  const list=d.previousElementSibling,lead=list?.previousElementSibling,strong=lead?.querySelector(":scope > strong");
  return list?.matches("ol")&&list.children.length===3&&lead?.matches("p")&&/^Vận dụng\.?$/u.test(strong?.textContent.trim()||"")&&/^Đối chiếu(?: ba câu Vận dụng)?$/u.test(d.querySelector(":scope > summary")?.textContent.trim()||"")&&d.querySelectorAll(":scope > ol > li").length===3;
 });
 if(jobs.length!==1)throw Error("R3_STATIC_GROUP_BOUNDARY "+jobs.length);
 const detail=jobs[0],list=detail.previousElementSibling,lead=list.previousElementSibling,strong=lead.querySelector(":scope > strong");
 const header=el("p"),body=el("div");body.dataset.slmStaticApplication="1";
 lead.before(header,body);header.append(strong);body.append(lead,list,detail);
 detail.querySelector(":scope > summary").textContent="Đối chiếu";
 // Generic math-details toggle may race startup or typeset already-rendered
 // native answers. Use the existing serialized SGK math owner instead.
 detail.dataset.topicRw1Managed="1";
 detail.addEventListener("toggle",()=>{if(detail.open)sgkTypeset(detail)});
 bankApplicationShell(header,body);
}
// Presentation only: supplement lessons use the
// existing SGK static Vận dụng shell without changing prompts or answers.
function sgkSupplementStaticApplication(article){
 const head=article.querySelector(":scope > h2#van-dung");
 if(!head||head.closest("[data-slm-application]"))return;
 const nodes=[];
 for(let n=head.nextElementSibling;n&&!n.matches("h2");n=n.nextElementSibling)nodes.push(n);
 const disclosures=nodes.filter(n=>n.matches("details.question"));
 if(!disclosures.length||!disclosures.every(d=>d.querySelector(":scope > summary")))return;
 const label=el("strong","","Vận dụng"),body=el("div");body.dataset.slmStaticApplication="1";
 // Keep the heading/fragment and Material permalink.
 for(const n of [...head.childNodes])if(n.nodeType===3)n.remove();
 head.prepend(label);head.after(body);body.append(...nodes);
 for(const detail of disclosures){
  detail.dataset.topicRw1Managed="1";
  detail.addEventListener("toggle",()=>{if(detail.open)sgkTypeset(detail)});
 }
 bankApplicationShell(head,body);
}
function bankKnowledge(root){
 const ps=bankPlacements("KNOWLEDGE_FIRST_TRY"),panels=[...root.querySelectorAll(".thpt-r4-knowledge-content-panel")],state={};
 if(ps.length!==panels.length)throw Error("CD01_FIRST_TRY_PANEL_COUNT");
 // Validate every target before altering any panel. Only the FirstTry exercise
 // changes; explanation, example, figures and tab layout are untouched.
 const jobs=panels.map((panel,i)=>{
  const p=ps[i],heading=panel.querySelector("h3");
  const labels=[...panel.querySelectorAll("p")].filter(n=>n.querySelector(":scope > strong")?.textContent.trim()==="Vận dụng");
  if(p.outcome_id!=="TOP01-O"+String(i+1).padStart(2,"0")||!heading||labels.length!==1)throw Error("CD01_FIRST_TRY_OUTCOME_HOLD "+p.item_id);
  const label=labels[0],nodes=[];let n=label.nextSibling;
  while(n&&!(n.nodeType===1&&n.tagName==="DETAILS")){if(n.nodeType===1&&n.matches("h2,h3,h4"))throw Error("CD01_FIRST_TRY_BOUNDARY_HOLD");nodes.push(n);n=n.nextSibling;}
  if(!n||n.querySelector("summary")?.textContent.trim()!=="Đối chiếu")throw Error("CD01_FIRST_TRY_DISCLOSURE_HOLD "+p.item_id);
  return {label,nodes:[...nodes,n],p,item:bankRecord(p.item_id)};
 });
 for(const {label,nodes,p,item} of jobs){
  const card=el("article","thpt-r4-reviewed-formative-card");card.dataset.thptCanonicalItem=item.item_id;card.dataset.cd01FirstTry=p.outcome_id;
  label.after(card);for(const n of nodes){if(n.nodeType===1)clearMath(n);n.remove();}
  bankApplicationShell(label,card);
  const render=()=>{clearMath(card);card.replaceChildren();bankPracticeCard(card,item,state,render,p);typeset(card)};render();
 }
}
function bankSelfcheck(root,items,progress,nav,body,controls,prev,next,sgkCollection=null,skin=null,rows=null,retainedWritten=[]){
 // Approved END presentation only; original controls, submission and review.
 root.dataset.slmR3End="1";nav.dataset.slmR3EndPager="1";body.dataset.slmR3EndQuestion="1";controls.dataset.slmR3EndActions="1";
 prev.dataset.slmR3EndStep="1";next.dataset.slmR3EndStep="1";
 let cursor=0,answers={},drafts={},submission=bankSubmissionId(),result=null;
 const writtenById=new Map(retainedWritten.map(q=>[q.item_id,q])),rowById=new Map((rows||[]).map(p=>[p.item_id,p]));
 const optional=q=>sgkCollection==="SGK:G12:CHV:SELF_CHECK"&&rowById.get(q.item_id)?.optional===true;
 const written=q=>writtenById.has(q.item_id);
 const filled=q=>written(q)?!!drafts[q.item_id]?.trim():!!answers[q.item_id]?.length;
 const required=items.filter(q=>!optional(q));
 const addEndHelp=(panel,helpData)=>{if(!helpData?.legacy_end_help)return;const help=el("details");help.append(el("summary","","Hướng dẫn D6"),bankRich(el("div"),helpData.legacy_end_help));const link=el("button",skin+"-quiz-step","Quay lại câu ôn tập");link.type="button";link.onclick=()=>{cursor=items.findIndex(x=>x.item_id===helpData.legacy_d6_return_item);render()};help.append(link);panel.append(help)};
 const mixed=retainedWritten.length||items.some(optional);
 if(nav.tagName!=="NAV")nav.setAttribute("role","group");
 nav.setAttribute("aria-label","Chọn câu hỏi");
 const progressText=()=>"Câu "+(cursor+1)+" / "+items.length+(mixed?" · Đã làm ":" · Đã trả lời ")+required.filter(filled).length+"/"+required.length+(optional(items[cursor])?" · Tự chọn, không bắt buộc":"");
 // Keep the Topic-only review CSS out of the SGK END shell.
 if(sgkCollection)root.dataset.sgkBankActive="selfcheck";
 else root.dataset.cd01BankActive="selfcheck";
 const msg=el("p",skin?skin+"-feedback":"g10sc-notice");msg.setAttribute("role","status");
 const submit=el("button",skin?skin+"-submit "+skin+"-final":"g10sc-button g10sc-final","Nộp bài");submit.type="button";
 const retry=el("button",skin?skin+"-quiz-step":"g10sc-button","Làm lại");retry.type="button";retry.hidden=true;controls.append(submit,retry,msg);
 const report=sgkCollection?el("section",skin?skin+"-answer":"g10sc-report"):null;
 if(report){report.hidden=true;report.setAttribute("role","status");root.append(report)}
 // Keep the same pager nodes when switching questions or showing results.
 const jumps=items.map((_,j)=>{
  const b=el("button",skin?skin+"-quiz-jump":"g10sc-jump-button",String(j+1));
  b.type="button";b.setAttribute("aria-label","Đến câu "+(j+1));
  b.onclick=()=>{cursor=j;render()};
  return b;
 });
 nav.replaceChildren(...jumps);
 function render(){
  const q=items[cursor];progress.textContent=progressText();
  items.forEach((it,j)=>{
   const b=jumps[j],active=j===cursor;
   b.classList.toggle("is-current",active);
   if(active)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current");
   b.dataset.answered=String(filled(it));
  });
  clearMath(body);body.replaceChildren(el(skin?"h4":"h3","","Câu "+(cursor+1)+(skin?" / "+items.length:"")));body.dataset.thptCanonicalItem=q.item_id;if(q.content_version)body.dataset.cd01BankVersion=q.content_version;else delete body.dataset.cd01BankVersion;body.append(bankRich(el("div","g10sc-rich"),bankTopic==="CD01"?writtenLayout(q.stem,false,true):q.stem));
  const update=()=>{progress.textContent=progressText();nav.children[cursor].dataset.answered=String(filled(q))};
  if(written(q)){
   const draft=el("textarea",skin+"-input");draft.rows=4;draft.value=drafts[q.item_id]||"";draft.disabled=!!result;draft.setAttribute("aria-label","Lời giải của em");draft.oninput=()=>{drafts[q.item_id]=draft.value;update()};body.append(el("p","","Tự luận · tự đối chiếu, không chấm tự động"),draft);
   if(result){const panel=el("section",skin+"-answer");panel.dataset.cd01BankReview="1";panel.append(el("h4","","Tiêu chí tự đối chiếu"));if(q.worked_solution){panel.dataset.sgkWrittenVersion=q.content_version;for(const part of writtenSections(q.worked_solution))if(part.label||part.body.trim())panel.append(bankWrittenSection(part))}else panel.append(el("h4","","Lời giải"),bankRich(el("div"),q.answer),bankRich(el("div"),q.rubric));addEndHelp(panel,q);body.append(panel)}
  }else{
   bankChoices(body,q,answers[q.item_id]||[],v=>{answers[q.item_id]=v;update()},!!result,!!sgkCollection);
   if(result){const p=rowById.get(q.item_id)||null,scored=result.results.find(r=>r.item_id===q.item_id);if(!scored&&optional(q))body.append(el("p","","Câu tự chọn chưa làm — không tính điểm."));const panel=bankReview(body,q,scored?.correct,p,!p?.candidate_use?.legacy_end_help,!!sgkCollection,skin);
    addEndHelp(panel,p?.candidate_use);
   }
  }
  prev.disabled=cursor===0;next.disabled=cursor===items.length-1;submit.hidden=!!result;retry.hidden=!result;typeset(body);
 }
 const step=(target,control)=>{
  const restore=document.activeElement===control;
  cursor=target;render();
  if(restore&&control.disabled)nav.children[cursor].focus();
 };
 prev.onclick=()=>{if(cursor>0)step(cursor-1,prev)};next.onclick=()=>{if(cursor<items.length-1)step(cursor+1,next)};
 submit.onclick=()=>{if(result)return;const missing=items.findIndex(q=>!optional(q)&&!filled(q));if(missing>=0){msg.textContent="Em chưa trả lời đủ. Hãy hoàn thành câu "+(missing+1)+".";cursor=missing;render();return}
  try{const input={mode:"selfcheck",submissionId:submission,items:items.filter(q=>!written(q)),responses:answers,...(retainedWritten.length?{completedWritten:retainedWritten.filter(filled).map(q=>q.item_id)}:{})};const r=sgkCollection?window.THPT_GOLDEN_RUNTIME.submitSgkChoices({...input,collection:sgkCollection}):window.THPT_GOLDEN_RUNTIME.submitTopicChoices(input);if(!r.saved){msg.textContent="Chưa lưu được kết quả. Em hãy thử lại.";return}result=r;const summary="Kết quả: "+r.correct+"/"+r.total+" câu đúng ("+Math.round(100*r.correct/r.total)+"%).";if(report){msg.textContent="";report.replaceChildren(el("h3","","Kết quả tự kiểm tra"),el("p","",summary));report.hidden=false}else msg.textContent=summary;render()}catch(e){msg.textContent="Chưa thể nộp bài. Em hãy kiểm tra lại."}};
 retry.onclick=()=>{answers={};drafts={};submission=bankSubmissionId();result=null;cursor=0;msg.textContent="";if(report){report.hidden=true;report.replaceChildren()}render()};render();
}

function initTopic01Practice(){
 const marker=document.querySelector("[data-topic01-practice-start]");
 if(!marker||marker.dataset.ready==="1")return;
 const article=marker.closest(".md-typeset"),end=article?.querySelector("[data-topic01-practice-end]");
 const golden=window.THPT_GOLDEN_RUNTIME;
 if(!article||!end||!golden||!rw1Math())return;
 const headings=[...article.children].filter(x=>x.tagName==="H2"&&/^[123]\.\s/.test(x.textContent));
 if(headings.length!==3)return;
 // ID placements only, taken in original order from the 24 AUTHORING Q15 markers.
 // No canonical stems, keys, solutions or rubrics duplicated in JavaScript.
 const approvedIds=["THPT-G10-B01-C01","THPT-TOP01-ADD01","THPT-G10-B01-C02","THPT-G10-B01-P05","THPT-G10-B01-P03","THPT-G10-B01-P06","THPT-G10-CHI-W01","THPT-G10-B01-P04","THPT-TOP01-ADD02","THPT-G10-B01-P01","THPT-G10-B01-P02","THPT-G10-B02-C01","THPT-G10-B02-P06","THPT-G10-B02-C02","THPT-TOP01-ADD03","THPT-G10-B02-P01","THPT-TOP01-ADD04","THPT-G10-B02-P02","THPT-TOP01-ADD05","THPT-G10-B02-P03","THPT-G10-B02-P04","THPT-G10-B02-P05","THPT-G10-CHI-W02-ANCHOR","THPT-TOP01-ADD06"];
 const items=[];let group="",current=null,node=headings[0];
 const originalNodes=[];
 while(node&&node!==end){originalNodes.push(node);node=node.nextSibling;}
 for(const n of originalNodes){
  if(n.nodeType===1&&n.tagName==="H2"){group=n.textContent.trim();current=null;continue;}
  const name=n.nodeType===1&&n.tagName==="P"?n.querySelector(":scope > strong")?.textContent?.trim():"";
  const match=/^Bài\s+(\d+)\.$/.exec(name||"");
  if(match){
   let previous=n.previousSibling;
   while(previous&&previous.nodeType===3&&!previous.textContent.trim())previous=previous.previousSibling;
   const commentId=(previous?.nodeType===8?previous.textContent:"").match(/DISPLAY_ONLY_CANONICAL:\s*([A-Z0-9-]+)/)?.[1]||"";
   const itemId=approvedIds[Number(match[1])-1]||"";
   if(commentId&&commentId!==itemId)return; // source display marker changed
   current={number:Number(match[1]),group,itemId,nodes:[n]};items.push(current);
  }else if(current)current.nodes.push(n);
 }
 if(items.length!==24||items.some((x,i)=>x.number!==i+1||!x.itemId)||new Set(items.map(x=>x.itemId)).size!==24){console.error("TOPIC01_GOLDEN_SOURCE_GATE",JSON.stringify({count:items.length,ids:items.map(x=>x.itemId),numbers:items.map(x=>x.number)}));return;}
 // Freeze raw clones before the source is moved or MathJax can mutate it.
 items.forEach(q=>{q.nodes=q.nodes.map(cloneSource)});
 golden.publicOnly();marker.dataset.ready="1";
 const groups=headings.map(h=>({title:h.textContent.trim(),items:items.filter(q=>q.group===h.textContent.trim())}));
 const preview=bankPreview(),practiceState={};
 if(preview){const ps=bankPlacements("PRACTICE");if(ps.length!==24||ps.some(p=>!items.some(q=>q.itemId===p.item_id)))throw Error("CD01_PREVIEW_PLACEMENT_MISMATCH");groups.forEach((g,i)=>{g.items=ps.filter(p=>p.group_id==="TOP01-G"+(i+1)).map(p=>({...items.find(q=>q.itemId===p.item_id),number:p.order,record:bankRecord(p.item_id)}))});}

 if(groups.map(g=>g.items.length).join(",")!=="11,8,5")throw Error("TOPIC01_GROUP_SOURCE_GATE");
 const hub=el("section","topic01-golden-hub"),grid=el("div","thpt-r4-practice-sections topic01-golden-grid"),shelf=el("div","");
 hub.dataset.topic01GoldenHub="1";hub.append(grid);shelf.hidden=true;shelf.dataset.topic01SourceShelf="1";shelf.setAttribute("aria-hidden","true");
 article.insertBefore(hub,headings[0]);article.insertBefore(shelf,headings[0]);parkSource(shelf,originalNodes);
 const descriptions=["Nhận biết mệnh đề, phủ định, kéo theo, tương đương và lượng từ.","Xác định phần tử, tập con, giao, hợp, hiệu và phần bù.","Đọc khoảng trên trục số, sử dụng sơ đồ Ven và đếm phần hợp."];
 const cards=groups.map((g,i)=>{
  const wrap=el("section","thpt-r4-practice-lesson");wrap.dataset.thptGrade="10";
  const header=el("div","thpt-r4-practice-lesson-header"),meta=el("div","");meta.append(el("p","thpt-r4-practice-class","Chuyên đề 01 · Nhóm "+(i+1)),el("h2","",g.title.replace(/^\d+\.\s*/,"")));header.append(el("span","thpt-r4-lesson-number",String(i+1)),meta);
  const inner=el("div","thpt-r4-practice-card-grid topic01-single-card"),card=el("section","thpt-r4-practice-card"),content=el("div","");content.append(el("p","",descriptions[i]),el("p","",g.items.length+" bài luyện tập"));
  const button=el("button","thpt-r4-practice-open","✎ Luyện tập");button.type="button";button.dataset.topic01PracticeCard=String(i+1);card.append(content,button);inner.append(card);wrap.append(header,inner);grid.append(wrap);if(preview){grid.dataset.slmPracticeHub="1";bankPracticeTile(card,button,String(i+1),"CĐ01 · Nhóm "+(i+1),g.title.replace(/^\d+\.\s*/,""),g.items.length)}return button;
 });
 if(preview)appendWrittenRoleGroups(groups,cards,grid,"CĐ01");
 const dialog=el("dialog","thpt-r4-practice-dialog topic01-practice-dialog");dialog.dataset.topic01GoldenDialog="1";dialog.setAttribute("aria-label","Luyện tập Chuyên đề 01");
 const bar=el("div","thpt-r4-modal-top"),badge=el("span","thpt-r4-modal-lesson-badge","1"),heading=el("div","thpt-r4-modal-heading"),title=el("h2","");
 heading.append(el("p","thpt-r4-modal-meta","CĐ01 · LUYỆN TẬP"),title);
 const close=el("button","topic01-close","Đóng ×");close.type="button";close.dataset.thptModalClose="";close.setAttribute("aria-label","Đóng bài luyện tập");bar.append(badge,heading,close);
 const body=el("div","thpt-r4-modal-main");dialog.append(bar,body);document.body.append(dialog);
 let activeGroup=0,cursor=0,pager=null;
 const lifecycle=golden.bindDialog({dialog,closeButton:close,getReturnFocus:()=>cards[activeGroup]});
 const prev=el("button","","← Bài trước"),next=el("button","","Bài tiếp →");prev.type=next.type="button";
 const render=()=>{
  const g=groups[activeGroup],q=g.items[cursor];clearMath(body);body.replaceChildren();badge.textContent=g.written?(g.libraryRole==="anchor"?"✦":"≡"):String(activeGroup+1);title.textContent=g.title.replace(/^\d+\.\s*/,"");
  {const role=g.written?(g.libraryRole==="anchor"?"Bài mẫu":"Tự luận"):"Luyện tập",cd="01";
   dialog.setAttribute("aria-label",role+" Chuyên đề "+cd);heading.firstElementChild.textContent="CĐ"+cd+" · "+role.toLocaleUpperCase("vi");}
  body.append(el("p","thpt-r4-modal-progress","Câu "+(cursor+1)+" / "+g.items.length));
  const nav=el("div","thpt-r4-modal-question-nav");golden.renderNav({container:nav,count:g.items.length,index:cursor,label:i=>String(i+1),onSelect:i=>{cursor=i;render()}});body.append(nav);
  const card=el("article","md-typeset thpt-r4-reviewed-formative-card topic01-question-body");card.dataset.topic01CurrentItem=String(q.number);card.dataset.thptCanonicalItem=q.itemId;card.append(el("h3","","Bài "+q.number+"."));
   const stemLabel=el("p","topic01-stem-label");stemLabel.append(el("strong","","Đề bài"));card.append(stemLabel);
  if(preview){bankPracticeCard(card,q.record,practiceState,render);body.append(card);const paging=el("div","thpt-r4-modal-buttons");paging.append(prev,next);body.append(paging);pager?.sync();typeset(card);return;}
  const source=q.nodes.find(n=>n.nodeType===1&&n.tagName==="DETAILS");if(!source)throw Error("Missing canonical solution "+q.itemId);
  for(const n of q.nodes.slice(1)){if(n.nodeType===1&&n.tagName!=="DETAILS"||n.nodeType===3)card.append(n.cloneNode(true))}
  // One canonical voluntary disclosure: no duplicate "Đối chiếu" action above it.
  const actions=el("div","thpt-r4-formative-actions"),details=el("details",""),solution=solutionContent(source);details.dataset.topicRw1Managed="1";details.append(el("summary","","📖 Đáp án / Lời giải"),solution);
  const review=el("a","thpt-r4-remediation-link","↶ Ôn lại kiến thức");review.href="../kien-thuc/";actions.append(details,review);card.append(actions);body.append(card);
  details.addEventListener("toggle",()=>{if(details.open)typeset(solution)});
  const paging=el("div","thpt-r4-modal-buttons");paging.append(prev,next);body.append(paging);pager?.sync();typeset(card);
 };
 pager=golden.bindPager({prev,next,getIndex:()=>cursor,getCount:()=>groups[activeGroup].items.length,go:i=>{cursor=i;render()}});
 cards.forEach((button,i)=>button.addEventListener("click",()=>{activeGroup=i;cursor=0;render();lifecycle.open(button)}));
 if(preview){const requested=new URLSearchParams(location.search).get("item");if(requested){const own=groups.findIndex(g=>g.written&&g.items.some(q=>q.itemId===requested)),gi=own>=0?own:groups.findIndex(g=>g.items.some(q=>q.itemId===requested));if(gi>=0){activeGroup=gi;cursor=groups[gi].items.findIndex(q=>q.itemId===requested);render();lifecycle.open(cards[gi]);}}}
 topic01Ready("practice");
}
function initTopic01Selfcheck(){
 const marker=document.querySelector("[data-topic01-selfcheck-start]"),end=document.querySelector("[data-topic01-selfcheck-end]");if(!marker||!end||marker.dataset.ready==="1"||!rw1Math())return;
 const startHost=marker.closest("p")||marker,endHost=end.closest("p")||end;
 const nodes=[];for(let n=startHost.nextSibling;n&&n!==endHost;n=n.nextSibling)nodes.push(n);
 const items=[];
 for(const n of nodes){if(n.nodeType!==8)continue;const id=n.textContent.match(/PUBLIC_REPLAY_ONLY:\s*([A-Z0-9-]+)/)?.[1];if(!id)continue;let p=n.nextSibling;while(p&&p.nodeType!==1)p=p.nextSibling;const num=Number(p?.querySelector(":scope > strong")?.textContent.match(/^Câu (\d+)\./)?.[1]);if(p?.tagName!=="P"||!num)throw Error("Invalid public replay");const stem=cloneSource(p);stem.querySelector(":scope > strong").remove();items.push({id,num,stem})}
 if(items.length!==11||items.some((q,i)=>q.num!==i+1)||new Set(items.map(q=>q.id)).size!==11)return;
 const root=el("div","");root.dataset.g10ChapterSelfcheck="TOP01";root.dataset.g10scBound="topic-public-replay";root.dataset.topic01PublicSelfcheck="1";
 const preview=bankPreview();
 root.append(el("h2","g10sc-heading","Tự kiểm tra chuyên đề 01"),el("p","g10sc-notice",preview?"Chọn đáp án, có thể sửa trước khi nộp. Sau khi nộp toàn bài, em nhận kết quả và lời giải. Đây là bài học công khai, không phải khảo thí độc lập.":"Em tự làm từng câu trên giấy, sau đó mở Đối chiếu. Không chấm điểm tự động, không ghi điểm thành thạo."));
 if(preview){const note=document.querySelector(".topic01-assessment-note");if(note)note.textContent="Tự kiểm tra công khai · chấm điểm sau khi nộp toàn bài."}
 const progress=el("p","g10sc-progress"),nav=el("div","g10sc-jump"),body=el("section","g10sc-body"),controls=el("div","g10sc-controls"),prev=el("button","g10sc-button","Câu trước"),next=el("button","g10sc-button","Câu tiếp");prev.type=next.type="button";controls.append(prev,next);root.append(progress,nav,body,controls,el("p","g10sc-notice","Học liệu được xây dựng dựa trên Chương I SGK Toán 10, Tập Một – Kết nối tri thức với cuộc sống."));
 const shelf=el("div","");shelf.hidden=true;shelf.dataset.topic01SelfcheckSource="1";startHost.after(root,shelf);parkSource(shelf,nodes);marker.dataset.ready="1";
 if(preview){const ps=bankPlacements("SELF_CHECK");if(ps.length!==11||ps.some(p=>!items.some(q=>q.id===p.item_id)))throw Error("CD01_PREVIEW_END_MISMATCH");bankSelfcheck(root,ps.map(p=>bankRecord(p.item_id)),progress,nav,body,controls,prev,next);topic01Ready("selfcheck");return;}
 let cursor=0,publicPractice=null;
 async function existingPublicSolution(id){
  if(!items.some(q=>q.id===id))throw Error("Not public replay");
  if(!publicPractice){const url=new URL("../luyen-tap/",location.href);if(url.origin!==location.origin||!url.pathname.endsWith("/chuyen-de/cd01/luyen-tap/"))throw Error("Invalid public source");
   const response=await fetch(url,{method:"GET",credentials:"omit",redirect:"error"});if(!response.ok)throw Error("Public source unavailable");
   const doc=new DOMParser().parseFromString(await response.text(),"text/html"),begin=doc.querySelector("[data-topic01-practice-start]"),finish=doc.querySelector("[data-topic01-practice-end]");if(!begin||!finish)throw Error("Missing source markers");
   const bank=new Map();let key="";const sourceStart=begin.closest("p")||begin,sourceEnd=finish.closest("p")||finish;for(let n=sourceStart.nextSibling;n&&n!==sourceEnd;n=n.nextSibling){if(n.nodeType===8){const m=n.textContent.match(/DISPLAY_ONLY_CANONICAL:\s*([A-Z0-9-]+)/);if(m)key=m[1]}if(n.nodeType===1&&n.tagName==="DETAILS"&&key){if(bank.has(key))throw Error("Duplicate public ID");bank.set(key,n);key=""}}
   if(bank.size!==24||items.some(q=>!bank.has(q.id)))throw Error("Public solution mapping incomplete");publicPractice=bank
  }return solutionContent(publicPractice.get(id))
 }
 function render(){
  const q=items[cursor];progress.textContent="Câu "+(cursor+1)+" / "+items.length;nav.replaceChildren();
  items.forEach((_,j)=>{const b=el("button","g10sc-jump-button"+(j===cursor?" is-current":""),String(j+1));b.type="button";b.setAttribute("aria-label","Đến câu "+(j+1));if(j===cursor)b.setAttribute("aria-current","true");b.onclick=()=>{cursor=j;render()};nav.append(b)});
  clearMath(body);body.replaceChildren(el("h3","","Câu "+q.num));
   const stemLabel=el("p","topic01-stem-label");stemLabel.append(el("strong","","Đề bài"));body.append(stemLabel);body.dataset.thptCanonicalItem=q.id;const rich=el("div","g10sc-rich");rich.append(q.stem.cloneNode(true));body.append(rich);
  const button=el("button","g10sc-button g10sc-final","Đối chiếu"),solution=el("section","g10sc-review");button.type="button";solution.hidden=true;solution.id="topic01-current-solution";button.setAttribute("aria-controls",solution.id);button.setAttribute("aria-expanded","false");body.append(button,solution);
  button.onclick=async()=>{if(!solution.hidden){solution.hidden=true;button.textContent="Đối chiếu";button.setAttribute("aria-expanded","false");return}button.disabled=true;try{if(solution.dataset.thptCanonicalSolution!==q.id){const original=await existingPublicSolution(q.id);if(!solution.isConnected)return;clearMath(solution);solution.replaceChildren(...original.childNodes);solution.dataset.thptCanonicalSolution=q.id;}solution.hidden=false;button.textContent="Ẩn đối chiếu";button.setAttribute("aria-expanded","true");typeset(solution)}catch(error){if(solution.isConnected){solution.replaceChildren(el("p","g10sc-error","Chưa tải được lời giải. Em bấm Đối chiếu để thử lại."));solution.hidden=false;button.textContent="Ẩn đối chiếu";button.setAttribute("aria-expanded","true")}}finally{button.disabled=false}};
  prev.disabled=cursor===0;next.disabled=cursor===items.length-1;typeset(body)
 }
 prev.onclick=()=>{if(cursor>0){cursor--;render()}};next.onclick=()=>{if(cursor<items.length-1){cursor++;render()}};render();topic01Ready("selfcheck");
}


// Shared learner controls: all active Topics use the CĐ01 scoring/disclosure
// functions above. Legacy wave scripts own only approved Knowledge tab layout.
function bankMountKnowledge(layout){
 const ps=bankPlacements("KNOWLEDGE_FIRST_TRY"),labels=[...layout.querySelectorAll("strong[data-slm-topic-first-try]")],state={};
 if(labels.length!==ps.length)throw Error("TOPIC_FIRST_TRY_BINDING_COUNT "+bankTopic);
 const byId=new Map(ps.map(p=>[p.item_id,p])),seen=new Set();
 const jobs=labels.map(strong=>{
  const p=byId.get(strong.dataset.slmTopicFirstTry),label=strong.closest("p");
  if(!p||seen.has(p.item_id)||strong.dataset.slmTopicOutcome!==p.outcome_id||!label||label.querySelector(":scope > strong")!==strong)throw Error("TOPIC_FIRST_TRY_IDENTITY "+strong.dataset.slmTopicFirstTry);
  seen.add(p.item_id);
  const nodes=[];let n=label.nextSibling;
  while(n&&!(n.nodeType===1&&n.tagName==="DETAILS")){if(n.nodeType===1&&n.matches("h2,h3,h4"))throw Error("TOPIC_FIRST_TRY_BOUNDARY "+p.item_id);nodes.push(n);n=n.nextSibling;}
  if(!n||n.querySelector("summary")?.textContent.trim()!=="Đối chiếu")throw Error("TOPIC_FIRST_TRY_DISCLOSURE "+p.item_id);
  return{strong,label,nodes:[...nodes,n],p,item:bankRecord(p.item_id)};
 });
 for(const {strong,label,nodes,p,item} of jobs){
  const card=el("article","thpt-r4-reviewed-formative-card");card.dataset.thptCanonicalItem=item.item_id;card.dataset.cd01FirstTry=p.outcome_id;card.dataset.slmTopicFirstTry=item.item_id;
  while(strong.nextSibling)strong.nextSibling.remove();
  label.after(card);for(const n of nodes){if(n.nodeType===1)clearMath(n);n.remove()}
  bankApplicationShell(label,card);
  const render=()=>{clearMath(card);card.replaceChildren();bankPracticeCard(card,item,state,render,p);typeset(card)};render();
 }
}
function bankOpenKnowledgeOutcome(layout){
 normalizeSingletonKnowledge(layout);
 r3TopicKnowledge(layout);
 const wanted=new URLSearchParams(location.search).get("outcome");
 if(!wanted||!/^[A-Z0-9_-]+$/.test(wanted))return;
 const target=[...layout.querySelectorAll("[data-cd01-first-try]")].find(n=>n.dataset.cd01FirstTry===wanted);
 if(!target)return;
 const outer=target.closest(".thpt-r4-knowledge-module-panel"),sub=target.closest(".thpt-r4-knowledge-content-panel");
 for(const panel of [outer,sub])if(panel?.id)[...layout.querySelectorAll("[aria-controls]")].find(b=>b.getAttribute("aria-controls")===panel.id)?.click();
}
// R3 standard practice tiles, preserving the existing trigger and its listeners.
// Only known canonical, ordinary practice hubs; no mixed/supplement route changes.
function bankPracticeTile(card,button,number,label,title,count){
 if(!card||!button||!title||!Number.isInteger(count)||count<1)throw Error("R3_PRACTICE_TILE_INPUT");
 const wrapper=card.closest(".thpt-r4-practice-lesson"),header=wrapper?.querySelector(":scope > .thpt-r4-practice-lesson-header");
 if(!wrapper||(!header&&!card.dataset.g12GoldenGroup?.endsWith("-optional")))throw Error("R3_PRACTICE_TILE_HEADER");
 const head=el("div","slm-r3-tile-head"),meta=el("div","");
 meta.append(el("small","slm-r3-tile-meta",label),el("h3","slm-r3-tile-title",title));
 head.append(el("span","slm-r3-tile-number",number),meta);
 const foot=el("div","slm-r3-tile-foot");button.textContent="Luyện tập";
 foot.append(el("span","slm-r3-tile-count",count+" câu"),button);
 card.replaceChildren(head,foot);card.dataset.slmPracticeTile="1";
 if(header)header.hidden=true; // Keep original heading for modal title/legacy references.
}
// One Written entry: same public canonical items and same existing modal; never a second bank.
function appendWrittenRoleGroups(groups,buttons,grid,label){
 const raw=document.getElementById("slm-r3-library-role-map");
 const source=[...new Map(groups.flatMap(g=>g.items).filter(q=>q.record.exercise_type==="WRITTEN").map(q=>[q.record.item_id,q])).values()];if(!source.length)return;
 if(!raw)throw Error("TOPIC_WRITTEN_ROLE_MAP_MISSING");
 const roles=JSON.parse(raw.textContent);
 if(source.some(q=>!["written","anchor","protected"].includes(roles[q.record.item_id])))throw Error("TOPIC_WRITTEN_ROLE_UNCLASSIFIED");
 for(const role of ["written","anchor"]){
  const items=source.filter(q=>roles[q.record.item_id]===role);if(!items.length)continue;
  groups.push({title:(role==="anchor"?"Bài mẫu tiêu biểu ":"Bài tự luận ")+label,items,written:true,libraryRole:role});buttons.push(bankWrittenTile(grid,label,items.length,role));
 }
}
function bankWrittenTile(grid,title,count,role="written"){
 if(!grid||!Number.isInteger(count)||count<1)throw Error("R3_WRITTEN_TILE_INPUT");
 const card=el("section","slm-r3-written-entry"),head=el("div","slm-r3-written-head"),copy=el("div","");
 card.dataset.slmR3WrittenEntry="1";card.dataset.slmR3WrittenCount=String(count);
 const model=role==="anchor";card.dataset.slmLibraryRole=role;
 copy.append(el("small","","Thư viện"),el("h3","",(model?"Bài mẫu tiêu biểu ":"Bài tự luận ")+title));head.append(el("span","slm-r3-written-num",model?"✦":"≡"),copy);
 const foot=el("div","slm-r3-written-foot"),links=el("div","slm-r3-written-links"),button=el("button","",model?"Xem mẫu":"Mở bài tự luận");
 button.type="button";button.setAttribute(model?"data-slm-r3-model-open":"data-slm-r3-written-open","1");links.append(button);foot.append(el("span","",count+" bài"),links);card.append(head,foot);
 const previous=[...grid.parentElement.querySelectorAll(":scope > .slm-r3-written-entry")].at(-1)||grid;previous.after(card);return button;
}
window.SLMR3PracticePresentation=Object.freeze({tile:bankPracticeTile,writtenTile:bankWrittenTile});
function bankMountPractice({first,last,nodes,renderSourceDisclosure}){
 const golden=window.THPT_GOLDEN_RUNTIME;
 if(!golden?.bindDialog||!golden?.bindPager||!golden?.renderNav||!golden?.publicOnly)throw Error("TOPIC_GOLDEN_RUNTIME_MISSING");
 const ps=bankPlacements("PRACTICE"),groups=[],byGroup=new Map(),state={};
 for(const p of ps){
  if(!p.group_id||!p.group_title)throw Error("TOPIC_GROUP_MISSING "+p.item_id);
  let g=byGroup.get(p.group_id);
  if(!g){g={title:p.group_title,items:[]};groups.push(g);byGroup.set(p.group_id,g)}
  if(g.title!==p.group_title)throw Error("TOPIC_GROUP_TITLE "+p.group_id);
  g.items.push({placement:p,record:bankRecord(p.item_id)});
 }
 if(!groups.length||!first||!last)throw Error("TOPIC_PRACTICE_BOUNDARY");
 golden.publicOnly();
 // Keep the original source inert for history/rollback until R04; never read
 // its keys as a fallback for canonical scoring. Keep reviewed radar context.
 const radarContext=bankTopic==="CD18"?nodes.filter(n=>n.nodeType===1&&n.tagName==="P"&&["Vận dụng tổng hợp — radar và hành trình bay","Bối cảnh liên thông."].includes(n.querySelector(":scope > strong")?.textContent.trim())).map(cloneSource):[];
 const radarReview=[];
 if(bankTopic==="CD18"){
  if(radarContext.length!==2||!ps.some(p=>p.item_id==="THPT-TOP18-W07"))throw Error("TOPIC_RADAR_CONTEXT_HOLD");
  // The historical LIVE projection adds a reviewed illustration and its reading
  // guidance to the canonical Written solution. Retain that resource, not the
  // duplicate answer. Bind by exact asset and surrounding reviewed labels.
  const asset="FIG-TOP18-RADAR-TRAJECTORY-OXYZ-R00.svg";
  const candidates=nodes.filter(n=>n.nodeType===1&&n.tagName==="DETAILS"&&([ ...n.querySelectorAll("img")].some(img=>img.getAttribute("src")?.endsWith("/"+asset))||n.textContent.includes("/"+asset+")")));
  if(candidates.length!==1||typeof renderSourceDisclosure!=="function")throw Error("TOPIC_RADAR_FIGURE_SOURCE_HOLD "+candidates.length);
  // The established W4 converter handles Markdown nested in HTML details,
  // including the exact signed radar SVG. Extract only supplementary material.
  const converted=renderSourceDisclosure(candidates[0]);
  const children=[...converted.children],labels=["Đối chiếu bằng hình sau khi tự giải:","Đọc hình nền trắng:"];
  const before=children.filter(n=>n.querySelector(":scope > strong")?.textContent.trim()===labels[0]);
  const figure=children.filter(n=>[...n.querySelectorAll("img")].some(img=>img.getAttribute("src")?.endsWith("/"+asset)));
  const after=children.filter(n=>n.querySelector(":scope > strong")?.textContent.trim()===labels[1]);
  if(before.length!==1||figure.length!==1||after.length!==1||children.indexOf(before[0])>=children.indexOf(figure[0])||children.indexOf(figure[0])>=children.indexOf(after[0]))throw Error("TOPIC_RADAR_FIGURE_BINDING_HOLD "+JSON.stringify({before:before.length,figure:figure.length,after:after.length}));
  radarReview.push(...[before[0],figure[0],after[0]].map(cloneSource));
 }
 const hub=el("section","topic01-golden-hub topic-w1-practice-hub"),grid=el("div","thpt-r4-practice-sections topic01-golden-grid"),shelf=el("div","topic-w1-source-shelf");
 hub.dataset.topicW1Practice="1";hub.dataset.slmTopicBank="practice";hub.append(el("h1","","Luyện tập"),grid);
 shelf.hidden=true;shelf.setAttribute("aria-hidden","true");last.before(hub,shelf);parkSource(shelf,nodes);
 const buttons=groups.map((g,i)=>{
  const wrap=el("section","thpt-r4-practice-lesson"),header=el("div","thpt-r4-practice-lesson-header"),meta=el("div","");
  wrap.dataset.thptGrade="10";meta.append(el("p","thpt-r4-practice-class","Chuyên đề "+bankTopic.slice(2)+" · Nhóm "+(i+1)),el("h2","",g.title.replace(/^\d+\.\s*/,"")));
  header.append(el("span","thpt-r4-lesson-number",String(i+1)),meta);
  const inner=el("div","thpt-r4-practice-card-grid topic01-single-card"),card=el("section","thpt-r4-practice-card"),desc=el("div","");
  desc.append(el("p","","Tự làm rồi kiểm tra kết quả và cách giải."),el("p","",g.items.length+" bài luyện tập"));
  const open=el("button","thpt-r4-practice-open","✎ Luyện tập");open.type="button";open.dataset.topicW1PracticeCard=String(i+1);
  card.append(desc,open);inner.append(card);wrap.append(header,inner);grid.append(wrap);grid.dataset.slmPracticeHub="1";bankPracticeTile(card,open,String(i+1),bankTopic+" · Nhóm "+(i+1),g.title.replace(/^\d+\.\s*/,""),g.items.length);return open;
 });
 appendWrittenRoleGroups(groups,buttons,grid,"CĐ"+bankTopic.slice(2));
 const dialog=el("dialog","thpt-r4-practice-dialog topic01-practice-dialog topic-w1-practice-dialog");
 dialog.dataset.topicW1Dialog="1";dialog.setAttribute("aria-label","Luyện tập Chuyên đề "+bankTopic.slice(2));
 const bar=el("div","thpt-r4-modal-top"),badge=el("span","thpt-r4-modal-lesson-badge","1"),heading=el("div","thpt-r4-modal-heading"),title=el("h2","");
 heading.append(el("p","thpt-r4-modal-meta","CĐ"+bankTopic.slice(2)+" · LUYỆN TẬP"),title);
 const close=el("button","topic-w1-close","Đóng ×");close.type="button";close.dataset.thptModalClose="";close.setAttribute("aria-label","Đóng bài luyện tập");
 bar.append(badge,heading,close);const body=el("div","thpt-r4-modal-main");dialog.append(bar,body);document.body.append(dialog);
 let group=0,cursor=0,pager;
 const lifecycle=golden.bindDialog({dialog,closeButton:close,getReturnFocus:()=>buttons[group]});
 const prev=el("button","","← Bài trước"),next=el("button","","Bài tiếp →");prev.type=next.type="button";
 const render=()=>{
  const g=groups[group],q=g.items[cursor];clearMath(body);body.replaceChildren();
  badge.textContent=g.written?(g.libraryRole==="anchor"?"✦":"≡"):String(group+1);title.textContent=g.title.replace(/^\d+\.\s*/,"");
  {const role=g.written?(g.libraryRole==="anchor"?"Bài mẫu":"Tự luận"):"Luyện tập",cd=bankTopic.slice(2);
   dialog.setAttribute("aria-label",role+" Chuyên đề "+cd);heading.firstElementChild.textContent="CĐ"+cd+" · "+role.toLocaleUpperCase("vi");}
  body.append(el("p","thpt-r4-modal-progress","Câu "+(cursor+1)+" / "+g.items.length));
  const nav=el("div","thpt-r4-modal-question-nav");golden.renderNav({container:nav,count:g.items.length,index:cursor,label:i=>String(i+1),onSelect:i=>{cursor=i;render()}});body.append(nav);
  const card=el("article","md-typeset thpt-r4-reviewed-formative-card topic-w1-question-body");card.dataset.topicW1CurrentItem=String(q.placement.order);card.dataset.thptCanonicalItem=q.record.item_id;card.append(el("h3","","Bài "+q.placement.order+"."));
  const label=el("p","topic-w1-stem-label");label.append(el("strong","","Đề bài"));card.append(label);
  if(q.record.item_id==="THPT-TOP18-W07")radarContext.forEach(n=>card.append(n.cloneNode(true)));
  bankPracticeCard(card,q.record,state,render,q.placement,q.record.item_id==="THPT-TOP18-W07"?radarReview:[]);body.append(card);
  const footer=el("div","thpt-r4-modal-buttons");footer.append(prev,next);body.append(footer);pager?.sync();typeset(card);
 };
 pager=golden.bindPager({prev,next,getIndex:()=>cursor,getCount:()=>groups[group].items.length,go:i=>{cursor=i;render()}});
 buttons.forEach((button,i)=>button.addEventListener("click",()=>{group=i;cursor=0;render();lifecycle.open(button)}));
 const request=new URLSearchParams(location.search).get("item");
 if(request){const own=groups.findIndex(g=>g.written&&g.items.some(q=>q.record.item_id===request)),i=own>=0?own:groups.findIndex(g=>g.items.some(q=>q.record.item_id===request));if(i>=0){group=i;cursor=groups[i].items.findIndex(q=>q.record.item_id===request);render();lifecycle.open(buttons[i])}}
}
function bankMountSelfcheck({first,last,nodes}){
 const ps=bankPlacements("SELF_CHECK"),items=ps.map(p=>bankRecord(p.item_id));
 if(!items.length||items.some(q=>q.exercise_type!=="INTERACTIVE")||!first||!last)throw Error("TOPIC_SELF_CHECK_BOUNDARY");
 // publicOnly() protects formative modals on every self-check route.
 // Whole-submit uses the existing separately route-locked Topic scoring API,
 // exactly as CĐ01. Never relax the global assessment/modal guard.
 const runtime=window.THPT_GOLDEN_RUNTIME;
 if(!runtime?.submitTopicChoices||!topicRoute||!location.pathname.match(/\/thpt-preview\/chuyen-de\/cd(?:0[2-9]|1[0-9]|2[0-2])\/tu-kiem-tra\/(?:index\.html)?$/)||bankPreview()?.topic!==bankTopic)throw Error("TOPIC_PUBLIC_END_ROUTE_HOLD");
 const root=el("section","topic-w1-selfcheck");root.dataset.topicW1Selfcheck="1";root.dataset.g10ChapterSelfcheck="TOP"+bankTopic.slice(2);root.dataset.g10scBound="topic-public-bank";root.dataset.slmTopicBank="selfcheck";
 root.append(el("h2","g10sc-heading","Tự kiểm tra chuyên đề "+bankTopic.slice(2)),el("p","g10sc-notice","Chọn đáp án, có thể sửa trước khi nộp. Sau khi nộp toàn bài, em nhận kết quả và lời giải. Đây là bài học công khai, không phải khảo thí độc lập."));
 const note=document.querySelector(".topic-w1-assessment-note");if(note)note.textContent="Tự kiểm tra công khai · chấm điểm sau khi nộp toàn bài.";
 const progress=el("p","g10sc-progress"),nav=el("div","g10sc-jump"),body=el("section","g10sc-body"),controls=el("div","g10sc-controls"),prev=el("button","g10sc-button","Câu trước"),next=el("button","g10sc-button","Câu tiếp");
 prev.type=next.type="button";controls.append(prev,next);root.append(progress,nav,body,controls,el("p","g10sc-notice","Học liệu được xây dựng dựa trên SGK Toán Kết nối tri thức với cuộc sống."));
 const shelf=el("div","topic-w1-source-shelf");shelf.hidden=true;shelf.setAttribute("aria-hidden","true");last.before(root,shelf);parkSource(shelf,nodes);
 bankSelfcheck(root,items,progress,nav,body,controls,prev,next);
}
window.SLMTopicBank=Object.freeze({
 active:()=>bankTopic!=="CD01"&&!!bankPreview(),
 mountKnowledge:bankMountKnowledge,openKnowledgeOutcome:bankOpenKnowledgeOutcome,
 mountPractice:bankMountPractice,mountSelfcheck:bankMountSelfcheck
});

// Preview-only readback of the same existing evidence counters.
 // Canonical IDs are unique across placements; never sum a shared item twice.
 // Skill totals are existing aggregate counters, not a new Mastery algorithm.
 function bankProgress(){
  const skillMap=/\/thpt-preview\/thu-vien\/ban-do-ky-nang\/?$/.test(location.pathname);
  if(!skillMap&&!/\/thpt-preview\/tien-do\/?$/.test(location.pathname))return;
  const article=document.querySelector("article.md-typeset"),writer=window.RoadmapLearnerEvidence,source=document.getElementById("slm-r3-progress-index");
  if(!article||!writer||!source)throw Error("R3_PROGRESS_READ_HOLD");
  if(article.querySelector("[data-slm-r3-progress]"))return;
  const index=JSON.parse(source.textContent),data=writer.load(),num=v=>Number.isFinite(v)&&v>=0?v:0;
  // A receipt identifies the journey/chapter/topic. Item membership alone
  // does not establish the route used. Legacy unassigned counters stay separate.
  const scoped=[],allIds=new Set(),attributed=new Map();
  const leaves=index.sgk.flatMap(g=>g.chapters.map(c=>({...c,grade:g.grade,path:"sgk",prefix:"thpt-sgk-g"+g.grade+"-"+c.key.toLowerCase().replace(/_/g,"-")+"-"}))).concat(index.topic.map(c=>({...c,path:"topic",prefix:"thpt-"+c.key.toLowerCase()+"-"})));
  for(const leaf of leaves){leaf.members=new Set(leaf.ids);leaf.ids.forEach(id=>allIds.add(id));}
  for(const [receiptId,r] of Object.entries(data.thpt_submission_receipts||{})){
   const leaf=leaves.find(c=>receiptId.startsWith(c.prefix));
   if(!leaf||!Array.isArray(r.items))continue;
   const time=Date.parse(r.submitted_at);
   for(const row of r.items){
    if(!leaf.members.has(row.id)||typeof row.correct!=="boolean")continue;
    scoped.push({id:row.id,correct:row.correct,leaf,time:Number.isFinite(time)?time:null});
    attributed.set(row.id,(attributed.get(row.id)||0)+1);
   }
  }
  const metric=(events,ids)=>({done:new Set(events.map(r=>r.id)).size,total:ids.length,attempts:events.length,right:events.filter(r=>r.correct).length});
  const accuracy=m=>m.attempts?Math.round(100*m.right/m.attempts)+"%":"—";
  const leafEvents=leaf=>scoped.filter(r=>r.leaf===leaf);
  // Keep historical leaves in attribution and totals; hide only empty
  // retired groups from the visible hierarchy when their R5 successor exists.
  const visibleLeaf=leaf=>!leaf.key.startsWith("SUPPLEMENT_")||leafEvents(leaf).length>0||
   !leaves.some(c=>c.grade===leaf.grade&&c.key==="R5_"+leaf.key.slice("SUPPLEMENT_".length));
  const lessonEvents=(leaf,lesson)=>leafEvents(leaf).filter(r=>lesson.ids.includes(r.id)&&(leaf.lessons||[]).filter(l=>l.ids.includes(r.id)).length===1);
  const btn=(label,href)=>{const a=el("a","slm-r3-progress-cta",label);a.href=skillMap?"../../"+href.replace(/^\.\.\//,""):href;return a};
  const stats=values=>{const node=el("div","slm-r3-progress-stats");for(const [key,label,value] of values){const cell=el("div");cell.dataset.progressMetric=key;cell.append(el("small","",label),el("strong","",String(value)));node.append(cell)}return node};
  const panel=el("section","slm-r3-progress");panel.dataset.slmR3Progress="1";
  const grid=el("div","slm-r3-progress-summary-grid"),detail=el("div","slm-r3-progress-detail-slot");
  const detailView=(leaf,lesson=null)=>{
   const group=lesson||leaf,events=lesson?lessonEvents(leaf,lesson):leafEvents(leaf),m=metric(events,group.ids);
   const card=el("section","slm-r3-progress-panel slm-r3-progress-detail");card.tabIndex=-1;
   const top=el("div","slm-r3-progress-detail-top"),close=el("button","slm-r3-progress-cta","Đóng");close.type="button";close.onclick=()=>detail.replaceChildren();top.append(el("h2","",group.title),close);
   card.append(top,el("p","",leaf.path==="sgk"?"Học theo SGK":"Học theo Chuyên đề"),stats([["done","Câu đã làm",m.done+"/"+m.total],["attempts","Lượt trả lời",m.attempts],["right","Lượt đúng",m.right],["accuracy","Tỷ lệ đúng",accuracy(m)]]));
   const skills=el("details","slm-r3-progress-fold"),summary=el("summary","","Kỹ năng và nội dung đã luyện"),body=el("div","slm-r3-progress-tree");
   const tableNode=el("table","slm-r3-progress-table"),header=el("thead"),hr=el("tr"),rows=el("tbody");
   hr.append(el("th","","Kỹ năng / nội dung"),el("th","","Lượt đúng / Lượt trả lời"));header.append(hr);tableNode.append(header,rows);
   const covered=new Set(),allowed=new Set(group.ids);
   for(const skill of leaf.skills||[]){
    const ids=skill.ids.filter(id=>allowed.has(id));if(!ids.length)continue;
    ids.forEach(id=>covered.add(id));const sm=metric(events.filter(r=>ids.includes(r.id)),ids),tr=el("tr");tr.append(el("td","",skill.title),el("td","",sm.right+"/"+sm.attempts));rows.append(tr);
   }
   const unmapped=events.filter(r=>!covered.has(r.id));
   if(unmapped.length){const sm=metric(unmapped,[]),tr=el("tr");tr.append(el("td","","Nội dung chưa có tên kỹ năng"),el("td","",sm.right+"/"+sm.attempts));rows.append(tr)}
   if(rows.children.length)body.append(tableNode);else body.append(el("p","","Chưa có dữ liệu chi tiết."));
   skills.append(summary,body);card.append(skills);
   card.append(btn("Học",group.route));detail.replaceChildren(card);card.focus({preventScroll:true});card.scrollIntoView({block:"start"});
  };
  const fold=(title,subtitle)=>{const d=el("details","slm-r3-progress-fold"),summary=el("summary","",title),body=el("div","slm-r3-progress-tree");if(subtitle)summary.append(el("small","slm-r3-progress-count",subtitle));d.append(summary,body);return [d,body]};
  const row=(leaf,lesson)=>{const group=lesson||leaf,m=metric(lesson?lessonEvents(leaf,lesson):leafEvents(leaf),group.ids),tr=el("tr"),td=el("td"),b=el("button","slm-r3-progress-link",group.title);b.type="button";b.onclick=()=>detailView(leaf,lesson);td.append(b);tr.append(td,el("td","",m.done+"/"+m.total),el("td","",m.right+"/"+m.attempts));return tr};
  const table=rows=>{const node=el("table","slm-r3-progress-table"),head=el("thead"),tr=el("tr"),body=el("tbody");tr.append(el("th","","Nội dung"),el("th","","Câu đã làm"),el("th","","Lượt đúng / Lượt trả lời"));head.append(tr);body.append(...rows);node.append(head,body);return node};
  if(skillMap){
   // Same exact source-backed index and receipt attribution as Progress.
   for(const [path,title] of [["sgk","Theo SGK"],["topic","Theo Chuyên đề"]]){
    const [outer,body]=fold(title,"");
    for(const leaf of leaves.filter(c=>c.path===path&&visibleLeaf(c))){
     const [d,content]=fold((leaf.grade?"Lớp "+leaf.grade+" · ":"")+leaf.title,"");
     const tab=el("table","slm-r3-progress-table"),thead=el("thead"),hr=el("tr"),tbody=el("tbody");
     hr.append(el("th","","Kỹ năng / nội dung"),el("th","","Trạng thái"));thead.append(hr);tab.append(thead,tbody);
     const events=leafEvents(leaf),covered=new Set();
     for(const skill of leaf.skills||[]){
      skill.ids.forEach(id=>covered.add(id));const m=metric(events.filter(e=>skill.ids.includes(e.id)),skill.ids),tr=el("tr");
      tr.append(el("td","",skill.title),el("td","",m.attempts?m.right+"/"+m.attempts+" lượt đúng":"Chưa có dữ liệu"));tbody.append(tr);
     }
     const unnamed=events.filter(e=>!covered.has(e.id));if(unnamed.length){const m=metric(unnamed,[]),tr=el("tr");tr.append(el("td","","Nội dung chưa có tên kỹ năng"),el("td","",m.right+"/"+m.attempts+" lượt đúng"));tbody.append(tr)}
     if(!tbody.children.length)content.append(el("p","","Chưa có dữ liệu chi tiết."));else content.append(tab);
     content.append(btn("Học",leaf.route));body.append(d);
    }panel.append(outer);
   }
   const heading=article.querySelector("h1");if(!heading)throw Error("R3_SKILL_MAP_HEADING");
   for(const p of article.querySelectorAll(":scope > p"))if(/vị trí giữ lại|Hiện chưa có kết quả THPT/u.test(p.textContent))p.remove();
   heading.after(panel);return;
  }
  for(const [path,title,denom] of [["sgk","Tiến độ theo SGK",79],["topic","Tiến độ theo Chuyên đề",22]]){
   const group=leaves.filter(c=>c.path===path),events=scoped.filter(r=>r.leaf.path===path),ids=[...new Set(group.flatMap(c=>c.ids))],m=metric(events,ids),done=path==="sgk"?group.reduce((n,c)=>n+(c.lessons||[]).filter(l=>lessonEvents(c,l).length).length,0):group.filter(c=>leafEvents(c).length).length;
   const recent=events.filter(r=>r.time!==null).sort((a,b)=>b.time-a.time)[0];let target=recent?.leaf;
   if(target?.path==="sgk"){const matches=(target.lessons||[]).filter(l=>l.ids.includes(recent.id));if(matches.length===1)target=matches[0]}
   const card=el("section","slm-r3-progress-panel slm-r3-progress-summary");card.dataset.progressPath=path;card.append(el("h2","",title),el("small","",path==="sgk"?"Nội dung có kết quả gần nhất":"Bài có kết quả gần nhất"),el("p","slm-r3-progress-recent",target?.title||"Chưa có kết quả"));
   card.append(stats([["units",path==="sgk"?"Bài có kết quả":"Chuyên đề có kết quả",done+"/"+denom],["ratio","Lượt đúng / Lượt trả lời",m.right+"/"+m.attempts],["accuracy","Tỷ lệ đúng",accuracy(m)]]));
   const r5=group.filter(c=>c.key.startsWith("R5_"));
   if(path==="sgk"&&r5.length){
    const r5stat=el("p","","Chương thực hành và ôn tập có kết quả: "+r5.filter(c=>leafEvents(c).length).length+"/"+r5.length);
    r5stat.dataset.progressMetric="r5-units";card.append(r5stat);
   }
   card.append(btn("Tiếp tục học",target?.route||(path==="sgk"?"../sgk/":"../chuyen-de/")));grid.append(card);
  }
  panel.append(grid,el("p","","Các lượt làm có thông tin hành trình được tính riêng theo SGK và Chuyên đề. Kết quả của bài dùng chung không được tự gán sang hành trình còn lại. Kết quả theo bài SGK chỉ hiện khi xác định được một bài liên quan trong chương."));
  const legacy=[...allIds].reduce((n,id)=>n+Math.max(0,num(data.questions[id]?.attempted)-(attributed.get(id)||0)),0);
  if(legacy)panel.append(el("p","","Có "+legacy+" lượt trả lời trước đây chưa xác định được hành trình; các kết quả này vẫn được lưu."));
  const hierarchy=el("section","slm-r3-progress-panel");hierarchy.append(el("h2","","Tiến độ chi tiết"));const [sgkFold,sgkTree]=fold("Theo SGK",""),[topicFold,topicTree]=fold("Theo Chuyên đề","");
  for(const g of index.sgk){
   const gs=leaves.filter(c=>c.grade===g.grade),[d,body]=fold("Lớp "+g.grade,gs.reduce((n,c)=>n+leafEvents(c).length,0)+" lượt trả lời");
   for(const leaf of gs.filter(visibleLeaf)){
    const m=metric(leafEvents(leaf),leaf.ids),[cd,content]=fold(leaf.title,m.right+"/"+m.attempts+" lượt đúng");
    content.append(table([row(leaf,null),...(leaf.lessons||[]).map(l=>row(leaf,l))]));body.append(cd);
   }sgkTree.append(d);
  }
  for(const leaf of leaves.filter(c=>c.path==="topic")){
   const m=metric(leafEvents(leaf),leaf.ids),[d,body]=fold(leaf.title,m.right+"/"+m.attempts+" lượt đúng");
   body.append(table([row(leaf,null)]));topicTree.append(d);
  }
  hierarchy.append(sgkFold,topicFold);panel.append(hierarchy,detail);
  const heading=article.querySelector("h1");if(!heading)throw Error("R3_PROGRESS_HEADING_HOLD");
  const intro=heading.nextElementSibling;if(intro?.tagName==="P"&&(intro.textContent.includes("tính năng đánh giá chính thức")||intro.textContent.startsWith("Tiến độ được đọc từ các kết quả học tập")))intro.remove();heading.after(panel);
 }
// R01 SGK exact public route adapter. Shared Topic card/review/layout/scorer;
// no independent record store, no private assessment activation.
// R5 chapter pages adapt grouped placements to the existing Golden views.
// Use canonical records, not any authoring/preview payload or answer renderer.
function mountR5Chapter(raw,contract){
 const {grade,chapter,mode,path,prefix,collections,groups}=contract;
 const article=document.querySelector("article.md-typeset"),golden=window.THPT_GOLDEN_RUNTIME;
 if(!article||article.dataset.sgkBankReady==="1")return;
 const hub=article.querySelector('[data-slm-chapter-exercises="'+(mode==="practice"?"practice":"check")+'"]');
 if(!hub||!golden||raw.status!=="SGK_PUBLIC_BANK"||raw.schema!=="slm-thpt-shared-exercise-projection-v1"||
    raw.grade!==grade||raw.chapter!==chapter||raw.source_route!==path||Object.keys(raw.placements).length!==collections.length)throw Error("SGK R5 ROUTE HOLD");
 const buttons=[...hub.querySelectorAll("[data-slm-chapter-group]")],written=raw.written_records||{},keys=new Set(),state={};
 const ownerById=new Map();
 const groupsByButton=buttons.map(b=>{
  const c=prefix+b.dataset.slmChapterGroup+":"+(mode==="practice"?"PRACTICE":"SELF_CHECK");
  if(!collections.includes(c)||keys.has(c)||!Array.isArray(groups[c])||!groups[c].length||!Array.isArray(raw.placements[c]))throw Error("SGK R5 GROUP HOLD");
  keys.add(c);
  const rows=raw.placements[c],found=new Map();
  rows.forEach((p,i)=>{
   if(p.collection!==c||p.order!==i+1||found.has(p.item_id)||!raw.items[p.item_id]?.content_version||
    (mode==="selfcheck"&&(p.role!=="SGK_PUBLIC_SELF_CHECK"||p.candidate_use?.mode!=="INTERACTIVE_SELF_CHECK"||
     p.candidate_use?.reveal!=="AFTER_WHOLE_SUBMISSION"||p.candidate_use?.hints_before_submission!==false))||
    (mode==="practice"&&p.candidate_use?.mode!=="INTERACTIVE_PRACTICE"))throw Error("SGK R5 PLACEMENT HOLD");
   found.set(p.item_id,p);
  });
  const ids=groups[c],card=b.closest("[data-slm-practice-tile]"),title=card?.querySelector(".slm-r3-tile-title")?.textContent.trim();
  if(!title||!card.querySelector(".slm-r3-tile-count")?.textContent.startsWith(ids.length+" "))throw Error("SGK R5 CARD HOLD");
  for(const id of ids){
   if(ownerById.has(id)||Boolean(found.has(id))===Boolean(written[id]))throw Error("SGK R5 ID HOLD");
   if(written[id]&&(written[id].item_id!==id||written[id].exercise_type!=="WRITTEN"||written[id].auto_grade!==false||!written[id].content_version))throw Error("SGK R5 WRITTEN HOLD");
   ownerById.set(id,c);
  }
  if(rows.some(p=>ownerById.get(p.item_id)!==c)||mode==="selfcheck"&&!rows.length)throw Error("SGK R5 ROW COVERAGE HOLD");
  return {c,b,title,ids,found,card,rows};
 });
 if(keys.size!==collections.length||ownerById.size!==Object.keys(raw.items).length+Object.keys(written).length)throw Error("SGK R5 INVENTORY HOLD");
 article.dataset.slmR3ExercisePage="1";
 const heading=article.querySelector(":scope > h1");if(heading)heading.dataset.slmR3ExerciseTitle="1";
 if(mode==="selfcheck"){
  const panel=el("div");hub.after(panel);
  panel.dataset.slmR3EndSurface="1";
  const mounted=new Map();
  groupsByButton.forEach(g=>{
   g.b.disabled=false;
   g.b.addEventListener("click",()=>{
    let end=mounted.get(g.c);
    if(!end){
     end=el("section");end.append(el("h2","g10sc-heading",g.title));
     const progress=el("p","g10sc-progress"),nav=el("nav","g10sc-jump"),q=el("section","g10sc-body"),controls=el("div","g10sc-controls");
     const prev=el("button","g10sc-button","Câu trước"),next=el("button","g10sc-button","Câu tiếp");
     prev.type=next.type="button";controls.append(prev,next);end.append(progress,nav,q,controls);panel.replaceChildren(end);
     bankSelfcheck(end,g.ids.map(id=>written[id]||raw.items[id]),progress,nav,q,controls,prev,next,g.c,null,g.rows,g.ids.filter(id=>written[id]).map(id=>written[id]));
     mounted.set(g.c,end);
    }else if(end.parentElement!==panel){
     // Preserve an attempt in memory, but detach every other group so its
     // prompts, focus targets and any released reviews cannot bleed across.
     panel.replaceChildren(end);
    }
    end.querySelector("h2")?.setAttribute("tabindex","-1");end.querySelector("h2")?.focus();typeset(end);
   });
  });
 }else{
  const dialog=el("dialog","thpt-r4-practice-dialog topic01-practice-dialog topic-w1-practice-dialog");dialog.dataset.sgkBankDialog="1";dialog.setAttribute("aria-label","Luyện tập Toán "+grade);
  const top=el("div","thpt-r4-modal-top"),badge=el("span","thpt-r4-modal-lesson-badge","1"),lead=el("div","thpt-r4-modal-heading"),title=el("h2");
  lead.append(el("p","thpt-r4-modal-meta","LỚP "+grade),title);
  const close=el("button","topic01-close","Đóng ×");close.type="button";close.dataset.thptModalClose="";close.setAttribute("aria-label","Đóng bài luyện tập");
  top.append(badge,lead,close);
  const body=el("div","thpt-r4-modal-main");dialog.append(top,body);document.body.append(dialog);
  let group=groupsByButton[0],cursor=0,pager;
  const lifecycle=golden.bindDialog({dialog,closeButton:close,getReturnFocus:()=>group.b});
  const prev=el("button","","← Bài trước"),next=el("button","","Bài tiếp →");prev.type=next.type="button";
  const render=()=>{
   const id=group.ids[cursor],p=group.found.get(id),item=written[id]||raw.items[id];
   clearMath(body);body.replaceChildren();
   title.textContent=group.title;badge.textContent=String(groupsByButton.indexOf(group)+1);
   const progress=el("p","thpt-r4-modal-progress","Câu "+(cursor+1)+" / "+group.ids.length);
   const nav=el("div","thpt-r4-modal-question-nav");golden.renderNav({container:nav,count:group.ids.length,index:cursor,label:i=>String(i+1),onSelect:i=>{cursor=i;render()}});
   const card=el("article","md-typeset thpt-r4-reviewed-formative-card topic-w1-question-body");
   card.dataset.thptCanonicalItem=id;card.append(el("h3","","Bài "+(cursor+1)+"."));
   bankPracticeCard(card,item,state,render,p);
   const paging=el("div","thpt-r4-modal-buttons");paging.append(prev,next);body.append(progress,nav,card,paging);pager?.sync();typeset(card);
  };
  pager=golden.bindPager({prev,next,getIndex:()=>cursor,getCount:()=>group.ids.length,go:i=>{cursor=i;render()}});
  const open=(g,index=0)=>{group=g;cursor=index;render();if(!dialog.open)lifecycle.open(g.b)};
  groupsByButton.forEach(g=>{g.b.disabled=false;g.b.addEventListener("click",()=>open(g));});
  // Preserve documented legacy deep links to existing canonical questions.
  // Only an exact ID already in this route can open an exercise.
  const restoreQuestion=()=>{
   let hash;try{hash=decodeURIComponent(location.hash.slice(1));}catch{return;}
   const old=grade===12&&chapter==="R5_EXP"&&/^(exp0[12])-([1-5])$/i.exec(hash);
   const id=old?"THPT-G12-"+old[1].toUpperCase()+"-C0"+old[2]:
     grade===11&&/^thpt-g11-[a-z0-9-]+$/i.test(hash)?hash.toUpperCase():null;
   if(!id)return;
   const g=groupsByButton.find(entry=>entry.ids.includes(id));
   if(g){open(g,g.ids.indexOf(id));return;}
   // Previously published Grade 11 Written library links now open their
   // exact worked model in the approved Ví dụ tab (not a duplicate exercise).
   const worked=chapter==="R5_EXP"?["THPT-G11-SUPP-E01-W01","THPT-G11-SUPP-E01-W03","THPT-G11-SUPP-E02-W02"]:
    ["THPT-G11-YR-TRIG-W01","THPT-G11-YR-LIMIT-W01","THPT-G11-YR-DERIV-W01","THPT-G11-YR-VOLUME-W01","THPT-G11-YR-PROB-W01"];
   if(grade===11&&worked.includes(id))location.replace((chapter==="R5_EXP"?"../ly-thuyet/":"../on-tap-cuoi-nam/ly-thuyet/")+"#"+id);
  };
  restoreQuestion();window.addEventListener("hashchange",restoreQuestion);
 }
 article.dataset.sgkBankReady="1";
}

function initSgkBank(){
 if(!sgkActive())return;
 const raw=JSON.parse(document.getElementById("slm-sgk-public-bank").textContent),{grade,part,chapter,collections,path,roman,written}=sgkRoute;
 if(sgkRoute.r5){mountR5Chapter(raw,sgkRoute);return;}
 const label=roman.toUpperCase();
 if(raw.status!=="SGK_PUBLIC_BANK"||raw.schema!=="slm-thpt-shared-exercise-projection-v1"||raw.grade!==grade||raw.chapter!==chapter||raw.source_route!==path||
    Object.keys(raw.placements).length!==collections.length||!collections.every(k=>Array.isArray(raw.placements[k])&&raw.placements[k].length))throw Error("SGK_BANK_ROUTE_HOLD");
 const rows=collections.flatMap(k=>raw.placements[k]);
 if(new Set(rows.map(p=>p.item_id)).size!==rows.length||Object.keys(raw.items).length!==rows.length||
   collections.some(k=>((sgkRoute.writtenOrders||sgkRoute.firstTryOrders)&&raw.placements[k].length!==(sgkRoute.writtenOrders||sgkRoute.firstTryOrders).length)||raw.placements[k].some((p,i)=>p.collection!==k||p.order!==((sgkRoute.writtenOrders||sgkRoute.firstTryOrders)?.[i]??i+1)||raw.items[p.item_id]?.item_id!==p.item_id)))throw Error("SGK_BANK_PLACEMENT_HOLD");
 const record=p=>raw.items[p.item_id],golden=window.THPT_GOLDEN_RUNTIME,state={};
 if(!golden||!window.RoadmapRichMath)throw Error("SGK_BANK_RENDERER_HOLD");
 const article=document.querySelector(".md-content__inner.md-typeset");
 if(!article||article.dataset.sgkBankReady==="1")return;
 const note=article.querySelector(".thpt-r4-lead");

 // Existing mixed-hub forms and whole-submit gates remain in their consumers.
 // No scoring action is attached to these Written render-only methods.
 const writtenRecords=raw.written_records||{};
 const writtenRecord=id=>{const q=writtenRecords[id];if(!q||q.item_id!==id||q.exercise_type!=="WRITTEN"||q.auto_grade!==false||!q.content_version)throw Error("SGK mixed Written source HOLD "+id);return q};
 const mixedWritten={
  writtenIds:()=>Object.keys(writtenRecords),
  renderWrittenStem:(node,id)=>{const q=writtenRecord(id);node.dataset.sgkWrittenVersion=q.content_version;bankRich(node,writtenLayout(q.stem));node.style.whiteSpace="normal";node.style.overflowWrap="anywhere";if(node.querySelector(".arithmatex,table")){node.dataset.sgkMathScroll="1";Object.assign(node.style,{minWidth:"0",maxWidth:"100%",boxSizing:"border-box",overflowX:"auto"});node.tabIndex=0;node.setAttribute("aria-label","Đề bài — có thể cuộn ngang khi cần")}return node},
  renderWrittenReview:(node,id)=>{const q=writtenRecord(id);node.dataset.sgkWrittenVersion=q.content_version;for(const part of writtenSections(q.worked_solution))if(part.label||part.body.trim())node.append(bankWrittenSection(part));return node}
 };
 const cardContent=(card,p,again)=>{
  card.dataset.thptCanonicalItem=p.item_id;card.dataset.sgkBankCollection=p.collection;
  bankPracticeCard(card,record(p),state,again,p);
 };
 if(grade===11&&sgkRoute.supplement){
  if(rows.some(p=>record(p).exercise_type!=="INTERACTIVE"||p.candidate_use?.mode!==(sgkRoute.mode==="practice"?"INTERACTIVE_PRACTICE":"INTERACTIVE_SELF_CHECK")))throw Error("SGK G11 supplement item mismatch");
  const byId=new Map(rows.map(p=>[p.item_id,p]));
  window.SLMG11SupplementBank=Object.freeze({
   ...mixedWritten,
   mode:sgkRoute.mode,ids:()=>[...byId.keys()],collection:(scope,role)=>(raw.placements[sgkRoute.prefix+scope+":"+role]||[]).map(p=>p.item_id),
   render:(card,id,again)=>{if(sgkRoute.mode!=="practice"||!byId.has(id))throw Error("SGK G11 supplement practice boundary");clearMath(card);card.replaceChildren();card.classList.add("thpt-r4-reviewed-formative-card");cardContent(card,byId.get(id),again);const stem=card.querySelector("[data-sgk-supplement-stem]");const title=el("h3","g11-supp-question-stem");title.append(...stem.childNodes);stem.append(title);typeset(card)},
   assist:id=>{if(state[id])state[id].hints=Math.max(1,state[id].hints)},typeset:sgkTypeset,
   mountEnd:root=>{if(sgkRoute.mode!=="selfcheck")throw Error("SGK G11 supplement END boundary");const progress=el("p","g10sc-progress"),nav=el("div","g10sc-jump"),body=el("section","g10sc-body"),controls=el("div","g10sc-controls"),prev=el("button","g10sc-button","Câu trước"),next=el("button","g10sc-button","Câu tiếp");prev.type=next.type="button";controls.append(prev,next);root.append(el("p","","Làm đủ 11 câu rồi nộp bài để xem điểm, lời giải và cách sửa."),progress,nav,body,controls);bankSelfcheck(root,rows.map(record),progress,nav,body,controls,prev,next,collections[0],null,rows)},
   ready:()=>{if(note)note.textContent=sgkRoute.mode==="practice"?rows.length+" câu tương tác có chấm và ghi nhận kết quả; tự luận tự đối chiếu.":"Trả lời đủ 11 câu rồi nộp bài để xem điểm và lời giải.";article.dataset.sgkBankReady="1"}
  });
  return;
 }
 if(sgkRoute.supplement){
  if(rows.some(p=>record(p).exercise_type!=="INTERACTIVE"||p.candidate_use?.mode!==(sgkRoute.mode==="practice"?"INTERACTIVE_PRACTICE":"INTERACTIVE_SELF_CHECK")))throw Error("SGK_SUPPLEMENT_ITEM_HOLD");
  const byId=new Map(rows.map(p=>[p.item_id,p]));
  window.SLMG12SupplementBank=Object.freeze({
   ...mixedWritten,
   group:sgkRoute.supplement,mode:sgkRoute.mode,
   ids:()=>rows.map(p=>p.item_id),
   collection:scope=> (raw.placements[sgkRoute.prefix+scope]||[]).map(p=>p.item_id),
   renderPractice:(card,id,again)=>{if(sgkRoute.mode!=="practice")throw Error("SGK supplement formative boundary");const p=byId.get(id);if(!p)throw Error("SGK supplement missing item");clearMath(card);card.replaceChildren();card.classList.add("thpt-r4-reviewed-formative-card");cardContent(card,p,again);const stem=card.querySelector("[data-sgk-supplement-stem]");if(!stem)throw Error("SGK supplement missing stem");const heading=el("h3","g12-xp-question-stem");heading.append(...stem.childNodes);stem.append(heading);typeset(card)},
   typeset:sgkTypeset,
   renderEnd:(card,id,selected,onChange,submitted,correct)=>{if(sgkRoute.mode!=="selfcheck")throw Error("SGK supplement END boundary");const p=byId.get(id);if(!p)throw Error("SGK supplement missing END item");const item=record(p);card.dataset.thptCanonicalItem=id;card.dataset.cd01BankVersion=item.content_version;card.append(bankRich(el("div"),item.stem));bankChoices(card,item,selected,onChange,submitted,true);if(submitted)bankReview(card,item,correct,p,true,true);typeset(card)},
   submitEnd:(responses,submissionId,completedWritten=[])=>{if(sgkRoute.mode!=="selfcheck")throw Error("SGK supplement END boundary");return golden.submitSgkChoices({mode:"selfcheck",collection:collections[0],responses,submissionId,completedWritten})},
   submissionId:bankSubmissionId,
   assist:id=>{if(state[id])state[id].hints=Math.max(state[id].hints,1)},
   ready:()=>{if(note)note.textContent=sgkRoute.mode==="practice"?(sgkRoute.supplement==="EXP"?"30 bài Core, Luyện tập và Vận dụng có ghi nhận kết quả; 10 bài tự luận tự đối chiếu.":"15 bài Luyện tập và Vận dụng có ghi nhận kết quả; 16 bài tự luận tự đối chiếu."):(sgkRoute.supplement==="EXP"?"Trả lời đủ 10 câu rồi nộp bài để xem điểm, lời giải và cách sửa.":"Làm đủ 15 câu trắc nghiệm và 16 bài tự luận rồi nộp bài. Chỉ trắc nghiệm được chấm tự động; tự luận có tiêu chí để em đối chiếu.");if(sgkRoute.mode==="selfcheck"){const eyebrow=article.querySelector(".thpt-r4-eyebrow");if(eyebrow)eyebrow.textContent=sgkRoute.supplement==="EXP"?"TỰ KIỂM TRA CÔNG KHAI · 10 CÂU":"15 TRẮC NGHIỆM + 16 TỰ LUẬN · SGK TẬP HAI";}article.dataset.sgkBankReady="1"}
  });
  return;
 }
 if(grade===12&&part==="luyen-tap"){
  // Mixed G12 modal keeps its existing Written and source-locked D6 shell.
  // Only interactive cards read and score through this exact projection.
  const root=article.querySelector("[data-g12-"+chapter.toLowerCase()+"-hub]");
  if(!root||rows.some(p=>record(p).exercise_type!=="INTERACTIVE"||p.candidate_use?.mode!=="INTERACTIVE_PRACTICE"))throw Error("SGK_BANK_G12_HUB_HOLD");
  const byId=new Map(rows.map(p=>[p.item_id,p]));
  window.SLMG12PracticeBank=Object.freeze({
   ...mixedWritten,
   chapter:label,
   ids:()=>[...byId.keys()],
   placement:id=>byId.get(id),
   group:(lesson,practice,optional=false)=>[...(raw.placements[sgkRoute.prefix+lesson+":"+(practice?"PRACTICE":"CORE")]||[]),...(practice?raw.placements[sgkRoute.prefix+lesson+":APPLICATION"]||[]:[])].filter(p=>Boolean(p.optional)===optional).map(p=>p.item_id),
   render:(card,id,again)=>{const p=byId.get(id);if(!p)throw Error("SGK_BANK_G12_ITEM_HOLD");cardContent(card,p,again);typeset(card)},
   assist:id=>{if(state[id])state[id].hints=Math.max(state[id].hints,1)},
   ready:writtenCount=>{if(note)note.textContent=rows.length+" bài Core, Luyện tập và Vận dụng có ghi nhận kết quả"+(chapter==="CHV"?" (gồm 3 bài mở rộng tự chọn sau Bài 17)":"")+"; "+writtenCount+" bài tự luận tự đối chiếu, không chấm tự động.";article.dataset.sgkBankReady="1"}
  });
  return;
 }
 if(part==="luyen-tap"){
  const root=article.querySelector("[data-thpt-practice-hub]"),buttons=[...root.querySelectorAll("[data-thpt-open-quiz]")];
  const groups=collections.filter(k=>!k.endsWith(":APPLICATION")).map(k=>{
   const [,number,role]=k.match(/:B(\d{2}):(CORE|PRACTICE)$/),lesson=String(Number(number)),trigger=buttons.find(b=>b.dataset.thptOpenQuiz===(grade===11?"g11-":"")+"b"+lesson+"-"+role.toLowerCase());
   if(!trigger)throw Error("SGK_BANK_CARD_HOLD "+k);
   const application=k.replace(/:PRACTICE$/,":APPLICATION");
   return {lesson,role,trigger,rows:role==="PRACTICE"?[...raw.placements[k],...(application!==k?raw.placements[application]||[]:[])]:raw.placements[k]};
  });
  if(buttons.length!==groups.length)throw Error("SGK_BANK_CARD_COUNT_HOLD");
  if(note)note.textContent=rows.length+" câu Core và Luyện tập/Vận dụng. Em tự làm, nộp bài và mở gợi ý hoặc lời giải khi cần.";
  for(const g of groups){
   const shell=g.trigger.closest(".thpt-r4-practice-card"),small=shell.querySelector("small"),count=[...shell.querySelectorAll("p")].find(n=>/^\d+ câu/.test(n.textContent.trim()));
   if(small)small.textContent="Luyện tập · Ghi nhận kết quả học tập";
   if(count)count.textContent=g.rows.length+(g.role==="CORE"?" câu cơ bản":" câu luyện tập/vận dụng");
  }
  root.dataset.slmPracticeHub="1";
  for(const g of groups){
   const card=g.trigger.closest(".thpt-r4-practice-card");
   const title=card.closest(".thpt-r4-practice-lesson").querySelector("h2").textContent.trim();
   bankPracticeTile(card,g.trigger,g.lesson,"Bài "+g.lesson+" · "+(g.role==="CORE"?"Core":"Luyện tập"),title,g.rows.length);
  }
  const dialog=el("dialog","thpt-r4-practice-dialog topic01-practice-dialog topic-w1-practice-dialog");dialog.dataset.sgkBankDialog="1";dialog.setAttribute("aria-label","Luyện tập Toán "+grade+" Chương "+label);
  const bar=el("div","thpt-r4-modal-top"),badge=el("span","thpt-r4-modal-lesson-badge","1"),heading=el("div","thpt-r4-modal-heading"),title=el("h2");
  heading.append(el("p","thpt-r4-modal-meta","LỚP "+grade+" · CHƯƠNG "+label),title);
  const close=el("button","topic01-close","Đóng ×");close.type="button";close.dataset.thptModalClose="";close.setAttribute("aria-label","Đóng bài luyện tập");bar.append(badge,heading,close);
  const body=el("div","thpt-r4-modal-main");dialog.append(bar,body);document.body.append(dialog);
  let group=groups[0],cursor=0,pager;
  const lifecycle=golden.bindDialog({dialog,closeButton:close,getReturnFocus:()=>group.trigger});
  const prev=el("button","",grade<=9?"← Câu trước":"← Bài trước"),next=el("button","",grade<=9?"Câu sau →":"Bài tiếp →");prev.type=next.type="button";
  const render=()=>{
   const p=group.rows[cursor];clearMath(body);body.replaceChildren();badge.textContent=group.lesson;
   title.textContent=(group.role==="CORE"?"Core":"Luyện tập")+" · "+group.trigger.closest(".thpt-r4-practice-lesson").querySelector("h2").textContent;
   body.append(el("p","thpt-r4-modal-progress","Câu "+(cursor+1)+" / "+group.rows.length));
   const nav=el("div","thpt-r4-modal-question-nav");golden.renderNav({container:nav,count:group.rows.length,index:cursor,label:i=>String(i+1),onSelect:i=>{cursor=i;render()}});body.append(nav);
   const card=el("article","md-typeset thpt-r4-reviewed-formative-card topic-w1-question-body");
   card.append(el("h3","","Bài "+(cursor+1)+"."));
   if(p.optional)card.append(el("p","",p.role==="SGK_OPTIONAL_SPECIALIZED"?"Nâng cao tự chọn":"Mở rộng tự chọn"));
   else if(p.collection.endsWith(":APPLICATION")||(grade===11&&p.role==="SGK_APPLICATION"))card.append(el("p","","Vận dụng"));
   const stemLabel=el("p","topic-w1-stem-label");stemLabel.append(el("strong","","Đề bài"));card.append(stemLabel);
   cardContent(card,p,render);body.append(card);
   const paging=el("div","thpt-r4-modal-buttons");paging.append(prev,next);body.append(paging);pager?.sync();typeset(card);
  };
  pager=golden.bindPager({prev,next,getIndex:()=>cursor,getCount:()=>group.rows.length,go:i=>{cursor=i;render()}});
  const open=(g,i=0)=>{group=g;cursor=i;render();lifecycle.open(g.trigger)};
  groups.forEach(g=>g.trigger.addEventListener("click",()=>open(g)));
  const requested=new URLSearchParams(location.search).get("item");
  if(requested){const g=groups.find(g=>g.rows.some(p=>p.item_id===requested));if(g)open(g,g.rows.findIndex(p=>p.item_id===requested))}
 }else if(part==="tu-kiem-tra-chuong"){
  const annual=grade===10&&chapter==="YEAR_END";
  const root=article.querySelector(grade===12?'[data-g12-'+chapter.toLowerCase()+'-selfcheck="END"]':'[data-g'+grade+'-chapter-selfcheck="'+chapter+'"]');if(!root)throw Error("SGK_BANK_END_HOLD");
  if(note)note.textContent=annual?"Trả lời đủ "+rows.length+" câu. Sau khi nộp, em sẽ thấy điểm và lời giải.":grade===12&&chapter==="CHI"?"Hoàn thành 10 câu trắc nghiệm và 2 bài tự luận trước khi nộp. Chỉ chấm trắc nghiệm; tự luận tự đối chiếu theo rubric.":grade===12&&chapter==="CHV"?"Hoàn thành 23 câu chính; câu mở rộng sau Bài 17 là tự chọn. Chỉ sau khi nộp mới hiện điểm, lời giải và D6.":"Tự kiểm tra cuối chương. Em có thể chọn, đổi đáp án và chuyển câu; chỉ sau khi nộp toàn bài mới hiện kết quả, đáp án và lời giải.";
  if(grade===12&&chapter==="CHI")for(const p of article.querySelectorAll("p"))if(p.textContent.includes("Chỉ ghi dự đoán; không mở đáp án trước lượt nộp cuối."))p.textContent="Chỉ ghi dự đoán; không mở đáp án trước lượt nộp cuối. Sau Final Submit, xem kết quả trắc nghiệm, tự đối chiếu tự luận và ôn D6. Không đưa cùng câu đã xem vào bài RD1 độc lập.";
  const skin=grade===12?"g12-"+(chapter==="CHVI"?"chv":chapter.toLowerCase()):null;
  const progress=el("p",skin?skin+"-quiz-progress":"g10sc-progress"),nav=el(skin?"nav":"div",skin?skin+"-quiz-nav":"g10sc-jump"),body=el("section",skin?skin+"-item "+skin+"-selfcheck-item":"g10sc-body"),controls=el("div",skin?skin+"-quiz-controls":"g10sc-controls");
  const prev=el("button",skin?skin+"-quiz-step":"g10sc-button","Câu trước"),next=el("button",skin?skin+"-quiz-step":"g10sc-button","Câu tiếp");prev.type=next.type="button";
  controls.append(prev,next);root.replaceChildren(el(skin?"h3":"h2",skin?"":"g10sc-heading",annual?"Tự kiểm tra cuối năm":"Tự kiểm tra cuối chương "+label),el("p",skin?"":"g10sc-notice","Chọn đáp án cho các câu; chỉ sau khi nộp toàn bài mới hiện kết quả và lời giải."),progress,nav,body,controls);
  root.dataset.g10scBound="true";const displayRows=grade===12&&chapter==="CHV"?[...rows].sort((a,b)=>Number(!!a.optional)-Number(!!b.optional)):rows;const retained=raw.retained_written||[];
  bankSelfcheck(root,[...displayRows.map(record),...retained],progress,nav,body,controls,prev,next,collections[0],skin,skin||grade<=9?rows:null,retained);
 }else if(written){
  const jobs=rows.map(p=>{
   const card=article.querySelector('[data-thpt-written-canonical="'+p.item_id+'"]'),h=card?.querySelector("h2");
   // Production assembly wraps the reviewed disclosures in the existing
   // Written library UI container. Accept only that exact alternate boundary.
   const disclosures=[...card?.querySelectorAll(":scope > details, :scope > .slm-written-actions > details")||[]];
   const detail=disclosures.at(-1);
   const end=detail?.parentElement===card?detail:detail?.parentElement;
   if(!h||h.parentElement!==card||!detail||!end||end.parentElement!==card||
      (end!==detail&&!end.classList.contains("slm-written-actions"))||
      !(h.compareDocumentPosition(end)&Node.DOCUMENT_POSITION_FOLLOWING))throw Error("SGK_BANK_WRITTEN_HOLD "+p.item_id);
   return {p,card,h,end};
  });
  for(const {p,card,h,end} of jobs){
   const after=end.nextSibling;
   for(let n=h.nextSibling;n;){const next=n.nextSibling;if(n.nodeType===1)clearMath(n);n.remove();if(n===end)break;n=next}
   const content=el("div","thpt-r4-reviewed-formative-card");card.insertBefore(content,after);cardContent(content,p,()=>{});typeset(content);
  }
  sgkR3WrittenChrome(article,jobs);
 }else if(part.startsWith("bai-")&&((grade===10&&!["CHI","CHII"].includes(chapter))||grade===11||grade===12||grade<=9)){
  const jobs=rows.map(p=>{
   const unique=(attr)=>{const ns=article.querySelectorAll('['+attr+'="'+p.item_id+'"]');if(ns.length!==1)throw Error("SGK FirstTry exact marker "+p.item_id+" "+attr);return ns[0]};
   if(p.first_try_binding==="ADDITIVE")return {p,host:unique("data-sgk-first-try-additive")};
   const old=grade===10||grade===11&&chapter==="CHI"&&part==="bai-1"?unique("data-thpt-first-try-id"):null,stem=unique("data-sgk-bank-stem-id").closest("p"),detail=unique("data-sgk-bank-review-id").closest("details.question");
   if(!stem||!detail||stem.parentElement!==detail.parentElement||!(stem.compareDocumentPosition(detail)&Node.DOCUMENT_POSITION_FOLLOWING))throw Error("SGK FirstTry boundary "+p.item_id);
   const removed=[stem];
   if(!p.preserve_intervening_knowledge){for(let n=stem.nextElementSibling;n&&n!==detail;n=n.nextElementSibling){if(!n.matches("p,span")||n.querySelector("figure,img,table,h2,h3,h4,details"))throw Error("SGK FirstTry knowledge boundary "+p.item_id);removed.push(n)}}
   return {p,old,stem,detail,removed};
  });
  for(const {p,old,stem,detail,removed,host} of jobs){
   const label=el("p");label.append(el("strong","","Vận dụng"));
   const card=el("article","thpt-r4-reviewed-formative-card");card.dataset.sgkFirstTry=p.item_id;
   if(host){host.replaceWith(label,card)}else{stem.before(label,card);
   if(old&&removed.some(n=>n===old||n.contains(old)))label.prepend(old);
   for(const n of [...removed,detail]){clearMath(n);n.remove()}}
   bankApplicationShell(label,card);
   const render=()=>{clearMath(card);card.replaceChildren();cardContent(card,p,render);typeset(card)};render();
  }
 }else{
  const jobs=rows.map(p=>{
   const mark=article.querySelector('[data-thpt-first-try-id="'+p.item_id+'"]'),host=mark?.closest("p"),stem=host?.previousElementSibling,detail=host?.nextElementSibling;
   if(!stem?.matches("p")||stem.querySelector(":scope > strong")?.textContent.trim()!=="Vận dụng."||!detail?.matches("details.question")||detail.querySelector("summary")?.textContent.trim()!=="Đối chiếu")throw Error("SGK_BANK_FIRST_TRY_HOLD "+p.item_id);
   return {p,host,stem,detail};
  });
  for(const {p,host,stem,detail} of jobs){
   const label=el("p");label.append(el("strong","","Vận dụng"));
   const card=el("article","thpt-r4-reviewed-formative-card");card.dataset.sgkFirstTry=p.item_id;
   stem.before(label,card);clearMath(stem);clearMath(detail);stem.remove();host.remove();detail.remove();
   bankApplicationShell(label,card);
   const render=()=>{clearMath(card);card.replaceChildren();cardContent(card,p,render);typeset(card)};render();
  }
 }
 if(grade===10&&chapter==="CHIII"&&["bai-5","bai-6"].includes(part))sgkR3KnowledgeCards(article,Number(part.slice(4)));
 // Apply to source-explicit named categories only; ambiguous bare headings
 // retain their existing view until mapped against the actual knowledge.
 if(/^bai-\d+$/.test(part)){
  sgkR3TabRail(article);
  for(const box of article.querySelectorAll(".thpt-r4-knowledge-conclusion:not([data-slm-r3-knowledge]),.thpt-r4-key-formula:not([data-slm-r3-knowledge])"))if(!r3ExplicitKnowledge(box))sgkR3LegacyKnowledge(box);
 }
 if(grade===10&&chapter==="CHVI"&&["bai-17","bai-18"].includes(part))sgkStaticApplicationGroup(article);
 article.dataset.sgkBankReady="1";
}

 const launch=()=>{
 const r5Theory=/\/thpt-preview\/sgk\/(?:lop-(?:10|11|12)\/bo-sung\/ly-thuyet|lop-10\/on-tap-cuoi-nam\/kien-thuc|lop-12\/on-tap-cuoi-nam\/tram-on-tap|lop-11\/bo-sung\/on-tap-cuoi-nam\/ly-thuyet)\/(?:index\.html)?$/.test(location.pathname);
 const experience=/\/thpt-preview\/sgk\/(?:lop-10\/bo-sung\/(?:tai-chinh|mang-xa-hoi|hinh-hoc|uoc-tinh-quan-the)|lop-11\/bo-sung\/(?:tai-chinh-tich-luy|cang-mat-ngoai)|lop-12\/bo-sung\/(?:khao-sat-do-thi|tong-ba-vecto|do-gang-tay))\/(?:index\.html)?$/.test(location.pathname);
 if(experience||r5Theory){
  const article=document.querySelector("article.md-typeset");
  if(article){
   sgkR3TabRail(article);
   for(const box of article.querySelectorAll(":is([data-slm-g10-experience-knowledge],[data-slm-supplement-knowledge]):not([data-slm-r3-knowledge])"))r3ExplicitKnowledge(box);
   if(experience)sgkSupplementStaticApplication(article);
  }
 }
 for(const group of document.querySelectorAll("[data-slm-answer-layout]"))bankChoiceLayout(group);if(thcsPilotRoute()){init();return}if(sgkActive()){initSgkBank();return}initTopic01Selfcheck();initTopic01Practice();init();bankProgress();};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",launch,{once:true});else launch();
})();