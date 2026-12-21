"""Exact source/build/learner checks for the R1.1 batch in the existing release QA."""
from __future__ import annotations

import hashlib
import importlib.util
import os
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("lab", ROOT / "hooks/math_lab_full_page.py")
lab = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lab)
models = lab._thcs_models()
site = ROOT / "site"
prefix = "/thpt-preview/math-lab/"


def source():
    deny = re.compile(r"\b(?:localStorage|sessionStorage|indexedDB|cookie|postMessage|fetch|eval|XMLHttpRequest|WebSocket|sendBeacon|serviceWorker)\b|\bwindow\.(?:parent|top)\b|\bnew\s+Function\b|<iframe|<script[^>]*\bsrc\s*=|\b(?:href|src)\s*=\s*['\"]https?://", re.I)
    for m in models.values():
        raw = lab._thcs_asset(m)
        assert not deny.search(raw), (m["id"], deny.search(raw))
        scripts = re.findall(r"<script>([\s\S]*?)</script>", raw)
        assert scripts and "<main" in raw, m["id"]
        for script in scripts:
            subprocess.run(["node", "--check", "-"], input=script, text=True, check=True)
    print("PASS Math Lab THCS source: 36 exact R1.1 hashes, scripts valid and standalone", flush=True)


def build():
    catalog = (site / prefix.strip("/") / "index.html").read_text()
    asset = "assets/javascripts/math-lab-library-v1.js"
    version = hashlib.sha256((site / asset).read_bytes()).hexdigest()[:16]
    assert catalog.count(asset + "?v=" + version + '"') == 1
    card = r'<a class="ml-card" data-ml-card [^>]*href="models/([^"]+)/"'
    view = re.findall(card, catalog)
    assert len(view) == 61 and set(models) <= set(view)
    assert len(view) == len(set(view))
    # Only the catalog framing is revised: each existing THPT card (its label,
    # description, order and destination) remains byte-for-byte unchanged.
    old = subprocess.check_output(["git", "rev-parse", "origin/gh-pages"], text=True, cwd=ROOT).strip()
    before = subprocess.check_output(["git", "show", f"{old}:{prefix.lstrip('/')}index.html"], cwd=ROOT, text=True)
    legacy_card = re.compile(r'<a class="ml-card" data-ml-card data-group="[^"]+"[^>]*>[\s\S]*?</a>')
    assert len(legacy_card.findall(before)) == 25
    assert legacy_card.findall(catalog) == legacy_card.findall(before)
    prior_rows = subprocess.check_output(["git", "ls-tree", "-r", old, "--", prefix.lstrip("/") + "models/"], cwd=ROOT, text=True).splitlines()
    prior = {line.split("\t")[1]: line.split()[2] for line in prior_rows}
    for slug in set(view) - set(models):
        f = f"{prefix.lstrip('/')}models/{slug}/index.html"
        assert lab._source_sha((site / f).read_bytes()) == prior.get(f), ("Existing THPT model viewer changed", slug)
    expected = {}
    for slug, m in models.items():
        f = site / prefix.strip("/") / "models" / slug / "index.html"
        original = lab._thcs_asset(m)
        rendered = f.read_text()
        assert rendered == lab._thcs_view(slug)
        assert (site / "assets/math-lab/models/thcs" / (m["id"] + ".html")).read_bytes() == original.encode()
        for expression in [r"<script>[\s\S]*?</script>", r"<style>[\s\S]*?</style>", r"<main[\s\S]*?</main>"]:
            original_parts = re.findall(expression, original)
            assert len(original_parts) >= 1 and all(rendered.count(p) == 1 for p in original_parts), (slug, expression)
        for lesson in m["lessons"]:
            route = lesson["route"]
            html = (site / route / "index.html").read_text()
            code = lab._lesson_code(route)
            target = f"{prefix}models/{slug}/?bai={code}"
            matches = re.findall(r'<a href="([^"]+)" data-thcs-math-lab="([^"]+)">', html)
            assert [(urljoin("/" + route, a), b) for a, b in matches].count((target, m["id"])) == 1, (slug, route)
            reverse = re.findall(rf'<a href="([^"]+)" data-ml-lesson="{code}">', rendered)
            assert [urljoin(f"{prefix}models/{slug}/", href) for href in reverse] == ["/" + route]
            expected.setdefault(route, set()).add(m["id"])
    for lesson in (site / "hoc-theo-lop").glob("lop-*/chuong-*/*/index.html"):
        actual = set(re.findall(r'data-thcs-math-lab="([^"]+)"', lesson.read_text()))
        route = str(lesson.parent.relative_to(site)) + "/"
        assert actual == expected.get(route, set()), (route, actual)
    print(f"PASS Math Lab artifact: 36 THCS + 25 byte-identical THPT viewers, {len(expected)} exact SGK entries, signed sources and all original model scripts/styles/main markup intact", flush=True)


