/* RELEASE G11 SGK supplement pp99–109: one PUBLIC RD0 bank.
 * Static student-only self-study: no RD1, Firebase, localStorage, mastery,
 * automatic free-text grading or independent readiness.
 * Answers are inserted into DOM ONLY after a learner-initiated Submit.
 */
(()=>{
"use strict";
const scriptSrc=document.currentScript?.src||"";
const dataUrl=new URL("../data/thpt-g11-supplement-p99-p109-public-r00.json",scriptSrc);
const imagesUrl=new URL("../images/thpt/",scriptSrc);
const mk=(tag,cls,text)=>{
 const n=document.createElement(tag);
 if(cls)n.className=cls;
 if(text!==undefined)n.textContent=String(text);
 return n;
};
const addText=(root,input)=>{
 const text=String(input??"");
 const bare=(target,str)=>{
  let buf="";
  const flush=()=>{if(buf){target.append(document.createTextNode(buf));buf=""}};
  for(let i=0;i<str.length;i++){
   const op=str[i];
   if((op!=="^"&&op!=="_")||!/[A-Za-z0-9)\]]/.test(buf.slice(-1))
      ||(op==="_"&&!/[A-Za-z]{1,5}$/.test(buf))){buf+=op;continue}
   const starter=str[i+1];
   let parsed=null;
   if(starter==="{"||starter==="("){
    const closer=starter==="{"?"}":")";let depth=0;
    for(let j=i+1;j<str.length;j++){
     if(str[j]===starter)depth++;
     else if(str[j]===closer&&--depth===0){
      parsed={value:starter==="{"?str.slice(i+2,j):str.slice(i+1,j+1),end:j+1};break;
     }
    }
   }else{
    const m=/^[−-]?(?:[A-Za-z][A-Za-z0-9]*|\d+)/.exec(str.slice(i+1));
    if(m){const end=i+1+m[0].length;
     if(!(/^[A-Za-z]+$/.test(m[0])&&str[end]==="(")
       &&!(/^\d+$/.test(m[0])&&str[end]==="/"))parsed={value:m[0],end};
    }
   }
   if(!parsed){buf+=op;continue}
   flush();
   const script=mk(op==="^"?"sup":"sub","g11-supp-math-script",parsed.value);
   target.append(script);i=parsed.end-1;
  }
  flush();
 };
 const appendMarked=(segment)=>{
  const reg=/(?:\x60[^\x60\n]+\x60|\*\*[^*\n]+\*\*)/g;let cursor=0;
  for(const m of segment.matchAll(reg)){
   if(m.index>cursor)bare(root,segment.slice(cursor,m.index));
   const code=m[0][0]==="\x60",span=mk(code?"span":"strong",code?"g11-supp-inline-notation":"");
   bare(span,m[0].slice(code?1:2,code?-1:-2));root.append(span);
   cursor=m.index+m[0].length;
  }
  if(cursor<segment.length)bare(root,segment.slice(cursor));
 };
 let buffer="";
 const flush=()=>{if(buffer){appendMarked(buffer);buffer=""}};
 for(let i=0;i<text.length;){
  let open=null,close=null,display=false;
  if(text.startsWith("$$",i)){open="$$";close="$$";display=true}
  else if(text.startsWith("\\[",i)){open="\\[";close="\\]";display=true}
  else if(text.startsWith("\\(",i)){open="\\(";close="\\)"}
  else if(text[i]==="$"&&(i===0||text[i-1]!=="\\")){open="$";close="$"}
  if(open){
   let end=text.indexOf(close,i+open.length);
   while(end>=0&&text[end-1]==="\\")end=text.indexOf(close,end+close.length);
   if(end>i+open.length){
    const latex=text.slice(i+open.length,end);
    if(latex.trim()){
     flush();
     const el=mk(display?"div":"span",display?"g11-supp-math-display":"g11-supp-math-inline");
     el.textContent=(display?"\\[":"\\(")+latex+(display?"\\]":"\\)");
     root.append(el);i=end+close.length;continue;
    }
   }
  }
  buffer+=text[i++];
 }
 flush();
};
const paragraph=(text,cls)=>{
 const p=mk("p",cls||"g11-supp-paragraph");
 addText(p,text);return p;
};
const typeset=root=>{
 if(window.SLMG11SupplementBank){for(const n of root.querySelectorAll(".g11-supp-math-inline,.g11-supp-math-display"))n.classList.add("arithmatex");window.SLMG11SupplementBank.typeset(root);return}
 if(window.MathJax&&typeof window.MathJax.typesetPromise==="function")
  window.MathJax.typesetPromise([root]).catch(()=>{});
};
const topicName={
 E01:"Hoạt động 1 · Mô hình hàm mũ và thang lôgarit",
 E02:"Hoạt động 2 · Hình học trải nghiệm và đo đạc",
 TRIG:"Lượng giác",SEQUENCE:"Dãy số",LIMIT:"Giới hạn và liên tục",
 EXPLOG:"Hàm mũ và lôgarit",DERIV:"Đạo hàm",SPACE:"Quan hệ vuông góc và khoảng cách",
 VOLUME:"Thể tích",STAT:"Dữ liệu ghép nhóm",PROB:"Xác suất",INTEGRATE:"Khắc phục lỗ hổng liên chương"
};
const groupOf=x=>{
 if(x.item_id?.includes("-SUPP-E01-"))return "E01";
 if(x.item_id?.includes("-SUPP-E02-"))return "E02";
 const short=x.item_id?.match(/-YR-([A-Z]+)-/)?.[1]||"";
 return {SEQ:"SEQUENCE",EXPL:"EXPLOG",VOL:"VOLUME",IND:"PROB",INT:"INTEGRATE"}[short]||short;
};
const idAnchor=id=>id.toLowerCase().replace(/[^a-z0-9-]/g,"-");
const topicFor=(topic,bank)=>bank.items.filter(x=>groupOf(x)===topic);
const header=(root,label,title)=>{
 root.append(mk("p","thpt-r4-eyebrow",label),mk("h2","g11-supp-section-title",title));
};
const miniNav=root=>{
 const nav=mk("nav","g11-supp-local-nav");
 nav.setAttribute("aria-label","Điều hướng phần cuối sách giáo khoa");
 [
  ["Mục lục hai phần","../"],["Thực hành 1","../trai-nghiem-e01/"],
  ["Thực hành 2","../trai-nghiem-e02/"],
  ["Luyện tập Trải nghiệm","../luyen-tap-trai-nghiem/"],
  ["Tự kiểm tra Trải nghiệm","../tu-kiem-tra-trai-nghiem/"],
  ["Kiến thức Ôn tập cuối năm","../on-tap-cuoi-nam/"],
  ["Luyện tập cuối năm","../luyen-tap-on-tap-cuoi-nam/"],
  ["Tự kiểm tra cuối năm","../tu-kiem-tra/"]
 ].forEach(([label,url])=>{
  const a=mk("a","",label);a.href=url;nav.append(a);
 });
 root.append(nav);
};
const learningPath=root=>{
 const guide=mk("aside","g11-supp-learning-guide");
 guide.append(mk("h3","","Cách tự học ở phần này"));
 const steps=mk("ol");
 [
  "Hiểu bản chất, điều kiện và đọc các hình minh họa.",
  "Xem ví dụ, đọc hình rồi làm bài Vận dụng và mở Đối chiếu khi cần.",
  "Trong trang luyện tập, chọn thẻ Core, Luyện tập, Vận dụng hoặc Tự luận, rồi chọn câu theo hàng nút.",
  "Nộp từng câu để tự đối chiếu, ôn lại kiến thức khi cần; làm Tự kiểm tra của đúng phần."
 ].forEach(t=>steps.append(mk("li","",t)));
 guide.append(steps);root.append(guide);
};
const experienceCaptions={
 "FIG-G11-SUPP-E01-01":"So sánh các mốc tăng rời rạc với đường tăng liên tục. Hai mô hình cho cùng kết quả ở các mốc năm nguyên khi chọn k = ln(1 + r).",
 "FIG-G11-SUPP-E01-02":"Đọc từng thang pH, Richter và decibel với đúng đại lượng và đơn vị. Không so trực tiếp các con số của ba thang.",
 "FIG-G11-SUPP-E02-01":"Cọc vuông góc với mặt đất. Đánh dấu chiều cao cọc và độ dài bóng trước khi lập tỉ số tang.",
 "FIG-G11-SUPP-E02-02":"Đo góc nhị diện trong mặt cắt vuông góc với giao tuyến, không đo theo đường chéo trên ảnh.",
 "FIG-G11-SUPP-E02-03":"Dựng đáy ABC, sao chép đáy còn lại rồi nối các đỉnh tương ứng; nét đứt chỉ cạnh bị che."
};
const figures=(root,bank,topic)=>{
 for(const f of bank.figures.filter(x=>x.group===topic)){
  const figure=mk("figure","thpt-r4-plot g11-supp-figure");
  const image=mk("img");image.src=new URL(f.src,imagesUrl).href;
  image.loading="lazy";image.alt=experienceCaptions[f.figure_id]||f.description;image.decoding="async";
  figure.append(image,mk("figcaption","",image.alt));root.append(figure);
 }
};
const examples=(root,bank,topic)=>{
 const chosen=bank.examples.filter(x=>topic==="E01"||topic==="E02"?
  x.example_id.includes("-"+topic+"-"):
  groupOf({item_id:x.example_id})===topic);
 if(!chosen.length)return;
 root.append(mk("h3","","Ví dụ"));
 for(const example of chosen){
  const card=mk("section","g11-supp-example");
  card.append(paragraph(example.text));
  root.append(card);
 }
};
const helpBlocks=(root,bank,topic)=>{
 const ids=new Set(topicFor(topic,bank).map(x=>x.item_id));
 const helps=bank.help.filter(h=>ids.has(h.return_item));
 if(!helps.length)return;
 root.append(mk("h3","","Khi gặp khó khăn: gợi ý khắc phục"));
 for(const [i,h] of helps.entries()){
  const details=mk("details","g11-supp-help"),summary=mk("summary","","Gợi ý "+(i+1)+" · Kiểm tra cách làm");
  const steps=mk("ol");
  for(const step of h.steps){const li=mk("li");addText(li,step);steps.append(li)}
  const a=mk("a","","Quay lại bài luyện tập đã liên kết");
  a.href=(topic==="E01"||topic==="E02"?"../luyen-tap-trai-nghiem/":"../luyen-tap-on-tap-cuoi-nam/")+"#"+idAnchor(h.return_item);
  details.append(summary,steps,a);root.append(details);
 }
};
// DELTA_A_UI: one public exercise at a time per stage; canonical IDs and draft
// inputs stay intact. Existing question-level Submit / Q16 Final Submit own keys.
const compactDeck=(holder,cards,label)=>{
 if(cards.length<1)return;
 const jump=mk("nav","g11-supp-deck-jump");
 jump.setAttribute("aria-label","Chọn câu "+label);
 const progress=mk("p","g11-supp-deck-progress");
 const controls=mk("div","g11-supp-deck-controls");
 const prev=mk("button","g11-supp-deck-step","← Câu trước");
 const next=mk("button","g11-supp-deck-step","Câu tiếp →");
 prev.type=next.type="button";controls.append(prev,next);
 let cursor=Math.max(0,cards.findIndex(card=>card.id&&location.hash==="#"+card.id));
 const buttons=cards.map((card,i)=>{
  const button=mk("button","g11-supp-deck-number",String(i+1));
  button.type="button";button.setAttribute("aria-label",label+" · Câu "+(i+1));
  button.addEventListener("click",()=>{cursor=i;show()});jump.append(button);
  return button;
 });
 const show=()=>{
  cards.forEach((card,i)=>{card.hidden=i!==cursor});
  buttons.forEach((button,i)=>{
   button.classList.toggle("is-current",i===cursor);
   if(i===cursor)button.setAttribute("aria-current","step");
   else button.removeAttribute("aria-current");
  });
  progress.textContent=label+" · Câu "+(cursor+1)+" / "+cards.length;
  prev.disabled=cursor===0;next.disabled=cursor===cards.length-1;
  if(cards[cursor].isConnected)typeset(cards[cursor]);
 };
 prev.addEventListener("click",()=>{if(cursor){cursor--;show()}});
 next.addEventListener("click",()=>{if(cursor<cards.length-1){cursor++;show()}});
 const top=mk("div","g11-supp-deck-top");top.append(progress,jump);
 holder.insertBefore(top,cards[0]);holder.append(controls);
 holder.dataset.g11SuppDeck=label;
 window.addEventListener("hashchange",()=>{
  const i=cards.findIndex(card=>card.id&&location.hash==="#"+card.id);
  if(i>=0){cursor=i;show();cards[i].scrollIntoView({block:"nearest"})}
 });
 show();
};
/* Horizontal single-active-topic buttons; original material stays canonical. */
const topicTabs=(root,entries,prefix,label)=>{
 if(entries.length<2)return{activate:()=>{}};
 const nav=mk("nav","slm-r3-catalog-tabs");nav.setAttribute("role","tablist");
 nav.setAttribute("aria-label",label);
 const buttons=new Map();
 const activate=(id,writeHash=false)=>{
  const current=entries.find(e=>e.id===id);if(!current)return;
  for(const e of entries){
   const selected=e.id===id,button=buttons.get(e.id);
   e.section.hidden=!selected;
   button.setAttribute("aria-selected",String(selected));
   button.classList.toggle("is-active",selected);button.tabIndex=selected?0:-1;
  }
  if(writeHash)history.replaceState(null,"","#"+prefix+id.toLowerCase());
  typeset(current.section);
 };
 for(const [i,e]of entries.entries()){
  const btn=mk("button","",String(i+1)+". "+(topicName[e.id]||e.id));
  btn.type="button";btn.id="g11-supp-topic-button-"+e.id.toLowerCase();
  btn.setAttribute("role","tab");btn.setAttribute("aria-controls",e.section.id);
  e.section.setAttribute("role","tabpanel");e.section.setAttribute("aria-labelledby",btn.id);
  buttons.set(e.id,btn);nav.append(btn);
  btn.addEventListener("click",()=>activate(e.id,true));
  btn.addEventListener("keydown",event=>{
   const index=event.key==="ArrowRight"?(i+1)%entries.length:
    event.key==="ArrowLeft"?(i-1+entries.length)%entries.length:
    event.key==="Home"?0:event.key==="End"?entries.length-1:-1;
   if(index<0)return;
   event.preventDefault();activate(entries[index].id,true);
   buttons.get(entries[index].id).focus();
  });
 }
 root.insertBefore(nav,entries[0].section);
 const initial=entries.find(e=>location.hash==="#"+prefix+e.id.toLowerCase());
 activate((initial||entries[0]).id);
 window.addEventListener("hashchange",()=>{
  const match=entries.find(e=>location.hash==="#"+prefix+e.id.toLowerCase());
  if(match)activate(match.id);
 });
 return{activate};
};

