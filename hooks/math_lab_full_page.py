"""One Math Lab catalog, signed full-page viewers and scoped SGK links."""
from __future__ import annotations

import csv
import hashlib
import json
import posixpath
from functools import lru_cache
from html import escape
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "scripts" / "math-lab-25-release-manifest.tsv"
_ROUTE = re.compile(r"^thpt-preview/math-lab/models/(slm-(?:top[0-9]{2}|sgk-g11-b0[34])-[a-z0-9-]+)\.md$")
_STYLE = """
<style id="ml-restored-viewer-css">
#ml-restored-top, #ml-restored-bottom {
  box-sizing:border-box; width:min(1120px, 100%); margin:0 auto 16px;
  padding:14px 18px; color:#183b54; background:#f5f9ff;
  border:1px solid #c9dbea; border-radius:12px;
  font:400 16px/1.6 system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
}
#ml-restored-top .ml-kicker {margin:12px 0 4px;color:#3254a0;font-size:.8rem;font-weight:700;letter-spacing:.035em}
#ml-restored-top .ml-heading {margin:4px 0;color:#183b54;font-size:clamp(1.2rem,2.4vw,1.65rem);line-height:1.35;font-weight:750}
#ml-restored-top .ml-description {margin:6px 0 2px;color:#36566b;font-size:1rem;line-height:1.6}
#ml-restored-top a, #ml-restored-bottom a {display:inline-flex;align-items:center;min-height:44px;
  color:#175d91;text-decoration:underline;font-weight:700;overflow-wrap:anywhere}
#ml-restored-top a:focus-visible, #ml-restored-bottom a:focus-visible {
  outline:3px solid #e9922a;outline-offset:3px}
#ml-restored-bottom {margin:18px auto 26px}
#ml-restored-bottom .ml-guidance {font-size:.9rem;margin:0 0 8px;color:#36566b}
@media(max-width:600px) {
 #ml-restored-top, #ml-restored-bottom {padding:10px 12px;margin-bottom:10px}
}
</style>
"""


def _field(source: str, name: str, tag: str = "p") -> str:
    match = re.search(
        r'<'+tag+r'\b[^>]*class="'+re.escape(name)+r'"[^>]*>([^<]+)</'+tag+r'>',
        source,
    )
    if not match:
        raise RuntimeError("Math Lab wrapper missing " + name)
    return match.group(1).strip()


def _manifest() -> dict[str, tuple[str, Path, Path]]:
    with MANIFEST.open(encoding="utf-8", newline="") as handle:
        rows = list(csv.reader((line for line in handle if not line.startswith("#")), delimiter="\t"))
    if len(rows) != 25:
        raise RuntimeError("Math Lab must contain exactly 25 approved models")
    result = {}
    for row in rows:
        model_id, sha, _authoring, asset, page, _grade, _group = row
        slug = Path(page).stem
        if slug in result or not _ROUTE.fullmatch(page.removeprefix("docs/")):
            raise RuntimeError("Unsafe or duplicate Math Lab route: " + page)
        result[slug] = (sha, ROOT / asset, ROOT / page)
    return result


def _source_sha(data: bytes) -> str:
    return hashlib.sha1(b"blob " + str(len(data)).encode("ascii") + b"\0" + data).hexdigest()


_LAB = "thpt-preview/math-lab/"
_THCS_ROUTE = re.compile(_LAB + r"models/(thcs-[abc]\d{2})\.md")
_LESSON = re.compile(r"hoc-theo-lop/lop-([6-9])/chuong-([ivx]+)/bai-(\d+)/")
_THCS_REGISTRY = ROOT / "scripts/math-lab-thcs-r11.json"
_THCS_ASSETS = ROOT / "docs/assets/math-lab/models/thcs"
_EXPECTED_IDS = tuple(f"{g}{n:02}" for g in "ABC" for n in range(1, 13))