def browser(engine):
    from playwright.sync_api import sync_playwright
    base = os.environ.get("SLM_MATH_LAB_BASE", "http://127.0.0.1:8765")
    errors = []
    widths = (390, 820, 1440)
    with sync_playwright() as pw:
        host = getattr(pw, engine).launch()
        for width in widths:
            ctx = host.new_context(viewport={"width": width, "height": 900}, has_touch=width < 1000, reduced_motion="reduce")
            # Math Lab models are offline by contract. Do not make the lab
            # gate hinge on unrelated CDN fonts or MathJax on the MkDocs shell.
            # Attempted model subrequests are still counted and rejected below.
            ctx.route(re.compile(r"^https?://"), lambda route:
                route.continue_() if route.request.url.startswith(base + "/") else route.abort())
            ctx.add_init_script("""window.__mlWrites = [];
            for (const k of ["setItem", "removeItem", "clear"]) {
              const orig = Storage.prototype[k];
              Storage.prototype[k] = function(...args) {
                window.__mlWrites.push([k, args[0]]);
                return orig.apply(this, args);
              };
            }""")
            flow = ctx.new_page() if width == 820 else None
            page = ctx.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            model_requests = []
            page.on("request", lambda request: model_requests.append(request.url) if "/models/thcs-" in page.url and request.resource_type != "document" else None)
            page.set_default_timeout(2500)
            def go(route):
                response = page.goto(base + route, wait_until="domcontentloaded", timeout=15000)
                assert response and response.ok, route
            go(prefix + "?cap=thcs")
            count = page.locator("[data-ml-count]")
            assert count.inner_text() == "36 / 36 mô hình"
            page.locator('[data-ml-level-filter="thpt"]').click()
            assert count.inner_text() == "25 / 25 mô hình"
            page.locator('[data-ml-level-filter="thcs"]').click()
            page.locator('[data-ml-mode="grade"]').click()
            find = page.locator("[data-ml-search]")
            find.fill("Thalès")
            assert count.inner_text() == "1 / 36 mô hình"
            find.fill("")
            assert count.inner_text() == "36 / 36 mô hình"
            for slug, m in models.items():
                related = m["lessons"]
                lesson = related[(widths.index(width)) % len(related)]
                route = "/" + lesson["route"]
                lesson_link = f'[data-thcs-math-lab="{m["id"]}"]'
                model_url = f"{prefix}models/{slug}/?bai={lab._lesson_code(lesson['route'])}"
                model_requests.clear()
                go(model_url)
                try:
                    assert page.locator("#ml-restored-top").get_attribute("data-math-lab-model") == m["id"]
                    assert page.locator("h1").inner_text().strip() == m["title"]
                    returns = page.locator("[data-ml-origin]").all()
                    assert len(returns) == 2
                    assert all(urlsplit(a.evaluate("(a) => a.href")).path == route for a in returns)
                    assert page.locator("[data-ml-lesson]").count() == len(related)
                    actual = page.locator("main svg, main canvas, main #grid").count()
                    assert actual > 0
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), ("Horizontal page overflow", page.evaluate("[document.documentElement.scrollWidth, innerWidth]"))
                    controls = page.locator("main button, main input, main select, main summary")
                    assert controls.count() > 0
                    summaries = page.locator("main details > summary")
                    assert summaries.count() > 0
                    compare = summaries.filter(has_text=re.compile("Đối chiếu",re.I)).first
                    assert compare.count() == 1
                    assert not compare.evaluate("el => el.parentElement.open")
                    compare.press("Enter")
                    assert compare.evaluate("el => el.parentElement.open")
                    compare.press("Enter")
                    assert not compare.evaluate("el => el.parentElement.open")
                    # Full control sweep once per engine; on the other viewports
                    # verify actual keyboard/touch input and one preset per model.
                    buttons = page.locator('main button')
                    static = buttons.evaluate_all("""els => els.flatMap(e => e.id ? ["#" + CSS.escape(e.id)] :
                        Array.from(e.attributes).filter(a => a.name.startsWith("data-")).slice(0,1)
                          .map(a => "main button[" + a.name + "=" + JSON.stringify(a.value) + "]"))""")
                    cases = list(dict.fromkeys(static))
                    if width != 820:
                        cases = cases[:1]
                    for selector in cases:
                        button = page.locator(selector).first
                        if button.is_visible() and button.is_enabled():
                            button.tap() if width < 1000 else button.click()
                    ranges = page.locator("main input[type=range]").all()
                    for slider in ranges if width == 820 else ranges[:1]:
                        if slider.is_visible() and slider.is_enabled():
                            slider.press("Home")
                            slider.press("End")
                    if width == 820:
                        for select in page.locator("main select").all():
                            if select.is_visible() and select.is_enabled():
                                for value in select.locator("option:not([disabled])").evaluate_all("o=>o.map(x=>x.value)"):
                                    select.select_option(value)
                        for choice in page.locator("main input[type=radio], main input[type=checkbox]").all():
                            if choice.is_visible() and choice.is_enabled():
                                choice.press("Space")
                        for number in page.locator("main input[type=number]").all():
                            if number.is_visible() and number.is_enabled():
                                for v in [number.get_attribute("min"), number.get_attribute("max"), ""]:
                                    if v is not None:
                                        number.fill(v)
                    reset = buttons.filter(has_text=re.compile(r"Đặt lại|Khôi phục", re.I)).first
                    assert reset.count() == 1, page.locator("main button").all_inner_texts()
                    if m["id"] == "B08":
                        # Real UI changes, not just clicks that return without errors.
                        mode = page.locator("#btnDiff")
                        mode.tap() if width < 1000 else mode.click()
                        assert not page.locator("#lock").is_checked()
                        assert "0,65" in page.locator("#result").inner_text()
                        mid = page.locator("#btnMid")
                        mid.tap() if width < 1000 else mid.click()
                        assert page.locator("#lock").is_checked()
                        assert "Đường trung bình" in page.locator("#result").inner_text()
                    if width < 1000:
                        reset.tap()
                    else:
                        reset.press("Enter")
                    if m["id"] == "B08":
                        assert page.locator("#lock").is_checked()
                        assert page.locator("#tRange").input_value() == page.locator("#uRange").input_value() == "0.4"
                        if evidence := os.environ.get("SLM_MATH_LAB_SCREENSHOTS"):
                            Path(evidence).mkdir(parents=True, exist_ok=True)
                            page.screenshot(path=str(Path(evidence) / f"B08-{engine}-{width}.png"), full_page=True)
                    assert not errors, errors[:5]
                    assert not model_requests, model_requests[:5]
                    assert page.evaluate("window.__mlWrites") == []
                    # Actual return/click parity on both engines, across all grades.
                    # Keep the lesson page separate so aborting its unrelated lazy
                    # curriculum fetch cannot be recorded as a model script error.
                    if flow and m["id"] in {"A01", "A07", "B08", "B11", "C12"}:
                        response = flow.goto(base + model_url, wait_until="domcontentloaded", timeout=15000)
                        assert response and response.ok
                        flow.locator("[data-ml-origin]").first.click(timeout=10000)
                        assert urlsplit(flow.url).path == route
                        flow.locator(lesson_link).click(timeout=10000)
                        assert flow.url.endswith(model_url)
                except Exception as exc:
                    raise AssertionError((engine,width,m["id"],str(exc))) from exc
            ctx.close()
            print(f"PASS Math Lab: {engine} {width}px · 36 models, controls, return links and no learner writes", flush=True)
        host.close()


if __name__ == "__main__":
    arg = sys.argv[1]
    if arg == "source":
        source()
    elif arg == "build":
        build()
    elif arg in {"chromium", "webkit"}:
        browser(arg)
    else:
        raise SystemExit("Use source, build, chromium or webkit")
