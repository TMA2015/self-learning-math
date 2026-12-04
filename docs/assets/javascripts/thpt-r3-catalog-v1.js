/* Visual R3: adapt only existing THPT navigation and learner catalogs.
 * All hrefs and filter/model controls retain their native owner. */
(()=>{"use strict";
 const match=location.pathname.match(/\/thpt-preview\/(.*?)(?:index\.html)?$/);
 if(!match)return;
 const route=match[1].replace(/\/$/,""),article=document.querySelector("article.md-typeset");
 if(!article)return;
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const mark=(anchor,{num="",kind="",title,desc="",cta="Mở"}={})=>{
  if(!anchor||anchor.dataset.slmR3CatalogCard)return;
  const original=anchor.textContent.trim();anchor.dataset.slmR3CatalogCard="1";anchor.dataset.slmR3OriginalLabel=original;
  // Reuse the original anchor (href, filter metadata, focus, click and analytics).
  const head=el("span","slm-r3-catalog-head"),text=el("span","slm-r3-catalog-text"),foot=el("span","slm-r3-catalog-foot");
  head.append(el("span","slm-r3-catalog-num",num));if(kind)text.append(el("small","",kind));
  text.append(el("strong","",title||original));head.append(text);
  if(desc)foot.append(el("small","",desc));foot.append(el("span","slm-r3-catalog-cta",cta));
  anchor.replaceChildren(head,foot);anchor.setAttribute("aria-label",(title||original)+" · "+cta);
 };
 const titleOf=a=>a.querySelector("strong")?.textContent.trim()||"";
 const home=route==="home",program=route==="",sgk=route==="sgk",topics=route==="chuyen-de",library=route==="thu-vien",lab=route==="math-lab",chapter=/^sgk\/(?:lop-1[12]\/)?chuong-[ivx]+$/.test(route);
 if(home||program||sgk||topics||library||lab||chapter||route==="thu-vien/bai-mau-tieu-bieu"||route==="thu-vien/tu-luan")article.dataset.slmR3Catalog="1";
 if(home){
  const root=article.querySelector("[data-thpt-r4]"),hero=root?.querySelector(".thpt-r4-home-hero"),grid=root?.querySelector(".thpt-r4-grid"),h=hero?.querySelector("h1");
  const entries=[...grid?.querySelectorAll(":scope > a.thpt-r4-tile")||[]];
  if(entries.length===6&&h){
   h.textContent="Hiểu sâu kiến thức. Vững vàng từng chương.";root.prepend(h);
   hero.remove();root.querySelector(".thpt-r4-home-stats")?.remove();root.querySelector(".thpt-r4-home-subheading")?.remove();
   const meta=[["01","Hành trình học","Lớp → Chương → Bài","Học"],["02","Hành trình học","Kiến thức · Luyện tập · Tự kiểm tra","Học"],["≡","Tài nguyên","Tự luận · Bài mẫu · Bản đồ kỹ năng","Mở thư viện"],["ƒ","Tài nguyên","Mô hình tương tác","Khám phá"],["◷","Theo dõi","Toán THPT","Xem tiến độ"],["?","Hỗ trợ","Cách sử dụng SLM","Mở hướng dẫn"]];
   entries.forEach((a,i)=>{const [num,kind,desc,cta]=meta[i];mark(a,{num,kind,title:titleOf(a),desc,cta})});
   const note=root.querySelector(".thpt-r4-footnote"),back=note?.querySelector("a");if(back)note.replaceChildren(back);
  }
 }else if(program){
  const root=article.querySelector("[data-thpt-r4]"),h=root?.querySelector("h1");if(h)h.textContent="Chọn chương trình";
  root?.querySelector(".thpt-r4-eyebrow")?.remove();root?.querySelector(".thpt-r4-lead")?.remove();
  [...root?.querySelectorAll(".thpt-r4-cover > a")||[]].forEach((a,i)=>mark(a,{num:i?"THPT":"THCS",kind:"Chương trình",title:titleOf(a),desc:i?"Lớp 10–12":"Lớp 6–9",cta:i?"Mở THPT":"Mở"}));
 }else if(sgk||topics){
  const root=article.querySelector("[data-thpt-r4]"),list=root?.querySelector("[data-thpt-filter-list]"),input=root?.querySelector("[data-thpt-filter-input]");
  if(list&&input){
   root.querySelector(".thpt-r4-lead")?.remove();
   root.querySelector(".thpt-r4-search > small")?.remove();
   for(const group of list.querySelectorAll("[data-thpt-filter-group]")){
    const name=group.querySelector(".library-cluster-info strong")?.textContent.trim()||"";
    for(const a of group.querySelectorAll("a[data-thpt-filter-item]")){
     const num=a.querySelector(".library-topic-number")?.textContent.trim(),raw=a.querySelector(".library-topic-name")?.textContent.trim()||a.textContent.trim(),searchOnly=a.hasAttribute("data-thpt-search-only");
     const cut=sgk&&!searchOnly?raw.lastIndexOf(" · Bài "):-1;
     mark(a,{num,kind:name,title:cut<0?raw:raw.slice(0,cut),desc:topics?"Kiến thức · Luyện tập · Tự kiểm tra":cut<0?"Kiến thức":raw.slice(cut+3),cta:topics||searchOnly?"Học":"Mở chương"});
    }
   }
   if(sgk){
    const grades=[...list.querySelectorAll(":scope > details[data-thpt-grade]")];
    if(grades.length===3){
     const rail=el("div","slm-r3-catalog-tabs");rail.setAttribute("role","tablist");rail.setAttribute("aria-label","Chọn lớp");
     let active="10";
     const sync=()=>{const searching=!!input.value.trim();list.dataset.r3Searching=String(searching);rail.hidden=searching;grades.forEach(g=>{g.dataset.r3GradeActive=String(g.dataset.thptGrade===active);g.open=true});[...rail.children].forEach(b=>{const selected=b.dataset.grade===active;b.setAttribute("aria-selected",String(selected));b.tabIndex=selected?0:-1})};
     grades.forEach(g=>{const b=el("button","","Lớp "+g.dataset.thptGrade);b.type="button";b.dataset.grade=g.dataset.thptGrade;b.setAttribute("role","tab");g.id=g.id||"slm-grade-"+g.dataset.thptGrade;b.setAttribute("aria-controls",g.id);b.addEventListener("click",()=>{active=b.dataset.grade;sync()});b.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();const bs=[...rail.children],i=bs.indexOf(b),next=e.key==="Home"?0:e.key==="End"?bs.length-1:(i+(e.key==="ArrowLeft"?-1:1)+bs.length)%bs.length;bs[next].click();bs[next].focus()});rail.append(b)});
     list.before(rail);input.addEventListener("input",sync);sync();
    }
   }else{
    // Existing filter still owns matching and counts. Flatten the visual
    // clusters without moving any original anchor or changing its group.
    list.dataset.slmR3TopicList="1";list.querySelectorAll(":scope > details").forEach(g=>g.open=true);
   }
   const counter=root.querySelector("[data-thpt-filter-count]");if(counter){const clean=()=>{const v=counter.textContent.replace(/ · Chỉ mục có học liệu hoặc đang đối chiếu$/,"");if(v!==counter.textContent)counter.textContent=v};new MutationObserver(clean).observe(counter,{childList:true,characterData:true,subtree:true});clean()}
  }
 }else if(chapter){
  const root=article.querySelector("[data-thpt-r4]"),grid=root?.querySelector(".thpt-r4-grid");if(grid){
   root.querySelector(".thpt-r4-eyebrow")?.remove();
   const nav=root.querySelector("nav.thpt-r4-lesson-tabs");if(nav)grid.before(nav);
   for(const a of grid.querySelectorAll(":scope > a.thpt-r4-tile")){
    const n=a.querySelector(":scope > span")?.textContent.trim()||"",raw=titleOf(a),lesson=/^Bài (\d+)\s*[·.—]\s*(.+)$/u.exec(raw);
    mark(a,{num:n,kind:lesson?"Bài "+lesson[1]:"",title:lesson?lesson[2]:raw,desc:lesson?"Kiến thức":a.querySelector("small")?.textContent.trim()||"",cta:lesson?"Học":a.querySelector("em")?.textContent.trim().replace(/\s*→$/,"")||"Mở"});
   }
  }
 }else if(library||route==="thu-vien/bai-mau-tieu-bieu"){
  const grid=article.querySelector(".math-library-entry-grid");if(grid){
   const cards=[...grid.querySelectorAll(":scope > a")];
   for(const [i,a] of cards.entries())mark(a,{num:i?"✦":"≡",kind:library?(i?"Bài mẫu":"Tự luận"):"Bài mẫu",title:titleOf(a).replace(/^[✍️💡✏️\s]+/u,""),desc:library?(i?"Bài mỏ neo":"SGK và Chuyên đề"):a.querySelector("span")?.textContent.trim()||"",cta:library?(i?"Xem mẫu":"Làm bài"):"Xem mẫu"});
   if(library){
    const skill=[...article.querySelectorAll("a")].find(a=>/ban-do-ky-nang\/?$/.test(a.pathname));
    if(skill&&!grid.contains(skill)){const old=skill.closest("p");grid.append(skill);mark(skill,{num:"▦",kind:"Kỹ năng",title:"Bản đồ kỹ năng",desc:"Kỹ năng đã luyện",cta:"Xem bản đồ"});if(old)old.remove()}
   }
  }
 }else if(route==="thu-vien/tu-luan"){
  const source=document.getElementById("slm-r3-written-catalog");
  if(source){
   const rows=JSON.parse(source.textContent),grid=el("div","thpt-r4-grid"),heading=article.querySelector("h1");
   for(const row of rows){const a=el("a");a.href=row.href;mark(a,row);grid.append(a)}
   if(heading){heading.after(grid);const old=article.querySelector("[data-thpt-filter-list=written]");if(old){const h=el("h2","","Bài tự luận Chương VI");old.before(h)}}
  }
 }else if(lab){
  const root=article.querySelector("[data-math-lab-catalog]");if(root){
   root.querySelector(".ml-overline")?.remove();root.querySelector(".ml-note")?.remove();root.querySelector(".ml-model-desc")?.remove();
   for(const a of root.querySelectorAll("[data-ml-card]"))mark(a,{num:String(a.dataset.order).padStart(2,"0"),kind:a.querySelector(".ml-label")?.textContent.trim(),title:titleOf(a),desc:a.querySelector(".ml-desc")?.textContent.trim(),cta:"Khám phá"});
  }
 }
})();