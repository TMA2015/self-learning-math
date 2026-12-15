#!/usr/bin/env python3
"""Current Golden Topic: draft boundary, actual practice destinations and Final Submit."""
from pathlib import Path
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright
import re
import json
import xml.etree.ElementTree as ET

BASE="http://127.0.0.1:8765/"
SLUGS=sorted(p.name for p in Path("docs/kien-thuc").iterdir() if p.is_dir() and re.match(r"^\d\d-",p.name))
assert len(SLUGS)==25
PAPERS={1:"tu-kiem-tra",22:"tu-kiem-tra",24:"tu-kiem-tra",25:"tu-kiem-tra",2:"tu-kiem-tra-tu-luan",3:"tu-kiem-tra-tu-luan",21:"tu-kiem-tra-tu-luan",23:"tu-kiem-tra-tu-luan"}

def go(page,route):
    print("GOLDEN CASE",route,flush=True)
    response=page.goto(BASE+route,wait_until="load",timeout=30000)
    assert response and response.ok,route

with sync_playwright() as pw:
    count=0
    display_count=0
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
            sample=SLUGS if engine=="chromium" and width==390 else [SLUGS[i-1] for i in (1,4,8,9,10,12,19,21,25)]
            for slug in sample:
                go(page,"kien-thuc/"+slug+"/")
                boundary=page.evaluate("""()=>{const s=document.querySelector('[data-thcs-cd-golden-start]'),e=document.querySelector('[data-thcs-cd-golden-end]');return {ok:!!s&&!!e&&s.parentElement===e.parentElement&&s.parentElement.matches('article.md-typeset'),start:s?.outerHTML,end:e?.outerHTML}}""")
                assert boundary["ok"],(slug,"invalid rendered article boundary",boundary)
                page.locator("[data-thcs-cd-golden-start][data-r3-ready='1']").wait_for(state="attached",timeout=15000)
                layout=page.locator("[data-topic01-module-layout]")
                assert layout.count()==1,slug
                source=(Path("docs/kien-thuc")/slug/"index.md").read_text(encoding="utf8").split("\n**Ôn lại:**",1)[0]
                groups=re.split(r"(?m)^## \d+\. ",source)[1:]
                modules=layout.locator("[data-topic01-module-tab]")
                assert modules.count()==len(groups),slug
                for i,group in enumerate(groups):
                    modules.nth(i).click()
                    panel=layout.locator(f'[data-topic01-module-panel="{i+1}"]')
                    subs=panel.locator("[data-topic01-subtab]")
                    assert subs.count()==len(re.findall(r"(?m)^### \d+\.\d+\. ",group)),(slug,i)
                    for j in range(subs.count()):
                        subs.nth(j).click()
                        assert page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+2"),(slug,i,j)
                        if slug.startswith("09-") and (i,j)==(2,3):
                            grid=page.locator('.grid[aria-label="So sánh phương pháp thế và cộng đại số"]')
                            assert grid.count()==1 and grid.is_visible(),(slug,"method comparison not visible")
                            assert grid.locator(":scope > .card").count()==2
                            assert [card.locator("ol > li").count() for card in grid.locator(":scope > .card").all()]==[5,5]
                            assert page.locator('img[src$="/09-02-the-va-cong-dai-so.svg"]').count()==0
                            sizes=grid.evaluate("""el=>{
                                const boxes=[...el.children].map(n=>n.getBoundingClientRect());
                                const css=getComputedStyle(el);
                                const root=parseFloat(getComputedStyle(document.documentElement).fontSize);
                                return {width:el.clientWidth,gap:parseFloat(css.columnGap)||0,minimum:16*root,
                                    sameRow:Math.abs(boxes[0].top-boxes[1].top)<2,
                                    fits:[...el.children].every(n=>n.scrollWidth<=n.clientWidth+2),
                                    columns:css.gridTemplateColumns};
                            }""")
                            assert sizes["fits"],(slug,engine,width,sizes)
                            assert sizes["sameRow"]==(sizes["width"]+1>=2*sizes["minimum"]+sizes["gap"]),(slug,engine,width,sizes)
                            if width==390:
                                assert not sizes["sameRow"],(slug,engine,width,sizes)
                            if engine=="chromium" and width==820:
                                import base64
                                print("CD09_METHOD_GRID_SCREENSHOT "+base64.b64encode(grid.screenshot()).decode("ascii"),flush=True)
                            print("PASS actual CĐ09 method grid",engine,width,sizes,flush=True)
                        graph_case={
                            ("09",1,1):("09-04-y-nghia-hinh-hoc-he",3),
                            ("10",1,0):("10-06-he-so-a-b",2),
                            ("10",3,0):("10-08-parabol-y-ax2",2),
                            ("12",1,3):("12-05-delta-va-giao-ox",3),
                        }.get((slug[:2],i,j))
                        if graph_case:
                            stem,n=graph_case
                            graph=page.locator(f'[data-slm-graph-panels="{stem}"]')
                            assert graph.count()==1 and graph.is_visible(),(slug,stem)
                            panels=graph.locator(":scope > div > svg")
                            assert panels.count()==n and page.locator(f'img[src$="/{stem}.svg"]').count()==0
                            source_file=Path("docs/assets/infographics")/slug[:2]/(stem+".svg")
                            root=ET.parse(source_file).getroot()
                            source_w,source_h=float(root.attrib["width"]),float(root.attrib["height"])
                            assert source_w==360 and source_h>0,(slug,stem)
                            href=f"../../assets/infographics/{slug[:2]}/{stem}.svg"
                            last_y=0
                            for panel in panels.all():
                                panel.scroll_into_view_if_needed()
                                x,y,w,h=map(float,panel.get_attribute("viewBox").split())
                                assert x==0 and w==source_w and h>0 and last_y<=y and y+h<=source_h
                                last_y=y+h
                                assert panel.get_attribute("role")=="img" and panel.get_attribute("aria-label")
                                inner=panel.locator("image")
                                assert inner.count()==1 and inner.get_attribute("href")==href
                                assert float(inner.get_attribute("width"))==source_w and float(inner.get_attribute("height"))==source_h
                            # Decode the same external source in the active browser.
                            # WebKit can report constrained intrinsic width for SVG; use
                            # independently parsed SVG dimensions and aspect, not a fixed DOM naturalWidth.
                            assert graph.evaluate("""async (el,expected)=>{
                                const image=new Image();
                                image.src=el.querySelector('image').href.baseVal;
                                await image.decode();
                                return image.naturalWidth>0&&image.naturalHeight>0&&Math.abs(image.naturalWidth/image.naturalHeight-expected)<0.03;
                            }""",source_w/source_h),(slug,stem,"source decode/aspect")
                            metrics=graph.evaluate("""el=>{
                                const items=[...el.children],panels=[...el.querySelectorAll('svg')];
                                const boxes=items.map(n=>n.getBoundingClientRect());
                                const css=getComputedStyle(el),root=parseFloat(getComputedStyle(document.documentElement).fontSize);
                                return {width:el.clientWidth,sameRow:Math.abs(boxes[0].top-boxes[1].top)<2,
                                    gap:parseFloat(css.columnGap)||0,minimum:16*root,columns:css.gridTemplateColumns,
                                    fit:panels.every(n=>{const b=n.getBoundingClientRect(),v=n.viewBox.baseVal;return b.width>0&&b.height>0&&b.width<=n.parentElement.clientWidth+2&&Math.abs(b.width/b.height-v.width/v.height)<0.03&&getComputedStyle(n).overflow==="hidden";})};
                            }""")
                            assert metrics["fit"],(slug,engine,width,stem,metrics)
                            assert metrics["sameRow"]==(metrics["width"]+1>=2*metrics["minimum"]+metrics["gap"]),(slug,engine,width,stem,metrics)
                            if width==390:
                                assert not metrics["sameRow"],(slug,engine,width,stem,metrics)
                            assert page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+2")
                            if engine=="chromium" and width==820:
                                import base64
                                print("THCS_GRAPH_SCREENSHOT "+stem+" "+base64.b64encode(graph.screenshot()).decode("ascii"),flush=True)
                            print("PASS actual THCS graph panels",stem,engine,width,metrics,flush=True)
                        # Check the real display math, not just tab navigation.
                        # Only explicit multiline display blocks in canonical Knowledge.
                        sub_source=re.split(r"(?m)^### \d+\.\d+\. ",group)[j+1].split("\n## Các dạng bài cần nắm vững",1)[0]
                        formulas=[re.sub(r"\s+","",tex) for tex in re.findall(r"(?ms)^[ \t]*\$\$[ \t]*\n(.*?)\n[ \t]*\$\$[ \t]*$",sub_source)]
                        if formulas:
                            panel_id=subs.nth(j).get_attribute("aria-controls")
                            assert panel_id,(slug,i,j,"missing tab target")
                            page.wait_for_function(r"""({id,expected})=>{
                                const panel=document.getElementById(id),doc=window.MathJax?.startup?.document;
                                if(!panel||!doc?.math)return false;
                                const seen=[...doc.math].filter(m=>m.display&&m.typesetRoot&&panel.contains(m.typesetRoot)&&m.typesetRoot.getClientRects().length)
                                  .map(m=>m.math.replace(/\s+/g,""));
                                for(const tex of expected){const at=seen.indexOf(tex);if(at<0)return false;seen.splice(at,1);}
                                return ![...panel.querySelectorAll("mjx-merror")].some(e=>e.getClientRects().length);
                            }""",arg={"id":panel_id,"expected":formulas},timeout=15000)
                            display_count+=len(formulas)
                assert page.locator(".math-topic-exam-link,.math-topic-exam-pending,.math-knowledge-exam-actions").count()==0,slug
                assert page.locator('[id="5-cac-dang-bai-can-nam-vung"]').count()==1,slug
                assert page.locator('[id="6-dang-bai-thi-vao-lop-10"],[id="6-bai-tap-chuyen-tiep-len-toan-10"]').count()==1,slug
                count+=1
            if width==390:
                for n,grade,chapters,section in ((2,7,("i","ii"),"[data-slm-cd02-grade7]"),(19,9,("v","ix"),"[data-slm-cd19-grade9]")):
                    route="kien-thuc/"+SLUGS[n-1]+"/tu-kiem-tra/"
                    for chapter in chapters:
                        go(page,route)
                        target=f"hoc-theo-lop/lop-{grade}/chuong-{chapter}/tu-kiem-tra-chuong/"
                        link=page.locator(section+" a").filter(has_text=re.compile(".+"))
                        assert link.count()==2,(n,"separate chapter check links")
                        match=page.locator(section+f' a[href$="/{target}"]')
                        assert match.count()==1,(n,target)
                        match.click()
                        page.locator("[data-slm-r3-end-question]").wait_for(state="visible",timeout=15000)
                        assert urlparse(page.url).path.endswith("/"+target),(n,target,page.url)
                        assert page.locator("[data-floating-ai]").count()==0,(n,target,"protected self-check")
            # Use direct remediation destinations from the canonical reference,
            # not clicks on a reference section which must never render.
            for n,skill in ((4,"tham-so-da-thuc"),(10,"tham-so-duong-thang-qua-diem"),(11,"tim-x-sau-rut-gon-can"),(12,"viete-tim-tham-so"),(21,"du-doan-tu-mau"),(24,"tom-tat-de-nhieu-rang-buoc")):
                if width==820 and n not in (10,12): continue
                slug=SLUGS[n-1]
                version={4:"v6",21:"v2"}.get(n,"v1")
                bank=Path("docs/assets/data/practice")
                manifest=json.loads((bank/(slug+"-"+version+".manifest.json")).read_text())
                items=[q for chunk in manifest["sources"] for q in json.loads((bank/chunk).read_text())["questions"] if skill in (q["tags"]["skill"] if isinstance(q["tags"]["skill"],list) else [q["tags"]["skill"]])]
                expected={q["id"]:q for q in items}
                assert expected and all(not q.get("response_type") for q in items),(slug,skill,"MCQ focus sample")
                go(page,"kien-thuc/"+slug+"/bai-tap/?mode=remediation&focus="+skill)
                root=page.locator("[data-practice-bank-v2]")
                root.locator(".practice-option").first.wait_for(state="visible",timeout=15000)
                ids=(root.get_attribute("data-session-question-ids") or "").split(",")
                # Remediation chooses up to six unique questions, with priority
                # and variation based on learner history; not the entire pool.
                assert len(ids)==len(set(ids))==min(6,len(expected)) and set(ids)<=set(expected),(slug,skill,ids)
                key=expected[ids[0]]["answer"]
                before=json.loads(page.evaluate("localStorage.getItem('toan-thcs-practice-v1')") or "{}").get("questions",{}).get(ids[0],{})
                root.locator(f'.practice-option[data-original-index="{key}"]').click()
                root.locator(".practice-feedback.is-correct").wait_for(state="visible")
                after=json.loads(page.evaluate("localStorage.getItem('toan-thcs-practice-v1')") or "{}").get("questions",{}).get(ids[0],{})
                assert after.get("attempted",0)==before.get("attempted",0)+1 and after.get("correct",0)==before.get("correct",0)+1,(slug,skill,ids[0],"exact write")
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
    assert display_count>=29,("Missing explicit display math cases",display_count)
    print("PASS actual canonical THCS display math cases",display_count,flush=True)
