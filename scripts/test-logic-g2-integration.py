"""Development/release checks only for Logic G2's SLM integration."""
from pathlib import Path
import hashlib
import importlib.util
import json
import os
import re
import sys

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
COPY_OLD = "Pilot chạy trong tệp này, không AI, không máy chủ. Tiến độ lưu cục bộ nếu trình duyệt cho phép; có thể xuất bản sao JSON trước khi chuyển thiết bị."
COPY_NEW = "Logic không sử dụng AI hay gửi bài làm lên máy chủ. Tiến độ lưu cục bộ nếu trình duyệt cho phép; có thể xuất bản sao JSON trước khi chuyển thiết bị. Nếu từng học bản Pilot ngoài website, hãy xuất bản sao JSON từ bản cũ rồi nhập tại đây."

def source():
    assert hashlib.sha256(hook.SOURCE.read_bytes()).hexdigest() == "84ccf959c745fdc9dc8fb4909c9f92b0874b7737f41f5363099c8e17a82248cf"
    built = hook.render_logic()
    scripts = lambda html: re.findall(r'<script[^>]*>(.*?)</script>', html, re.S)
    assert len(scripts(built)) == 3
    original = scripts(SOURCE)
    assert scripts(built) == [original[0], original[1], original[2].replace(COPY_OLD, COPY_NEW)]
    assert len(DATA["lessons"]) == 15 and sum(len(l["stages"]) for l in DATA["lessons"]) == 59
    assert len(DATA["check"]) == 3 and len(DATA["comparisonChecks"]) == 2 and len(DATA["media"]) == 6
    assert "connect-src 'none'" in built and "form-action 'none'" in built
    assert 'href="../"' in built and "chưa kết nối SLM LIVE" not in built
    assert not re.search(r'<script[^>]+src=|<iframe|<form\b', built)
    print("PASS exact reviewed data/engine, 15 lessons/59 steps/SC3/C01-C02/6 images; isolated route, copy delta only")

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
                    assert main.locator(".lessoncard").count() == 18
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
                        act("lesson",id)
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
                    if width<1050:
                        press(page.locator("#quick-nav summary"))
                        press(page.locator("#quick-nav").locator(sel("lesson","B6-01")))
                        assert page.locator("#quick-nav").get_attribute("open") is None
                    else:
                        assert not page.locator("#quick-nav").is_visible()
                    lesson("L0-05")
                    im=main.locator(".context-photo img")
                    im.scroll_into_view_if_needed()
                    page.wait_for_function("document.querySelector('#main .context-photo img')?.naturalWidth>0")
                    assert im.get_attribute("alt") == DATA["media"]["L0-05"]["alt"]
                    layout()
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
                        assert main.locator(".feedback").count()==0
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
                    print(f"PASS {engine} {width}: gateway, full-page layout/theme, native practice/open/SC, R2.1 import + export/reload, Math keys exact")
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
