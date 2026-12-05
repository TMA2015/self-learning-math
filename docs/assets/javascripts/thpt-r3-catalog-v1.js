/* R3 presentation adapter, native THPT only. Existing routes and filter engines retain ownership. */
(()=>{"use strict";
 const m=location.pathname.match(/\/thpt-preview\/(.*?)(?:index\.html)?$/),article=document.querySelector("article.md-typeset");if(!m||!article)return;
 const route=m[1].replace(/\/$/,""),root=article.querySelector("[data-thpt-r4]")||article;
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
 // Owner 05/12 R3 supplement R3: one learning-page header across both paths.
 const sgkLesson=/^sgk\/(?:lop-(11|12)\/)?chuong-[ivx]+\/bai-\d+$/.exec(route);
 const topicLesson=/^chuyen-de\/cd(?:0[1-9]|1[0-9]|2[0-2])\/kien-thuc$/.test(route);
 if(sgkLesson||topicLesson){
  article.dataset.slmR3LessonHeader="1";
  const sync=()=>{
   const nav=article.querySelector(sgkLesson?"nav[data-sgk-lesson-nav]":".topic01-release-nav nav.thpt-sgk-lesson-nav,.topic-w1-release-nav nav.thpt-sgk-lesson-nav");
   const hero=nav?.closest(".thpt-r4-screen");
   const title=[...article.querySelectorAll(":scope > h1")].find(n=>sgkLesson?/^(?:Toán (?:10|11|12)\s*·\s*)?Bài \d+/u.test(n.textContent.trim()):/^Chuyên đề \d{2}\s*·/u.test(n.textContent.trim()));
   if(title&&nav&&hero){
    if(sgkLesson&&/^Bài \d+/u.test(title.textContent.trim()))title.prepend("Toán "+(sgkLesson[1]||"10")+" · ");
    title.dataset.slmR3LessonTitle="1";
    if(title.nextElementSibling!==hero)hero.before(title);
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
  sync();
  const observer=new MutationObserver(sync);observer.observe(article,{childList:true,subtree:true,attributes:true,attributeFilter:["data-slm-r3-tab-rail"]});
  return;
 }
 if(route==="home"){
  const hero=root.querySelector(".thpt-r4-home-hero"),grid=root.querySelector(".thpt-r4-grid"),as=[...grid?.querySelectorAll(":scope > a.thpt-r4-tile")||[]],h=hero?.querySelector("h1");
  if(as.length!==6||!h)return;mark();h.textContent="Hiểu sâu kiến thức. Vững vàng từng chương.";root.prepend(h);hero.remove();
  root.querySelector(".thpt-r4-home-stats")?.remove();root.querySelector(".thpt-r4-home-subheading")?.remove();
  const meta=[["01","Hành trình học","Lớp → Chương → Bài","Học"],["02","Hành trình học","Kiến thức · Luyện tập · Tự kiểm tra","Học"],["≡","Tài nguyên","Tự luận · Bài mẫu · Bản đồ kỹ năng","Mở thư viện"],["ƒ","Tài nguyên","Mô hình tương tác","Khám phá"],["◷","Theo dõi","Toán THPT","Xem tiến độ"],["?","Hỗ trợ","Cách sử dụng SLM","Mở hướng dẫn"]];
  as.forEach((a,i)=>{const [n,k,d,c]=meta[i];tile(a,n,k,txt(a,"strong"),d,c)});
  const note=root.querySelector(".thpt-r4-footnote"),back=note?.querySelector("a");if(back)note.replaceChildren(back);
 }else if(route===""){
  const as=[...root.querySelectorAll(".thpt-r4-cover > a")];if(as.length!==2)return;mark();const h=root.querySelector("h1");if(h)h.textContent="Chọn chương trình";
  root.querySelector(".thpt-r4-eyebrow")?.remove();root.querySelector(".thpt-r4-lead")?.remove();
  as.forEach((a,i)=>tile(a,i?"THPT":"THCS","Chương trình",txt(a,"strong"),i?"Lớp 10–12":"Lớp 6–9",i?"Mở THPT":"Mở THCS"));
 }else if(route==="sgk"||route==="chuyen-de"){
  const sgk=route==="sgk",list=root.querySelector("[data-thpt-filter-list]"),input=root.querySelector("[data-thpt-filter-input]");if(!list||!input)return;mark();
  root.querySelector(".thpt-r4-lead")?.remove();root.querySelector(".thpt-r4-search > small")?.remove();
  for(const group of list.querySelectorAll("[data-thpt-filter-group]")){
   const kind=sgk?"Toán "+group.dataset.thptGrade:txt(group,".library-cluster-info strong");
   for(const a of group.querySelectorAll("a[data-thpt-filter-item]")){
    const raw=txt(a,".library-topic-name"),search=a.hasAttribute("data-thpt-search-only"),parts=sgk&&!search?raw.split(" · Bài "):[raw];
    tile(a,txt(a,".library-topic-number"),kind,parts[0],sgk?(parts.length>1?"Bài "+parts.slice(1).join(" · Bài "):"Kiến thức"):"Kiến thức · Luyện tập · Tự kiểm tra",sgk&&!search?"Mở chương":"Học");
   }
  }
  if(sgk){
   const grades=[...list.querySelectorAll(":scope > details[data-thpt-grade]")];if(grades.length===3){
    const rail=el("div","slm-r3-catalog-tabs");rail.setAttribute("role","tablist");rail.setAttribute("aria-label","Chọn lớp");let active="10";
    const sync=()=>{const searching=!!input.value.trim();list.dataset.r3Searching=String(searching);rail.hidden=searching;
     grades.forEach(g=>{g.dataset.r3GradeActive=String(g.dataset.thptGrade===active);g.open=true});
     [...rail.children].forEach(b=>{const on=b.dataset.grade===active;b.setAttribute("aria-selected",String(on));b.tabIndex=on?0:-1})};
    for(const g of grades){const b=el("button","","Lớp "+g.dataset.thptGrade);b.type="button";b.dataset.grade=g.dataset.thptGrade;b.setAttribute("role","tab");g.id=g.id||"slm-grade-"+g.dataset.thptGrade;b.setAttribute("aria-controls",g.id);b.onclick=()=>{active=b.dataset.grade;sync()};b.onkeydown=e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const bs=[...rail.children],i=bs.indexOf(b),n=e.key==="Home"?0:e.key==="End"?bs.length-1:(i+(e.key==="ArrowLeft"?-1:1)+bs.length)%bs.length;bs[n].click();bs[n].focus()};rail.append(b)}
    list.before(rail);input.addEventListener("input",sync);sync();
   }
  }else{
   // One real grid of the original links, not nested details content boxes.
   // The native filter retains the same item nodes/attributes/search text.
   // Group labels have already been copied into each card by tile().
   const cards=[...list.querySelectorAll("a[data-thpt-filter-item]")];
   if(cards.length===22&&cards.every((card,i)=>Number(card.dataset.thptTopic)===i+1)){
    list.dataset.slmR3TopicList="1";list.replaceChildren(...cards);
   }
  }
  const counter=root.querySelector("[data-thpt-filter-count]");if(counter){const clean=()=>{const v=counter.textContent.replace(/ · Chỉ mục có học liệu hoặc đang đối chiếu$/,"");if(v!==counter.textContent)counter.textContent=v};new MutationObserver(clean).observe(counter,{childList:true,characterData:true,subtree:true});clean()}
 }else if(/^sgk\/(?:lop-1[12]\/)?chuong-[ivx]+$/.test(route)){
  const grid=root.querySelector(".thpt-r4-grid");if(!grid)return;mark();root.querySelector(".thpt-r4-eyebrow")?.remove();const nav=root.querySelector("nav.thpt-r4-lesson-tabs");if(nav)grid.before(nav);
  for(const a of grid.querySelectorAll(":scope > a.thpt-r4-tile")){
   const title=txt(a,"strong"),lesson=/^Bài (\d+)\s*[·.—]\s*(.+)$/u.exec(title);
   tile(a,txt(a,":scope > span"),lesson?"Bài "+lesson[1]:"",lesson?lesson[2]:title,lesson?"Kiến thức":txt(a,"small"),lesson?"Học":txt(a,"em").replace(/\s*→$/,"")||"Mở");
  }
 }else if(route==="thu-vien/tu-luan"){
  const source=document.getElementById("slm-r3-written-index");if(!source)return;mark();
  const rows=JSON.parse(source.textContent),grid=el("div","thpt-r4-grid"),heading=article.querySelector("h1");
  grid.dataset.slmR3WrittenIndex="1";
  for(const entry of rows){const a=el("a","thpt-r4-tile");a.href=entry.route;tile(a,entry.number,entry.kind,entry.title,entry.count+" bài tự luận","Làm bài");grid.append(a)}
  heading.after(grid);
 }else if(route==="thu-vien"||route==="thu-vien/bai-mau-tieu-bieu"){
  const grid=article.querySelector(".math-library-entry-grid");if(!grid)return;mark();const library=route==="thu-vien";
  const as=[...grid.querySelectorAll(":scope > a")];as.forEach((a,i)=>tile(a,i?"✦":"≡",library?(i?"Bài mẫu":"Tự luận"):"Bài mẫu",library?(i?"Bài mẫu tiêu biểu":"Bài tập tự luận"):txt(a,"strong"),library?(i?"Bài mỏ neo":"SGK và Chuyên đề"):txt(a,"span"),i||!library?"Xem mẫu":"Làm bài"));
  if(library){const a=[...article.querySelectorAll("a")].find(a=>/\/ban-do-ky-nang\/?$/.test(a.pathname));if(a&&!grid.contains(a)){const p=a.closest("p");grid.append(a);tile(a,"▦","Kỹ năng","Bản đồ kỹ năng","Kỹ năng đã luyện","Xem bản đồ");if(p)p.remove()}}
 }else if(route==="math-lab"){
  const lab=article.querySelector("[data-math-lab-catalog]");if(!lab)return;mark();lab.querySelector(".ml-overline")?.remove();lab.querySelector(".ml-note")?.remove();lab.querySelector(".ml-model-desc")?.remove();
  for(const a of lab.querySelectorAll("[data-ml-card]"))tile(a,String(a.dataset.order).padStart(2,"0"),txt(a,".ml-label"),txt(a,"strong"),txt(a,".ml-desc"),"Khám phá");
 }
})();