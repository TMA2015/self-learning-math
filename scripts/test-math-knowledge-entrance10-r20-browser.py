#!/usr/bin/env python3
"""Current Golden Topic release: actual exam destinations and Final Submit boundary."""
from pathlib import Path
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright
import re

BASE="http://127.0.0.1:8765/"
SLUGS=sorted(p.name for p in Path("docs/kien-thuc").iterdir() if p.is_dir() and re.match(r"^\d\d-",p.name))
assert len(SLUGS)==25
PAPERS={1:"tu-kiem-tra",22:"tu-kiem-tra",24:"tu-kiem-tra",25:"tu-kiem-tra",2:"tu-kiem-tra-tu-luan",3:"tu-kiem-tra-tu-luan",21:"tu-kiem-tra-tu-luan",23:"tu-kiem-tra-tu-luan"}

def go(page,route):
    response=page.goto(BASE+route,wait_until="domcontentloaded",timeout=30000)
    assert response and response.ok,route

def reveal(page,link):
    panels=link.evaluate("""e=>({outer:e.closest('.thpt-r4-knowledge-module-panel')?.id,sub:e.closest('.thpt-r4-knowledge-content-panel')?.id})""")
    for id in (panels["outer"],panels["sub"]):
        if id: page.locator(f'button[aria-controls="{id}"]').click()
    if not link.is_visible():
        link.evaluate("""e=>{for(let p=e.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true}""")
    link.wait_for(state="visible")

with sync_playwright() as pw:
    count=0
    for engine in ("chromium","webkit"):
        browser=getattr(pw,engine).launch(headless=True)
        for width in (390,820,1440):
            ctx=browser.new_context(viewport={"width":width,"height":900},service_workers="block")
            def route(request):
                u=urlparse(request.request.url)
                if u.netloc=="127.0.0.1:8765": return request.continue_()
                if u.netloc=="cdn.jsdelivr.net" and "/es5/" in u.path:
                    f=Path("node_modules/mathjax/es5")/u.path.split("/es5/",1)[1]
                    if f.is_file(): return request.fulfill(path=str(f))
                return request.abort()
            ctx.route("**/*",route)
            page=ctx.new_page()
            go(page,"kien-thuc/")
            page.evaluate("""()=>localStorage.setItem('topic-release-sentinel','untouched')""")
            sample=SLUGS if engine=="chromium" and width==390 else [SLUGS[i-1] for i in (1,4,10,19,21,25)]
            for slug in sample:
                go(page,"kien-thuc/"+slug+"/")
                page.locator("[data-thcs-cd-golden-start][data-r3-ready='1']").wait_for(state="attached",timeout=15000)
                assert page.locator("[data-topic01-module-layout]").count()==1,slug
                assert page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+2"),slug
                if slug.startswith(("04-","10-","11-","12-","21-","24-")):
                    link=page.locator("a.math-topic-exam-link.practice").first
                    reveal(page,link)
                    href=link.get_attribute("href")
                    assert "focus=" in href and "mode=remediation" in href,href
                    link.click()
                    page.wait_for_url("**/bai-tap/**",timeout=15000)
                    skill=parse_qs(urlparse(page.url).query)["focus"][0]
                    root=page.locator("[data-practice-bank-v2]")
                    root.locator(".practice-option").first.wait_for(state="visible",timeout=15000)
                    ids=(root.get_attribute("data-session-question-ids") or "").split(",")
                    assert ids and ids[0],skill
                count+=1
            for n,part in PAPERS.items():
                if width==820 and n not in (1,25):continue
                go(page,"kien-thuc/"+SLUGS[n-1]+"/"+part+"/")
                shell=page.locator("[data-slm-paper-final]")
                assert shell.count()==1 and shell.locator("template[data-slm-paper-final-content]").count()==1
                assert shell.locator("[data-slm-paper-final-result]").inner_text()==""
                assert page.locator("[data-floating-ai]").count()==0
                state=page.evaluate("JSON.stringify(localStorage)")
                shell.locator("[data-slm-paper-final-submit]").click()
                assert shell.get_attribute("data-paper-final-submitted")=="1"
                assert shell.locator("[data-slm-paper-final-result]").inner_text().strip()
                assert page.evaluate("JSON.stringify(localStorage)")==state
                assert page.locator("[data-floating-ai]").count()==0
            assert page.evaluate("localStorage.getItem('topic-release-sentinel')")=="untouched"
            print("PASS Golden topic navigation and paper boundary",engine,width,flush=True)
            ctx.close()
        browser.close()
    print("PASS actual Golden Knowledge route samples",count,flush=True)