const yearFigures={
 TRIG:["G11_B04_SIN_HALF_AUTHORING_RESET_20261123.svg","Đồ thị sin và đường thẳng y=1/2. Hai giao điểm trong một vòng là π/6 và 5π/6; khi thêm 2π, cách cắt lặp lại."],
 LIMIT:["G11_B16_ONE_SIDED_JUMP_AUTHORING_20261123.svg","Tại x=0, nhánh trái tiến tới 1, nhánh phải tiến tới 3. Chấm đặc xác định giá trị hàm ở 0, không làm hai giới hạn bằng nhau."],
 EXPLOG:["G11_B20_DECREASING_EXP_LOG_AUTHORING_20261123.svg","Với cơ số 1/2, đồ thị hàm mũ đi qua (0,1) và giảm; đồ thị lôgarit tương ứng chỉ nhận x dương."],
 SPACE:["G11_B25_RHOMBUS_PYRAMID_DIHEDRAL_AUTHORING_20261123.svg","Tìm mặt cắt chứa hai tia dùng để đo góc nhị diện. Không đo theo hai cạnh xiên nhìn thấy trên phối cảnh."],
 VOLUME:["G11_B27_PRISM_INCLINED_HEIGHT_AUTHORING_20261123.svg","Trong lăng trụ xiên, chiều cao phải vuông góc đáy. Đừng thay bằng cạnh bên chỉ vì cạnh ấy nối hai đáy."]
};
function yearVisual(root,bank,topic){
 if(topic==="SEQUENCE"){
  const holder=mk("div","md-typeset__scrollwrap"),table=mk("table");
  table.append(mk("caption","","So sánh hai phương án theo năm (đơn vị tiền giả định)"));
  const tr=mk("tr"),head=mk("thead"),body=mk("tbody");
  for(const label of ["Năm","Phương án A","Phương án B"]){const th=mk("th","",label);th.scope="col";tr.append(th);}
  head.append(tr);table.append(head);
  for(const row of [[1,"100","100"],[2,"110","110"],[3,"120","121"],[4,"130","133,1"]]){
   const el=mk("tr");
   const n=mk("th","",row[0]);n.scope="row";el.append(n);
   for(const value of row.slice(1))el.append(mk("td","",value));
   body.append(el);
  }
  table.append(body);holder.append(table);root.append(holder);return;
 }
 const key={DERIV:"FIG-G11-YR-01",STAT:"FIG-G11-YR-02",PROB:"FIG-G11-YR-03"}[topic];
 const locked=key&&bank.figures.find(x=>x.figure_id===key);
 const fitted=yearFigures[topic]||(locked&&[locked.src,locked.description]);
 if(!fitted)return;
 const fig=mk("figure","thpt-r4-plot g11-supp-figure"),image=mk("img");
 image.src=new URL(fitted[0],imagesUrl).href;image.alt=fitted[1];image.loading="lazy";image.decoding="async";
 fig.append(image,mk("figcaption","",fitted[1]));root.append(fig);
}
function application(root,ped){
 if(!ped.application)return;
 const details=mk("details","question"),label=mk("summary","","Đối chiếu");
 details.append(label);
 details.addEventListener("toggle",()=>{
  if(details.open&&details.childElementCount===1){
   details.append(paragraph(ped.solution));typeset(details);
  }
 });
 root.append(mk("h3","","Vận dụng"),paragraph(ped.application),details);
}
const course=(root,bank,view)=>{
 // Supplement pages share the same in-page destinations. If the page
 // already supplies a role-specific navigation row, do not duplicate it.
 if(!root.parentElement?.querySelector(":scope > nav.thpt-r4-lesson-tabs"))miniNav(root);
 learningPath(root);
 const tracks=view==="YEAR"?bank.year:[bank.experience.find(x=>x.id===view)];
 const sections=[];
 for(const track of tracks){
  if(!track)continue;
  const topic=view==="YEAR"?track.id:view;
  const section=mk("section","g11-supp-topic");
  section.id="g11-supp-"+topic.toLowerCase();
  section.append(mk("h2","g11-supp-section-title",topicName[topic]||track.title));
  // Tolerate a pre-update response while loading a previously opened page.
  const prose=track.ped.prose||[1,2,3,4,5].map(n=>track.ped["PED"+n]).filter(Boolean);
  for(const body of prose)section.append(paragraph(body));
  if(topic==="E01"||topic==="E02")figures(section,bank,topic);
  else yearVisual(section,bank,topic);
  examples(section,bank,topic);
  application(section,track.ped);
  // Original public formative and Written now live in the Golden practice hub.
  const practiceUrl=topic==="E01"||topic==="E02"?
    "../luyen-tap-trai-nghiem/":"../luyen-tap-on-tap-cuoi-nam/";
  const go=mk("a","","Mở Luyện tập");
  go.href=practiceUrl+"#g11-supp-group-"+topic.toLowerCase();
  const actions=mk("nav","thpt-r4-lesson-tabs thpt-sgk-lesson-nav");actions.dataset.sgkLessonNav="1";actions.setAttribute("aria-label","Điều hướng luyện tập");actions.append(go);section.append(actions);
  helpBlocks(section,bank,topic);
  const next=mk("a","",view==="YEAR"?
    "Sang chủ điểm tiếp theo →":"Sang hoạt động tiếp theo →");
  next.href=view==="YEAR"?"#g11-supp-"+(bank.year[bank.year.findIndex(t=>t.id===topic)+1]?.id||"end").toLowerCase():
    topic==="E01"?"../trai-nghiem-e02/":"../tu-kiem-tra-trai-nghiem/";
  if(view==="YEAR"&&topic===bank.year[bank.year.length-1]?.id)next.href="../tu-kiem-tra/";
  const nextActions=mk("nav","thpt-r4-lesson-tabs thpt-sgk-lesson-nav");nextActions.dataset.sgkLessonNav="1";nextActions.setAttribute("aria-label","Học tiếp");nextActions.append(next);section.append(nextActions);
  root.append(section);sections.push({id:topic,section});
 }
 if(view==="YEAR")topicTabs(root,sections,"g11-supp-","Mười chủ điểm kiến thức cuối năm");
 typeset(root);
};
const submitFormative=(card,q,kind)=>{
 const input=mk("textarea","g11-supp-answer");input.rows=3;
 input.setAttribute("aria-label",kind==="written"?"Viết lời giải tự luận của em":"Nhập câu trả lời hoặc các bước giải của em");
 const button=mk("button","g11-supp-submit","Nộp câu trả lời");
 button.type="button";const status=mk("p","g11-supp-feedback");
 const result=mk("section","g11-supp-solution");result.hidden=true;
 button.addEventListener("click",()=>{
  if(!input.value.trim()){status.textContent="Hãy viết lời giải hoặc ý tưởng trước khi nộp.";return}
  status.textContent="Đã nộp để tự đối chiếu. Không chấm điểm tự động.";
  input.disabled=true;button.disabled=true;result.hidden=false;
  const bridge=window.SLMG11SupplementBank;
  if(kind==="written"&&bridge?.mode==="practice"){result.append(mk("h4","","Rubric tự đối chiếu /4"));bridge.renderWrittenReview(result,q.item_id)}else{
  result.append(mk("h4","","Lời giải để tự đối chiếu"),paragraph(q.answer));
  if(kind==="written"&&q.rubric){result.append(mk("h4","","Rubric tự đối chiếu /4"),paragraph(q.rubric))}}
  typeset(result);
 });
 card.append(input,button,status,result);
};
const writtenRole=q=>{if(q.role==="ANCHOR_TAG")return "anchor";if(q.role==="WRITTEN")return "written";throw Error("G11_WRITTEN_ROLE_UNCLASSIFIED "+q.item_id);};
const exerciseCard=(q,kind,number=1,help=null)=>{
 const card=mk("section","g11-supp-exercise");
 card.id=idAnchor(q.item_id);
 card.dataset.canonicalItem=q.item_id;
 card.dataset.thptCanonicalItem=q.item_id; // PUBLIC single active Golden question for Gemini stem-only context
 card.dataset.exposureRole=q.role;
 const model=kind==="written"&&writtenRole(q)==="anchor";
 if(kind==="written")card.dataset.slmWrittenRole=writtenRole(q);
 card.append(mk("p","thpt-r4-eyebrow",kind==="written"?(model?"BÀI MỎ NEO":"BÀI TẬP TỰ LUẬN"):
  q.role==="SGK_CORE"?"CORE":q.role==="SGK_APPLICATION"?"VẬN DỤNG":"LUYỆN TẬP"));
 const publicStem=mk("h3","g11-supp-question-stem");const bridge=window.SLMG11SupplementBank;if(kind==="written"&&bridge?.mode==="practice")bridge.renderWrittenStem(publicStem,q.item_id);else addText(publicStem,q.stem);
 card.append(mk("h4","",kind==="written"?(model?"Bài mỏ neo ":"Bài tự luận ")+number:"Câu "+number),publicStem);
 submitFormative(card,q,kind);
 if(help){
  const details=mk("details","g11-supp-help g11-supp-modal-help");
  details.append(mk("summary","","Gợi ý khi gặp khó khăn"));
  const list=mk("ol");for(const step of help.steps){const li=mk("li");addText(li,step);list.append(li)}
  details.append(list);card.append(details);
 }
 return card;
};
const practice=(root,bank,kind)=>{
 miniNav(root);
 const items=kind==="written"?bank.written:bank.items;
 header(root,"TOÁN 11 · SGK TẬP HAI",kind==="written"?"Tổng hợp bài tập tự luận":"Tổng hợp Core và luyện tập");
 root.append(paragraph("Đây là trang tổng hợp để tra cứu bài tập. Khi tự học, em nên vào từng Hoạt động hoặc chủ điểm Ôn tập để học kiến thức, ví dụ và làm bài ngay tại đó. Lời giải chỉ hiện sau khi nộp."));
 const groups=[...new Set(items.map(groupOf))];
 for(const group of groups){
  const section=mk("section","g11-supp-topic");
  section.id="g11-supp-group-"+group.toLowerCase();
  section.append(mk("h2","",topicName[group]||group));
  for(const role of kind==="written"?["written","anchor"]:["formative"]){
   const rows=items.filter(x=>groupOf(x)===group&&(kind!=="written"||writtenRole(x)===role));if(!rows.length)continue;
   const deck=mk("section","g11-supp-role-panel"),label=role==="anchor"?"Bài mẫu tiêu biểu":role==="written"?"Tự luận":"Core và Luyện tập";
   const cards=rows.map((q,i)=>exerciseCard(q,kind,i+1));deck.append(mk("h3","",label),...cards);compactDeck(deck,cards,label);section.append(deck);
  }
  root.append(section);
 }
 typeset(root);
};
/* Existing G11 Golden R4 2-column lesson/card/button UI with one-question
 * numbered deck per PUBLIC original role. Multiple placements, no new IDs. */
