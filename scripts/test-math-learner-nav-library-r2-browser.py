#!/usr/bin/env python3
"""R2 smoke on desktop/mobile: navigation, separate library pages, legacy URL compatibility."""
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

CHROME=shutil.which("google-chrome") or shutil.which("chromium")
assert CHROME, "Chrome/Chromium required"
BASE="http://127.0.0.1:8765/"
# Entry-only mode: real built routes, no unrelated Written/legacy replay.
# The default suite below remains unchanged for broader navigation changes.
import sys

if "--thcs-guides" in sys.argv:
    from urllib.parse import urljoin
    guides = {
        "roadmap/": "ban-o-hoc-tap-toan-thcs chon-cach-hoc luyen-tap-va-tu-kiem-tra xem-tien-o-va-nho-tro-giup",
        "huong-dan/lo-trinh-tu-hoc/": "lo-trinh-tu-hoc-toan-thcs muc-tieu nguyen-tac-hoc-moi-chuyen-e quy-tac-chuyen-sang-chuyen-e-moi",
        "huong-dan/phuong-phap-tu-hoc-va-danh-gia/": "hoc-toan-hieu-ban-chat-luyen-tung-buoc-va-van-dung hai-loai-hinh-minh-hoa nam-buoc-i-tu-bai-ngan-en-bai-tong-hop bai-mo-neo-va-ai-tutor lam-e-tu-luan",
        "ai/": "ai-tutor tren-trang-kien-thuc khi-luyen-tap khi-tu-kiem-tra cach-hoi-hieu-qua",
        "huong-dan/nguyen-tac-hoc-moi-chuyen-de/": "nguyen-tac-hoc-moi-chuyen-e 1-nhin-tong-quan-truoc-khi-hoc 2-nam-kien-thuc-cot-loi 3-hoc-qua-vi-du-mau 4-luyen-bai-tu-co-ban-en-van-dung 5-ghi-lai-loi-sai 6-tu-giai-thich-lai-bang-loi-cua-minh 7-ket-noi-voi-roadmap checklist-truoc-khi-coi-la-a-hoc-xong",
        "huong-dan/quy-tac-chuyen-chuyen-de/": "quy-tac-chuyen-sang-chuyen-e-moi khi-nao-co-the-chuyen-sang-chuyen-e-moi quy-tac-80 khi-nao-chua-nen-chuyen-tiep neu-chua-at-thi-lam-gi hoc-tiep-nhung-van-phai-on-lai checklist-truoc-khi-chuyen-tiep",
    }
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=CHROME,headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
        for width in (390,820,1440):
            ctx=browser.new_context(viewport={"width":width,"height":900},service_workers="block")
            ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
            page=ctx.new_page()
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            checked=set()
            for route,fragments in guides.items():
                result=page.goto(BASE+route,wait_until="domcontentloaded")
                assert result and result.ok, route
                article=page.locator('article[data-slm-r3-support="guide"]')
                assert article.count()==1 and article.locator("h1").count()==1, route
                for anchor in fragments.split():
                    assert article.locator(f'[id="{anchor}"]').count()==1,(route,anchor)
                for scheme in ("default","slate"):
                    page.evaluate("(scheme)=>document.body.dataset.mdColorScheme=scheme",scheme)
                    assert article.locator("h1").evaluate("el=>getComputedStyle(el).fontSize")==("24px" if width<=760 else "27px"),route
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2"),(route,width,scheme)
                    if route=="roadmap/":
                        cards=article.locator(".math-library-entry-grid a")
                        assert cards.count()==2
                        box=[c.bounding_box() for c in cards.all()]
                        assert all(box) and all(b["height"]>=44 for b in box)
                        assert (box[1]["y"]>box[0]["y"]) if width<=760 else (abs(box[1]["y"]-box[0]["y"])<=2 and box[1]["x"]>box[0]["x"])
                copy=article.inner_text()
                assert "Quy tắc 80%" not in copy and "Hè lớp 8:" not in copy
                assert article.locator("details>summary").count()==0, "No unnecessary disclosure or icon"
                for href in article.locator("a[href]").evaluate_all("nodes=>nodes.map(n=>n.getAttribute('href'))"):
                    if href.startswith("#"):continue
                    target=urljoin(result.url,href)
                    assert target.startswith(BASE),(route,target)
                    if target not in checked:
                        reply=ctx.request.get(target)
                        assert reply.ok,(route,target,reply.status)
                        checked.add(target)
            page.goto(BASE+"roadmap/",wait_until="domcontentloaded")
            article=page.locator('article[data-slm-r3-support="guide"]')
            sgk=article.get_by_role("link",name="Học theo SGK KNTT",exact=False)
            sgk.focus()
            assert sgk.evaluate("el=>el.matches(':focus-visible')")
            sgk.press("Enter")
            page.wait_for_url(BASE+"hoc-theo-lop/")
            page.go_back(wait_until="domcontentloaded")
            article.get_by_role("link",name="Học theo Chuyên đề",exact=False).click()
            page.wait_for_url(BASE+"kien-thuc/")
            page.goto(BASE+"huong-dan/lo-trinh-tu-hoc/",wait_until="domcontentloaded")
            article.get_by_role("link",name="Xem cách tự học một chuyên đề",exact=True).click()
            page.wait_for_url(BASE+"huong-dan/nguyen-tac-hoc-moi-chuyen-de/")
            article.get_by_role("link",name="Quay lại Lộ trình tự học",exact=True).click()
            page.wait_for_url(BASE+"huong-dan/lo-trinh-tu-hoc/")
            article.get_by_role("link",name="Xem cách tự quyết định học tiếp hay ôn lại",exact=True).click()
            page.wait_for_url(BASE+"huong-dan/quy-tac-chuyen-chuyen-de/")
            page.goto(BASE+"tien-do-hoc-tap/",wait_until="domcontentloaded")
            assert page.locator('article[data-slm-r3-support="progress"]').count()==1
            assert page.locator('article[data-slm-r3-support="guide"]').count()==0
            assert not errors,(width,errors)
            print("PASS six THCS guides, all historical fragments and internal destinations, keyboard entry and no overflow",width,flush=True)
            ctx.close()
        browser.close()
    sys.exit(0)

