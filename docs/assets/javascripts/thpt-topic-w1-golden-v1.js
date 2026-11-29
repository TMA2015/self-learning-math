/* W1 RELEASE · CĐ02–05 · SGK/CĐ01 Golden 20261122.1.
 * Display-only DOM adapter. Source text stays in approved Markdown projections;
 * no extra question/answer bank, no mastery/grading, no account/data writes.
 * PUBLIC_REPLAY_ONLY selfcheck fetches same-origin public Practice answer by ID.
 */
(()=>{"use strict";
const config=document.querySelector(".topic-w1-release-nav[data-topic-w1][data-topic-w1-part]");
if(!config)return;
const topic=config.dataset.topicW1,part=config.dataset.topicW1Part;
const rw1Active=part==="kien-thuc";
const rw1Math=()=>window.SLMTopicRW1Math;
let rw1Prepared=false;
const sizes={"02":{outcomes:16,items:38,replay:16,groups:4},"03":{outcomes:12,items:31,replay:12,groups:4},"04":{outcomes:18,items:75,replay:18,groups:5},"05":{outcomes:17,items:38,replay:17,groups:4}};
const expected=sizes[topic];
/* Presentation-only aliases. Full, reviewed heading text stays in its panel and
 * remains accessible through the tab's aria-label/title. */
const topicTabNames={
 "02":{modules:["1. Bất phương trình","2. Dấu tam thức","3. Miền nghiệm","4. Tối ưu"],
 subs:[["1.1. Biến đổi BPT"],["2.1. Biệt thức, nghiệm","2.2. Tam thức cùng dấu","2.3. Nghiệm kép","2.4. Bảng dấu","2.5. BPT bậc hai","2.6. BPT mọi x","2.7. Điều kiện thực tế"],["3.1. BPT hai ẩn","3.2. Chọn điểm thử","3.3. Biên lấy hoặc loại","3.4. Lập ràng buộc","3.5. Miền giao","3.6. Miền rỗng, vô hạn"],["4.1. Tối ưu tuyến tính","4.2. Biến nguyên"]]},
 "03":{modules:["1. Biến đổi tương đương","2. Điều kiện xác định","3. Nghiệm ngoại lai","4. Đặt ẩn và ứng dụng"],
 subs:[["1.1. Phép tương đương","1.2. PT có tham số","1.3. Tích bằng 0","1.4. PT bậc hai"],["2.1. PT phân thức","2.2. Giá trị tuyệt đối"],["3.1. Nghiệm ngoại lai","3.2. Hai căn bậc hai","3.3. PT một căn","3.4. Lọc nghiệm"],["4.1. Đặt t = x²","4.2. Mô hình thực tế"]]},
 "04":{modules:["1. Lũy thừa","2. Lôgarit","3. Hàm mũ và logarit","4. Phương trình, BPT","5. Tăng trưởng"],
 subs:[["1.1. Mũ nguyên và âm","1.2. Căn và mũ hữu tỉ","1.3. Mũ thực","1.4. Quy tắc lũy thừa"],["2.1. Định nghĩa lôgarit","2.2. Điều kiện lôgarit","2.3. Quy tắc lôgarit","2.4. Đổi cơ số"],["3.1. Hàm mũ","3.2. Đơn điệu hàm mũ","3.3. Hàm lôgarit","3.4. Hai hàm ngược"],["4.1. PT mũ","4.2. PT lôgarit","4.3. BPT mũ","4.4. BPT lôgarit"],["5.1. Mô hình tăng giảm","5.2. Bài toán tổng hợp"]]},
 "05":{modules:["1. Hàm số","2. Đọc đồ thị","3. Biến đổi đồ thị","4. Ứng dụng"],
 subs:[["1.1. Nhận biết hàm số","1.2. Tập xác định","1.3. Tập giá trị","1.4. Điểm trên đồ thị"],["2.1. Đồng/nghịch biến","2.2. Đỉnh parabol","2.3. Chẵn, lẻ","2.4. Chu kỳ"],["3.1. Dịch đứng","3.2. Dịch ngang","3.3. Phản xạ trục","3.4. Co giãn đứng","3.5. Co giãn ngang","3.6. |f(x)| và f(|x|)"],["4.1. Kết hợp biến đổi","4.2. Hàm từng đoạn","4.3. Tối ưu theo miền"]]}
};
const displayShortTopicW1=(button,label,full)=>{
 if(!label||!full||label.length>=full.length)throw Error("TOPIC_W1_SHORT_TAB_SOURCE_HOLD");
 button.textContent=label;button.title=full;button.setAttribute("aria-label",full);
};
const topicTitles={
 "02":"Bất đẳng thức, dấu tam thức bậc hai và miền nghiệm",
 "03":"Phương trình đại số và kỹ thuật chuyển đổi dạng",
 "04":"Lũy thừa, hàm mũ và lôgarit",
 "05":"Hàm số, đồ thị và phép biến đổi"
};
if(!expected||!["kien-thuc","luyen-tap","tu-kiem-tra"].includes(part))return;
const article=config.closest(".md-content__inner");
const start=article?.querySelector("[data-topic-w1-source-start]"),end=article?.querySelector("[data-topic-w1-source-end]");
if(!article||!start||!end||start.dataset.ready==="1")return;
const first=start.closest("p")||start,last=end.closest("p")||end;
const create=(tag,cls,value)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(value!==undefined)x.textContent=String(value);return x};
const renderMath=node=>{if(!rw1Math())throw Error("TOPIC_RW1_MATH_HELPER_MISSING");if(!rw1Active||rw1Prepared)return rw1Math().typeset(node)};
const sourceNodes=()=>{const nodes=[];for(let n=first.nextSibling;n&&n!==last;n=n.nextSibling)nodes.push(n);return nodes};
const ready=()=>{start.dataset.ready="1";document.documentElement.classList.remove("topic-w1-pending","topic-w1-fallback");document.documentElement.classList.add("topic-w1-ready")};
const safeFallback=error=>{console.error("TOPIC_W1_GOLDEN_HOLD",topic,part,error);document.documentElement.classList.remove("topic-w1-pending");document.documentElement.classList.add("topic-w1-fallback");let status=document.querySelector(".topic-w1-boot-status");if(status)status.textContent="Giao diện tương tác chưa tải được. Nội dung học liệu gốc vẫn có thể đọc bên dưới."};
const sourceRole=label=>{
 const upper=label.toLocaleUpperCase("vi").trim();
 if(upper.startsWith("ĐỊNH NGHĨA")||upper.startsWith("KHÁI NIỆM"))return["concept","thpt-r4-knowledge-conclusion thpt-r4-concept-card"];
 if(upper.startsWith("TÍNH CHẤT")||upper.startsWith("ĐỊNH LÝ")||upper.startsWith("QUY TẮC")||upper.startsWith("PHƯƠNG PHÁP"))return["rule","thpt-r4-knowledge-conclusion thpt-r4-rule-card"];
 if(upper.startsWith("CÔNG THỨC")||upper.startsWith("HỆ THỨC"))return["formula","thpt-r4-key-formula"];
 if(upper.startsWith("KIẾN THỨC CẦN GHI NHỚ")||upper.startsWith("GHI NHỚ")||upper.startsWith("LƯU Ý"))return["recap","thpt-r4-knowledge-conclusion"];
 return null;
};
// Reuse the CĐ01 public source lifecycle and the existing serialized MathJax helper.
function cloneSource(node){
 if(node.nodeType!==1)return node.cloneNode(false);
 if(node.matches("mjx-container")){
  const item=[...(window.MathJax?.startup?.document?.math||[])].find(i=>i.typesetRoot===node);
  if(!item||typeof item.math!=="string"||item.inputJax?.name!=="TeX")throw Error("TOPIC_W1_SOURCE_TEX_UNAVAILABLE");
  return document.createTextNode((item.display?"\\[":"\\(")+item.math+(item.display?"\\]":"\\)"));
 }
 const copy=node.cloneNode(false);
 for(const child of node.childNodes)copy.append(cloneSource(child));
 return copy;
}
function parkSource(shelf,nodes){
 const template=create("template");shelf.append(template);
 window.MathJax?.typesetClear?.(nodes.filter(n=>n.nodeType===1));
 template.content.append(...nodes);
}
function clearMath(root){window.MathJax?.typesetClear?.([root])}
function solutionContent(details){
 const out=create("div","thpt-r4-formative-reveal"),clone=cloneSource(details);
 rw1Math().disclosure(clone);
 clone.querySelector(":scope > summary")?.remove();
 out.append(...clone.childNodes);
 return out;
}
function styleKnowledge(root){
 // A single MkDocs blockquote may contain several formal labels; split at every label.
 for(const quote of root.querySelectorAll("blockquote")){
  const boxes=[];let box=null;
  for(const child of [...quote.childNodes]){
   const label=child.nodeType===1?child.querySelector(":scope > strong")?.textContent||"":"";
   const role=sourceRole(label);
   if(role){box=create("div",role[1]);box.dataset.topicW1Callout=role[0];box.setAttribute("role","note");boxes.push(box)}
   if(!box){
    if(child.nodeType===3&&!child.textContent.trim())continue;
    throw Error("Unclassified approved semantic callout "+quote.textContent.slice(0,90));
   }
   box.append(child);
  }
  if(!boxes.length)throw Error("Missing semantic callout");
  quote.replaceWith(...boxes);
 }
 for(const details of root.querySelectorAll("details")){
  const summary=details.querySelector("summary");if(!summary)continue;
  if(rw1Active){rw1Math().disclosure(details);continue}
  details.classList.add("question");
  const content=solutionContent(details);
  details.replaceChildren(summary,...content.childNodes);
  details.addEventListener("toggle",()=>{if(details.open)renderMath(details)});
 }
 // SGK/CĐ01 Golden: Vận dụng label + stem are ordinary sibling paragraphs;
 // ONLY its voluntary Đối chiếu uses the existing blue-neutral details.question.
 // Do not wrap them in a separate formative card or rewrite learner text.
 for(const p of root.querySelectorAll("p")){
  if(p.querySelector(":scope > strong")?.textContent.trim()!=="Lời giải.")continue;
  const box=create("div","thpt-g10-example-solution");p.before(box);box.append(p);let n=box.nextElementSibling;
  while(n&&!n.matches("h2,h3,h4,details,.thpt-r4-knowledge-conclusion,.thpt-r4-key-formula")&&!/^(Vận dụng|Kiểm lại|Ví dụ|Kiểm lỗi|Khám phá kiến thức)/.test(n.textContent.trim())){
   const next=n.nextElementSibling;box.append(n);n=next;
  }
 }
}
function initKnowledge(){
 const elements=[...sourceNodes()].filter(x=>x.nodeType===1);
 const headings=elements.filter(x=>x.tagName==="H2"&&/^\d+\.\s/.test(x.textContent));
 if(headings.length!==expected.groups)throw Error("Knowledge group count mismatch");
 const outcomes=elements.filter(x=>x.tagName==="H3"&&/^\d+\.\d+\./.test(x.textContent));
 if(outcomes.length!==expected.outcomes)throw Error("Knowledge outcome count mismatch actual="+outcomes.length+" expected="+expected.outcomes+" directH3="+elements.filter(x=>x.tagName==="H3").map(x=>x.textContent.slice(0,30)).join("|")+" nestedH3="+[...article.querySelectorAll("h3")].filter(x=>/^\\d+\\.\\d+\\./.test(x.textContent)).map(x=>x.textContent.slice(0,12)+":"+x.parentElement?.tagName+":"+x.parentElement?.className).join("|")+" missing25="+(()=>{let h=article.innerHTML;let i=h.indexOf("2.5. Giải bất phương trình bậc hai");return i<0?"MISSING":h.slice(i-200,i+280)})()+" missing26="+(()=>{let h=article.innerHTML;let i=h.indexOf("2.6. Bất phương trình đúng với mọi x");return i<0?"MISSING":h.slice(i-200,i+250)})());
 // Restore the reviewed topic title from the published topic index as display-only
 // chrome, before the existing introduction; source-locked learner Markdown untouched.
 const intro=config.querySelector(".topic-w1-source-intro");
 if(!intro||!topicTitles[topic])throw Error("Approved topic title/intro unavailable");
 const title=create("h1","topic-w1-topic-heading","Chuyên đề "+topic+" · "+topicTitles[topic]);
 config.after(title,intro);
 article.classList.add("thpt-g10-knowledge-ap1","thpt-g10-first-six-golden","topic01-golden-knowledge","topic-w1-knowledge");
 document.body.classList.add("thpt-r4-topic-knowledge");
 const layout=create("section","topic01-knowledge-layout"),rails=create("nav","thpt-r4-knowledge-tabs thpt-r4-knowledge-modules");
 layout.dataset.topicW1Knowledge="1";rails.setAttribute("role","tablist");rails.setAttribute("aria-label","Mảng kiến thức Chuyên đề "+topic);
 layout.append(rails);headings[0].before(layout);
 const allButtons=[],allPanels=[];
 const activate=(buttons,panels,i)=>{
  buttons.forEach((b,j)=>{const yes=j===i;b.classList.toggle("is-active",yes);b.setAttribute("aria-selected",String(yes));b.tabIndex=yes?0:-1;panels[j].hidden=!yes});
  renderMath(panels[i]);
 };
 const bind=(buttons,panels)=>{
  buttons.forEach((b,i)=>{b.addEventListener("click",()=>activate(buttons,panels,i));
   b.addEventListener("keydown",e=>{const k=e.key;if(!["ArrowLeft","ArrowRight","Home","End"].includes(k))return;e.preventDefault();const next=k==="Home"?0:k==="End"?buttons.length-1:(i+(k==="ArrowRight"?1:-1)+buttons.length)%buttons.length;activate(buttons,panels,next);buttons[next].focus()});
  });activate(buttons,panels,0);
 };
 for(let i=0;i<headings.length;i++){
  const head=headings[i],limit=headings[i+1]||last,key=String(i+1);
  const button=create("button","thpt-r4-knowledge-tab thpt-r4-knowledge-module-tab");displayShortTopicW1(button,topicTabNames[topic].modules[i],head.textContent);button.type="button";button.id="w1-"+topic+"-module-tab-"+key;button.dataset.topicW1ModuleTab=key;
  button.setAttribute("role","tab");button.setAttribute("aria-controls","w1-"+topic+"-module-"+key);
  const panel=create("section","thpt-r4-knowledge-panel thpt-r4-knowledge-module-panel");panel.id="w1-"+topic+"-module-"+key;panel.dataset.topicW1ModulePanel=key;panel.setAttribute("role","tabpanel");panel.setAttribute("aria-labelledby",button.id);
  head.classList.add("thpt-g10-section-heading");
  let node=head;while(node&&node!==limit){const next=node.nextSibling;panel.append(node);node=next}
  rails.append(button);layout.append(panel);allButtons.push(button);allPanels.push(panel);
  const subs=[...panel.children].filter(el=>el.tagName==="H3"&&new RegExp("^"+key+"\\.\\d+\\.").test(el.textContent));
  if(!subs.length)throw Error("Knowledge group without outcomes "+key);
  const wrapper=create("div","thpt-r4-knowledge-subgroup"),subRail=create("nav","thpt-r4-knowledge-tabs thpt-r4-knowledge-subtabs");subRail.setAttribute("role","tablist");subRail.setAttribute("aria-label","Nội dung nhóm "+key);
  panel.insertBefore(wrapper,subs[0]);wrapper.append(subRail);
  const subButtons=[],subPanels=[];
  for(let j=0;j<subs.length;j++){
   const h=subs[j],until=subs[j+1]||null,subKey=key+"-"+(j+1);
   const b=create("button","thpt-r4-knowledge-tab");displayShortTopicW1(b,topicTabNames[topic].subs[i]?.[j],h.textContent);b.type="button";b.id="w1-"+topic+"-subtab-"+subKey;b.dataset.topicW1Subtab=subKey;b.setAttribute("role","tab");b.setAttribute("aria-controls","w1-"+topic+"-content-"+subKey);
   const p=create("section","thpt-r4-knowledge-panel thpt-r4-knowledge-content-panel");p.id="w1-"+topic+"-content-"+subKey;p.setAttribute("role","tabpanel");p.setAttribute("aria-labelledby",b.id);
   let child=h;while(child&&child!==until){const next=child.nextSibling;p.append(child);child=next}
   subRail.append(b);wrapper.append(p);subButtons.push(b);subPanels.push(p);
  }
  bind(subButtons,subPanels);
 }
 if(window.SLMTopicBank?.active())window.SLMTopicBank.mountKnowledge(layout);
 styleKnowledge(layout);
 if(rw1Active){rw1Math().prepare(layout);rw1Math().normalize(intro);rw1Prepared=true}
 bind(allButtons,allPanels);
 if(window.SLMTopicBank?.active())window.SLMTopicBank.openKnowledgeOutcome(layout);
 if(rw1Active)rw1Math().typeset(layout);
 if(layout.querySelectorAll("[data-topic-w1-callout]").length<expected.outcomes)throw Error("Missing formal semantic callouts");
 ready();
}
function practiceBank(){
 const nodes=sourceNodes(),headings=nodes.filter(n=>n.nodeType===1&&n.tagName==="H2"&&/^\d+\.\s/.test(n.textContent));
 if(headings.length!==expected.groups)throw Error("Practice group count mismatch");
 const items=[];let group="",id="",current=null;
 for(const n of nodes){
  if(n.nodeType===1&&n.tagName==="H2"){group=n.textContent.trim();current=null;continue}
  if(n.nodeType===8){const match=n.textContent.match(/DISPLAY_ONLY_CANONICAL:\s*([A-Z0-9-]+)/);if(match){id=match[1];current=null;continue}}
  const title=n.nodeType===1&&n.tagName==="P"?n.querySelector(":scope > strong")?.textContent?.trim():"";
  const hit=/^Bài\s+(\d+)\.$/.exec(title||"");
  if(hit){if(!group||!id)throw Error("Canonical ID missing for Practice item "+hit[1]);current={number:Number(hit[1]),group,id,nodes:[n]};items.push(current);id="";}
  else if(current)current.nodes.push(n);
 }
 if(items.length!==expected.items||items.some((x,i)=>x.number!==i+1)||new Set(items.map(x=>x.id)).size!==expected.items)throw Error("Practice Q15 item count/ID mismatch");
 if(items.some(x=>x.nodes.filter(n=>n.nodeType===1&&n.tagName==="DETAILS").length!==1))throw Error("Practice missing exactly one canonical solution");
 const groups=headings.map(h=>({title:h.textContent.trim(),items:items.filter(q=>q.group===h.textContent.trim())}));
 if(groups.some(g=>!g.items.length))throw Error("Empty Practice group");
 return{nodes,headings,groups,items};
}
function initPractice(){
 if(window.SLMTopicBank?.active()){window.SLMTopicBank.mountPractice({first,last,nodes:sourceNodes()});ready();return;}
 const golden=window.THPT_GOLDEN_RUNTIME;
 if(!golden?.bindDialog||!golden?.bindPager||!golden?.renderNav||!golden?.publicOnly)throw Error("Missing SGK Golden runtime");
 const bank=practiceBank();if(!rw1Math())throw Error('TOPIC_RW1_MATH_HELPER_MISSING');bank.items.forEach(q=>{q.nodes=q.nodes.map(cloneSource)});golden.publicOnly();
 const hub=create("section","topic01-golden-hub topic-w1-practice-hub"),grid=create("div","thpt-r4-practice-sections topic01-golden-grid");
 hub.dataset.topicW1Practice="1";hub.append(grid);
 const shelf=create("div","topic-w1-source-shelf");shelf.hidden=true;shelf.setAttribute("aria-hidden","true");
 bank.headings[0].before(hub,shelf);
 // Original canonical source is only moved, never changed or re-serialized.
 const fromFirst=bank.nodes.slice(bank.nodes.indexOf(bank.headings[0]));
 parkSource(shelf,fromFirst);
 const buttons=bank.groups.map((g,i)=>{
  const wrap=create("section","thpt-r4-practice-lesson");wrap.dataset.thptGrade="10";
  const header=create("div","thpt-r4-practice-lesson-header"),meta=create("div");
  meta.append(create("p","thpt-r4-practice-class","Chuyên đề "+topic+" · Nhóm "+(i+1)),create("h2","",g.title.replace(/^\d+\.\s*/,"")));
  header.append(create("span","thpt-r4-lesson-number",String(i+1)),meta);
  const container=create("div","thpt-r4-practice-card-grid topic01-single-card"),card=create("section","thpt-r4-practice-card"),desc=create("div");
  desc.append(create("p","","Tự làm rồi mở đáp án để kiểm lại cách giải."),create("p","",g.items.length+" bài luyện tập"));
  const open=create("button","thpt-r4-practice-open","✎ Luyện tập");open.type="button";open.dataset.topicW1PracticeCard=String(i+1);
  card.append(desc,open);container.append(card);wrap.append(header,container);grid.append(wrap);return open;
 });
 const dialog=create("dialog","thpt-r4-practice-dialog topic01-practice-dialog topic-w1-practice-dialog");dialog.dataset.topicW1Dialog="1";dialog.setAttribute("aria-label","Luyện tập Chuyên đề "+topic);
 const bar=create("div","thpt-r4-modal-top"),badge=create("span","thpt-r4-modal-lesson-badge","1"),heading=create("div","thpt-r4-modal-heading"),title=create("h2");
 heading.append(create("p","thpt-r4-modal-meta","CĐ"+topic+" · LUYỆN TẬP"),title);
 const close=create("button","topic-w1-close","Đóng ×");close.type="button";close.dataset.thptModalClose="";close.setAttribute("aria-label","Đóng bài luyện tập");
 bar.append(badge,heading,close);
 const body=create("div","thpt-r4-modal-main");dialog.append(bar,body);document.body.append(dialog);
 let group=0,cursor=0,pager=null;
 const lifecycle=golden.bindDialog({dialog,closeButton:close,getReturnFocus:()=>buttons[group]});
 const prev=create("button","","← Bài trước"),next=create("button","","Bài tiếp →");prev.type=next.type="button";
 const render=()=>{
  const g=bank.groups[group],q=g.items[cursor],source=q.nodes.find(n=>n.nodeType===1&&n.tagName==="DETAILS");if(!source)throw Error("Missing source solution");
  badge.textContent=String(group+1);title.textContent=g.title.replace(/^\d+\.\s*/,"");clearMath(body);body.replaceChildren(create("p","thpt-r4-modal-progress","Câu "+(cursor+1)+" / "+g.items.length));
  const nav=create("div","thpt-r4-modal-question-nav");golden.renderNav({container:nav,count:g.items.length,index:cursor,label:i=>String(i+1),onSelect:i=>{cursor=i;render()}});body.append(nav);
  const card=create("article","md-typeset thpt-r4-reviewed-formative-card topic-w1-question-body");card.dataset.topicW1CurrentItem=String(q.number);card.dataset.thptCanonicalItem=q.id;card.append(create("h3","","Bài "+q.number+"."));
   const stemLabel=create("p","topic-w1-stem-label");stemLabel.append(create("strong","","Đề bài"));card.append(stemLabel);
  for(const n of q.nodes.slice(1))if(n.nodeType===3||n.nodeType===1&&n.tagName!=="DETAILS")card.append(n.cloneNode(true));
  const actions=create("div","thpt-r4-formative-actions"),details=create("details"),solution=solutionContent(source);
  details.dataset.topicRw1Managed="1";details.append(create("summary","","📖 Đáp án / Lời giải"),solution);
  const remed=create("a","thpt-r4-remediation-link","↶ Ôn lại kiến thức");remed.href="../kien-thuc/";
  actions.append(details,remed);card.append(actions);body.append(card);
  details.addEventListener("toggle",()=>{if(details.open)renderMath(solution)});
  const footer=create("div","thpt-r4-modal-buttons");footer.append(prev,next);body.append(footer);
  pager?.sync();renderMath(card);
 };
 pager=golden.bindPager({prev,next,getIndex:()=>cursor,getCount:()=>bank.groups[group].items.length,go:i=>{cursor=i;render()}});
 buttons.forEach((b,i)=>b.addEventListener("click",()=>{group=i;cursor=0;render();lifecycle.open(b)}));
 ready();
}
function readReplay(){
 const nodes=sourceNodes(),items=[];
 for(const n of nodes){
  if(n.nodeType!==8)continue;
  const id=n.textContent.match(/PUBLIC_REPLAY_ONLY:\s*([A-Z0-9-]+)/)?.[1];if(!id)continue;
  let p=n.nextSibling;while(p&&p.nodeType!==1)p=p.nextSibling;
  if(p?.tagName!=="P")throw Error("Public replay no paragraph "+id);
  const m=p.querySelector(":scope > strong")?.textContent?.match(/^Câu (\d+)\./),number=Number(m?.[1]);
  if(!number)throw Error("Public replay missing number "+id);
  const stem=cloneSource(p);stem.querySelector(":scope > strong")?.remove();
  const stemNodes=[stem];
  // Preserve every signed item block including separate option paragraphs.
  for(let q=p.nextSibling;q&&q!==last;q=q.nextSibling){
   if(q.nodeType===8&&/PUBLIC_REPLAY_ONLY:|APPROVED_SOURCE_END/.test(q.textContent))break;
   if(q.nodeType===1&&q.matches("details"))break;
   if(q.nodeType===1||q.nodeType===3&&q.textContent.trim())stemNodes.push(cloneSource(q));
  }
  items.push({id,number,stemNodes});
 }
 if(items.length!==expected.replay||items.some((x,i)=>x.number!==i+1)||new Set(items.map(x=>x.id)).size!==expected.replay)throw Error("Public replay Q15/Q16 count/ID mismatch");
 return{items,nodes};
}
function initSelfcheck(){
 if(window.SLMTopicBank?.active()){window.SLMTopicBank.mountSelfcheck({first,last,nodes:sourceNodes()});ready();return;}
 if(!rw1Math())throw Error('TOPIC_RW1_MATH_HELPER_MISSING');const info=readReplay(),items=info.items;
 const root=create("section","topic-w1-selfcheck");root.dataset.topicW1Selfcheck="1";root.dataset.g10ChapterSelfcheck="TOP"+topic;root.dataset.g10scBound="topic-public-replay";
 root.append(create("h2","g10sc-heading","Tự kiểm tra chuyên đề "+topic),create("p","g10sc-notice","Em tự làm từng câu trên giấy trước khi mở Đối chiếu. Đây là bài công khai để tự ôn, không phải đánh giá độc lập hay ghi Mastery."));
 const progress=create("p","g10sc-progress"),nav=create("div","g10sc-jump"),body=create("section","g10sc-body"),actions=create("div","g10sc-controls"),prev=create("button","g10sc-button","Câu trước"),next=create("button","g10sc-button","Câu tiếp");
 prev.type=next.type="button";actions.append(prev,next);root.append(progress,nav,body,actions);
 const shelf=create("div","topic-w1-selfcheck-source-shelf");shelf.hidden=true;shelf.setAttribute("aria-hidden","true");
 first.after(root,shelf);parkSource(shelf,info.nodes);
 let cursor=0,practiceCache=null;
 async function publicAnswer(id){
  if(!items.some(q=>q.id===id))throw Error("Unapproved replay "+id);
  if(!practiceCache){
   const target=new URL("../luyen-tap/",location.href);
   if(target.origin!==location.origin||!target.pathname.endsWith("/chuyen-de/cd"+topic+"/luyen-tap/"))throw Error("Invalid public Practice URL");
   const res=await fetch(target,{method:"GET",credentials:"omit",redirect:"error"});if(!res.ok)throw Error("Public Practice fetch failed");
   const doc=new DOMParser().parseFromString(await res.text(),"text/html");
   const begin=doc.querySelector('[data-topic-w1-source-start="luyen-tap"]'),end=doc.querySelector('[data-topic-w1-source-end="luyen-tap"]');
   if(!begin||!end)throw Error("Public Practice markers absent");
   const firstNode=begin.closest("p")||begin,lastNode=end.closest("p")||end;
   const bank=new Map();let currentId="";
   for(let n=firstNode.nextSibling;n&&n!==lastNode;n=n.nextSibling){
    if(n.nodeType===8){const m=n.textContent.match(/DISPLAY_ONLY_CANONICAL:\s*([A-Z0-9-]+)/);if(m)currentId=m[1]}
    if(n.nodeType===1&&n.tagName==="DETAILS"&&currentId){if(bank.has(currentId))throw Error("Duplicate canonical answer ID");bank.set(currentId,n);currentId=""}
   }
   if(bank.size!==expected.items||items.some(q=>!bank.has(q.id)))throw Error("Selfcheck Q15 mapping mismatch");
   practiceCache=bank;
  }
  return solutionContent(practiceCache.get(id));
 }
 const render=()=>{
  const q=items[cursor];progress.textContent="Câu "+(cursor+1)+" / "+items.length;nav.replaceChildren();
  items.forEach((_,i)=>{const b=create("button","g10sc-jump-button"+(i===cursor?" is-current":""),i+1);b.type="button";b.setAttribute("aria-label","Đến câu "+(i+1));if(i===cursor)b.setAttribute("aria-current","true");b.onclick=()=>{cursor=i;render()};nav.append(b)});
  clearMath(body);body.replaceChildren(create("h3","","Câu "+q.number));
   const stemLabel=create("p","topic-w1-stem-label");stemLabel.append(create("strong","","Đề bài"));body.append(stemLabel);
  body.dataset.thptCanonicalItem=q.id;
  const rich=create("div","g10sc-rich");rich.append(...q.stemNodes.map(n=>n.cloneNode(true)));body.append(rich);
  const button=create("button","g10sc-button g10sc-final","Đối chiếu"),solution=create("section","g10sc-review");button.type="button";solution.hidden=true;solution.id="topic-w1-solution-"+topic;solution.dataset.topicW1Solution="";
  button.setAttribute("aria-controls",solution.id);button.setAttribute("aria-expanded","false");body.append(button,solution);
  button.onclick=async()=>{if(!solution.hidden){solution.hidden=true;button.textContent="Đối chiếu";button.setAttribute("aria-expanded","false");return}
   button.disabled=true;
   try{if(solution.dataset.thptCanonicalSolution!==q.id){const answer=await publicAnswer(q.id);if(!solution.isConnected)return;clearMath(solution);solution.replaceChildren(...answer.childNodes);solution.dataset.thptCanonicalSolution=q.id;}solution.hidden=false;button.textContent="Ẩn đối chiếu";button.setAttribute("aria-expanded","true");renderMath(solution)}
   catch(error){console.error("TOPIC_W1_PUBLIC_REPLAY_HOLD",error);if(solution.isConnected){solution.replaceChildren(create("p","g10sc-error","Chưa tải được lời giải công khai. Em có thể thử lại hoặc mở Luyện tập."));solution.hidden=false;button.textContent="Ẩn đối chiếu";button.setAttribute("aria-expanded","true")}}
   finally{button.disabled=false}};
  prev.disabled=cursor===0;next.disabled=cursor===items.length-1;renderMath(body);
 };
 prev.onclick=()=>{if(cursor>0){cursor--;render()}};next.onclick=()=>{if(cursor<items.length-1){cursor++;render()}};render();ready();
}
const launchTopic=()=>{try{
 if(document.getElementById("slm-topic-public-bank")&&!window.SLMTopicBank?.active())throw Error("TOPIC_SHARED_BANK_RUNTIME_HOLD");
 if(part==="kien-thuc")initKnowledge();
 else if(part==="luyen-tap")initPractice();
 else initSelfcheck();
}catch(error){safeFallback(error)}};
if(document.getElementById("slm-topic-public-bank")&&!window.SLMTopicBank&&document.readyState!=="complete")document.addEventListener("DOMContentLoaded",launchTopic,{once:true});else launchTopic();
})();