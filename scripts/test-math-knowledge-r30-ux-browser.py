#!/usr/bin/env python3
"""R30: real rendered CĐ02–25 Knowledge UX, exam rows, controls and responsive QA.

No writes to learner storage. Must run after strict MkDocs build on :8765.
"""
import re
import shutil
from playwright.sync_api import sync_playwright

CHROME=shutil.which("google-chrome") or shutil.which("chromium")
if not CHROME: raise RuntimeError("R30 needs Chromium")
BASE="http://127.0.0.1:8765/kien-thuc/"
SLUGS=[
"02-so-va-phep-tinh","03-ti-le-ti-le-thuc","04-bieu-thuc-dai-so",
"05-7-hang-dang-thuc","06-phan-tich-da-thuc","07-phan-thuc-dai-so",
"08-phuong-trinh-bat-phuong-trinh","09-he-phuong-trinh",
"10-ham-so-do-thi","11-can-thuc","12-phuong-trinh-bac-hai-viete",
"13-goc-va-duong-thang","14-tam-giac","15-duong-dong-quy",
"16-tu-giac","17-thales-dong-dang","18-he-thuc-luong",
"19-duong-tron","20-hinh-hoc-tong-hop","21-thong-ke",
"22-dai-luong-dac-trung","23-xac-suat","24-bai-toan-thuc-te",
"25-tong-hop-on-thi-10"]
# The source-validated R20 §6 family roster is the ground truth (not a
# manually guessed per-topic row count). CT10 uses the original approved R4
# ten-row table, so it has an explicit independent count.
from pathlib import Path
plan_text=Path("hooks/entrance10_links_r20.py").read_text(encoding="utf8")
roster=re.search(r'_ROWS = r"""(.*?)"""',plan_text,re.S)
assert roster,"R20 source-backed Entrance10 roster unavailable"
EXPECTED={}
for entry in roster.group(1).strip().splitlines():
    topic,kind,rows=entry.split("|",2)
    slug=next((s for s in SLUGS if s.startswith(topic[2:]+"-")),None)
    assert slug and slug not in EXPECTED,(topic,"missing or duplicate roster")
    EXPECTED[slug]=len(rows.split(";"))
EXPECTED["10-ham-so-do-thi"]=10
assert len(EXPECTED)==24