@lru_cache(maxsize=1)
def _thcs_models():
    registry = json.loads(_THCS_REGISTRY.read_text(encoding="utf-8"))
    models = registry["models"]
    if registry["schema"] != "slm-math-lab-thcs-r11" or tuple(m["id"] for m in models) != _EXPECTED_IDS:
        raise RuntimeError("Expected the exact 36 Math Lab THCS R1.1 models")
    for m in models:
        ident = m["id"]
        lessons = m["lessons"]
        if (not lessons or len({r["route"] for r in lessons}) != len(lessons) or
                m["group"] not in {"algebra", "geometry", "probability"}):
            raise RuntimeError("Invalid Math Lab R1.1 catalog: " + ident)
        for lesson in lessons:
            match = _LESSON.fullmatch(lesson["route"])
            if not match:
                raise RuntimeError("Invalid Math Lab THCS lesson: " + lesson["route"])
            grade, roman, number = match.groups()
            canonical = ROOT / f"prototypes/thcs/content-drafts/THCS_G{grade}_CH{roman.upper()}_B{int(number):02d}_CANONICAL.md"
            if canonical.read_text(encoding="utf-8").splitlines()[0] != "# " + lesson["title"]:
                raise RuntimeError("Math Lab THCS lesson mapping: " + lesson["route"])
    return {f"thcs-{m['id'].lower()}": m for m in models}


def _thcs_asset(m):
    path = _THCS_ASSETS / (m["id"] + ".html")
    asset = path.read_bytes()
    if hashlib.sha256(asset).hexdigest() != m["sha256"]:
        raise RuntimeError("Math Lab R1.1 source SHA mismatch: " + m["id"])
    return asset.decode("utf-8")


def on_files(files, config):
    from mkdocs.structure.files import File
    for slug, m in _thcs_models().items():
        uri = f"{_LAB}models/{slug}.md"
        if files.get_file_from_path(uri) is not None:
            raise RuntimeError("Math Lab R1.1 model route collision: " + uri)
        files.append(File.generated(config, uri, content="# " + m["title"] + "\n"))
        for lesson in m["lessons"]:
            if files.get_file_from_path(lesson["route"].rstrip("/") + ".md") is None:
                raise RuntimeError("Math Lab R1.1 target not in current build: " + lesson["route"])


def _lesson_code(route):
    g, _, n = _LESSON.fullmatch(route).groups()
    return f"g{g}-b{n}"


def _catalog(output):
    marker = "<!-- MATH_LAB_THCS_CARDS -->"
    if output.count(marker) != 1:
        raise RuntimeError("Missing single Math Lab THCS catalog slot")
    cards = []
    for order, (slug, m) in enumerate(_thcs_models().items(), 1):
        grade = _LESSON.fullmatch(m["lessons"][0]["route"])[1]
        cards.append(f'<a class="ml-card" data-ml-card data-ml-level="thcs" data-group="{m["group"]}" '
                     f'data-grade="{grade}" data-order="{order}" href="models/{slug}/">'
                     f'<span class="ml-label">THCS · Lớp {grade}</span><strong>{escape(m["title"])}</strong>'
                     f'<span class="ml-desc">{escape(m["description"])}</span>'
                     '<span class="ml-action">Khám phá mô hình →</span></a>')
    # Bind the catalog to this exact JS revision so returning browsers cannot
    # get 61 cards with the previously cached 25-card-only script.
    asset = "assets/javascripts/math-lab-library-v1.js"
    version = hashlib.sha256((ROOT / "docs" / asset).read_bytes()).hexdigest()[:16]
    script = asset + '"'
    if output.count(script) != 1:
        raise RuntimeError("Math Lab catalog script binding missing")
    return output.replace(script, asset + "?v=" + version + '"', 1).replace(marker, "\n".join(cards), 1)


