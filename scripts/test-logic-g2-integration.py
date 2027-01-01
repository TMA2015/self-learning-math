"""Development/release checks only for Logic G3 Models R1.1 migration of G2's isolated SLM integration."""
from pathlib import Path
import hashlib
import importlib.util
import json
import os
import re
import sys
import subprocess
from collections import Counter

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("logic_hook", ROOT / "hooks/logic_full_page.py")
hook = importlib.util.module_from_spec(spec)
spec.loader.exec_module(hook)
KEY = "slm.logic.pilot.g2.progress"
OLD = "slm.logic.pilot.r2.progress"
BASE = os.environ.get("SLM_LOGIC_QA_ORIGIN", "http://127.0.0.1:8765").rstrip("/") + "/"
ORIGIN = re.match(r"https?://[^/]+", BASE)[0]
SOURCE = hook.SOURCE.read_text(encoding="utf-8")
DATA = json.loads(re.search(r'<script id="data" type="application/json">(.*?)</script>', SOURCE, re.S)[1])
G2_BASE = "00226ec75a1191d336bed6e8e3f9a1086c649aa0"
G2_PATH = "prototypes/logic/SLM-Logic-G2-Pilot.html"
G2_SOURCE = subprocess.check_output(["git","show",G2_BASE+":"+G2_PATH], cwd=ROOT).decode("utf-8")
G2_DATA = json.loads(re.search(r'<script id="data" type="application/json">(.*?)</script>', G2_SOURCE, re.S)[1])
G3_BASE = "de08e23462c95220f8e1060f40285be1373cfd3d"
G3_SOURCE = subprocess.check_output(["git","show",G3_BASE+":prototypes/logic/SLM-Logic-G3-Candidate.html"], cwd=ROOT).decode("utf-8")
R1_BASE = "8068fc69056940dea71d4115476919b84571e581"
R1_SOURCE = subprocess.check_output(["git","show",R1_BASE+":prototypes/logic/SLM-Logic-G3-Candidate.html"], cwd=ROOT).decode("utf-8")
COPY_OLD = "Pilot chạy trong tệp này, không AI, không máy chủ. Tiến độ lưu cục bộ nếu trình duyệt cho phép; có thể xuất bản sao JSON trước khi chuyển thiết bị."
COPY_NEW = "Logic không sử dụng AI hay gửi bài làm lên máy chủ. Tiến độ lưu cục bộ nếu trình duyệt cho phép; có thể xuất bản sao JSON trước khi chuyển thiết bị. Nếu từng học bản Pilot ngoài website, hãy xuất bản sao JSON từ bản cũ rồi nhập tại đây."

def source():
    assert hashlib.sha256(hook.SOURCE.read_bytes()).hexdigest() == "c9020bdadb3f2439d5ab87357f7389aa0243c6ed00a02089984a775820908157"
    built = hook.render_logic()
    scripts = lambda html: re.findall(r'<script[^>]*>(.*?)</script>', html, re.S)
    assert len(scripts(built)) == 3
    original = scripts(SOURCE)
    assert hashlib.sha256(G3_SOURCE.encode()).hexdigest() == "b38cf21b9c55929b18c4bb2efb13ee0f6f36d9fcb449bcd56b5e6dc0abbd4a11"
    assert hashlib.sha256(R1_SOURCE.encode()).hexdigest() == "356444676a6c757bdb88857db7660a7f90b5d37f8496e31f0bc987490da1e147"
    assert original[:2] == scripts(R1_SOURCE)[:2], "R1.1 must preserve R1 data and engine"
    assert original[:2] == scripts(G3_SOURCE)[:2], "G3 canonical data and grade/validation engine must remain byte-identical"
    assert scripts(built) == [original[0], original[1], original[2].replace(COPY_OLD, COPY_NEW)]
    assert hashlib.sha256(G2_SOURCE.encode()).hexdigest() == "84ccf959c745fdc9dc8fb4909c9f92b0874b7737f41f5363099c8e17a82248cf"
    assert len(DATA["lessons"]) == 67 and sum(len(l["stages"]) for l in DATA["lessons"]) == 267
    assert len({l["id"] for l in DATA["lessons"]}) == 67
    assert len({s["id"] for l in DATA["lessons"] for s in l["stages"]}) == 267
    assert Counter(l["group"] for l in DATA["lessons"]) == {"Nền tảng tư duy":10,"Tư duy thực tiễn":30,"Suy luận và Logic toán học":27}
    assert len(G2_DATA["lessons"]) == 15 and sum(len(l["stages"]) for l in G2_DATA["lessons"]) == 59
    assert all(l == next(x for x in DATA["lessons"] if x["id"] == l["id"]) for l in G2_DATA["lessons"])
    assert all(DATA["media"][k] == v for k,v in G2_DATA["media"].items())
    assert all(DATA[k] == G2_DATA[k] for k in ["check","comparisonChecks","oldLessonIds"])
    assert original[1] == scripts(G2_SOURCE)[1], "Engine/validator must remain byte-identical"
    assert not (ROOT/G2_PATH).exists(), "Only current G3 source, G2 retained in Git history"
    assert len(DATA["check"]) == 3 and len(DATA["comparisonChecks"]) == 2 and len(DATA["media"]) == 11
    assert "connect-src 'none'" in built and "form-action 'none'" in built
    assert 'href="../"' in built and "chưa kết nối SLM LIVE" not in built
    assert not re.search(r'<script[^>]+src=|<iframe|<form\b', built)
    print("PASS exact reviewed data/engine, 67 lessons/267 steps/SC3/C01-C02/11 images; exact G2 15/59/6 preserved; isolated route, copy delta only")