# Golden topic pilot: preserve the existing reading, Core and assessment
# engines. Run only these two representative topics and a non-pilot control.
import sys
if "--golden-pilot" in sys.argv:
    from urllib.parse import urljoin
    pilots=("02-so-va-phep-tinh","13-goc-va-duong-thang")
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=CHROME,headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
        for width in (390,820,1440):
            for scheme in ("default","slate"):
                ctx=browser.new_context(viewport={"width":width,"height":940})
                page=ctx.new_page()
                errors=[]
                page.on("pageerror",lambda e:errors.append(str(e)))
                for slug in pilots:
                    base=BASE+slug+"/"
                    page.goto(base,wait_until="domcontentloaded")
                    root=page.locator(".md-content__inner.math-knowledge-r19")
                    root.wait_for()
                    page.locator("body").evaluate("(el,scheme)=>el.setAttribute('data-md-color-scheme',scheme)",scheme)
                    nav=root.locator("[data-thcs-golden-nav]")
                    assert nav.locator("a").count()==4
                    assert root.locator("details.topic-learning-card").count()==11
                    core=root.locator("#core")
                    labels=core.locator(".tabbed-set > .tabbed-labels > label")
                    assert labels.count()==5
                    assert core.locator("[data-thcs-pilot-subgroup]").count()>=2
                    visited=0
                    for i in range(labels.count()):
                        labels.nth(i).click()
                        outer=core.locator(".tabbed-content > .tabbed-block:visible")
                        assert outer.count()==1
                        buttons=outer.locator("[data-thcs-pilot-subgroup] > nav > button")
                        for j in range(buttons.count()):
                            buttons.nth(j).click()
                            page.wait_for_function("el=>el.getAttribute('aria-selected')==='true'",arg=buttons.nth(j).element_handle())
                            panel=outer.locator("[data-thcs-pilot-subgroup] > [data-thpt-knowledge-panel]:visible")
                            assert panel.count()==1
                            assert panel.locator("h3").count()==1
                            visited+=1
                            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),(slug,width,scheme)
                    assert visited>=6,(slug,visited)
                    labels.first.click()
                    outer=core.locator(".tabbed-content > .tabbed-block:visible")
                    inner=outer.locator("[data-thcs-pilot-subgroup] > nav > button")
                    assert inner.count()>=2
                    inner.last.click()
                    source=outer.locator("[data-thcs-pilot-subgroup] > [data-thpt-knowledge-panel]:visible h3").first.get_attribute("id")
                    assert source
                    labels.last.click()
                    labels.first.click()
                    assert inner.last.get_attribute("aria-selected")=="true"
                    # Legacy URL opens the correct source panel, not just its outer group.
                    page.goto(base+"#"+source,wait_until="domcontentloaded")
                    page.locator("[id="+__import__("json").dumps(source)+"]").wait_for(state="visible",timeout=12000)
                    if width==390 and scheme=="default":
                        for href in page.locator("[data-thcs-golden-nav] a").evaluate_all("(xs)=>xs.map(x=>x.href)"):
                            assert page.request.get(href).ok,href
                        page.locator("[data-thcs-golden-nav]").get_by_text("Luyện tập",exact=True).click()
                        page.wait_for_url("**/bai-tap/")
                        assert page.locator("[data-thcs-golden-nav] a").count()==4
                        # Keep the real practice mount, not a synthetic bank.
                        page.locator("[data-practice-bank-v2]").first.wait_for(state="attached")
                        page.locator("[data-thcs-golden-nav]").get_by_text("Tự kiểm tra",exact=True).click()
                        page.wait_for_url("**/tu-kiem-tra/")
                        assert page.locator("[data-thcs-golden-nav] a").count()==4
                        page.locator(".readiness-option").first.wait_for(state="visible",timeout=20000)
                        assert page.locator(".readiness-review-item").count()==0
                        assert page.locator("[data-floating-ai]").count()==0
                        page.locator(".readiness-option input").first.check()
                        assert page.locator(".readiness-review-item").count()==0
                        # Complete the real attempt in an isolated browser context.
                        for _ in range(80):
                            nxt=page.get_by_role("button",name="Câu tiếp →",exact=True)
                            if not nxt.count():break
                            nxt.click()
                            page.locator(".readiness-option input").first.check()
                        assert not page.get_by_role("button",name="Câu tiếp →",exact=True).count()
                        page.get_by_role("button",name="Nộp bài",exact=True).click()
                        page.locator(".readiness-score").wait_for(state="visible")
                        assert page.locator(".readiness-review-item").count()>0
                        assert page.locator("[data-floating-ai]").count()==0
                        # Existing Core URL remains compatible, with real evidence on answer.
                        page.goto(base+"core/",wait_until="domcontentloaded")
                        card=page.locator(".topic-core-card").first
                        card.wait_for(state="visible",timeout=20000)
                        storage=lambda:page.evaluate("localStorage.getItem('toan-thcs-practice-v1')")
                        before=storage()
                        card.locator(".topic-micro-start").click()
                        dlg=page.locator("dialog.topic-core-dialog")
                        assert dlg.is_visible()
                        dlg.locator(".topic-micro-page").last.click()
                        assert storage()==before
                        dlg.locator(".topic-micro-option").first.click()
                        assert storage()!=before
                        dlg.locator(".topic-core-dialog__close").click()
                        assert not dlg.is_visible()
                    print("PASS Golden THCS topic",slug,width,scheme,visited,flush=True)
                assert not errors,(width,scheme,errors)
                ctx.close()
        page=browser.new_page(viewport={"width":390,"height":844})
        # Scope now covers the canonical 25-topic catalog, not the whole site.
        # Verify all 75 actual routes, boundary buttons and data-independent DOM.
        page.goto(BASE,wait_until="domcontentloaded")
        routes=page.locator(".library-topic-tile").evaluate_all("(xs)=>xs.map(x=>x.href)")
        assert len(routes)==25 and len(set(routes))==25
        assert page.locator(".library-cluster").count()==4
        for i,base in enumerate(routes):
            for part in ("","bai-tap/","tu-kiem-tra/"):
                assert page.request.get(base+part).ok,(base,part)
            page.goto(base,wait_until="domcontentloaded")
            nav=page.locator("[data-thcs-golden-nav]")
            nav.wait_for()
            assert nav.locator("a,span[aria-disabled='true']").count()==4,(base,"nav")
            assert nav.locator("span[aria-disabled='true']").count()==int(i in (0,24)),base
            # All source headings and IDs stay in the original DOM, even when
            # rendered inside tabs; no topic may gain a second tab controller.
            assert page.locator("[data-thcs-pilot-subgroup] [data-thcs-pilot-subgroup]").count()==0,base
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),base
            assert nav.get_by_text("Luyện tập",exact=True).count()==1
            assert nav.get_by_text("Tự kiểm tra",exact=True).count()==1
            if i==9:
                assert page.locator("#ct10-pilot-r4").count()==1
                assert page.locator("[data-thcs-pilot-subgroup]").count()==0
            if i in (0,9,21,24):
                for part in ("bai-tap/","tu-kiem-tra/"):
                    page.goto(base+part,wait_until="domcontentloaded")
                    nav=page.locator("[data-thcs-golden-nav]")
                    nav.wait_for()
                    assert nav.locator("a,span[aria-disabled='true']").count()==4,(base,part)
                    if part=="tu-kiem-tra/":
                        assert page.locator("[data-floating-ai]").count()==0
        print("PASS all 25 topics and 75 canonical route destinations; CT01/10/22/25 special contracts",flush=True)
        page.goto("http://127.0.0.1:8765/thpt-preview/qa/adaptive-knowledge-tabs/",wait_until="domcontentloaded")
        page.locator("#thpt-module-tab-b").click()
        page.locator("#thpt-b-tab-1").click()
        assert page.locator("#thpt-b-1").is_visible()
        page.locator("#thpt-module-tab-a").click()
        page.locator("#thpt-module-tab-b").click()
        assert page.locator("#thpt-b-1").is_visible()
        assert page.locator("[data-thcs-golden-nav],[data-thcs-pilot-subgroup]").count()==0
        page.close()
        browser.close()
    print("PASS two representative topics, existing Core evidence, protected END and non-pilot controls",flush=True)
    sys.exit(0)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=CHROME,headless=True,
                               args=["--no-sandbox","--disable-dev-shm-usage"])
    for device,width in [("desktop",1365),("phone",390)]:
        ctx=browser.new_context(viewport={"width":width,"height":870})
        for slug in SLUGS:
            page=ctx.new_page()
            errors=[]
            page.on("pageerror",lambda error:errors.append(str(error)))
            response=page.goto(BASE+slug+"/",wait_until="domcontentloaded",timeout=30000)
            assert response and response.status==200,(device,slug,"route")
            root=page.locator(".md-content__inner.math-knowledge-r19")
            root.wait_for(state="visible",timeout=15000)
            assert root.get_attribute("data-math-knowledge-r30")=="1",(device,slug,"R30 missing")
            assert root.locator("details.topic-learning-card").count()==11,(device,slug,"source sections")
            for id in ("map","goals","core","types"):
                card=root.locator("details#"+id)
                before=card.evaluate("(x)=>x.open")
                card.locator(":scope > summary").click()
                assert card.evaluate("(x)=>x.open")!=before,(device,slug,id,"toggle")
                card.locator(":scope > summary").click()
                assert card.evaluate("(x)=>x.open")==before,(device,slug,id,"restore")
            border=root.locator("#core").evaluate("(x)=>getComputedStyle(x).borderTopWidth")
            assert border!="0px",(device,slug,"lost §3 frame")
            nav=root.locator(".topic-workspace-nav")
            if nav.count():
                h=nav.evaluate("(x)=>x.getBoundingClientRect().height")
                assert 42<=h<=68,(device,slug,"oversized quick-nav",h)
                assert not nav.locator(".topic-workspace-nav-title").is_visible(),(device,slug,"old title")
            exam=root.locator("details#exam")
            if not exam.evaluate("(x)=>x.open"):exam.locator(":scope > summary").click()
            tables=exam.locator("table.mk-exam-table")
            if slug in ("02-so-va-phep-tinh","03-ti-le-ti-le-thuc",
                        "04-bieu-thuc-dai-so","09-he-phuong-trinh"):
                assert tables.count()==1,(device,slug,"H3 source not in exam table",
                    "direct H3",exam.locator(":scope > .topic-learning-card-body > h3").count(),
                    "all H3",exam.locator("h3").count(),
                    "verified CTAs",exam.locator(".math-knowledge-exam-actions").count())
            # All authored topic §6 families must be rows of a table, not
            # numbered prose with CT15-style inline buttons glued into it.
            top_table=tables.first if tables.count() else exam.locator("table").first
            assert top_table.count()==1,(device,slug,"no exam table")
            rows=top_table.locator(":scope > tbody > tr").count()
            assert rows==EXPECTED[slug],(device,slug,"exam row parity",rows,EXPECTED[slug])
            assert top_table.locator(":scope > thead > tr > th").count()>=4,(device,slug,"exam headers")
            if slug!="10-ham-so-do-thi":
                assert exam.locator("a.math-topic-exam-link").count()>=1,(device,slug,"verified CTA lost")
            if slug=="04-bieu-thuc-dai-so":
                types=root.locator("details#types")
                tabs=types.locator(".tabbed-set .tabbed-labels label")
                assert tabs.count()==4,(device,"CT04 four semantic method families")
                # Table content preserves all eleven original methods once.
                assert types.locator(".tabbed-block tbody tr").count()==11,(device,"CT04 row coverage")
            if slug=="08-phuong-trinh-bat-phuong-trinh":
                # Inspect ALL authored tab panels, including currently inactive ones.
                content=root.locator("details#core").text_content()
                assert "(x\\in\\mathbb N)" not in content,(device,"CT08 raw TeX leak")
                assert "8 hộp" in content,(device,"CT08 worked example missing")
            if slug=="15-duong-dong-quy":
                assert root.locator('#map img[src*="geometry/15"]').count()>=4,(
                    device,"CT15 illustrations detached from §1")
            assert page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+2"),(
                device,slug,"document overflow")
            assert not errors,(device,slug,"JS errors",errors[:3])
            page.close()
        ctx.close()
        print("PASS R30 complete topic UX",device,len(SLUGS),flush=True)
    browser.close()