/* RELEASE Golden fix: native single-question dialog, no inline role panels. */
const practiceHub=(root,bank,unit)=>{
 const golden=window.THPT_GOLDEN_RUNTIME,bridge=window.SLMG11SupplementBank;if(!golden)throw Error("GOLDEN_RUNTIME_MISSING: G11 supplement");
 miniNav(root);
 const experience=unit==="EXPERIENCE";
 const roleSource=document.getElementById("slm-r3-library-role-map");
 const writtenRoles=roleSource?JSON.parse(roleSource.textContent):null;
 if(document.body.hasAttribute("data-slm-r3-shell")&&!writtenRoles)throw Error("G11_WRITTEN_ROLE_MAP_MISSING");
 const topics=experience?["E01","E02"]:bank.year.map(x=>x.id);
 if(writtenRoles&&bank.written.filter(q=>topics.includes(groupOf(q))).some(q=>writtenRoles[q.item_id]!==writtenRole(q)))throw Error("G11_WRITTEN_ROLE_DRIFT");
 header(root,experience?"SGK TRANG 99–104 · HOẠT ĐỘNG THỰC HÀNH":"SGK TRANG 105–109 · ÔN TẬP CUỐI NĂM",
   experience?"Luyện tập · Hai hoạt động":"Luyện tập · Mười chủ điểm");
 
 const dialog=mk("dialog","thpt-r4-practice-dialog g11-supp-dialog");
 dialog.setAttribute("aria-label","Luyện tập Toán 11");
 const top=mk("header","thpt-r4-modal-top g11-supp-modal-head");
 const heading=mk("div");
 const title=mk("h2","","Core và Luyện tập");
 heading.append(mk("p","thpt-r4-modal-meta",bridge?"LỚP 11 · TỰ LUYỆN":"LỚP 11 · TỰ LUYỆN · KHÔNG GHI ĐIỂM"),title);
 const close=mk("button","g11-supp-modal-close","Đóng ×");close.type="button";
 close.setAttribute("aria-label","Đóng cửa sổ bài tập");
 top.append(heading,close);
 const stage=mk("div","thpt-r4-modal-main g11-supp-modal-main");
 dialog.append(top,stage);document.body.append(dialog);
 let current=null,tabs=null;const panels=[],entries=[];
 const lifecycle=golden.bindDialog({dialog,closeButton:close,getReturnFocus:()=>current?.button,onClose:()=>{
  if(current){current.button.setAttribute("aria-expanded","false");current=null}
 }});
 const openPanel=entry=>{
  if(tabs)tabs.activate(entry.topic);
  if(current)current.button.setAttribute("aria-expanded","false");
  current=entry;entry.button.setAttribute("aria-expanded","true");
  dialog.toggleAttribute("data-sgk-supplement-golden",!!bridge&&!entry.written);
  title.textContent=(experience?"Hoạt động thực hành":"Ôn tập cuối năm")+" · "+(topicName[entry.topic]||entry.topic)+" · "+entry.label;
  stage.replaceChildren(entry.panel);
  lifecycle.open(entry.button);
  typeset(stage);
 };
 for(const [i,topic]of topics.entries()){
  const section=mk("section","thpt-r4-practice-lesson g11-supp-golden-lesson");
  section.id="g11-supp-group-"+topic.toLowerCase();
  section.dataset.thptGrade="11";
  const header=mk("div","thpt-r4-practice-lesson-header"),info=mk("div");
  info.append(mk("p","thpt-r4-practice-class",experience?"Lớp 11 · Hoạt động thực hành":"Lớp 11 · Ôn tập cuối năm"),
    mk("h2","",topicName[topic]||topic));
  header.append(mk("span","thpt-r4-lesson-number",String(i+1).padStart(2,"0")),info);
  const grid=mk("div","thpt-r4-practice-card-grid");
  section.append(header,grid);
  const roles=[
   ["SGK_CORE","Core",topicFor(topic,bank).filter(q=>q.role==="SGK_CORE"),"formative"],
   ["SGK_PRACTICE","Luyện tập",topicFor(topic,bank).filter(q=>q.role==="SGK_PRACTICE"),"formative"],
   ["SGK_APPLICATION","Vận dụng",topicFor(topic,bank).filter(q=>q.role==="SGK_APPLICATION"),"formative"],
   ["SGK_WRITTEN","Tự luận",bank.written.filter(q=>groupOf(q)===topic&&writtenRole(q)==="written"),"written"],
   ["SGK_ANCHOR","Bài mỏ neo",bank.written.filter(q=>groupOf(q)===topic&&writtenRole(q)==="anchor"),"written"]
  ];
  for(const [role,label,oldItems,itemKind]of roles){
   const items=bridge&&itemKind==="formative"?bridge.collection(topic,role.replace(/^SGK_/,"")).map(id=>{const q=bank.items.find(q=>q.item_id===id);if(!q)throw Error("SGK G11 missing legacy identity "+id);return q}):oldItems;
   if(!items.length)continue;
   const card=mk("section","thpt-r4-practice-card");card.dataset.thptGrade="11";
   const copy=mk("div");
   copy.append(mk("p","thpt-r4-practice-card-kind",label),
    mk("strong","",(topicName[topic]||topic)+" · "+label),
    mk("small","",items.length+" câu · "+(itemKind==="written"?"Tiêu chí tự đối chiếu /4":"Một câu mỗi lần")+(bridge&&itemKind==="formative"?" · Chấm điểm":" · Tự đối chiếu")));
   const button=mk("button","thpt-r4-practice-open","✎ Mở "+label);
   button.type="button";button.dataset.g11SuppOpen=topic+"-"+role;
   button.setAttribute("aria-haspopup","dialog");button.setAttribute("aria-expanded","false");
   card.append(copy,button);grid.append(card);
   const panel=mk("section","g11-supp-role-panel");
   panel.dataset.g11SuppTopic=topic;panel.dataset.g11SuppRole=role;
   const questions=items.map((q,n)=>{
    if(!bridge||itemKind==="written")return exerciseCard(q,itemKind,n+1,bank.help.find(h=>h.return_item===q.item_id));
    const card=mk("section","g11-supp-exercise");card.id=idAnchor(q.item_id);card.dataset.canonicalItem=q.item_id;card.dataset.exposureRole=role;
    const render=()=>{bridge.render(card,q.item_id,render);const h=bank.help.find(h=>h.return_item===q.item_id)||bank.help.find(h=>h.outcome_id===q.outcome_id);if(h){const d=mk("details","g11-supp-help g11-supp-modal-help"),list=mk("ol");d.append(mk("summary","","Gợi ý khi gặp khó khăn"));for(const step of h.steps){const li=mk("li");addText(li,step);list.append(li)}d.append(list);d.addEventListener("toggle",()=>{if(d.open){bridge.assist(q.item_id);typeset(d)}});card.append(d)}};
    render();return card;
   });
   questions.forEach(q=>panel.append(q));
   compactDeck(panel,questions,label);
   const entry={topic,label,role,button,panel,questions,written:itemKind==="written"};
   panels.push(entry);button.addEventListener("click",()=>openPanel(entry));
  }
  const back=mk("a","g11-supp-return",experience?"Về kiến thức hoạt động này":"Về kiến thức chủ điểm này");
  back.href=experience?(topic==="E01"?"../trai-nghiem-e01/":"../trai-nghiem-e02/"):
    "../on-tap-cuoi-nam/#g11-supp-"+topic.toLowerCase();
  section.append(back);root.append(section);entries.push({id:topic,section});
 }
 if(!experience)tabs=topicTabs(root,entries,"g11-supp-group-","Mười chủ điểm luyện tập cuối năm");
 const restore=()=>{
  const hash=decodeURIComponent(location.hash.replace(/^#/,""));
  const entry=panels.find(p=>p.questions.some(q=>q.id===hash));
  if(entry){openPanel(entry);if(bridge){const index=entry.questions.findIndex(q=>q.id===hash);entry.panel.querySelectorAll(".g11-supp-deck-number")[index]?.click()}}
 };
 restore();window.addEventListener("hashchange",restore);
 typeset(root);
};
const selfCheck=(root,bank,unit)=>{
 miniNav(root);
 if(window.SLMG11SupplementBank){header(root,"TOÁN 11 · SGK TẬP HAI","Tự kiểm tra");window.SLMG11SupplementBank.mountEnd(root);return}
 const picked=[];const seen=new Set();
 const isExp=unit==="EXPERIENCE";
 for(const q of bank.items){
  if(q.role==="SGK_CORE"||seen.has(q.outcome_id))continue;
  if((groupOf(q)==="E01"||groupOf(q)==="E02")!==isExp)continue;
  seen.add(q.outcome_id);picked.push(q);
 }
 if(picked.length!==11){root.append(paragraph("Chưa đủ 11 outcome của phần này để tự đối chiếu."));return}
 header(root,isExp?"TOÁN 11 · HOẠT ĐỘNG THỰC HÀNH":"TOÁN 11 · BÀI TẬP ÔN TẬP CUỐI NĂM",
   isExp?"Tự kiểm tra Trải nghiệm":"Tự kiểm tra và đối chiếu cuối năm");
 root.append(paragraph("Tự giải đủ 11 câu rồi chọn Nộp bài để đối chiếu lời giải. Phần tự đối chiếu này không chấm điểm."));
 const form=mk("div","g11-supp-selfcheck");
 const answers=[];
 for(const [i,q]of picked.entries()){
  const section=mk("section","g11-supp-exercise");
  section.dataset.canonicalItem=q.item_id;
  section.append(mk("h3","","Câu "+(i+1)+" / 11"),paragraph(q.stem));
  const textarea=mk("textarea","g11-supp-answer");
  textarea.rows=3;textarea.setAttribute("aria-label","Trả lời câu "+(i+1));
  const answer=mk("div","g11-supp-solution");answer.hidden=true;
  answers.push({textarea,answer,q});section.append(textarea,answer);form.append(section);
 }
 const button=mk("button","g11-supp-submit g11-supp-final","Nộp bài");
 button.type="button";button.dataset.g11SupplementFinal="";
 const status=mk("p","g11-supp-feedback");status.setAttribute("role","status");
 button.addEventListener("click",()=>{
  if(button.disabled)return;
  const missing=answers.findIndex(({textarea})=>!textarea.value.trim());
  if(missing>=0){
   status.textContent="Em chưa làm câu "+(missing+1)+". Hãy điền đủ câu trả lời trước khi nộp.";
   form.querySelectorAll(".g11-supp-deck-number")[missing]?.click();
   answers[missing].textarea.focus();
   return;
  }
  button.disabled=true;answers.forEach(({textarea,answer,q})=>{
   textarea.disabled=true;answer.hidden=false;
   answer.append(mk("h4","","Lời giải để tự đối chiếu"),paragraph(q.answer));
  });
  status.textContent="Đã nộp. Hãy đối chiếu từng bước giải; kết quả không được chấm điểm hoặc lưu lại.";
  typeset(form);
 });
 compactDeck(form,[...form.querySelectorAll(":scope > .g11-supp-exercise")],isExp?"Tự kiểm tra Trải nghiệm":"Tự kiểm tra cuối năm");
  root.append(form,button,status);typeset(root);
};
const start=async()=>{
 const root=document.querySelector("[data-g11-supp-view]");
 if(!root)return;
 const view=root.getAttribute("data-g11-supp-view");
 try{
  const res=await fetch(dataUrl,{cache:"no-cache"});
  if(!res.ok)throw Error("HTTP "+res.status);
  const bank=await res.json();
  if(bank.packet_id!=="G11-SGK-SUPPLEMENT-P99-P109-R00"
    ||bank.items.length!==52||bank.written.length!==16||bank.help.length!==23
    ||bank.figures.length!==8||bank.examples.length!==28)throw Error("Snapshot mismatch");
  if(document.getElementById("slm-sgk-public-bank")&&!window.SLMG11SupplementBank)throw Error("SGK G11 bank bridge missing");
  root.replaceChildren();root.dataset.g11SuppBound="true";
  if(view==="E01"||view==="E02"||view==="YEAR")course(root,bank,view);
  else if(view==="EXP_PRACTICE")practiceHub(root,bank,"EXPERIENCE");
  else if(view==="YEAR_PRACTICE")practiceHub(root,bank,"YEAR");
  else if(view==="PRACTICE")practice(root,bank,"formative");
  else if(view==="WRITTEN")practice(root,bank,"written");
  else if(view==="SELFCHECK_EXP")selfCheck(root,bank,"EXPERIENCE");
  else if(view==="SELFCHECK")selfCheck(root,bank,"YEAR");
  else throw Error("Unknown learner page");
  if(window.SLMG11SupplementBank)window.SLMG11SupplementBank.ready();
  const hash=decodeURIComponent(location.hash.slice(1));
  if(hash){const target=document.getElementById(hash);if(target)requestAnimationFrame(()=>target.scrollIntoView({block:"start"}))}
 }catch(err){
  const msg=mk("p","g11-supp-error","Không tải được học liệu nguồn đã khóa. Vui lòng thử tải lại trang; không sử dụng đáp án thay thế.");
  root.replaceChildren(msg);root.dataset.g11SuppError="true";
  console.error("G11 supplement RELEASE:",err);
 }
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