def _lesson_links(output, route):
    choices = [(slug, m) for slug, m in _thcs_models().items()
               if any(r["route"] == route for r in m["lessons"])]
    if not choices:
        return output
    links = []
    for slug, m in choices:
        href = posixpath.relpath(f"{_LAB}models/{slug}", route) + "/?bai=" + _lesson_code(route)
        links.append(f'<a href="{href}" data-thcs-math-lab="{m["id"]}">{escape(m["title"])} →</a>')
    section = ('<nav class="thpt-r4-lesson-tabs thpt-sgk-lesson-nav" aria-label="Khám phá với Math Lab" '
               'data-thcs-math-lab-links><span>Math Lab · Khám phá thêm</span>' + "".join(links) + "</nav>")
    anchor = re.compile(r'<nav\b[^>]*data-sgk-lesson-nav="[^"]+"[^>]*>[\s\S]*?</nav>')
    if len(anchor.findall(output)) != 1:
        raise RuntimeError("Math Lab R1.1 expected Golden lesson navigation: " + route)
    return anchor.sub(lambda m: m[0] + "\n" + section, output, count=1)


_THCS_CSP = ("<meta http-equiv='Content-Security-Policy' content=\"default-src 'none'; "
             "script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; "
             "base-uri 'none'; form-action 'none'\">")
_THCS_RETURN = """
<script>
(() => {
  const code = new URLSearchParams(location.search).get("bai");
  const linkedLesson = [...document.querySelectorAll("[data-ml-lesson]")].find(a => a.dataset.mlLesson === code);
  if (linkedLesson) document.querySelectorAll("[data-ml-origin]").forEach(a => {
    a.href = linkedLesson.getAttribute("href");
    a.textContent = "← Về " + linkedLesson.textContent;
    a.hidden = false;
  });
})();
</script>
"""


def _thcs_view(slug):
    m = _thcs_models()[slug]
    related = []
    for lesson in m["lessons"]:
        route = lesson["route"]
        href = posixpath.relpath(route, f"{_LAB}models/{slug}/") + "/"
        related.append(f'<li><a href="{href}" data-ml-lesson="{_lesson_code(route)}">'
                       f'{escape(lesson["title"])}</a></li>')
    # Reuse the existing full-page viewer; a single isolated model plus its
    # navigation, never the MkDocs shell or any learner runtime. Preserve the
    # signed HTML body/script/style and do not replace its pedagogical header.
    top = (f'<nav id="ml-restored-top" aria-label="Điều hướng Math Lab" data-ml-restored-full-page="true" '
           f'data-math-lab-model="{m["id"]}">'
           '<a data-ml-origin hidden></a>'
           '<a href="../../?cap=thcs">← Về tổng quan Math Lab THCS</a></nav>')
    bottom = ('<nav id="ml-restored-bottom" aria-label="Bài học liên quan">'
              '<p class="ml-guidance">Quay về bài học SGK hoặc chọn một bài liên quan:</p>'
              '<a data-ml-origin hidden></a>'
              '<ul>' + "".join(related) + '</ul>'
              '<a href="../../?cap=thcs">← Về danh sách Math Lab THCS</a></nav>' + _THCS_RETURN)
    return _compose(_thcs_asset(m), top, bottom, _THCS_CSP +
                    '<style>[data-ml-origin][hidden]{display:none!important}[data-ml-origin]:not([hidden]){display:flex!important}</style>')


def _compose(model, top, bottom, head=""):
    if model.count("</head>") != 1 or len(re.findall(r"<body\b[^>]*>", model)) != 1 or len(re.findall(r"</body\s*>", model)) != 1:
        raise RuntimeError("Math Lab standalone HTML document shape changed")
    model = model.replace("</head>", _STYLE + "</head>", 1)
    if head:
        model = re.sub(r"<head\b[^>]*>", lambda m: m[0] + head, model, count=1)
    model = re.sub(r"(<body\b[^>]*>)", lambda m: m[0] + top, model, count=1)
    return re.sub(r"</body\s*>", lambda m: bottom + m[0], model, count=1)


