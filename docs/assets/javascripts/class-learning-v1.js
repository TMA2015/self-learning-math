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
    const select = (grade, navigate) => {
      if (!grades.includes(grade)) return;
      active = grade;
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.gradeSelect === grade)));
      panels.forEach(panel => { panel.hidden = panel.dataset.gradePanel !== grade; });
      if (navigate) {
        const url = new URL(location.href);
        url.searchParams.set("lop", grade);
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
          const hay = fold(card.textContent);
          const match = (!q.grade || grade === q.grade) && (q.chapter === null || chapter === q.chapter) &&
            (q.lesson === null || (q.lesson >= Number(card.dataset.classLessonStart) && q.lesson <= Number(card.dataset.classLessonEnd))) &&
            q.words.every(word => hay.split(" ").some(token => token.includes(word)));
          card.hidden = !match;
          if (match) total++;
        }
        totals[grade] = total;
      }
      if (auto && q.grade) select(q.grade, false);
      else if (auto && query && !totals[active]) {
        const first = grades.find(grade => totals[grade] > 0);
        if (first) select(first, false);
      }
      if (count) count.textContent = query ? (totals[active] || 0) + " chương phù hợp" : Object.values(totals).reduce((a,b)=>a+b,0) + " mục";
      if (empty) empty.hidden = (totals[active] || 0) > 0;
    };
    buttons.forEach(button => button.addEventListener("click", () => { select(button.dataset.gradeSelect, true); refresh(false); }));
    const params = new URLSearchParams(location.search);
    select(grades.includes(params.get("lop")) ? params.get("lop") : "6", false);
    if (input) input.addEventListener("input", () => refresh(true));
    refresh(false);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  if (typeof document$ !== "undefined") document$.subscribe(init);
})();