def build():
    source()
    html = (ROOT / "site/logic/index.html").read_bytes()
    assert html == hook.render_logic().encode("utf-8"), "published Logic must be signed composition"
    assert not (ROOT / "site/prototypes/logic").exists(), "do not publish source copy"
    cover = (ROOT / "site/index.html").read_text()
    for url in ("logic/", "thcs/", "thpt-preview/home/"):
        assert f'href="{url}"' in cover and (ROOT / "site" / url / "index.html").is_file(), url
    assert cover.count('class="thpt-r4-tile" href="logic/"') == 1
    print("PASS assembled root→Logic, both existing programme targets, no duplicate source")

def browser(engine):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        opts = {"headless": True}
        if engine == "chromium":
            opts["args"] = ["--no-sandbox"]
            if os.environ.get("SLM_TEST_CHROMIUM"):
                opts["executable_path"] = os.environ["SLM_TEST_CHROMIUM"]
                opts["args"] += ["--no-zygote", "--disable-gpu"]
        b = getattr(p, engine).launch(**opts)
        try:
            for width, height in [(390, 844), (820, 1180), (1440, 900)]:
                ctx = b.new_context(viewport={"width": width, "height": height}, has_touch=width<1050, accept_downloads=True)
                ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(ORIGIN + "/") and r.request.method in ("GET","HEAD") else r.abort())
                page = ctx.new_page()
                page.set_default_timeout(8000)
                errors, requests = [], []
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.on("request", lambda r: requests.append(r.url))
                try:
                    assert page.goto(BASE, wait_until="domcontentloaded").ok
                    page.locator('[data-math-program-selector] a[href="logic/"]').wait_for()
                    # Wait for the existing shared root gateway/init, not a separate navigation implementation.
                    page.wait_for_function("document.querySelector('.md-sidebar--primary nav.md-nav--primary a[href=\"logic/\"]')")
                    assert page.locator('.md-tabs a[href="logic/"]').count() == 1
                    assert page.locator('.md-sidebar--primary nav.md-nav--primary a[href="logic/"]').count() == 1
                    assert page.locator('[data-math-program-selector] .thpt-r4-pending').count() == 1
                    # Synthetic canonical SLM stores, created at this origin only. No student data.
                    page.evaluate("""() => {
                      localStorage.setItem('toan-thcs-practice-v1', JSON.stringify({questions:{'QA-sentinel':{attempts:1,correct:0}},tags:{}}));
                      localStorage.setItem('toan-thcs-canonical-evidence-v2', JSON.stringify({qaSentinel:'preserve exact bytes'}));
                      localStorage.setItem('roadmap:exam-history-v1','[]');
                    }""")
                    page.locator('[data-math-program-selector] a[href="logic/"]').click()
                    main = page.locator("#main")
                    main.get_by_role("heading", name="Logic", exact=True).wait_for()
                    assert page.url == BASE + "logic/"
                    assert main.locator(".lessoncard").count() == 70
                    assert main.locator(".lessoncard .context-photo").count() == 0
                    snapshot = lambda: page.evaluate("""() => Object.fromEntries(Object.entries(localStorage).filter(([k])=>!k.startsWith('slm.logic.')))""")
                    preserved = snapshot()
                    logic_request_start = len(requests)
                    state = lambda: page.evaluate("(k)=>JSON.parse(localStorage.getItem(k))", KEY)
                    press = lambda loc: loc.tap() if width<1050 else loc.click()
                    def sel(a, v=""):
                        return f'[data-action={json.dumps(a)}][data-value={json.dumps(str(v),ensure_ascii=False)}]'
                    def act(a,v=""):
                        area = main.locator(".stepbar") if a in ("step","checkstep") else main
                        press(area.locator(sel(a,v)))
                    def nav(a):
                        press(page.locator(f'button[data-nav="{a}"]'))
                    def layout():
                        assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2")
                    def lesson(id):
                        nav("home")
                        press(main.locator(".lessoncard").locator(sel("lesson",id)))
                        press(main.get_by_role("button", name="Luyện tập", exact=True))
                    def correct(s):
                        if s["kind"] == "single": act("option",s["accepted"][0])
                        elif s["kind"] == "multi":
                            for v in s["accepted"]: act("option",v)
                        elif s["kind"] == "classify":
                            for i,v in enumerate(s["accepted"]):
                                act("tile",i); act("zone",v)
                        elif s["kind"] == "grid":
                            for i,row in enumerate(s["accepted"]):
                                for j,lab in enumerate(s["labelOptions"]):
                                    ix=i*len(s["labelOptions"])+j
                                    act("cell",ix)
                                    if lab!=row: act("cell",ix)
                        else: raise AssertionError(s["kind"])
                    layout()
                    old = page.evaluate("""old => {
                        const d=JSON.parse(document.querySelector('#data').textContent), s=d.lessons.find(l=>l.id==='L0-02').stages[0], x=LogicEngine.store(),r=LogicEngine.record(s);LogicEngine.hint(r,s);x.records[s.id]=r;const raw=JSON.stringify(x);localStorage.setItem(old,raw);return raw;
                    }""", OLD)
                    page.reload()
                    press(page.locator("#theme"))
                    assert state()["version"] == 3 and state()["records"] == json.loads(old)["records"]
                    assert page.evaluate("(k)=>localStorage.getItem(k)",OLD)==old
                    layout()
                    # Construct a valid pre-existing G2 store from the signed G2 data and unchanged engine.
                    # Retain all 59 records, representative completed attempt, SC & both comparisons.
                    migrated = state()
                    g2 = page.evaluate("""d => {
                      const E=LogicEngine,G=LogicG2,x=G.store(d.comparisonChecks),all=d.lessons.flatMap(l=>l.stages);
                      for(const s of all){const r=E.record(s);E.hint(r,s);x.records[s.id]=r;}
                      const s=all.find(q=>q.kind==='single'),r=x.records[s.id];r.draft=s.accepted[0];E.submit(r,s);
                      const answer=q=>q.kind==='single'?q.accepted[0]:q.kind==='grid'?q.accepted.flatMap(row=>q.labelOptions.map(v=>v===row?1:2)):q.accepted;
                      x.check.submissions.push({answers:Object.fromEntries(d.check.map(q=>[q.id,answer(q)])),at:E.now()});
                      for(const c of d.comparisonChecks){const r=x.comparison[c.id];for(const q of c.stages)r.drafts[q.id]=answer(q);if(!G.submit(r,c))throw Error('G2 fixture comparison');r.submission.reflection='Synthetic prior reflection';G.reflect(r);r.submission.review=[0];}
                      if(!G.validate(x,all,d.check,d.comparisonChecks))throw Error('G2 fixture invalid');
                      localStorage.setItem('slm.logic.pilot.g2.progress',JSON.stringify(x)); return x;
                    }""", G2_DATA)
                    page.reload(); press(page.locator("#theme")); press(page.locator("#theme"))
                    assert state() == g2 and len(g2["records"]) == 59
                    assert page.locator("#storagewarning").is_hidden()
                    assert snapshot()==preserved
                    # R1: actual integrated workshops are exploratory and must not change any storage.
                    unchanged = page.evaluate("() => Object.fromEntries(Object.entries(localStorage))")
                    nav("games")
                    assert main.locator(".model-card").count() == 4
                    def explanations(n):
                        els=main.locator(".zone-explanation")
                        assert els.count()==n
                        for e in els.all():
                            assert e.is_visible() and len(e.inner_text().strip())>8
                            assert e.evaluate("x=>x.scrollWidth<=x.clientWidth+2 && parseFloat(getComputedStyle(x).fontSize)>=12")
                        layout()
                    act("lab","tree"); explanations(4)
                    for label in ["Vấn đề chính","Kết quả đã xảy ra","Điều giải thích việc mất điểm","Điều có thể đúng nhưng cần kiểm tra thêm"]:
                        assert label in main.inner_text()
                    act("labcheck")
                    assert "Xếp đủ" in page.locator("#status").inner_text()
                    names = ["dữ kiện giải thích mất điểm","dữ kiện giải thích mất điểm","vấn đề trung tâm","hệ quả quan sát","hệ quả quan sát","giả thuyết cần kiểm chứng"]
                    for i,label in enumerate(names):
                        act("labtile",i); act("labzone",label)
                    act("labcheck"); assert main.locator(".feedback h3").inner_text()=="Đạt"
                    layout(); act("labback"); act("lab","matrix")
                    labels = ["trong ngân sách · trong thời gian","vượt ngân sách · trong thời gian","trong ngân sách · vượt thời gian","vượt ngân sách · vượt thời gian"]
                    for variant, order in enumerate([[0,0,0,1],[2,0,2,3]]):
                        if variant: act("labvariant",variant)
                        explanations(4)
                        limit=30 if variant else 50
                        for label in labels:
                            desc=main.locator(f'[data-lab-zone={json.dumps(label,ensure_ascii=False)}] .zone-explanation').inner_text()
                            assert desc==("Tổng điểm không quá " if label.startswith("trong ngân sách") else "Tổng điểm lớn hơn ")+"70; "+("tổng phút không quá " if label.endswith("trong thời gian") else "tổng phút lớn hơn ")+str(limit)+"."
                        for i,label in enumerate(order): act("labtile",i); act("labzone",labels[label])
                        act("labcheck"); assert main.locator(".feedback h3").inner_text()=="Đạt"
                    layout(); act("labback"); act("lab","decision")
                    assert "quay lại lựa chọn trước" in main.inner_text()
                    act("decisionchoose","B"); assert main.locator(".decision-path[role=status]").count()==1
                    act("decisionundo"); act("decisionchoose","A")
                    assert "Biến cố mới" in main.inner_text()
                    act("decisionchoose","A"); assert main.locator(".decision-path[role=status]").count()==1
                    act("decisionreset"); layout(); act("labback")
                    assert page.evaluate("() => Object.fromEntries(Object.entries(localStorage))")==unchanged
                    act("modeljump","L0-04.1"); assert main.locator(".detective-board").count()==1
                    explanations(len(next(l for l in DATA["lessons"] if l["id"]=="L0-04")["stages"][0]["labelOptions"]))
                    layout()
                    # Verify each of the 19 upgraded canonical stages on the actual desktop route;
                    # the six configurations exercise the model mechanisms above.
                    if engine=="chromium" and width==1440:
                        expected = {
                            ".problem-board": ["L0-03.2"],
                            ".decision-model": ["L0-09.1","L0-09.2","L0-09.3","B6-01.2","B7-02.1","B8-04.1"],
                            ".detective-board": ["L0-01.2","L0-04.1","L0-10.1","B1-01.2","B1-04.2","B3-01.2","B3-02.1","B3-03.2","B3-04.3","B8-03.3","F09-01.2","F09-02.2"]
                        }
                        for selector, ids in expected.items():
                            for sid in ids:
                                l=next(l for l in DATA["lessons"] if any(s["id"]==sid for s in l["stages"]))
                                lesson(l["id"]); act("step",next(i for i,s in enumerate(l["stages"]) if s["id"]==sid))
                                assert main.locator(selector).count()==1, sid
                                st=next(s for s in l["stages"] if s["id"]==sid)
                                if st["kind"]=="classify": explanations(len(st["labelOptions"]))
                                layout()
                        print("PASS 19/19 exact upgraded stages; 13/13 classify guidance rendered in actual SLM route")
                    # Reset only the disposable QA profile for new practice.
                    page.evaluate("(x)=>localStorage.setItem('slm.logic.pilot.g2.progress',JSON.stringify(x))",migrated)
                    page.reload()
                    if width<1050:
                        press(page.locator("#quick-nav > summary"))
                        target=page.locator("#quick-nav").locator(sel("lesson","B6-01"))
                        topic=target.locator("..")
                        if topic.get_attribute("open") is None: press(topic.locator(":scope > summary"))
                        press(target)
                        assert page.locator("#quick-nav").get_attribute("open") is None
                    else:
                        assert not page.locator("#quick-nav").is_visible()
                    lesson("L0-05")
                    im=main.locator(".context-photo img")
                    im.scroll_into_view_if_needed()
                    page.wait_for_function("document.querySelector('#main .context-photo img')?.naturalWidth>0")
                    assert im.get_attribute("alt") == DATA["media"]["L0-05"]["alt"]
                    layout()
                    # Verify one new G3 lesson and its photo through the served route.
                    lesson("B1-01")
                    image=main.locator(".context-photo img")
                    image.scroll_into_view_if_needed()
                    page.wait_for_function("document.querySelector('#main .context-photo img')?.naturalWidth>0")
                    assert image.get_attribute("alt")==DATA["media"]["B1-01"]["alt"]
                    new_l=next(l for l in DATA["lessons"] if l["id"]=="B1-01")
                    index,new_s=next((i,q) for i,q in enumerate(new_l["stages"]) if q["kind"]=="single")
                    act("step",index); correct(new_s); act("submit")
                    assert main.locator(".feedback h3").inner_text()=="Đạt"
                    lesson("L0-01")
                    s=DATA["lessons"][0]["stages"][0]
                    assert s["kind"]=="single"
                    correct(s);act("submit")
                    assert main.locator(".feedback h3").inner_text()=="Đạt"
                    # Native open response: self-review only, no automatic correctness.
                    l=next(l for l in DATA["lessons"] if any(s["kind"]=="open" for s in l["stages"]))
                    idx,s=next((i,s) for i,s in enumerate(l["stages"]) if s["kind"]=="open")
                    lesson(l["id"]);act("step",idx)
                    for i,v in enumerate(s["sample"]): main.locator(f'textarea[data-field="{i}"]').fill(v)
                    act("submit"); assert main.locator(".feedback h3").inner_text()=="Tự đối chiếu"
                    # Test the served assessment boundary and return to practice.
                    nav("home");act("check");act("checkstep",2);act("checksubmit")
                    assert "hoàn thành" in page.locator("#status").inner_text().lower()
                    for i,q in enumerate(DATA["check"]):
                        act("checkstep",i); correct(q)
                        assert main.locator(".feedback,.model-link,.problem-board,.detective-board,.decision-model,.model-card,.zone-explanation").count()==0
                    act("checksubmit"); assert len(state()["check"]["submissions"]) == 1
                    lesson("L0-01")
                    nav("progress"); saved=state()
                    with page.expect_download() as d: act("export")
                    assert json.loads(Path(d.value.path()).read_text()) == saved
                    page.reload(); nav("progress")
                    assert state()==saved
                    # Import R2.1 across origins via real file picker/confirm; keep exact source and backup.
                    page.locator("#file").set_input_files({"name":"pilot.json","mimeType":"application/json","buffer":old.encode()})
                    page.locator("#dialog").wait_for(state="visible"); press(page.locator("#confirm"))
                    page.locator("#dialog").wait_for(state="hidden")
                    assert state()["records"]==json.loads(old)["records"]
                    assert page.evaluate("(k)=>localStorage.getItem(k)",OLD)==old
                    assert page.evaluate("(k)=>JSON.parse(localStorage.getItem(k+'.backup'))",KEY)==saved
                    assert snapshot()==preserved,"Logic mutated non-Logic storage"
                    assert not [u for u in requests[logic_request_start:] if not u.startswith(ORIGIN+"/")],requests
                    assert not errors,errors
                    page.locator(".logic-program-link").click()
                    page.locator('[data-math-program-selector]').wait_for()
                    assert page.url==BASE
                    for url in ("thcs/","thpt-preview/home/"):
                        page.locator(f'[data-math-program-selector] a[href="{url}"]').click()
                        assert page.url.endswith(url)
                        page.locator("[data-home-portal]" if url=="thcs/" else "#thpt-home-heading").wait_for(state="visible")
                        page.goto(BASE,wait_until="domcontentloaded")
                    # No unrelated math state modified by the Logic module.
                    print(f"PASS {engine} {width}: gateway, full-page layout/theme, native practice/open/SC, G2 59 records/SC/C01/C02 restoration, G3 practice, R1.1 models and guidance, workshop no-write, R2.1 import + export/reload, Math keys exact")
                finally:
                    ctx.close()
        finally:
            b.close()

if __name__=="__main__":
    mode=sys.argv[1]
    if mode=="source": source()
    elif mode=="build": build()
    elif mode in ("chromium","webkit"): browser(mode)
    else: raise SystemExit("source | build | chromium | webkit")