def on_post_page(output: str, page, config, **kwargs) -> str:
    uri = page.file.src_uri
    if uri == _LAB + "index.md":
        return _catalog(output)
    if thcs := _THCS_ROUTE.fullmatch(uri):
        return _thcs_view(thcs[1])
    lesson_route = uri.removesuffix(".md") + "/"
    if _LESSON.fullmatch(lesson_route):
        return _lesson_links(output, lesson_route)
    route = _ROUTE.fullmatch(uri)
    if not route:
        return output
    slug = route.group(1)
    signed = _manifest()
    if slug not in signed:
        raise RuntimeError("Unregistered Math Lab page: " + slug)
    sha, asset_path, wrapper_path = signed[slug]
    raw = asset_path.read_bytes()
    if _source_sha(raw) != sha:
        raise RuntimeError("Math Lab source SHA mismatch: " + slug)
    model = raw.decode("utf-8")
    # RELEASE-only typography correction in the composed STUDENT viewer:
    # the signed CĐ04 model has the literal "y=a^x" in its intro, although
    # its legend and readout already use the correctly raised "y=aˣ".
    # Keep all 25 authoring HTML source blobs byte-for-byte untouched.
    if slug == "slm-top04-explog-01":
        bad = "Vẽ y=a^x và y=logₐ(x)"
        good = "Vẽ y=aˣ và y=logₐ(x)"
        if model.count(bad) != 1 or model.count(good) != 0:
            raise RuntimeError("Unexpected CĐ04 exponent label; review source before rendering")
        model = model.replace(bad, good, 1)
    # Owner-approved R3 text-only presentation delta. Check signed source
    # above first, leave all standalone authoring/release assets intact.
    if slug == "slm-top02-quadratic-01":
        redundant = (
            '<p class="sub">Tự dự đoán trước · Thao tác bằng thanh trượt · Quan sát hình và các giá trị · Giải thích kết quả</p>',
            '<p class="small">Hoạt động khám phá công khai, không phải đề Tự kiểm tra độc lập. Không ghi điểm, không cập nhật Skill Mastery và không chứa đề/đáp án RD1 kín. Chỉ một mô hình trên mỗi vị trí học, không có tab hành trình mới.</p>',
        )
        for paragraph in redundant:
            if model.count(paragraph) != 1:
                raise RuntimeError("Unexpected CĐ02 R3 presentation source: " + slug)
            model = model.replace(paragraph, "", 1)
    wrapper = wrapper_path.read_text(encoding="utf-8")
    if wrapper.count('<iframe') != 1 or wrapper.count('href="../../"') != 2:
        raise RuntimeError("Legacy Math Lab wrapper context changed: " + slug)
    marker = re.search(r'data-math-lab-model="([^"]+)"', wrapper)
    if marker is None or marker.group(1) != slug.upper():
        raise RuntimeError("Math Lab wrapper model ID mismatch: " + slug)
    label = _field(wrapper, "ml-overline")
    title_match = re.search(r"<h1>([^<]+)</h1>", wrapper)
    desc = _field(wrapper, "ml-model-desc")
    note = _field(wrapper, "ml-note")
    if not title_match or "Khám phá bằng cách điều chỉnh mô hình." not in note:
        raise RuntimeError("Math Lab wrapper teaching context missing: " + slug)
    title = title_match.group(1).strip()
    top = (
        '\n<div id="ml-restored-top" data-ml-restored-full-page="true" '
        'data-math-lab-model="'+marker.group(1)+'">'
        '<a href="../../" aria-label="Quay về thư viện Math Lab">← Về tổng quan Math Lab</a>'
        '<p class="ml-kicker">'+label+'</p>'
        '<p class="ml-heading" role="heading" aria-level="1">'+title+'</p>'
        '<p class="ml-description">'+desc+'</p>'
        '</div>\n'
    )
    bottom = (
        '\n<div id="ml-restored-bottom">'
        '<p class="ml-guidance">'+note+'</p>'
        '<a href="../../">← Trở về danh sách 25 mô hình</a>'
        '</div>\n'
    )
    # The standalone model body/scripts remain intact and execute as the
    # TOP document, never within a nested iframe. The separate signed HTML
    # under assets/math-lab/models is not rewritten.
    return _compose(model, top, bottom)
