(() => {
  "use strict";
  const init = () => {
    const hub = document.querySelector("[data-class-hub]");
    if (!hub || hub.dataset.classReady === "1") return;
    hub.dataset.classReady = "1";
    const buttons = [...hub.querySelectorAll("[data-grade-select]")];
    const panels = [...hub.querySelectorAll("[data-grade-panel]")];
    const input = hub.querySelector("[data-class-search]");
    const count = hub.querySelector("[data-class-search-count]");
    const empty = hub.querySelector("[data-class-search-empty]");
    const grades = ["6","7","8","9"];
    const roman = ["","i","ii","iii","iv","v","vi","vii","viii","ix","x"];
    const fold = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"d").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
    const parse = value => {
      let text = fold(value);
      const find = pattern => { const m = text.match(pattern); if (m) text = fold(text.replace(m[0]," ")); return m?.[1] || null; };
      const grade = find(/\b(?:lop|toan)\s*([6-9])\b/);
      const chapter = find(/\bchuong\s*(\d+|[ivx]+)\b/);
      const lesson = find(/\b(?:bai|b)\s*0?(\d+)\b/);
      return {grade,chapter:chapter ? (/^\d+$/.test(chapter) ? Number(chapter) : roman.indexOf(chapter)) : null,lesson:lesson ? Number(lesson) : null,words:text.split(" ").filter(Boolean)};
    };
    let active = "6";
    let activeChapter = null;
    const chapterCards=[...hub.querySelectorAll(".class-chapter")];
    const chapterNav=document.createElement("nav");chapterNav.className="thpt-sgk-lesson-nav";chapterNav.hidden=true;
    chapterNav.setAttribute("aria-label","Điều hướng chương SGK");
    const back=document.createElement("button");back.type="button";back.className="md-button";back.textContent="← Tổng quan SGK";chapterNav.append(back);
    // All published chapters are real routes; the legacy in-page chapter back button is unnecessary.
    if(chapterCards.some(card=>card.dataset.classSgkChapter!=="1"))hub.querySelector("header").after(chapterNav);
    const chapterLinks=new Map();
    const chapterUrl=(g,c)=>{const url=new URL(location.href);url.searchParams.set("lop",g);if(c)url.searchParams.set("chuong",c);else url.searchParams.delete("chuong");url.hash="";return url};
    const leaveChapter=()=>{activeChapter=null;chapterNav.hidden=true;for(const card of chapterCards){card.classList.remove("thpt-r4-chapter-open");const link=chapterLinks.get(card);if(link)link.hidden=false;}};
    const showChapter=(card,navigate)=>{if(!card)return;const grade=card.closest("[data-grade-panel]").dataset.gradePanel;const chapter=card.id.split("-").pop();leaveChapter();select(grade,false);activeChapter=card;chapterNav.hidden=false;card.classList.add("thpt-r4-chapter-open");chapterLinks.get(card).hidden=true;const detail=card.querySelector("details.class-chapter-lessons");if(detail)detail.open=true;if(input)input.value="";refresh(false);if(navigate)history.pushState(null,"",chapterUrl(grade,chapter));};
    const select = (grade, navigate) => {
      if (!grades.includes(grade)) return;
      active = grade;
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.gradeSelect === grade)));
      panels.forEach(panel => { panel.hidden = panel.dataset.gradePanel !== grade; });
      if (navigate) {
        const url = new URL(location.href);
        url.searchParams.set("lop", grade);url.searchParams.delete("chuong");
        history.replaceState(null, "", url);
      }
    };
    const refresh = auto => {
      if (!input) return;
      const query = fold(input.value), q = parse(input.value), totals = {};
      for (const panel of panels) {
        const grade = panel.dataset.gradePanel;
        let total = 0;
        for (const card of panel.querySelectorAll(".class-chapter")) {
          const chapter = Number(card.id.split("-").pop());
          const hay = fold(card.textContent + " " + (card.dataset.classSearchText || ""));
          const match = (!q.grade || grade === q.grade) && (q.chapter === null || chapter === q.chapter) &&
            (q.lesson === null || (q.lesson >= Number(card.dataset.classLessonStart) && q.lesson <= Number(card.dataset.classLessonEnd))) &&
            q.words.every(word => hay.split(" ").some(token => token.includes(word)));
          card.hidden = !match || Boolean(activeChapter && card !== activeChapter);
          if (match) total++;
        }
        totals[grade] = total;
      }
      if (auto && q.grade) select(q.grade, false);
      else if (auto && query && !totals[active]) {
        const first = grades.find(grade => totals[grade] > 0);
        if (first) select(first, false);
      }
      if (count) count.textContent = activeChapter ? "1 chương" : query ? (totals[active] || 0) + " chương phù hợp" : Object.values(totals).reduce((a,b)=>a+b,0) + " mục";
      if (empty) empty.hidden = (totals[active] || 0) > 0;
    };
    for(const card of chapterCards){
      if(card.dataset.classSgkChapter==="1")continue; // READY chapter is a real route.
      const grade=card.closest("[data-grade-panel]").dataset.gradePanel,chapter=card.id.split("-").pop();
      const link=document.createElement("a");link.className="md-button thpt-r4-practice-open";link.href=chapterUrl(grade,chapter);link.textContent="Mở chương →";
      link.addEventListener("click",event=>{if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();showChapter(card,true)});
      card.querySelector(".class-chapter-heading").after(link);chapterLinks.set(card,link);
    }
    back.addEventListener("click",()=>{leaveChapter();history.pushState(null,"",chapterUrl(active,null));refresh(false);});
    buttons.forEach(button => button.addEventListener("click", () => {leaveChapter();select(button.dataset.gradeSelect, true);refresh(false);}));
    const restore=()=>{const params=new URLSearchParams(location.search),grade=grades.includes(params.get("lop"))?params.get("lop"):"6";leaveChapter();select(grade,false);const chapter=params.get("chuong");const card=chapterCards.find(c=>c.id==="lop-"+grade+"-chuong-"+chapter);if(card?.dataset.classSgkChapter==="1"){location.replace(card.href);return;}if(card)showChapter(card,false);else refresh(false);};
    if(input)input.addEventListener("input",()=>{if(activeChapter){leaveChapter();history.replaceState(null,"",chapterUrl(active,null));}refresh(true);});
    window.addEventListener("popstate",restore);restore();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  if (typeof document$ !== "undefined") document$.subscribe(init);
})();