if "--thcs-journey" in sys.argv:
    import json
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=CHROME,headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
        for width,height in [(1365,900),(390,844)]:
            for scheme in ("default","slate"):
                ctx=browser.new_context(viewport={"width":width,"height":height})
                page=ctx.new_page()
                errors=[]
                page.on("pageerror",lambda err:errors.append(str(err)))
                page.goto(BASE+"tien-do-hoc-tap/",wait_until="domcontentloaded")
                root=page.locator('[data-thcs-journey-read][data-journey-ready="true"]')
                root.wait_for()
                index=page.evaluate('JSON.parse(document.getElementById("slm-thcs-progress-index").textContent)')
                assert len(index["chapters"])==39 and sum(len(c["lessons"]) for c in index["chapters"])==151
                assert all(set(q)=={"id","version","skills"} for c in index["chapters"] for l in c["lessons"] for q in l["items"])
                assert root.locator('[data-thcs-journey="sgk"] [data-progress-metric="units"] strong').inner_text()=="0/151"
                c=index["chapters"][0];l=c["lessons"][0];q=l["items"][0]
                prefix=f'thpt-sgk-g{c["grade"]}-{c["chapter"].lower()}-'
                receipt=lambda version,correct: {"submitted_at":"2026-12-08T00:00:00Z","items":[{"id":q["id"],"version":version,"correct":correct}]}
                data={"questions":{q["id"]:{"attempted":5,"correct":3}},"tags":{},"thpt_submission_receipts":{prefix+"one":receipt(q["version"],True),prefix+"two":receipt(q["version"],False),prefix+"old":receipt("older-version",True),"thpt-cd01-foreign":receipt(q["version"],True),"thpt-sgk-g10-chi-foreign":receipt(q["version"],True)}}
                details=page.evaluate('JSON.parse(document.getElementById("slm-thcs-progress-details").textContent)')
                topic=next(t for t in details["topics"] if t["slug"].startswith("02-"))
                assert details["schema"]=="slm-thcs-progress-details-v1" and len(details["topics"])==25 and len(details["self_checks"])==39
                event={"question_id":q["id"],"correct":False,"at":"2026-12-17T00:00:00Z","part":"practice"}
                data["thcs_topic_progress"]={topic["slug"]:{"attempted":1,"correct":0,"recent":[event],"latest_wrong":event}}
                raw=json.dumps(data,ensure_ascii=False,separators=(",",":"))
                page.evaluate("(raw)=>{localStorage.setItem('toan-thcs-practice-v1',raw);document.body.dataset.mdColorScheme='"+scheme+"';document.dispatchEvent(new Event('math-progress-restored'));}",raw)
                assert root.locator('[data-thcs-journey="sgk"] [data-progress-metric="units"] strong').inner_text()=="1/151"
                assert root.locator('[data-thcs-journey="sgk"] [data-progress-metric="ratio"] strong').inner_text()=="1/2"
                assert root.locator('[data-thcs-journey="sgk"] [data-progress-metric="accuracy"] strong').inner_text()=="50%"
                root.get_by_text("Số liệu chung đã lưu",exact=True).click()
                assert root.get_by_text("1 lượt SGK thuộc phiên bản chưa đối chiếu.",exact=True).is_visible()
                assert root.locator('[data-thcs-journey="topic"] [data-progress-metric="ratio"] strong').inner_text()=="0/1"
                assert root.locator('[data-thcs-journey="topic"] a').first.get_attribute("href")==topic["route"]+"bai-tap/"
                assert root.get_by_text("Hai nhánh: 1/3 lượt đúng",exact=False).is_visible()
                assert root.locator('[data-thcs-journey="sgk"] a').first.get_attribute("href")==l["route"]
                assert page.evaluate("localStorage.getItem('toan-thcs-practice-v1')")==raw
                assert page.locator("[data-math-progress-backup]").count()==1
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2")
                page.goto(BASE+"ban-do-ky-nang/",wait_until="domcontentloaded")
                root=page.locator('[data-thcs-journey-read][data-journey-ready="true"]')
                root.wait_for()
                page.locator('[data-skill-map-v2-controlled][data-skill-map-ready="true"]').wait_for(timeout=30000)
                assert root.locator('[data-thcs-journey="sgk"]').count()==1 and root.locator('[data-thcs-journey="topic"]').count()==1
                root.locator("summary",has_text="Lớp 6").first.click()
                root.locator("summary",has_text="Chương I ·").first.click()
                assert root.get_by_text("1/2 lượt đúng",exact=True).first.is_visible()
                assert page.evaluate("localStorage.getItem('toan-thcs-practice-v1')")==raw
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2")
                assert not errors,(width,scheme,errors)
                print("PASS THCS journey readback, 151 lessons, exact receipt scope/version, legacy and backup unchanged",width,scheme,flush=True)
                ctx.close()
        ctx=browser.new_context(viewport={"width":390,"height":844},service_workers="block")
        ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
        page=ctx.new_page()
        key="toan-thcs-practice-v1"
        def read():
            return page.evaluate("(key)=>JSON.parse(localStorage.getItem(key)||'{}')",key)
        page.goto(BASE+"kien-thuc/02-so-va-phep-tinh/",wait_until="domcontentloaded")
        micro=page.locator('[data-thcs-cd-application="NUM02MICRO_001"] [data-slm-public-formative]')
        micro.wait_for()
        micro.locator("[data-slm-answer-layout] > label").first.click()
        assert not read().get("thcs_topic_progress"),"Choosing an answer is not submission"
        micro.locator(".thpt-r4-formative-submit").click()
        row=read()["thcs_topic_progress"]["02-so-va-phep-tinh"]
        assert row["attempted"]==1 and row["recent"][0]["question_id"]=="NUM02MICRO_001"
        assert row["recent"][0]["at"] and row["recent"][0]["part"]=="knowledge"

        page.goto(BASE+"hoc-theo-lop/lop-6/chuong-i/bai-1/",wait_until="domcontentloaded")
        page.locator("[data-sgk-first-try][data-slm-public-formative]").first.wait_for(state="attached")
        card=page.locator("[data-sgk-first-try][data-slm-public-formative]:visible").first
        tabs=page.locator(".tabbed-set > .tabbed-labels > label:visible")
        for i in range(tabs.count()):
            if card.count():break
            tabs.nth(i).click()
        card.wait_for()
        card.locator("[data-slm-answer-layout] > label").first.click()
        assert not read().get("thpt_submission_receipts")
        card.locator(".thpt-r4-formative-submit").click()
        page.wait_for_function("(key)=>Object.keys(JSON.parse(localStorage.getItem(key)||'{}').thpt_submission_receipts||{}).length===1",arg=key)
        after=read()
        assert list(after["thpt_submission_receipts"].values())[0]["activity"]=="practice"
        assert after["thcs_topic_progress"]["02-so-va-phep-tinh"]==row

        page.goto(BASE+"tien-do-hoc-tap/",wait_until="domcontentloaded")
        progress=page.locator('[data-thcs-journey-read][data-journey-ready="true"]')
        progress.wait_for()
        assert [text.split("/")[-1] for text in progress.locator('[data-progress-metric="ratio"] strong').all_inner_texts()]==["1","1"]
        assert read()==after
        print("PASS actual SGK and Chuyên đề answer, submit, separate journey storage and no-write dashboard",flush=True)
        ctx.close()
        browser.close()
    sys.exit(0)

