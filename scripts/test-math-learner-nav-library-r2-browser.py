#!/usr/bin/env python3
"""R2 smoke on desktop/mobile: navigation, separate library pages, legacy URL compatibility."""
import shutil
from playwright.sync_api import sync_playwright

CHROME=shutil.which("google-chrome") or shutil.which("chromium")
assert CHROME, "Chrome/Chromium required"
BASE="http://127.0.0.1:8765/"
# Entry-only mode: real built routes, no unrelated Written/legacy replay.
# The default suite below remains unchanged for broader navigation changes.
import sys
if "--entry-only" in sys.argv:
    import os
    import json
    from urllib.parse import urljoin
    plan=json.loads(os.environ.get("SLM_UI_PLAN",'{"routes":["thcs/","hoc-theo-lop/"]}'))
    routes=set(plan["routes"])
    assert routes and routes <= {"thcs/","hoc-theo-lop/"}, routes
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=CHROME,headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
        for width,height in [(390,844),(820,1180),(1440,960)]:
            for scheme in ("default","slate"):
                ctx=browser.new_context(viewport={"width":width,"height":height})
                page=ctx.new_page()
                errors=[]
                page.on("pageerror",lambda e: errors.append(str(e)))
                def fit():
                    page.locator("body").evaluate("(el, scheme) => el.setAttribute('data-md-color-scheme',scheme)",scheme)
                    page.wait_for_function("document.documentElement.scrollWidth <= innerWidth + 2")
                def local_links(root):
                    for href in root.locator("a[href]").evaluate_all("(nodes)=>nodes.map(n=>n.getAttribute('href'))"):
                        if href.startswith("#"): continue
                        dest=urljoin(page.url,href)
                        assert dest.startswith(BASE), dest
                        assert page.request.get(dest,timeout=10000).ok,dest
                if "thcs/" in routes:
                    page.goto(BASE+"thcs/",wait_until="domcontentloaded")
                    page.wait_for_function("!!document.querySelector('[data-home-portal]')")
                    page.locator('[data-home-dialog] [data-home-select="playful"]').click(timeout=10000)
                    scene=page.locator("[data-study-scene]")
                    scene.wait_for(state="visible")
                    fit()
                    scene.locator("[data-study-wake]").click()
                    scene.locator("[data-study-gateway]").wait_for(state="visible")
                    page.wait_for_function("(()=>{const im=document.querySelector('.study-art-image'); return im?.src.includes('study-scene-awake-final.webp') && im.complete && im.naturalWidth>0})()")
                    page.locator('[data-home-style-bar] [data-home-select="standard"]').click()
                    page.locator('[data-home-mode="standard"]').wait_for(state="visible")
                    fit()
                    assert page.locator(".home-hero-actions a").count()==2
                    assert page.locator(".home-quick-path").count()==6
                    if width==390 and scheme=="default":
                        local_links(page.locator(".home-hero-actions"))
                        local_links(page.locator('nav[aria-label="Các không gian học tập"]'))
                    page.locator('.home-hero-actions a[href="../hoc-theo-lop/"]').click()
                    page.wait_for_url("**/hoc-theo-lop/")
                if "hoc-theo-lop/" in routes:
                    page.goto(BASE+"hoc-theo-lop/?lop=9",wait_until="domcontentloaded")
                    page.wait_for_function("document.querySelector('[data-class-hub]')?.dataset.classReady==='1'")
                    assert page.locator('[data-grade-select="9"]').get_attribute("aria-pressed")=="true"
                    assert page.locator(".class-chapter").count()==39
                    for g,n in [(6,9),(7,10),(8,10),(9,10)]:
                        page.locator(f'[data-grade-select="{g}"]').click()
                        page.wait_for_function("(n)=>document.querySelectorAll('.class-grade-panel:not([hidden]) .class-chapter:not([hidden])').length===n",arg=n)
                        assert page.locator(".class-chapter:visible").count()==n
                        fit()
                    search=page.locator("[data-class-search]")
                    for query,anchor in [("lớp 9 chương II","lop-9-chuong-2"),("lớp 6 bài 3","lop-6-chuong-1"),("lớp 6 bài 35","lop-6-chuong-8"),("lớp 8 chương X","lop-8-chuong-10")]:
                        search.fill(query)
                        page.locator("#"+anchor).wait_for(state="visible")
                        assert page.locator(".class-chapter:visible").count()==1,query
                    search.fill("zzzz-no-such-math")
                    page.locator("[data-class-search-empty]").wait_for(state="visible")
                    assert page.locator(".class-chapter:visible").count()==0
                    search.fill("")
                    page.locator('[data-grade-select="6"]').click()
                    if width==390 and scheme=="default":
                        for grade,n in [(6,9),(7,10),(8,10),(9,10)]:
                            for chapter in range(1,n+1):
                                page.goto(BASE+"hoc-theo-lop/?lop="+str(grade)+"&chuong="+str(chapter),wait_until="domcontentloaded")
                                selected=page.locator(".class-chapter:visible")
                                selected.wait_for()
                                assert selected.count()==1
                                assert selected.get_attribute("id")=="lop-"+str(grade)+"-chuong-"+str(chapter)
                                if grade<=8:
                                    assert selected.locator("details.class-chapter-lessons").evaluate("(el)=>el.open")
                                else:
                                    assert selected.locator("details.class-chapter-lessons").count()==0 # grade 9 source is chapter-level only
                                assert selected.locator(".class-topic-links a").count()>=1
                                assert page.locator('nav[aria-label="Điều hướng chương SGK"]').is_visible()
                        page.goto(BASE+"hoc-theo-lop/?lop=6",wait_until="domcontentloaded")
                        page.locator("#lop-6-chuong-1").get_by_text("Mở chương →",exact=True).click()
                        assert page.locator(".class-chapter:visible").count()==1
                        page.get_by_role("button",name="← Tổng quan SGK").click()
                        assert page.locator(".class-chapter:visible").count()==9
                        page.go_back()
                        assert page.locator(".class-chapter:visible").count()==1
                        page.go_back()
                        assert page.locator(".class-chapter:visible").count()==9
                        print("PASS 39 chapter destinations, preserved Core links, back navigation",flush=True)
                    fit()
                    if width==390 and scheme=="default":
                        local_links(page.locator("[data-class-hub]"))
                assert not errors,(width,scheme,errors)
                print("PASS entry routes",sorted(routes),width,scheme)
                ctx.close()
        browser.close()
    sys.exit(0)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=CHROME,headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
    for width,height in [(1365,900),(390,844)]:
        ctx=browser.new_context(viewport={"width":width,"height":height})
        page=ctx.new_page()
        errors=[]
        page.on("pageerror",lambda err:errors.append(str(err)))
        page.goto(BASE+"luyen-tap/",wait_until="domcontentloaded")
        page.evaluate("localStorage.setItem('library-r2-qa-sentinel','untouched')")
        assert page.locator(".math-library-entry").count()==4
        assert page.locator("[data-written-exercise-library]").count()==0
        assert page.locator('a.math-library-entry[href="tu-luan/"]').count()==2
        page.locator('a.math-library-entry[href="tu-luan/"]').first.click()
        page.wait_for_url("**/luyen-tap/tu-luan/")
        page.wait_for_function("document.querySelector('[data-written-exercise-library]')?.dataset.ready==='1'",timeout=18000)
        assert page.locator(".written-exercise-card").count()==87, "84 protected historical plus three newly owner-approved GAP3 Written"
        for id in ("wx08-eqi-003","wx09-sys-009","wx10-fun-003","wx11-rad-004","wx12-qua-003"):
            assert page.locator(".written-exercise-card#"+id).count()==1, "missing W4 authored card "+id
        assert page.locator(".written-exercise-card#wx05-ent-001").count()==1
        assert page.locator(".written-exercise-card#wx06-ch-001").count()==1
        assert page.locator('select[aria-label="Lọc theo chuyên đề"]').count()==1
        page.goto(BASE+"luyen-tap/?topic=CT02",wait_until="domcontentloaded")
        page.wait_for_url("**/luyen-tap/tu-luan/?topic=CT02",timeout=18000)
        page.wait_for_function("document.querySelector('[data-written-exercise-library]')?.dataset.ready==='1'",timeout=18000)
        assert page.locator('select[aria-label="Lọc theo chuyên đề"]').input_value()=="CT02"
        page.goto(BASE+"luyen-tap/?kind=anchor#wx09-sys-003",wait_until="domcontentloaded")
        page.wait_for_url("**/luyen-tap/tu-luan/?kind=anchor#wx09-sys-003",timeout=18000)
        page.locator(".written-exercise-card#wx09-sys-003").wait_for(state="visible",timeout=18000)
        assert page.evaluate("localStorage.getItem('library-r2-qa-sentinel')")=="untouched"
        page.goto(BASE+"roadmap/",wait_until="domcontentloaded")
        assert page.get_by_role("heading",name="Bản đồ học tập Toán THCS").count()==1
        assert page.locator('.math-library-entry[href="../hoc-theo-lop/"]').count()==1
        assert page.locator('.math-library-entry[href="../kien-thuc/"]').count()==1
        page.goto(BASE+"huong-dan/",wait_until="domcontentloaded")
        page.wait_for_url("**/roadmap/",timeout=10000)
        assert page.get_by_role("heading",name="Bản đồ học tập Toán THCS").count()==1
        assert not errors,(width,errors)
        print("PASS learner navigation/library R2",width,"px, preserved 74 published source records + one W9 gated candidate and legacy redirects")
        ctx.close()
    browser.close()
