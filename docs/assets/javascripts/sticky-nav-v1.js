(() => {
 "use strict";
 const sitePrefix = () => {
   const match = location.pathname.match(/^\/(roadmap-toan-thcs|self-learning-math)\//);
   return match ? "/" + match[1] + "/" : "/";
 };
 const mainDestinations = [
   ["Trang chủ THCS", "thcs/", "⌂"],
   ["Bản đồ học tập", "roadmap/", "◇"],
   ["Tiến độ học tập", "tien-do-hoc-tap/", "◴"],
   ["Học theo SGK", "hoc-theo-lop/", "▣"],
   ["Chuyên đề", "kien-thuc/", "▤"],
   ["Thư viện bài tập", "luyen-tap/", "✎"],
   ["Hướng dẫn", "huong-dan/phuong-phap-tu-hoc-va-danh-gia/", "?"],
   ["Math Lab", "thpt-preview/math-lab/", "ƒ"]
 ];
 const ensureTopicDialog = () => {
   let dialog = document.querySelector("[data-roadmap-topic-dialog]");
   if (dialog) return dialog;
   dialog = document.createElement("dialog");
   dialog.className = "roadmap-topic-dialog";
   dialog.dataset.roadmapTopicDialog = "1";
   dialog.setAttribute("aria-labelledby", "roadmap-topic-dialog-title");
   const heading = document.createElement("div");
   heading.className = "roadmap-topic-dialog__heading";
   const title = document.createElement("h2");
   title.id = "roadmap-topic-dialog-title";
   title.textContent = "Toán THCS 8+1";
   const close = document.createElement("button");
   close.type = "button";
   close.className = "roadmap-topic-dialog__close";
   close.textContent = "Đóng ✕";
   close.setAttribute("aria-label", "Đóng điều hướng nhanh");
   close.addEventListener("click", () => dialog.close());
   heading.append(title, close);
   const hint = document.createElement("p");
   hint.className = "roadmap-topic-dialog__hint";
   hint.textContent = "Chọn một trong tám nhóm THCS hoặc trở về cổng chọn chương trình.";
   const main=document.createElement("details");
   main.className="roadmap-main-quick";main.open=true;
   const summary=document.createElement("summary");summary.textContent="8 nhóm THCS · mở/thu gọn";
   const primary=document.createElement("nav");primary.className="roadmap-main-quick__links";
   primary.setAttribute("aria-label","Tám lối tắt chính Toán THCS");
   const sources=[...document.querySelectorAll(".md-tabs__list a.md-tabs__link")];
   for(const [label,fallback] of mainDestinations){
     const navLabel=label;
     const source=sources.find(a=>a.textContent.trim()===navLabel);
     const a=document.createElement("a");a.href=source?.href||sitePrefix()+fallback;
     a.textContent=label;
     // Direct verified guide and shared Lab destinations (not old menu aliases).
     if(label==="Hướng dẫn"||label==="Math Lab")a.href=sitePrefix()+fallback;
     if(source?.classList.contains("md-tabs__link--active"))a.setAttribute("aria-current","page");
     primary.appendChild(a);
   }
   main.append(summary,primary);
   // Programme selector remains separate from the eight main destinations.
   const coverNav=document.createElement("nav");
   coverNav.className="roadmap-main-quick__links";
   coverNav.setAttribute("aria-label","Cổng chọn chương trình Toán");
   const coverLink=document.createElement("a");
   coverLink.href=sitePrefix();
   coverLink.textContent="⌂ Chọn chương trình";
   coverLink.dataset.mathProgramCoverLink="1";
   coverNav.appendChild(coverLink);
   dialog.append(heading,coverNav,main,hint);
   dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
   document.body.appendChild(dialog);
   return dialog;
 };
 const addTopicLauncher = () => {
   // Material owns the drawer's scrollwrap and translated navigation tree.
   // Mount the topic chooser in the separate page header, never inside the drawer.
   const header = document.querySelector(".md-header__inner");
   if (!header || header.querySelector("[data-roadmap-topic-launcher]")) return;
   const button = document.createElement("button");
   button.type = "button";
   button.className = "roadmap-topic-launcher";
   button.dataset.roadmapTopicLauncher = "1";
   button.setAttribute("aria-label", "Mở 8 nhóm THCS và cổng chọn chương trình");
   button.setAttribute("title", "Điều hướng nhanh: Toán THCS 8+1");
   button.setAttribute("aria-haspopup", "dialog");
   const mark = document.createElement("span");
   mark.className = "roadmap-topic-launcher__mark";
   mark.setAttribute("aria-hidden", "true");
   mark.textContent = "▤";
   const count = document.createElement("span");
   count.className = "roadmap-topic-launcher__count";
   count.setAttribute("aria-hidden", "true");
   count.textContent = "8 + 1";
   const name = document.createElement("span");
   name.className = "roadmap-topic-launcher__name";
   name.setAttribute("aria-hidden", "true");
   name.textContent = "danh mục";
   button.append(mark, count, name);
   button.addEventListener("click", () => {
     const dialog = ensureTopicDialog();
     if (!dialog.open) dialog.showModal();
   });
   const title = header.querySelector(".md-header__title");
   if (title) title.insertAdjacentElement("afterend", button);
   else header.appendChild(button);
 };
 const create = () => {
   if(document.querySelector("[data-math-program-selector]"))return;
   // Keep the topic launcher and desktop dock independently guarded.
   addTopicLauncher();
   const tabs = document.querySelector(".md-tabs");
   const list = tabs && tabs.querySelector(".md-tabs__list");
   if (!tabs || !list || document.querySelector("[data-roadmap-nav-dock]")) return;
   const dock = document.createElement("nav");
   dock.className = "roadmap-nav-dock";
   dock.dataset.roadmapNavDock = "1";
   dock.setAttribute("aria-label", "Điều hướng nhanh khi cuộn trang");
   list.querySelectorAll("a.md-tabs__link").forEach((source) => {
      const item = document.createElement("a");
      item.href = source.href;
      item.textContent = source.textContent.trim();
      if (source.classList.contains("md-tabs__link--active")) item.setAttribute("aria-current","page");
      dock.appendChild(item);
   });
   if (!dock.children.length) return;
   document.body.appendChild(dock);
   const update = () => {
     const rect = tabs.getBoundingClientRect();
     const visible = window.innerWidth >= 1220 && rect.bottom <= 55 && window.scrollY > 90;
     dock.classList.toggle("is-visible", visible);
   };
   window.addEventListener("scroll", update, {passive:true});
   window.addEventListener("resize", update);
   update();
 };
 if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", create);
 else create();
 if (typeof document$ !== "undefined") document$.subscribe(create);
})();

// R3: one native Back to top component throughout Toán THPT.
(() => {
 const init=()=>{
  const top=document.querySelector('button.md-top[data-md-component="top"]');
  if(!top)return;
  const active=/^\/(?:self-learning-math\/|roadmap-toan-thcs\/)?thpt-preview(?:\/|$)/.test(location.pathname);
  if(!active)return;
  top.classList.add("slm-topic-back-top");
  top.setAttribute("aria-label","Về đầu trang");
  top.setAttribute("title","Về đầu trang");
  for(const node of [...top.childNodes])if(node.nodeType===Node.TEXT_NODE)node.remove();
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
 else init();
 if(typeof document$!=="undefined")document$.subscribe(init);
})();