if "--sgk-g6" in sys.argv:
    import json
    import os
    import re
    from pathlib import Path
    chapters=json.load(open(os.environ["SLM_THCS_G6_PROJECTION"],encoding="utf-8"))
    def canonical_math_tab(grade, chapter, lesson):
        # Choose a tab containing authored TeX in Markdown, not a fixed
        # discovery tab (geometry may use plain text there).
        path=Path("prototypes/thcs/content-drafts")/f"THCS_G{grade}_{chapter}_B{lesson:02d}_CANONICAL.md"
        sections=re.split(r'^=== "[^"]+"\s*$',path.read_text(encoding="utf-8"),flags=re.M)[1:]
        assert len(sections)==4, (grade,chapter,lesson,"source tabs")
        for i,section in enumerate(sections):
            if any(re.search(r"\\(?:\(|\[)",line) for line in section.splitlines() if not line.lstrip().startswith("<")):
                return i
        raise AssertionError((grade,chapter,lesson,"representative source must contain Markdown TeX"))
    for profile,payloads in chapters.items():
        grade=payloads["luyen-tap"]["grade"]
        chapter=payloads["luyen-tap"]["chapter"]
        roman=chapter[2:].lower()
        root_url=BASE+f"hoc-theo-lop/lop-{grade}/chuong-{roman}/"
        number="i ii iii iv v vi vii viii ix x".split().index(roman)+1
        lessons=sorted(int(k[4:]) for k in payloads if k.startswith("bai-"))
        count_written=len(payloads["tu-luan"]["items"])
        count_end=len(payloads["tu-kiem-tra-chuong"]["items"])
        count_groups=len(payloads["luyen-tap"]["placements"])
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=CHROME,headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
            for width,height in [(390,844),(820,1180),(1440,960)]:
                for scheme in ("default","slate"):
                    ctx=browser.new_context(viewport={"width":width,"height":height})
                    # No real account, Firebase, Gemini or other external services.
                    ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) or r.request.url.startswith("https://cdn.jsdelivr.net/npm/mathjax@") else r.abort())
                    page=ctx.new_page()
                    errors=[]
                    page.on("pageerror",lambda e:errors.append(str(e)))
                    def go(part):
                        response=page.goto(root_url+part+"/",wait_until="domcontentloaded")
                        assert response and response.ok,part
                        page.locator("[data-sgk-bank-ready='1']").wait_for(timeout=20000)
                        actual=page.locator("#slm-sgk-public-bank").evaluate("(el)=>JSON.parse(el.textContent)")
                        assert actual==payloads[part],part+" source fidelity"
                        page.locator("body").evaluate("(el,scheme)=>el.setAttribute('data-md-color-scheme',scheme)",scheme)
                    def fit():
                        page.wait_for_function("document.documentElement.scrollWidth<=innerWidth+2")
                    def raw():
                        return page.evaluate("localStorage.getItem('toan-thcs-practice-v1')")
                    def receipts():
                        return len(json.loads(raw() or "{}").get("thpt_submission_receipts",{}))
                    page.goto(BASE+f"hoc-theo-lop/?lop={grade}",wait_until="domcontentloaded")
                    page.locator(f"a[data-class-sgk-chapter]#lop-{grade}-chuong-{number}").click()
                    page.wait_for_url(f"**/hoc-theo-lop/lop-{grade}/chuong-{roman}/")
                    assert page.locator(".md-content__inner a.thpt-r4-tile").count()==len(lessons)
                    lesson_numbers=lessons if width==390 and scheme=="default" else ((3,7) if grade==6 and roman=="i" else (9,12) if grade==6 and roman=="ii" else (35,37) if grade==6 and roman=="viii" else (lessons[0],lessons[-1]))
                    for n in lesson_numbers:
                        go("bai-"+str(n))
                        root=page.locator("article[data-sgk-golden-first-paint='true']")
                        labels=root.locator(".tabbed-set > .tabbed-labels > label")
                        assert labels.all_text_contents()==["Khám phá kiến thức","Kiến thức SGK","Ví dụ","Lỗi thường gặp"]
                        assert root.locator("[data-sgk-lesson-nav] a, [data-sgk-lesson-nav] span[aria-disabled='true']").count()==4
                        for i in range(4):
                            labels.nth(i).click()
                            assert root.locator(".tabbed-block:visible").count()==1
                            fit()
                        labels.first.click()
                        card=root.locator("[data-sgk-first-try]")
                        assert card.count()==1
                        if grade==6 and n==3:
                            assert root.locator('svg[aria-label^="Tia số"]').count()==1
                        if grade==6 and n==35:
                            assert root.locator("svg[role=img]").count()>=2
                        if n==lessons[0] and width==390 and scheme=="default":
                            before=receipts()
                            q=next(iter(payloads["bai-"+str(n)]["items"].values()))
                            for key in q["interaction"]["correct_option_ids"]:
                                card.locator(f'input[value="{key}"]').check()
                            card.get_by_role("button",name="Nộp",exact=True).click()
                            card.get_by_text("Đúng!",exact=True).wait_for()
                            assert receipts()==before+1
                        if n==lessons[-1]:
                            math_tab=canonical_math_tab(grade,chapter,n)
                            labels.nth(math_tab).click()
                            root.locator(".tabbed-block:visible mjx-container").first.wait_for(state="visible",timeout=25000)
                            fit()
                            labels.first.click()
                    go("luyen-tap")
                    hub=page.locator("[data-thpt-practice-hub]")
                    buttons=hub.locator("[data-thpt-open-quiz]")
                    assert buttons.count()==count_groups
                    assert page.locator("dialog[data-sgk-bank-dialog]").count()==1
                    assert page.locator("dialog[data-thpt-quiz-modal]").count()==0
                    for b in (range(count_groups) if width==390 and scheme=="default" else (0,count_groups-1)):
                        trigger=buttons.nth(b);trigger.click()
                        dialog=page.locator("dialog[data-sgk-bank-dialog]")
                        dialog.wait_for(state="visible")
                        assert dialog.locator(".thpt-r4-modal-question-nav button").count()>0
                        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+2")
                        qid=dialog.locator("[data-thpt-canonical-item]").get_attribute("data-thpt-canonical-item")
                        q=payloads["luyen-tap"]["items"][qid]
                        before=receipts()
                        if q["interaction"]["type"]=="NUMERIC_INPUT":
                            dialog.locator('input[inputmode="decimal"]').fill(q["answer_key"])
                        else:
                            for key in q["interaction"]["correct_option_ids"]:
                                dialog.locator(f'input[value="{key}"]').check()
                        dialog.get_by_role("button",name="Nộp",exact=True).click()
                        dialog.get_by_text("Đúng!",exact=True).wait_for()
                        assert receipts()==before+1
                        dialog.get_by_role("button",name="Đóng bài luyện tập").click()
                        dialog.wait_for(state="hidden")
                        assert trigger.evaluate("(el)=>document.activeElement===el")
                    if grade==6 and roman=="i" and width==390 and scheme=="default":
                        page.goto(root_url+"luyen-tap/?item=NUM02-RICH-W1-01-V1",wait_until="domcontentloaded")
                        dialog=page.locator("dialog[data-sgk-bank-dialog]")
                        dialog.wait_for(state="visible")
                        before=receipts()
                        inp=dialog.locator('input[inputmode="decimal"]')
                        inp.fill("18x")
                        dialog.get_by_role("button",name="Nộp",exact=True).click()
                        assert receipts()==before
                        inp.fill("18")
                        dialog.get_by_role("button",name="Nộp",exact=True).click()
                        dialog.get_by_text("Đúng!",exact=True).wait_for()
                        assert receipts()==before+1
                    go("tu-luan")
                    written=page.locator("[data-thpt-written-canonical]")
                    assert written.count()==count_written
                    before=raw()
                    for i in range(count_written):
                        written.nth(i).locator('details[data-cd01-disclosure="solution"] summary').click()
                        written.nth(i).locator('[data-cd01-written-section="rubric"]').wait_for(state="visible")
                    assert raw()==before
                    go("tu-kiem-tra-chuong")
                    end=page.locator('[data-sgk-bank-active="selfcheck"]')
                    assert end.locator(".g10sc-jump-button").count()==count_end
                    assert page.locator("[data-floating-ai]").count()==0
                    before=raw()
                    end.get_by_role("button",name="Nộp bài",exact=True).click()
                    assert raw()==before
                    assert end.locator("[data-cd01-bank-review]").count()==0
                    rows=payloads["tu-kiem-tra-chuong"]["placements"][f"SGK:G{grade}:{chapter}:SELF_CHECK"]
                    for i,row in enumerate(rows):
                        end.locator(".g10sc-jump-button").nth(i).click()
                        q=payloads["tu-kiem-tra-chuong"]["items"][row["item_id"]]
                        for key in q["interaction"]["correct_option_ids"]:
                            end.locator(f'input[value="{key}"]').check()
                        assert end.locator("[data-cd01-bank-review],details[data-cd01-disclosure]").count()==0
                    assert raw()==before
                    count=receipts()
                    end.get_by_role("button",name="Nộp bài",exact=True).click()
                    end.get_by_text(f"Kết quả: {count_end}/{count_end} câu đúng (100%).",exact=True).wait_for()
                    assert receipts()==count+1
                    assert page.locator("[data-floating-ai]").count()==0
                    assert end.locator("[data-cd01-bank-review]").count()==1
                    fit()
                    assert not errors,(width,scheme,errors)
                    print("PASS THCS G"+str(grade),chapter,"Golden source routes, 4 tabs, practice, Written, END",width,scheme,flush=True)
                    ctx.close()
            browser.close()
    sys.exit(0)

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
                                page.goto(BASE+"hoc-theo-lop/?lop="+str(grade),wait_until="domcontentloaded")
                                link=page.locator("a[data-class-sgk-chapter]#lop-"+str(grade)+"-chuong-"+str(chapter))
                                href=link.evaluate("(a)=>a.href")
                                link.click()
                                page.wait_for_url(href)
                                assert page.locator(".md-content__inner a.thpt-r4-tile").count()>0
                                assert page.locator("nav.thpt-r4-lesson-tabs a",has_text="Tổng quan lớp").count()==1
                                page.go_back()
                                page.wait_for_function("(g)=>Array.from(document.querySelectorAll('[data-grade-select]')).some(b=>b.dataset.gradeSelect===g&&b.getAttribute('aria-pressed')==='true')",arg=str(grade))
                        print("PASS 39 direct SGK chapter destinations and browser back navigation",flush=True)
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
        assert page.locator(".math-library-entry").count()==3
        assert page.locator('a.math-library-entry[href="../ban-do-ky-nang/"]').count()==1
        assert page.locator("[data-written-exercise-library]").count()==0
        assert page.locator('a.math-library-entry[href="tu-luan/"]').count()==1
        assert page.locator('a.math-library-entry[href="bai-mau-tieu-bieu/"]').count()==1
        page.locator('a.math-library-entry[href="tu-luan/"]').first.click()
        page.wait_for_url("**/luyen-tap/tu-luan/")
        catalog=page.locator("[data-slm-library-catalog]")
        catalog.wait_for(timeout=18000)
        projection=page.locator("#slm-r3-library-projection").evaluate("n=>JSON.parse(n.textContent)")
        groups=projection["groups"]
        items={q["id"]:q for g in groups for q in g["items"]}
        r2=len(json.loads(Path("scripts/thcs-written-r2-approved.json").read_text())["entries"])
        assert len(items)==294+r2 and sum(q["origin"]=="legacy" for q in items.values())==87+r2
        assert len([g for g in groups if g["kind"].startswith("SGK")])==39
        for id in ("wx08-eqi-003","wx09-sys-009","wx10-fun-003","wx11-rad-004","wx12-qua-003","wx05-ent-001","wx06-ch-001"):
            assert items[id.upper()]["origin"]=="legacy", "missing canonical item "+id
        assert page.locator("[data-written-exercise-library],[data-model-examples-library]").count()==0
        page.goto(BASE+"luyen-tap/?topic=CT02",wait_until="domcontentloaded")
        page.wait_for_url("**/luyen-tap/tu-luan/?topic=CT02",timeout=18000)
        catalog.wait_for(timeout=18000)
        assert catalog.locator('[data-slm-library-topic-rail] button[data-value="02"]').get_attribute("aria-pressed")=="true"
        page.goto(BASE+"luyen-tap/?kind=anchor#wx09-sys-003",wait_until="domcontentloaded")
        page.wait_for_url("**/luyen-tap/bai-mau-tieu-bieu/**",timeout=18000)
        section=page.locator('dialog[data-slm-lower-item-modal="WX09-SYS-003"][open]')
        section.locator(".written-exercise-card#wx09-sys-003").wait_for(state="visible",timeout=18000)
        assert page.locator("[data-slm-lower-topic-models],[data-written-exercise-library],[data-model-examples-library]").count()==0
        assert page.evaluate("localStorage.getItem('library-r2-qa-sentinel')")=="untouched"
        page.goto(BASE+"roadmap/",wait_until="domcontentloaded")
        assert page.get_by_role("heading",name="Bản đồ học tập Toán THCS").count()==1
        assert page.locator('.math-library-entry[href="../hoc-theo-lop/"]').count()==1
        assert page.locator('.math-library-entry[href="../kien-thuc/"]').count()==1
        page.goto(BASE+"huong-dan/",wait_until="domcontentloaded")
        page.wait_for_url("**/roadmap/",timeout=10000)
        assert page.get_by_role("heading",name="Bản đồ học tập Toán THCS").count()==1
        assert not errors,(width,errors)
        print("PASS unified learner navigation/library",width,"px,",294+r2,"canonical items,",87+r2,"WX and legacy redirects")
        ctx.close()
    browser.close()
