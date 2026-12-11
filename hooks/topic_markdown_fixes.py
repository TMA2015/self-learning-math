"""Narrow build-time transformations; source-locked paper Markdown stays unchanged.

Twenty-four pilot Practice pages publish only their reviewed interactive players during
the owner-approved content reclassification. Hiding old learner-visible paper
blocks is NOT academic retirement, bank migration, or history regrading.
"""
from __future__ import annotations

import re

_TOPIC_ACTIONS = re.compile(
    r'(?ms)(^## ➡️ Tiếp tục học\s*\n\s*)'
    r'<div class="topic-workspace-actions" markdown>\s*\n'
    r'(?P<body>.*?)'
    r'\n\s*</div>(?=\s*(?:\n---\s*)?\Z)'
)

_PILOT_PRACTICE = {
    "kien-thuc/02-so-va-phep-tinh/bai-tap.md":
        ("CT02", "02-so-va-phep-tinh-v4.manifest.json", "a-luyen-nhanh-tuong-tac"),
    "kien-thuc/03-ti-le-ti-le-thuc/bai-tap.md":
        ("CT03", "03-ti-le-ti-le-thuc-v4.manifest.json", "luyen-tap-tuong-tac"),
    "kien-thuc/04-bieu-thuc-dai-so/bai-tap.md":
        ("CT04", "04-bieu-thuc-dai-so-v6.manifest.json", "luyen-tap-tuong-tac"),
    "kien-thuc/21-thong-ke/bai-tap.md":
        ("CT21", "21-thong-ke-v2.manifest.json", "luyen-tap-tuong-tac"),
}


# Next wave: keep the original paper-source Markdown immutable while publishing
# only the existing reviewed interactive banks. A visibility change is not a
# math-content migration or an academic retirement of any source exercise.
_NEXT_PILOT_PRACTICE = {
    "kien-thuc/05-7-hang-dang-thuc/bai-tap.md":
        ("CT05", "05-7-hang-dang-thuc-v1.manifest.json", "7 Hằng đẳng thức đáng nhớ"),
    "kien-thuc/06-phan-tich-da-thuc/bai-tap.md":
        ("CT06", "06-phan-tich-da-thuc-v1.manifest.json", "Phân tích đa thức thành nhân tử"),
    "kien-thuc/07-phan-thuc-dai-so/bai-tap.md":
        ("CT07", "07-phan-thuc-dai-so-v1.manifest.json", "Phân thức đại số"),
    "kien-thuc/08-phuong-trinh-bat-phuong-trinh/bai-tap.md":
        ("CT08", "08-phuong-trinh-bat-phuong-trinh-v1.manifest.json", "Phương trình và bất phương trình"),
    "kien-thuc/09-he-phuong-trinh/bai-tap.md":
        ("CT09", "09-he-phuong-trinh-v1.manifest.json", "Hệ phương trình bậc nhất hai ẩn"),
    "kien-thuc/10-ham-so-do-thi/bai-tap.md":
        ("CT10", "10-ham-so-do-thi-v1.manifest.json", "Hàm số và đồ thị"),
    "kien-thuc/11-can-thuc/bai-tap.md":
        ("CT11", "11-can-thuc-v1.manifest.json", "Căn thức và biến đổi căn thức"),
    "kien-thuc/12-phuong-trinh-bac-hai-viete/bai-tap.md":
        ("CT12", "12-phuong-trinh-bac-hai-viete-v1.manifest.json", "Phương trình bậc hai & Viète"),
    "kien-thuc/13-goc-va-duong-thang/bai-tap.md":
        ("CT13", "13-goc-va-duong-thang-v1.manifest.json", "Góc và quan hệ giữa các đường thẳng"),
    "kien-thuc/14-tam-giac/bai-tap.md":
        ("CT14", "14-tam-giac-v1.manifest.json", "Tam giác"),
    "kien-thuc/15-duong-dong-quy/bai-tap.md":
        ("CT15", "15-duong-dong-quy-v1.manifest.json", "Các đường đồng quy trong tam giác"),
    "kien-thuc/16-tu-giac/bai-tap.md":
        ("CT16", "16-tu-giac-v1.manifest.json", "Tứ giác và các hình đặc biệt"),
    "kien-thuc/17-thales-dong-dang/bai-tap.md":
        ("CT17", "17-thales-dong-dang-v1.manifest.json", "Thales và tam giác đồng dạng"),
    "kien-thuc/18-he-thuc-luong/bai-tap.md":
        ("CT18", "18-he-thuc-luong-v1.manifest.json", "Hệ thức lượng trong tam giác vuông"),
    "kien-thuc/19-duong-tron/bai-tap.md":
        ("CT19", "19-duong-tron-v1.manifest.json", "Đường tròn"),
    "kien-thuc/20-hinh-hoc-tong-hop/bai-tap.md":
        ("CT20", "20-hinh-hoc-tong-hop-v1.manifest.json", "Hình học tổng hợp, đo lường và hình khối"),
    "kien-thuc/22-dai-luong-dac-trung/bai-tap.md":
        ("CT22", "22-dai-luong-dac-trung-v1.manifest.json", "Các đại lượng đặc trưng của dữ liệu"),
    "kien-thuc/23-xac-suat/bai-tap.md":
        ("CT23", "23-xac-suat-v1.manifest.json", "Xác suất"),
    "kien-thuc/24-bai-toan-thuc-te/bai-tap.md":
        ("CT24", "24-bai-toan-thuc-te-v1.manifest.json", "Bài toán thực tế và mô hình hóa"),
    "kien-thuc/25-tong-hop-on-thi-10/bai-tap.md":
        ("CT25", "25-tong-hop-on-thi-10-v1.manifest.json", "Tổng hợp và ôn thi vào lớp 10"),
}


def _interactive_only_next_pilot(src_path: str) -> str:
    topic, manifest, title = _NEXT_PILOT_PRACTICE[src_path]
    # Match the approved first-paint layout on CT02/03/04/21 but do not
    # generate a second H2 above the player's native toolbar heading.
    note = (
        'Đây là phần THPT-Bridge chuẩn bị Toán 10, không tính vào Core Readiness THCS.'
        if topic == "CT22" else ""
    )
    extra = (
        '<p class="practice-extra-route"><strong>Luyện trình bày trên giấy:</strong> '
        '<a href="../tu-kiem-tra-tu-luan/">Bộ 10 bài tự luận xác suất</a>. '
        'Kết quả tự chấm không ghi đè điểm Tự kiểm tra.</p>'
        if topic == "CT23" else
        '<p class="practice-extra-route"><strong>Ôn thi theo đề:</strong> '
        '<a href="../bai-toan-kinh-dien/">Bài toán kinh điển</a> · '
        '<a href="../kho-bai-mo-neo/">Bài mỏ neo A25</a> · '
        '<a href="../thu-vien-de-luyen/">Thư viện đề luyện</a> · '
        '<a href="../tu-danh-gia-ky-nang-thi/">Kỹ năng làm bài</a>.</p>'
        if topic == "CT25" else ""
    )
    return f"""# Luyện tập – Chuyên đề {topic[2:]}: {title}

<section class="practice-ui-v2-banner" data-practice-ui-v2="{topic}" aria-label="Chọn cách luyện tập">
  <p class="practice-ui-v2-kicker">CHUYÊN ĐỀ {topic[2:]} · HỌC VÀ THỰC HÀNH</p>
  <h2>Luyện tập trực tiếp</h2>
  <p>Trả lời ngay trên trang để nhận phản hồi và gợi ý khi cần. Đây không phải bài Tự kiểm tra độc lập. {note}</p>
  <nav class="practice-ui-v2-actions" aria-label="Đi tới hoạt động">
    <a class="practice-ui-v2-primary" href="#luyen-tap-tuong-tac">Bắt đầu luyện trực tiếp →</a>
    <a href="../../../luyen-tap/tu-luan/?topic={topic}">Bài cần trình bày trên giấy</a>
    <a href="../tu-kiem-tra/">Tự kiểm tra không gợi ý</a>
  </nav>
</section>

<link rel="stylesheet" href="../../../assets/stylesheets/practice-engine.css">
<script src="../../../assets/javascripts/practice-rich-answer-v1.js" defer></script>
<script src="../../../assets/javascripts/practice-engine-v2.js" defer></script>

<div id="luyen-tap-tuong-tac" aria-hidden="true"></div>
<div data-practice-bank-v2="../../../assets/data/practice/{manifest}" data-session-size="10"></div>
{extra}
"""

def _roadmap_topic_intro() -> str:
    # CĐ01 is an orientation map, not a maths question bank. Preserve authored
    # paper planning prompts in source, but use a clear learner route instead.
    return """# Chuyên đề 01 – Bản đồ chương trình

Đây là nơi chọn **cách học**, không phải một bài kiểm tra kiến thức Toán. Em không cần làm bài trên giấy ở trang này.

<p><a href="../../../roadmap/">Bản đồ học tập →</a> · <a href="../../../hoc-theo-lop/">Học theo lớp →</a> · <a href="../../">Chọn chuyên đề để học →</a></p>

Em có thể chọn một bài học rồi mở **Core → Luyện tập tương tác → Tự kiểm tra** ngay trong chuyên đề đó.
"""


def _unwrap_topic_actions(markdown: str) -> str:
    def repl(match: re.Match[str]) -> str:
        body = match.group("body").rstrip()
        return f"{match.group(1)}{body}\n"

    return _TOPIC_ACTIONS.sub(repl, markdown)


def _interactive_only_pilot(markdown: str, src_path: str) -> str:
    topic, manifest, anchor = _PILOT_PRACTICE[src_path]
    cut = markdown.find("</section>")
    if cut < 0 or f'data-practice-ui-v2="{topic}"' not in markdown[:cut]:
        raise ValueError(f"Missing source-locked Practice entry for {topic}")
    banner = markdown[:cut + len("</section>")].rstrip()
    return f"""{banner}

<link rel="stylesheet" href="../../../assets/stylesheets/practice-engine.css">
<script src="../../../assets/javascripts/practice-rich-answer-v1.js" defer></script>
<script src="../../../assets/javascripts/practice-engine-v2.js" defer></script>

<div id="{anchor}" aria-hidden="true"></div>

<div data-practice-bank-v2="../../../assets/data/practice/{manifest}" data-session-size="10"></div>

**Muốn luyện trình bày lời giải trên giấy?** Mở [Thư viện bài tập tự luận](../../../luyen-tap/tu-luan/?topic={topic}).

*Tiến độ được lưu trên thiết bị đang sử dụng; có thể sao lưu ở mục Tiến độ học tập.*
"""



# Release UX labels: this is presentation-only Markdown rendering, not an edit
# to reviewed academic source, scores, answer keys, item IDs, or learner data.
# Restrict the transform to Knowledge lessons; SGK Core/Practice/Readiness and
# the THCS Golden UI remain byte-for-byte unchanged in the source and output.
_THPT_SGK_KNOWLEDGE = re.compile(
    r"^thpt-preview/sgk/(?:chuong-[^/]+|lop-\d+/chuong-[^/]+)/bai-\d+\.md$"
)
_THPT_FOLD = re.compile(
    r'(?m)^([ \t]*\?\?\?\s+(question|note|tip)\s+")([^"\n]+)(")'
)
_THPT_SUMMARY = re.compile(r"(<summary>)([^<\n]*)(</summary>)")
_THPT_APPLICATION = re.compile(r"(?m)^([ \t]*(?:\*\*|#{2,6}\s+))Em vận dụng(?=[\s.、:—–-])")


def _is_thpt_knowledge_page(src_path: str) -> bool:
    if _THPT_SGK_KNOWLEDGE.fullmatch(src_path):
        return True
    # Future Topic pages share one editorial vocabulary but must preserve
    # Topic Practice/Readiness and independent Final Submit untouched.
    normalized = "/" + src_path
    if not src_path.startswith("thpt-preview/"):
        return False
    if "/chuyen-de/" not in normalized and "/topic/" not in normalized:
        return False
    leaf = src_path.rsplit("/", 1)[-1]
    return leaf in ("kien-thuc.md", "index.md") or "/kien-thuc/" in normalized


def _short_reveal_title(raw: str, kind: str = "question") -> str:
    value = raw.strip()
    lowered = value.casefold()
    answer_words = ("lời giải", "đáp án", "đối chiếu")
    # Last G10 Knowledge candidate uses “Tự mở kết quả sau khi đã thử”.
    # It is a user-initiated answer reveal, not an academic new question.
    result_reveal = lowered.startswith("tự mở kết quả sau khi")
    if not any(word in lowered for word in answer_words) and not result_reveal:
        return raw
    if not ("mở" in lowered or "em đã" in lowered or "sau khi tự" in lowered):
        return raw
    # First Try is formative, voluntary and unscored; the answer stays in the
    # original default-closed fold. Only its label is shortened.
    if kind == "question":
        return "Đối chiếu"
    if "đối chiếu" in lowered:
        return "Đối chiếu"
    return "Lời giải"


def _short_thpt_knowledge_labels(markdown: str) -> str:
    def fold_repl(match: re.Match[str]) -> str:
        return (
            match.group(1)
            + _short_reveal_title(match.group(3), match.group(2))
            + match.group(4)
        )

    def summary_repl(match: re.Match[str]) -> str:
        # The source has a separate First Try marker; never open or change
        # details, IDs, questions, feedback, solutions, or reveal timing.
        return match.group(1) + _short_reveal_title(match.group(2)) + match.group(3)

    markdown = _THPT_FOLD.sub(fold_repl, markdown)
    markdown = _THPT_SUMMARY.sub(summary_repl, markdown)
    markdown = _THPT_APPLICATION.sub(lambda m: m.group(1) + "Vận dụng", markdown)
    return markdown



def _sgk_preview_enabled(flag: str) -> bool:
    """Same canonical projection in preview and every production deploy."""
    import os
    return os.environ.get("SLM_SGK_PUBLIC_BANK") == "1" or os.environ.get(flag) == "1"



# Existing build hook owns the opt-in source projection, not a second renderer.
_THCS_PREVIEW = {}
_THCS_PROFILES = None

def _thcs_active_profiles():
    # Only explicit source-locked ready manifests generate ordinary pages.
    # Preserve the old isolated two-chapter preview flag for existing tests.
    import os
    global _THCS_PROFILES
    if _THCS_PROFILES is None:
        module=_topic_bank_module()
        profiles=module.thcs_sgk_active_profiles()
        _THCS_PROFILES={(p["grade"],p["roman"]):p for p in profiles}
    return _THCS_PROFILES

def _thcs_preview(grade,roman):
    key=(grade,roman)
    if key not in _thcs_active_profiles():
        raise RuntimeError("THCS route not registered")
    if key not in _THCS_PREVIEW:
        _THCS_PREVIEW[key]=_topic_bank_module().build_thcs_sgk(grade,roman)
    return _THCS_PREVIEW[key]

def on_files(files, config):
    from mkdocs.structure.files import File
    for grade,roman in _thcs_active_profiles():
        pages,_=_thcs_preview(grade,roman)
        for part,markdown in pages.items():
            uri=f"hoc-theo-lop/lop-{grade}/chuong-{roman}/"+part+".md"
            if files.get_file_from_path(uri):
                raise RuntimeError("THCS virtual page collision "+uri)
            files.append(File.generated(config,uri,content=markdown))
    # Keep the canonical config and THPT inventory intact. The main build
    # renders a THCS navigation tree; the dedicated THPT build is overlaid later.
    # Drop only the retired menu section, never its underlying route inventory.
    if config.nav and any(entry == {"Học theo lớp": "hoc-theo-lop/index.md"} for entry in config.nav):
        for entry in config.nav:
            if isinstance(entry, dict) and isinstance(entry.get("Hướng dẫn"), list):
                guide = entry["Hướng dẫn"]
                guide[:] = [node for node in guide if not (isinstance(node, dict) and "Toán THPT · Chương VI (học thử)" in node)]
    # Native MkDocs navigation must use the same READY inventory as the pages.
    # THPT has its own explicit nav; only replace the old THCS entry.
    profiles = _thcs_active_profiles()
    if profiles and config.nav:
        for i, entry in enumerate(config.nav):
            if entry != {"Học theo lớp": "hoc-theo-lop/index.md"}:
                continue
            groups = [{"Tổng quan SGK": "hoc-theo-lop/index.md"}]
            for grade in sorted({g for g, _ in profiles}):
                chapters = []
                for (g, roman), profile in sorted(profiles.items(), key=lambda row: (row[0][0], row[1]["number"])):
                    if g != grade:
                        continue
                    root = f"hoc-theo-lop/lop-{g}/chuong-{roman}/"
                    children = [{"Tổng quan chương": root + "index.md"}]
                    pages, _ = _thcs_preview(g, roman)
                    for n in profile["lessons"]:
                        title = pages[f"bai-{n}"].splitlines()[0].lstrip("# ").split(" · ")[-1]
                        children.append({title: root + f"bai-{n}.md"})
                    children.extend([{"Core và Luyện tập": root + "luyen-tap.md"}, {"Tự luận": root + "tu-luan.md"}, {"Tự kiểm tra": root + "tu-kiem-tra-chuong.md"}])
                    chapters.append({f"Chương {roman.upper()} · {profile['title']}": children})
                groups.append({f"Toán {grade}": chapters})
            config.nav[i] = {"Học theo SGK KNTT": groups}
            break
    return files

def on_page_markdown(markdown, page, config, files):
    src_path = getattr(getattr(page, "file", None), "src_path", "") or ""
    if src_path=="luyen-tap/tu-luan.md":
        # Link the existing READY Written consumers; no second exercise bank.
        from html import escape
        marker="<!-- THCS_SGK_WRITTEN_INDEX -->"
        if markdown.count(marker)!=1:
            raise RuntimeError("THCS Written library index boundary")
        cards=[]
        for (grade,roman),profile in _thcs_active_profiles().items():
            title=escape(profile["title"])
            route=f"../../hoc-theo-lop/lop-{grade}/chuong-{roman}/tu-luan/"
            cards.append(f'<a class="math-library-entry" data-thcs-sgk-written="{grade}:{roman}" href="{route}"><strong>Toán {grade} · Chương {roman.upper()}</strong><span>{title} · Làm bài →</span></a>')
        section="## Theo SGK KNTT\n\n"+'<div class="math-library-entry-grid">'+"\n".join(cards)+'</div>' if cards else ""
        return markdown.replace(marker,section)
    if _thcs_active_profiles() and src_path=="hoc-theo-lop/index.md":
        for (grade,roman),profile in _thcs_active_profiles().items():
            anchor=f'<article class="class-chapter" id="lop-{grade}-chuong-{profile["number"]}"'
            if markdown.count(anchor)!=1:
                raise RuntimeError("THCS chapter catalog boundary")
            from html import escape, unescape
            start=markdown.index(anchor)
            end=markdown.index("</article>",start)+len("</article>")
            # Retain legacy search terms without presenting a second learning route.
            old_text=escape(" ".join(unescape(re.sub(r"<[^>]+>", " ", markdown[start:end])).split()),quote=True)
            lessons=profile["lessons"]
            first,last=lessons[0],lessons[-1]
            title=escape(profile["title"])
            card=(f'<a class="class-chapter thpt-r4-tile" id="lop-{grade}-chuong-{profile["number"]}" '
                  f'data-class-sgk-chapter="1" data-class-lesson-start="{first}" data-class-lesson-end="{last}" '
                  f'data-class-search-text="{old_text}" href="lop-{grade}/chuong-{roman}/">'
                  f'<span>{roman.upper()}</span><strong>{title}</strong><small>Bài {first}–{last}</small><em>Mở chương</em></a>')
            markdown=markdown[:start]+card+markdown[end:]
        return markdown
    if _is_thpt_knowledge_page(src_path):
        import os
        if _sgk_preview_enabled("SLM_SGK_G10_FIRST_TRY_PREVIEW"):
            module=_topic_bank_module()
            collection=module.sgk_g10_first_try_collection("docs/"+src_path)
            if collection:
                ps=sorted((p for p in module.load(module.BANK/"placements/sgk-g10.json") if p["collection"]==collection),key=lambda p:p["order"])
                markdown=module.bind_sgk_first_try_labels(markdown,ps)
        for grade in (11,12):
            if _sgk_preview_enabled(f"SLM_SGK_G{grade}_FIRST_TRY_PREVIEW"):
                module=_topic_bank_module()
                path="docs/"+src_path
                collection=module.sgk_upper_first_try_collection(path,grade)
                if collection:
                    key=(f"G{grade}_FIRST_TRY",)
                    if key not in _SGK_G10_CANDIDATES:
                        _SGK_G10_CANDIDATES[key]=module.build_sgk_upper_first_try_candidates(grade)
                    candidate=_SGK_G10_CANDIDATES[key][path]
                    markdown=module.bind_upper_first_try_labels(markdown,candidate)
        view = _short_thpt_knowledge_labels(markdown)
        topic_match = re.fullmatch(r"thpt-preview/chuyen-de/(cd(?:0[2-9]|1[0-9]|2[0-2]))/kien-thuc\.md", src_path)
        if topic_match:
            module = _topic_bank_module()
            topic = topic_match.group(1).upper()
            first_tries = module.load(module.BANK / "placements" / "topic-knowledge-first-try.json")
            placements = [p for p in first_tries if p["collection"] == f"TOPIC:{topic}:KNOWLEDGE_FIRST_TRY"]
            return module.bind_topic_first_try_labels(view, topic, placements)
        return view
    if src_path == "kien-thuc/01-ban-do-chuong-trinh/bai-tap.md":
        return _roadmap_topic_intro()
    if src_path in _PILOT_PRACTICE:
        return _interactive_only_pilot(markdown, src_path)
    # Isolated CĐ10/CĐ19 Golden pilot: canonical index, not retired preview.
    # Explicit preview flag is separate from the SGK public-bank switch.
    import os
    pilot_topics = {
        "kien-thuc/10-ham-so-do-thi/index.md": ("10", "09-he-phuong-trinh", "11-can-thuc"),
        "kien-thuc/19-duong-tron/index.md": ("19", "18-he-thuc-luong", "20-hinh-hoc-tong-hop"),
    }
    # Same approved four-button navigation for all three learner pages.
    # Retain the original Practice/Readiness body, engine marker and legacy IDs.
    route = re.fullmatch(r"(kien-thuc/[^/]+)/(bai-tap|tu-kiem-tra)\.md", src_path)
    if os.environ.get("SLM_THCS_CD_GOLDEN_PILOT") == "1" and route:
        profile = pilot_topics.get(route[1] + "/index.md")
        if profile:
            topic, previous, following = profile
            part = route[2]
            if part == "bai-tap":
                markdown = _interactive_only_next_pilot(src_path)
                # The four Golden links and live player already explain
                # the actions; keep the jump to ordinary Written.
                markdown, banner_count = re.subn(
                    r'(?s)<section class="practice-ui-v2-banner"[^>]*>.*?</section>',
                    '',
                    markdown,
                )
                if banner_count != 1:
                    raise RuntimeError("THCS CĐ Golden practice banner boundary")
                # Use the reviewed workspace's Core skill map at runtime.
                marker = '<div data-practice-bank-v2='
                if markdown.count(marker) != 1:
                    raise RuntimeError("THCS CĐ Golden practice engine boundary")
                markdown = markdown.replace(marker, f'<div data-thcs-cd-core-workspace="topic{topic}-learning-workspace.json" data-practice-bank-v2=', 1)
            else:
                title = _NEXT_PILOT_PRACTICE[route[1] + "/bai-tap.md"][2]
                markdown, heading_count = re.subn(
                    r"(?m)^# Core Readiness Check[^\n]*$",
                    f"# Tự kiểm tra – Chuyên đề {topic}: {title}",
                    markdown,
                )
                if heading_count != 1:
                    raise RuntimeError("THCS CĐ Golden self-check title boundary")
                # One instruction and one actual assessment; retain the
                # original engine source and discard duplicated legacy chrome.
                assessment = re.search(r'<div data-readiness-check-v1="[^"]+"></div>', markdown)
                if not assessment:
                    raise RuntimeError("THCS CĐ Golden self-check engine boundary")
                markdown = markdown.split("\n", 1)[0] + "\n\nChỉ hiển thị kết quả sau khi nộp bài.\n\n" + assessment[0] + "\n"
            links = ('<a href="../">Kiến thức</a>' +
                     ('<a href="../tu-kiem-tra/">Tự kiểm tra</a>' if part == "bai-tap"
                      else '<a href="../bai-tap/">Luyện tập</a>'))
            nav = (
                f'<div class="topic01-release-nav" data-thcs-cd-golden-page="{topic}:{part}">'
                '<nav class="thpt-sgk-lesson-nav" aria-label="Điều hướng chuyên đề">'
                f'<a href="../../{previous}/">← Chuyên đề trước</a>'
                f'<a href="../../{following}/">Chuyên đề sau →</a>'
                + links + '</nav></div>'
            )
            view, count = re.subn(r"(?m)^# [^\n]+$", lambda m: m[0] + "\n\n" + nav, markdown)
            if count != 1:
                raise RuntimeError("THCS CĐ Golden page title boundary: " + src_path)
            return view
    # Canonical sources upgraded after the two approved pilots. At this
    # stage only Knowledge is enabled; Practice and END keep their old routes.
    expanded_knowledge = {
        "kien-thuc/01-ban-do-chuong-trinh/index.md": ("01", "", "02-so-va-phep-tinh"),
        "kien-thuc/02-so-va-phep-tinh/index.md": ("02", "01-ban-do-chuong-trinh", "03-ti-le-ti-le-thuc"),
        "kien-thuc/03-ti-le-ti-le-thuc/index.md": ("03", "02-so-va-phep-tinh", "04-bieu-thuc-dai-so"),
        "kien-thuc/04-bieu-thuc-dai-so/index.md": ("04", "03-ti-le-ti-le-thuc", "05-7-hang-dang-thuc"),
        "kien-thuc/05-7-hang-dang-thuc/index.md": ("05", "04-bieu-thuc-dai-so", "06-phan-tich-da-thuc"),
        "kien-thuc/06-phan-tich-da-thuc/index.md": ("06", "05-7-hang-dang-thuc", "07-phan-thuc-dai-so"),
        "kien-thuc/07-phan-thuc-dai-so/index.md": ("07", "06-phan-tich-da-thuc", "08-phuong-trinh-bat-phuong-trinh"),
        "kien-thuc/08-phuong-trinh-bat-phuong-trinh/index.md": ("08", "07-phan-thuc-dai-so", "09-he-phuong-trinh"),
        "kien-thuc/09-he-phuong-trinh/index.md": ("09", "08-phuong-trinh-bat-phuong-trinh", "10-ham-so-do-thi"),
        "kien-thuc/11-can-thuc/index.md": ("11", "10-ham-so-do-thi", "12-phuong-trinh-bac-hai-viete"),
        "kien-thuc/12-phuong-trinh-bac-hai-viete/index.md": ("12", "11-can-thuc", "13-goc-va-duong-thang"),
        "kien-thuc/13-goc-va-duong-thang/index.md": ("13", "12-phuong-trinh-bac-hai-viete", "14-tam-giac"),
        "kien-thuc/14-tam-giac/index.md": ("14", "13-goc-va-duong-thang", "15-duong-dong-quy"),
        "kien-thuc/15-duong-dong-quy/index.md": ("15", "14-tam-giac", "16-tu-giac"),
        "kien-thuc/16-tu-giac/index.md": ("16", "15-duong-dong-quy", "17-thales-dong-dang"),
        "kien-thuc/17-thales-dong-dang/index.md": ("17", "16-tu-giac", "18-he-thuc-luong"),
        "kien-thuc/18-he-thuc-luong/index.md": ("18", "17-thales-dong-dang", "19-duong-tron"),
        "kien-thuc/20-hinh-hoc-tong-hop/index.md": ("20", "19-duong-tron", "21-thong-ke"),
    }
    def project_knowledge_without_draft_reference(markdown):
        # Owner 11/12: retain both reference sections verbatim in the
        # canonical draft, but do not publish them in the Golden learner view.
        marker = "\n## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }"
        exam = "\n## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }"
        if markdown.count(marker) != 1 or markdown.count(exam) != 1:
            raise RuntimeError("THCS CĐ draft reference boundary: " + src_path)
        view, reference = markdown.split(marker, 1)
        reference = marker + reference
        if reference.count(exam) != 1:
            raise RuntimeError("THCS CĐ draft reference order: " + src_path)
        # All historical explicit heading IDs remain valid page destinations.
        # Do not retain the removed headings, tables, guidance or action links
        # in HTML, including hidden DOM accessible to Tutor or navigation.
        ids = re.findall(r'(?m)^#{1,6} [^\n]*\{\s*#([a-z0-9_-]+)\s*\}[ \t]*$', reference)
        headings = re.findall(r'(?m)^#{1,6} [^\n]*$', reference)
        raw_ids = re.findall(r"""(?i)\bid\s*=\s*["']([^"']+)["']""", reference)
        if len(ids) != len(headings) or raw_ids or len(set(ids)) != len(ids):
            raise RuntimeError("THCS CĐ draft reference IDs: " + src_path)
        if any(re.search(r'\{\s*#' + re.escape(i) + r'\s*\}|id=["\']' + re.escape(i) + r'["\']', view)
               for i in ids):
            raise RuntimeError("THCS CĐ duplicate reference alias: " + src_path)
        aliases = "\n".join(f'<span id="{i}"></span>' for i in ids)
        return view.rstrip() + "\n\n" + aliases + "\n"

    if os.environ.get("SLM_THCS_CD_GOLDEN_PILOT") == "1" and src_path in expanded_knowledge:
        topic, previous, following = expanded_knowledge[src_path]
        markdown = project_knowledge_without_draft_reference(markdown)
        start, finish = "\n## 1. ", "\n**Ôn lại:**"
        if markdown.count(start) != 1 or markdown.count(finish) != 1:
            raise RuntimeError("THCS CĐ Golden canonical boundary: " + src_path)
        links = (f'<a href="../{previous}/">← Chuyên đề trước</a>' if previous else '')
        links += (f'<a href="../{following}/">Chuyên đề sau →</a>'
                  '<a href="bai-tap/">Luyện tập</a><a href="tu-kiem-tra/">Tự kiểm tra</a>')
        nav = ('<div class="topic01-release-nav"><nav class="thpt-sgk-lesson-nav" aria-label="Điều hướng chuyên đề">'
               + links + '</nav></div>')
        begin = f'\n\n{nav}\n\n<div data-thcs-cd-golden-start="{topic}" hidden></div>\n'
        end = f'\n\n<div data-thcs-cd-golden-end="{topic}" hidden></div>\n'
        view = markdown.replace(start, begin + start, 1).replace(finish, end + finish, 1)
        # Same Markdown block-boundary treatment as the approved pilot.
        view, _ = re.subn(
            r"(?m)(^>[^\n]*\n)\n(?=>)",
            r'\1\n<div hidden data-thcs-cd-quote-boundary="1"></div>\n\n',
            view,
        )
        return view
    if os.environ.get("SLM_THCS_CD_GOLDEN_PILOT") == "1" and src_path in pilot_topics:
        topic, previous, following = pilot_topics[src_path]
        markdown = project_knowledge_without_draft_reference(markdown)
        start = "\n## 1. "
        finish = "\n**Ôn lại:**"
        if markdown.count(start) != 1 or markdown.count(finish) != 1:
            raise RuntimeError("THCS CĐ Golden canonical boundary: " + src_path)
        nav = (
            '<div class="topic01-release-nav"><nav class="thpt-sgk-lesson-nav" aria-label="Điều hướng chuyên đề">'
            f'<a href="../{previous}/">← Chuyên đề trước</a>'
            f'<a href="../{following}/">Chuyên đề sau →</a>'
            '<a href="bai-tap/">Luyện tập</a>'
            '<a href="tu-kiem-tra/">Tự kiểm tra</a></nav></div>'
        )
        # Leave the readable original DOM as fallback; never clone bank content.
        begin = f'\n\n{nav}\n\n<div data-thcs-cd-golden-start="{topic}" hidden></div>\n'
        end = f'\n\n<div data-thcs-cd-golden-end="{topic}" hidden></div>\n'
        view = markdown.replace(start, begin + start, 1).replace(finish, end + finish, 1)
        # Markdown merges adjacent quote paragraphs across an empty line.
        # Preserve each source block as a separate semantic card before rendering.
        # A hidden raw HTML block is a real Markdown block boundary.
        view, quote_boundaries = re.subn(
            r"(?m)(^>[^\n]*\n)\n(?=>)",
            r'\1\n<div hidden data-thcs-cd-quote-boundary="1"></div>\n\n',
            view,
        )
        if quote_boundaries != {"10": 2, "19": 1}[topic]:
            raise RuntimeError("THCS CĐ Golden quote boundary: " + src_path)
        # The four Golden navigation links already cover this historical footer.
        footer = (
            r"(?m)^\[Luyện tập\]\(bai-tap\.md\) · "
            r"\[Tự kiểm tra mức độ sẵn sàng\]\(tu-kiem-tra\.md\) · "
            r"\[Chuyên đề trước\]\(\.\./" + re.escape(previous) + r"/index\.md\) · "
            r"\[Chuyên đề sau\]\(\.\./" + re.escape(following) + r"/index\.md\)\.[ \t]*$"
        )
        view, count = re.subn(footer, "", view)
        if count != 1:
            raise RuntimeError("THCS CĐ Golden navigation boundary: " + src_path)
        return view
    if src_path in _NEXT_PILOT_PRACTICE:
        return _interactive_only_next_pilot(src_path)
    if re.fullmatch(r"kien-thuc/\d\d-[^/]+/index\.md", src_path):
        # MkDocs loads hooks by absolute filepath, without exposing the hooks package.
        # Load sibling editor by explicit file location (keeps source documents intact).
        import importlib.util
        from pathlib import Path
        spec = importlib.util.spec_from_file_location(
            "math_knowledge_editorial_r19", Path(__file__).with_name("knowledge_editorial_r19.py"))
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        view = module.transform(markdown, src_path)
        topic_id = "CT" + src_path.split("/")[1][:2]
        if topic_id not in ("CT01", "CT10"):
            # CT10 already has its real 10-row Entrance10 action table from R4.
            # The other §6 editorial links are validated against real banks.
            exam_spec = importlib.util.spec_from_file_location(
                "math_entrance10_links_r20",
                Path(__file__).with_name("entrance10_links_r20.py"))
            exam_module = importlib.util.module_from_spec(exam_spec)
            exam_spec.loader.exec_module(exam_module)
            view = exam_module.augment_exam_links(view, topic_id)
        return _unwrap_topic_actions(view)
    return markdown



# One generated projection per topic per build; canonical files remain the
# authority. Cache only in the build process, never as another editable bank.
_TOPIC_BANK_MODULE = None
_TOPIC_BANK_PAYLOADS = {}
_SGK_G10_CANDIDATES = {}



def _topic_bank_module():
    global _TOPIC_BANK_MODULE
    if _TOPIC_BANK_MODULE is None:
        from pathlib import Path
        import importlib.util
        root = Path(__file__).resolve().parents[1]
        if not (root / "prototypes/thpt/shared-items/exercise-bank/import-manifest.json").exists():
            raise RuntimeError("Canonical Topic bank missing during build")
        spec = importlib.util.spec_from_file_location("slm_bank_projection", root / "scripts/build-thpt-shared-exercise-projection.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        _TOPIC_BANK_MODULE = module
    return _TOPIC_BANK_MODULE


def _topic_bank_payload(topic):
    if topic not in _TOPIC_BANK_PAYLOADS:
        _TOPIC_BANK_PAYLOADS[topic] = _topic_bank_module().build_topic_projection(topic)
    return _TOPIC_BANK_PAYLOADS[topic]



# UI-only Vietnamese labels for existing public SGK skill IDs. No new skill,
# association, scoring, or canonical content. Prefer an unambiguous existing
# author label; these translations/short labels describe the exact public
# placement/skill and its linked source outcome (R01 #1091, 04/12).
_R3_SGK_DISPLAY_LABELS = {
    "G10-B02-MEMBERSHIP_SUBSET": "Phần tử thuộc tập hợp và tập con",
    "G10-B02-DIFFERENCE": "Hiệu hai tập hợp",
    "G10-B02-SET_EQUALITY": "Hai tập hợp bằng nhau",
    "G10-B05-CALCULATOR_ANGLE": "Dùng máy tính tìm góc",
    "G10-B09-DECOMP_S1": "Phân tích vectơ theo hai vectơ",
    "G10-B12-ABS_ERROR": "Sai số tuyệt đối",
    "G10-B12-CALCULATOR_APPROX": "Dùng máy tính tìm số gần đúng",
    "G10-B12-CALCULATOR": "Dùng máy tính cầm tay",
    "G10-B13-MEAN": "Số trung bình",
    "G10-B13-MEDIAN": "Trung vị",
    "G10-B14-RANGE_IQR": "Khoảng biến thiên và khoảng tứ phân vị",
    "G10-B14-VARIANCE": "Phương sai",
    "FUNCTION_MAPPING": "Nhận biết hàm số",
    "FUNCTION_DOMAIN": "Tập xác định của hàm số",
    "FUNCTION_PIECEWISE": "Hàm số cho bởi nhiều công thức",
    "FUNCTION_MONOTONICITY": "Đồng biến và nghịch biến",
    "FUNCTION_MODELING": "Mô hình hóa bằng hàm số",
    "FUNCTION_GRAPH_MEMBERSHIP": "Điểm thuộc đồ thị hàm số",
    "QUAD_SIGN": "Xét dấu tam thức bậc hai",
    "QUAD_DOUBLE_ROOT_SIGN": "Dấu tam thức có nghiệm kép",
    "QUAD_INEQUALITY": "Bất phương trình bậc hai",
    "QUAD_PARAMETER": "Tam thức bậc hai chứa tham số",
    "QUAD_MODELING": "Mô hình hóa bằng bất phương trình bậc hai",
    "RADICAL_CONDITION": "Điều kiện của phương trình chứa căn",
    "RADICAL_TWO_SIDES": "Phương trình có căn ở hai vế",
    "RADICAL_FILTER": "Thử và loại nghiệm ngoại lai",
    "RADICAL_DOMAIN": "Miền xác định của phương trình chứa căn",
    "RADICAL_MODELING": "Mô hình hóa bằng phương trình chứa căn",
    "B15_OUT_01": "Nhận biết hàm số",
    "B15_OUT_02": "Tập xác định và tập giá trị",
    "B15_OUT_03": "Điểm thuộc đồ thị hàm số",
    "B15_OUT_04": "Đồng biến và nghịch biến",
    "B15_OUT_05": "Vận dụng hàm số cho bởi nhiều công thức",
    "B16_OUT_01": "Nhận biết hàm số bậc hai",
    "B16_OUT_02": "Đỉnh, trục đối xứng và hướng mở của parabol",
    "B16_OUT_03": "Vẽ và đọc đồ thị parabol",
    "B16_OUT_04": "Giá trị lớn nhất, nhỏ nhất và tính đơn điệu",
    "B16_OUT_05": "Vận dụng hàm số bậc hai",
    "B17_OUT_01": "Xét dấu tam thức bậc hai",
    "B17_OUT_02": "Dấu tam thức có nghiệm kép",
    "B17_OUT_03": "Bất phương trình bậc hai",
    "B17_OUT_04": "Tam thức bậc hai chứa tham số",
    "B17_OUT_05": "Vận dụng bất phương trình bậc hai",
    "B18_OUT_01": "Phương trình có căn ở hai vế",
    "B18_OUT_02": "Điều kiện của phương trình chứa căn",
    "B18_OUT_03": "Thử và loại nghiệm ngoại lai",
    "B18_OUT_04": "Vận dụng phương trình chứa căn",
    "COUNT_ADDITION": "Quy tắc cộng",
    "COUNT_MULTIPLICATION": "Quy tắc nhân",
    "COUNT_REPETITION": "Đếm khi được phép lặp",
    "COUNT_PRODUCT_PATH": "Đếm đường đi theo quy tắc nhân",
    "COUNT_DISJOINT_OPTIONS": "Đếm các lựa chọn không trùng nhau",
    "COUNT_MENU": "Đếm cách kết hợp thực đơn",
    "PERMUTATION": "Hoán vị",
    "ARRANGEMENT": "Chỉnh hợp",
    "COMBINATION": "Tổ hợp",
    "ARRANGEMENT_WITH_ROLES": "Chỉnh hợp có phân vai",
    "PERMUTATION_LETTERS": "Hoán vị chữ cái",
    "COMBINATION_TWO_GROUPS": "Tổ hợp từ hai nhóm",
    "BINOMIAL_COEFFICIENT": "Hệ số nhị thức Newton",
    "BINOMIAL_X_POWER": "Hệ số của một lũy thừa",
    "BINOMIAL_NEGATIVE_COEFF": "Hệ số trong khai triển có dấu trừ",
    "BINOMIAL_CONSTANT_TERM": "Số hạng không chứa biến",
    "BINOMIAL_COMPOSITE_COEFF": "Hệ số của biểu thức ghép",
    "BINOMIAL_SECOND_HIGHEST": "Hệ số của số hạng bậc cao thứ hai",
    "COUNT_CASES_NO_REPEAT": "Chia trường hợp khi đếm không lặp",
    "COUNT_MIXED_SUM_PRODUCT": "Kết hợp quy tắc cộng và nhân",
    "COMBINATION_AT_LEAST_ONE": "Tổ hợp có điều kiện ít nhất một",
    "PERMUTATION_ADJACENT": "Hoán vị có điều kiện đứng cạnh nhau",
    "BINOMIAL_COEFF_NEGATIVE": "Hệ số trong khai triển có dấu trừ",
    "BINOMIAL_ODD_COEFF_SUM": "Tổng hệ số của các số hạng bậc lẻ",
    "G10-B25-CONSTANT_TERM": "Số hạng không chứa biến",
    "G10-B23-ADDITION": "Quy tắc cộng",
    "G10-B23-MULTIPLICATION": "Quy tắc nhân",
    "G10-B23-DIGIT_COUNT": "Đếm số lập từ các chữ số",
    "G10-B23-CASE_SPLIT": "Chia trường hợp khi đếm",
    "G10-B24-PERMUTATION": "Hoán vị",
    "G10-B24-ARRANGEMENT": "Chỉnh hợp",
    "G10-B24-COMBINATION": "Tổ hợp",
    "G10-B24-CONSTRAINTS": "Đếm có điều kiện",
    "G10-B25-NEWTON_EXPANSION": "Khai triển nhị thức Newton",
    "G10-B25-COEFFICIENT_SIGN": "Dấu của hệ số nhị thức",
    "G10-B25-COEFFICIENT_SUM": "Tổng các hệ số",
    "G10-B26-EXPERIMENT_SAMPLE_SPACE": "Phép thử và không gian mẫu",
    "G10-B26-CLASSICAL_RATIO": "Tính xác suất theo định nghĩa cổ điển",
    "G10-B26-COMPLEMENT": "Biến cố đối",
    "G10-B26-EVENT_SUBSET": "Biến cố là tập con của không gian mẫu",
    "G10-B26-SCOPE_SMALL_PROBABILITY": "Ý nghĩa của xác suất nhỏ",
    "G10-B27-TREE_SEQUENCE": "Sơ đồ cây cho phép thử nhiều bước",
    "G10-B27-COUNTING_OUTCOMES": "Đếm kết quả thuận lợi",
    "G10-B27-COMPLEMENT_PROBABILITY": "Tính xác suất qua biến cố đối",
    "G10-B27-MULTISTEP_CONTEXT": "Xác suất trong tình huống nhiều bước",
    "G10-B27-EQUIPROBABLE_MODELLING": "Mô hình các kết quả đồng khả năng",
    "G11-B04-COS_EQ": "Phương trình lượng giác cosin",
    "G11-B01-SIGNED_ROTATION": "Góc lượng giác có hướng",
    "G11-B01-COTERMINAL": "Các góc có cùng tia cuối",
    "G11-B01-UNIT_CIRCLE": "Đường tròn lượng giác",
    "G11-B01-TRIG_DOMAIN": "Điều kiện xác định của giá trị lượng giác",
    "G11-B07-GP-SUM": "Tổng các số hạng của cấp số nhân",
    "G11-B08-FREQUENCY-TABLE": "Bảng tần số ghép nhóm",
    "G11-B09-GROUPED-MEAN": "Số trung bình của mẫu ghép nhóm",
    "G11-B09-GROUPED-MEDIAN": "Trung vị của mẫu ghép nhóm",
    "G11-B09-GROUPED-MODE": "Mốt của mẫu ghép nhóm",
    "G11-B15-FINITE_SEQUENCE": "Giới hạn hữu hạn của dãy số",
    "G11-B15-INFINITE_SEQUENCE": "Giới hạn vô cực và dãy không có giới hạn",
    "G11-B15-GEOMETRIC": "Cấp số nhân lùi vô hạn",
    "G11-B15-LIMIT_ARITHMETIC": "Tính giới hạn của dãy số",
    "G11-B15-GEOMETRIC_APPLICATION": "Tổng cấp số nhân lùi vô hạn và vận dụng",
    "G11-B16-LIMIT_AT_POINT": "Giới hạn của hàm số tại một điểm",
    "G11-B16-ONE_SIDED": "Giới hạn một phía",
    "G11-B16-INFINITE_LIMIT": "Giới hạn vô cực của hàm số",
    "G11-B16-ALGEBRAIC_TECHNIQUES": "Biến đổi đại số khi tính giới hạn",
    "G11-B16-LIMIT_AT_INFINITY": "Giới hạn của hàm số tại vô cực",
    "G11-B16-REAL_CONTEXT": "Vận dụng giới hạn vào thực tế",
    "G11-B17-CONTINUITY_POINT": "Tính liên tục tại một điểm",
    "G11-B17-ELEMENTARY_CONTINUITY": "Tính liên tục của hàm số sơ cấp",
    "G11-B17-CONTINUITY_OPERATIONS": "Tính liên tục qua các phép toán",
    "G11-B17-ZERO_EXISTENCE": "Chứng minh tồn tại nghiệm nhờ tính liên tục",
    "G11-B17-CONTINUITY_INTERVAL": "Tính liên tục trên khoảng và đoạn",
    "G11-CHVI-INTEGRATED": "Tổng hợp hàm số mũ và lôgarit",
    "G11-CHVII-INTEGRATED": "Tổng hợp quan hệ vuông góc trong không gian",
    "G11-CHVIII-INTEGRATED": "Tổng hợp các quy tắc tính xác suất",
    "G11-B32-EXP_LOG_CHAIN": "Đạo hàm hàm hợp mũ và lôgarit",
    "G11-B33-ACCELERATION": "Gia tốc và đạo hàm",
    "G11-CHIX-INTEGRATED": "Tổng hợp đạo hàm",
    "G12-B01-MONOTONICITY_MEANING": "Ý nghĩa của tính đơn điệu",
    "G12-B01-DERIVATIVE_SIGN": "Dấu đạo hàm và tính đơn điệu",
    "G12-B01-EXTREMA_SIGN_CHANGE": "Cực trị và sự đổi dấu đạo hàm",
    "G12-B01-ZERO_DERIVATIVE_NOT_SUFFICIENT": "Điều kiện đạo hàm bằng không và cực trị",
    "G12-B01-DOMAIN_INTERVALS": "Tập xác định và khoảng đơn điệu",
    "G12-B01-MOTION_CONTEXT": "Vận dụng đạo hàm vào chuyển động",
    "G12-B02-EXTREMA_GLOBAL_MEANING": "Ý nghĩa của giá trị lớn nhất và nhỏ nhất",
    "G12-B02-CLOSED_INTERVAL_EXISTENCE": "Sự tồn tại giá trị lớn nhất, nhỏ nhất trên đoạn",
    "G12-B02-CRITICAL_END_POINTS": "So sánh giá trị tại điểm tới hạn và hai đầu mút",
    "G12-B02-OPEN_DOMAIN_NONATTAINMENT": "Giá trị lớn nhất, nhỏ nhất có thể không đạt trên miền mở",
    "G12-B02-CONSTRAINED_DOMAIN": "Tìm giá trị lớn nhất, nhỏ nhất trên miền ràng buộc",
    "G12-B02-OPTIMIZATION_MODEL": "Mô hình hóa bài toán tối ưu",
    "G12-B03-HORIZONTAL_LIMIT": "Giới hạn và tiệm cận ngang",
    "G12-B03-VERTICAL_ONE_SIDED": "Giới hạn một phía và tiệm cận đứng",
    "G12-B03-OBLIQUE_REMAINDER": "Tiệm cận xiên",
    "G12-B03-REMOVABLE_DISCONTINUITY": "Phân biệt gián đoạn có thể khử và tiệm cận đứng",
    "G12-B03-DOMAIN_SIDED_LIMITS": "Miền xác định và giới hạn một phía",
    "G12-B03-GRAPH_INTERPRETATION": "Đọc các tiệm cận và nhánh đồ thị",
    "G12-B04-SURVEY_WORKFLOW": "Quy trình khảo sát hàm số",
    "G12-B04-CUBIC_VARIATION": "Sự biến thiên của hàm số bậc ba",
    "G12-B04-RATIONAL_VARIATION": "Sự biến thiên của hàm phân thức",
    "G12-B04-INTERCEPTS_LIMITS": "Giao điểm với các trục và giới hạn",
    "G12-B04-CENTER_SYMMETRY": "Tâm đối xứng của đồ thị",
    "G12-B04-READ_VARIATION_TABLE": "Đọc bảng biến thiên",
    "G12-B04-DOMAIN_NONCONNECT": "Miền xác định không liền và các nhánh đồ thị",
    "G12-B05-RATE_INTERPRETATION": "Ý nghĩa tốc độ thay đổi",
    "G12-B05-MOTION_SPEED_ACCELERATION": "Vận tốc, tốc độ và gia tốc",
    "G12-B05-MARGINAL_COST": "Chi phí cận biên",
    "G12-B05-MODEL_VARIABLE_DOMAIN": "Biến và miền xác định của mô hình",
    "G12-B05-OPTIMIZATION_DERIVATIVE": "Tối ưu bằng đạo hàm",
    "G12-B05-BOUNDARY_FEASIBILITY": "Kiểm tra biên và tính khả thi",
    "G12-B05-UNIT_ASSUMPTION_CHECK": "Kiểm tra đơn vị và giả thiết của mô hình",
    "G12-CHI-INTEGRATED_VARIATION_EXTREMA": "Tổng hợp biến thiên và cực trị",
    "G12-CHI-INTEGRATED_ASYMPTOTE_GRAPH": "Tổng hợp tiệm cận và đồ thị",
    "G12-CHI-INTEGRATED_ERROR_DIAGNOSIS": "Nhận biết và sửa lỗi khi khảo sát hàm số",
    "G12-CHI-INTEGRATED_MODEL_RATE_OPTIMUM": "Tổng hợp tốc độ thay đổi và tối ưu",
    "G12-CHIII-B09-O01": "Đọc bảng ghép nhóm và hiểu giới hạn dữ liệu",
    "G12-CHIII-B09-O04": "Tìm nhóm chứa Q₁ và Q₃ theo tần số tích lũy",
    "G12-CHIII-B10-O02": "Hiểu phương sai là bình phương sai lệch trung bình",
    "G12-CHIII-B10-O05": "So sánh mức độ ổn định với cùng thang đo",
    "G12-SGK-YE-O01": "Biến thiên, cực trị và tối ưu hàm số",
    "G12-SGK-YE-O02": "Nguyên hàm và tích phân xác định",
    "G12-SGK-YE-O03": "Ứng dụng tích phân: chuyển động, diện tích, khối tròn xoay",
    "G12-SGK-YE-O04": "Vectơ, hình học Oxyz và kiểm mô hình hình chiếu",
    "G12-SGK-YE-O05": "Thống kê mẫu số liệu ghép nhóm",
    "G12-SGK-YE-O06": "Xác suất có điều kiện và Bayes",
}


def _r3_progress_index():
    """Read-only display index from existing public placements; no scoring data."""
    from pathlib import Path
    root = Path(__file__).resolve().parents[1]
    bank = _topic_bank_module()
    items = bank.record_map()
    interactive = {k for k, q in items.items() if q["exercise_type"] == "INTERACTIVE"}
    nav = (root / "mkdocs.yml").read_text(encoding="utf-8")
    names = {
        m[2]: m[1].strip('"') for m in re.finditer(r'(?m)^[ \t]*- ("?CĐ(\d{2}) · [^\n]+?):[ \t]*$', nav)
    }
    assert len(names) == 22, "R3 progress topic title inventory"
    result = {"sgk": [], "topic": []}
    # Display labels only: use exact outcome names and the existing named
    # practice groups, never a new skill mapping or mastery calculation.
    from collections import defaultdict
    labels_by_skill = defaultdict(set)
    topic_skills = {}
    for n in range(1, 23):
        topic = f"CD{n:02d}"
        source = (root / "docs/thpt-preview/chuyen-de" / topic.lower() / "kien-thuc.md").read_text(encoding="utf-8")
        lines = source.splitlines()
        labels = {}
        for i, line in enumerate(lines):
            marker = re.search(r"\bOUTCOME_ID:\s*([A-Z0-9_-]+)", line)
            if not marker or "LESSON_ID:" not in line:
                continue
            # W1/W2 comments precede the heading; later waves put them
            # immediately after the heading. Accept only adjacent headings.
            before = next((v.strip() for v in reversed(lines[:i]) if v.strip()), "")
            after = next((v.strip() for v in lines[i+1:] if v.strip()), "")
            headings = [v for v in (before, after) if v.startswith("### ")]
            if not headings:
                # Some exact LESSON_ID comments occur inside the same
                # outcome after the introductory paragraph.
                previous = next((v.strip() for v in reversed(lines[:i]) if v.strip().startswith("### ")), "")
                if previous:
                    headings = [previous]
            if len(headings) == 1:
                labels[marker[1]] = re.sub(r"^###\s+\d+(?:\.\d+)*\.?\s*", "", headings[0]).strip()
        for i, line in enumerate(lines):
            marker = re.search(r"\bPRIMARY_OUTCOME:\s*([A-Z0-9_-]+)", line)
            if marker and "ITEM_ID:" in line and marker[1] not in labels:
                previous = next((v.strip() for v in reversed(lines[:i]) if v.strip().startswith("### ")), "")
                if previous:
                    labels[marker[1]] = re.sub(r"^###\s+\d+(?:\.\d+)*\.?\s*", "", previous).strip()
        payload = _topic_bank_payload(topic)
        groups = {}
        practice = {p["item_id"]: p for ps in payload["placements"].values() for p in ps if p.get("group_title")}
        for ps in payload["placements"].values():
            for p in ps:
                ident = p["item_id"]
                if ident not in interactive:
                    continue
                outcome = p.get("outcome_id") or p.get("skill_id")
                name = labels.get(outcome)
                group = p.get("group_title")
                if name:
                    groups.setdefault(name, set()).add(ident)
                    if outcome in items[ident].get("skill_ids", []):
                        labels_by_skill[outcome].add(name)
                elif group:
                    groups.setdefault(group, set()).add(ident)
                else:
                    # FirstTry has an explicit D6 binding to the existing
                    # named Practice group, not an inferred new skill.
                    related = p.get("candidate_use", {}).get("related_practice_item_ids", [])
                    for title in {practice[r]["group_title"] for r in related if r in practice}:
                        groups.setdefault(title, set()).add(ident)
        topic_skills[topic] = [{"title": name, "ids": sorted(ids)} for name, ids in groups.items()]
    # Exact immutable source headings/table labels where the original
    # authoring record explicitly names the same skill ID.
    source_cache = {}
    for ident in interactive:
        q = items[ident]
        blob = q.get("source", {}).get("blob")
        if not blob:
            continue
        if blob not in source_cache:
            source_cache[blob] = bank.git("cat-file", "blob", blob)
        source = source_cache[blob]
        for skill in q.get("skill_ids", []):
            if not isinstance(skill, str) or not re.fullmatch(r"[A-Z0-9_-]+", skill):
                continue
            m = re.search(r"(?m)^#{2,5}\s+(?:Outcome\s+)?" + re.escape(skill) + r"\s+[—–]\s+([^\n]+)$", source)
            if m:
                labels_by_skill[skill].add(m[1].strip())
            else:
                # Exact source tables use either ID | Vietnamese label
                # or ID | Bxx | Vietnamese label.
                m = re.search(r"(?m)^\|\s*`?" + re.escape(skill) + r"`?\s*\|\s*(?:B\d+\s*\|\s*)?([^|\n]+)\|", source)
                if m and re.search(r"[àáạảãâăèéẹẻẽêìíịỉĩòóọỏõôơùúụủũưỳýỵỷỹđ]", m[1], re.I):
                    labels_by_skill[skill].add(m[1].strip())
    for grade in (10, 11, 12):
        prefix = "" if grade == 10 else f"lop-{grade}/"
        pages = root / "docs/thpt-preview/sgk" / prefix
        placements = bank.load(bank.BANK / "placements" / f"sgk-g{grade}.json")
        chapters = {}
        for p in placements:
            ident = p["item_id"]
            if ident not in interactive:
                continue
            parts = p["collection"].split(":")
            assert parts[:2] == ["SGK", f"G{grade}"], p
            ch = parts[2]
            if ch == "SUPPLEMENT":
                # Existing receipt namespace distinguishes EXP and YEAR.
                kind = "YEAR" if parts[3] == "YEAR" else "EXP"
                key = f"SUPPLEMENT_{kind}"
                title = "Ôn tập cuối năm" if kind == "YEAR" else "Hoạt động thực hành và trải nghiệm"
                route = (("bo-sung/luyen-tap-on-tap-cuoi-nam/" if grade == 11 else "on-tap-cuoi-nam/luyen-tap/") if kind == "YEAR" else "bo-sung/luyen-tap-trai-nghiem/")
            else:
                key, title, route = ch, "Chương " + ch[2:], "chuong-" + ch[2:].lower() + "/"
                chapter_file = pages / (route.rstrip("/") + ".md")
                if chapter_file.is_file():
                    heading = re.search(r"(?m)^#\s+(.+)$", chapter_file.read_text(encoding="utf-8"))
                    if heading:
                        title = re.sub(r"^(?:Toán|Lớp)\s+\d+\s*·\s*", "", heading[1]).strip()
            group = chapters.setdefault(key, {"key": key, "title": title,
                "route": "../sgk/" + prefix + route, "ids": set(), "lessons": {}, "skills": {}})
            group["ids"].add(ident)
            skill = p.get("skill_id") or p.get("outcome_id")
            for key in ([skill] if skill else items[ident].get("skill_ids", [])):
                named = labels_by_skill.get(key, set())
                # Existing unambiguous labels stay unchanged. Translate only
                # legacy/ambiguous display labels for exact existing IDs.
                label = next(iter(named)) if len(named) == 1 else _R3_SGK_DISPLAY_LABELS.get(key)
                if label:
                    group["skills"].setdefault(label, set()).add(ident)
            if ch != "SUPPLEMENT" and re.fullmatch(r"B\d+", parts[3]):
                n = int(parts[3][1:])
                lesson = group["lessons"].setdefault(n, {"ids": set()})
                lesson["ids"].add(ident)
        for group in chapters.values():
            group["ids"] = sorted(group["ids"])
            group["skills"] = [{"title": name, "ids": sorted(ids)} for name, ids in sorted(group["skills"].items())]
            lessons = []
            for n, row in sorted(group["lessons"].items()):
                file = pages / ("chuong-" + group["key"][2:].lower()) / f"bai-{n}.md"
                label = re.search(r"(?m)^#\s+(.+)$", file.read_text(encoding="utf-8"))
                assert label, file
                title = re.sub(r"^Toán\s+\d+\s*·\s*", "", label[1]).strip()
                lessons.append({"number": n, "title": title, "route": group["route"] + f"bai-{n}/", "ids": sorted(row["ids"])})
            group["lessons"] = lessons
        order = ["CH"+x for x in ("I","II","III","IV","V","VI","VII","VIII","IX")] + ["SUPPLEMENT_EXP","SUPPLEMENT_YEAR"]
        result["sgk"].append({"grade": grade, "chapters": [chapters[k] for k in order if k in chapters]})
    for n in range(1, 23):
        topic = f"CD{n:02d}"
        payload = _topic_bank_payload(topic)
        result["topic"].append({"key": topic, "title": names[f"{n:02d}"], "route": "../chuyen-de/"+topic.lower()+"/kien-thuc/",
            "ids": sorted(k for k, q in payload["items"].items() if q["exercise_type"] == "INTERACTIVE"), "skills": topic_skills[topic]})
    assert sum(len(c["lessons"]) for g in result["sgk"] for c in g["chapters"]) == 79, "R3 progress lesson inventory"
    return result


def _thcs_progress_index():
    # Read-only projection from the same canonical READY pages and placements.
    # Never publish stems, options, keys, rubrics or a second question bank.
    result=[]
    for (grade,roman),profile in _thcs_active_profiles().items():
        pages,payloads=_thcs_preview(grade,roman)
        bank=payloads["luyen-tap"]
        lessons=[]
        for n in profile["lessons"]:
            rows=[p for ps in bank["placements"].values() for p in ps if p["remediation_lesson"]==n]
            items=[{"id":p["item_id"],"version":bank["items"][p["item_id"]]["content_version"],
                    "skills":bank["items"][p["item_id"]]["skill_ids"]} for p in rows]
            title=pages[f"bai-{n}"].splitlines()[0].split(" · ",1)[1]
            lessons.append({"number":n,"title":title,"route":f"../hoc-theo-lop/lop-{grade}/chuong-{roman}/bai-{n}/","items":items})
        result.append({"grade":grade,"chapter":profile["chapter"],"title":profile["title"],"lessons":lessons})
    # Reuse exact legacy display labels; never infer a Family from a tag.
    import json
    from pathlib import Path
    registry=Path(__file__).resolve().parents[1]/"docs/assets/data/curriculum/skill-taxonomy-v2-registry-r1.json"
    candidates={}
    for row in json.loads(registry.read_text(encoding="utf-8")).get("legacy_mappings",[]):
        if row.get("legacy_id") and row.get("label"):
            candidates.setdefault(row["legacy_id"],set()).add(row["label"])
    labels={k:next(iter(v)) for k,v in candidates.items() if len(v)==1}
    return {"schema":"slm-thcs-progress-read-v1","chapters":result,"skill_labels":labels}


def on_post_page(output, page, config, **kwargs):
    """Generated public exercise projection, not an editable learner source."""
    import json
    src = page.file.src_uri
    if src in ("tien-do-hoc-tap/index.md","ban-do-ky-nang/index.md") and _thcs_active_profiles():
        payload=json.dumps(_thcs_progress_index(),ensure_ascii=False,sort_keys=True,separators=(",",":"))
        payload=payload.replace("<","\\u003c").replace(">","\\u003e").replace("&","\\u0026")
        if output.count("</head>")!=1 or 'id="slm-thcs-progress-index"' in output:
            raise RuntimeError("THCS progress read index boundary")
        return output.replace("</head>",'<script type="application/json" id="slm-thcs-progress-index">'+payload+'</script></head>',1)
    match=re.fullmatch(r"hoc-theo-lop/lop-([6-9])/chuong-(i|ii|iii|iv|v|vi|vii|viii|ix|x)/(bai-\d+|luyen-tap|tu-kiem-tra-chuong|tu-luan)\.md",src)
    if match:
        grade,roman,part=int(match.group(1)),match.group(2),match.group(3)
        if (grade,roman) in _thcs_active_profiles():
            record=_thcs_preview(grade,roman)[1][part]
            payload=json.dumps(record,ensure_ascii=False,sort_keys=True,separators=(",",":")).replace("<","\\u003c").replace(">","\\u003e").replace("&","\\u0026")
            # The route contract reads generated metadata before footer JS
            # runs. Public self-check disclosure is still controlled by Submit.
            if output.count("</head>")!=1 or 'id="slm-sgk-public-bank"' in output:
                raise RuntimeError("THCS SGK projection boundary mismatch")
            return output.replace("</head>", '\n<script type="application/json" id="slm-sgk-public-bank">'+payload+'</script>\n</head>',1)
    # Isolated SGK pilot build only until exact consumer/QA and publish scope
    # are approved. Production and other SGK chapters remain unchanged.
    import os
    # Separate opt-in preview for the four supplement consumers; never LIVE by default.
    if _sgk_preview_enabled("SLM_SGK_G12_SUPPLEMENT_PREVIEW"):
        supplement_routes = {
            "thpt-preview/sgk/lop-12/bo-sung/luyen-tap-trai-nghiem.md": ("EXP", "practice", "thpt-g12-exp01-exp02-r01.js"),
            "thpt-preview/sgk/lop-12/bo-sung/tu-kiem-tra-trai-nghiem.md": ("EXP", "selfcheck", "thpt-g12-exp01-exp02-r01.js"),
            "thpt-preview/sgk/lop-12/on-tap-cuoi-nam/luyen-tap.md": ("YEAR", "practice", "thpt-g12-yearend-r00.js"),
            "thpt-preview/sgk/lop-12/on-tap-cuoi-nam/tu-kiem-tra.md": ("YEAR", "selfcheck", "thpt-g12-yearend-r00.js"),
        }
        if src in supplement_routes:
            group, mode, consumer = supplement_routes[src]
            cache_key = (12, "SUPPLEMENT_" + group, mode)
            if cache_key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[cache_key] = _topic_bank_module().build_sgk_g12_supplement_candidate(group, mode)
            record = dict(_SGK_G10_CANDIDATES[cache_key], status="SGK_PUBLIC_BANK")
            payload = json.dumps(record, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
            payload = payload.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
            if output.count("</body>") != 1 or 'id="slm-sgk-public-bank"' in output:
                raise RuntimeError("SGK supplement projection boundary mismatch: " + src)
            from pathlib import Path
            import hashlib
            root = Path(__file__).resolve().parents[1] / "docs"
            for name in ("thpt-golden-runtime-v1.js", "thpt-topic01-release-tabs-v1.js", consumer):
                asset = "assets/javascripts/" + name
                version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
                pattern = r'(src="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
                output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
                if count != 1:
                    raise RuntimeError("SGK supplement cache binding mismatch: " + src + " " + asset)
            if mode == "practice":
                asset = "assets/stylesheets/thpt-g12-exp01-exp02-r01.css"
                version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
                pattern = r'(href="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
                output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
                if count != 1:
                    raise RuntimeError("SGK supplement CSS cache binding mismatch: " + src)
            return output.replace("</body>", '\n<script type="application/json" id="slm-sgk-public-bank">' + payload + '</script>\n</body>', 1)
    if _sgk_preview_enabled("SLM_SGK_G11_SUPPLEMENT_PREVIEW"):
        supplement_routes = {
            "thpt-preview/sgk/lop-11/bo-sung/luyen-tap-trai-nghiem.md": ("EXP", "practice", "thpt-g11-supplement-p99-p109-r00.js"),
            "thpt-preview/sgk/lop-11/bo-sung/tu-kiem-tra-trai-nghiem.md": ("EXP", "selfcheck", "thpt-g11-supplement-p99-p109-r00.js"),
            "thpt-preview/sgk/lop-11/bo-sung/luyen-tap-on-tap-cuoi-nam.md": ("YEAR", "practice", "thpt-g11-supplement-p99-p109-r00.js"),
            "thpt-preview/sgk/lop-11/bo-sung/tu-kiem-tra.md": ("YEAR", "selfcheck", "thpt-g11-supplement-p99-p109-r00.js"),
        }
        if src in supplement_routes:
            group, mode, consumer = supplement_routes[src]
            cache_key = (11, "SUPPLEMENT_" + group, mode)
            if cache_key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[cache_key] = _topic_bank_module().build_sgk_g11_supplement_candidate(group, mode)
            record = dict(_SGK_G10_CANDIDATES[cache_key], status="SGK_PUBLIC_BANK")
            payload = json.dumps(record, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
            payload = payload.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
            if output.count("</body>") != 1 or 'id="slm-sgk-public-bank"' in output:
                raise RuntimeError("SGK supplement projection boundary mismatch: " + src)
            from pathlib import Path
            import hashlib
            root = Path(__file__).resolve().parents[1] / "docs"
            for name in ("thpt-golden-runtime-v1.js", "thpt-topic01-release-tabs-v1.js", consumer):
                asset = "assets/javascripts/" + name
                version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
                pattern = r'(src="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
                output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
                if count != 1:
                    raise RuntimeError("SGK supplement cache binding mismatch: " + src + " " + asset)
            if mode == "practice":
                asset = "assets/stylesheets/thpt-g11-supplement-p99-p109-r00.css"
                version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
                pattern = r'(href="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
                output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
                if count != 1:
                    raise RuntimeError("SGK supplement CSS cache binding mismatch: " + src)
            return output.replace("</body>", '\n<script type="application/json" id="slm-sgk-public-bank">' + payload + '</script>\n</body>', 1)
    if _sgk_preview_enabled("SLM_SGK_G10_FIRST_TRY_PREVIEW") or _sgk_preview_enabled("SLM_SGK_G11_FIRST_TRY_PREVIEW") or _sgk_preview_enabled("SLM_SGK_G12_FIRST_TRY_PREVIEW") or _sgk_preview_enabled("SLM_SGK_WRITTEN_LIBRARY_PREVIEW"):
        module=_topic_bank_module()
        path="docs/"+src
        g10=_sgk_preview_enabled("SLM_SGK_G10_FIRST_TRY_PREVIEW") and module.sgk_g10_first_try_collection(path)
        g11=_sgk_preview_enabled("SLM_SGK_G11_FIRST_TRY_PREVIEW") and module.sgk_g11_first_try_collection(path)
        g12=_sgk_preview_enabled("SLM_SGK_G12_FIRST_TRY_PREVIEW") and module.sgk_g12_first_try_collection(path)
        written=_sgk_preview_enabled("SLM_SGK_WRITTEN_LIBRARY_PREVIEW") and module.sgk_written_library_profile(path)
        if g10 or g11 or g12 or written:
            key=("G10_FIRST_TRY",) if g10 else ("G11_FIRST_TRY",) if g11 else ("G12_FIRST_TRY",) if g12 else ("WRITTEN_LIBRARY",)
            if key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[key]=(module.build_sgk_g10_first_try_candidates() if g10 else module.build_sgk_g11_first_try_candidates() if g11 else module.build_sgk_g12_first_try_candidates() if g12 else module.build_sgk_written_library_candidates())
            record=dict(_SGK_G10_CANDIDATES[key][path],status="SGK_PUBLIC_BANK")
            payload=json.dumps(record,ensure_ascii=False,sort_keys=True,separators=(",",":")).replace("<","\\u003c").replace(">","\\u003e").replace("&","\\u0026")
            if output.count("</body>")!=1 or 'id="slm-sgk-public-bank"' in output:
                raise RuntimeError("SGK FirstTry public boundary: "+src)
            from pathlib import Path
            import hashlib
            root=Path(__file__).resolve().parents[1]/"docs"
            for name in ("thpt-golden-runtime-v1.js","thpt-topic01-release-tabs-v1.js","thpt-r4-preview.js","thpt-g10-reviewed-selfcheck-v1.js","thpt-g11-reviewed-selfcheck-v1.js"):
                asset="assets/javascripts/"+name
                version=hashlib.sha256((root/asset).read_bytes()).hexdigest()[:16]
                pattern=r'(src="[^"]*'+re.escape(asset)+r')(?:\?v=[a-f0-9]{16})?"'
                output,count=re.subn(pattern,lambda m:m[1]+"?v="+version+'"',output)
                if count!=1:
                    raise RuntimeError("SGK FirstTry cache binding: "+src+" "+asset)
            return output.replace("</body>",'\n<script type="application/json" id="slm-sgk-public-bank">'+payload+'</script>\n</body>',1)
    for grade, chapter in ([(g,c) for g in (10,11) for c in ("CHI","CHII","CHIII","CHIV","CHV","CHVI","CHVII","CHVIII","CHIX")] +
                           [(12,c) for c in ("CHI","CHII","CHIII","CHIV","CHV","CHVI")]):
        pilot = grade == 10 and chapter in ("CHI", "CHII")
        flag = f"SLM_SGK_G10_{chapter}_PREVIEW" if pilot else f"SLM_SGK_G{grade}_END_BATCH_PREVIEW"
        cache_key = (grade,chapter)
        path = "docs/" + src
        practice_batch = (grade==10 and chapter in ("CHIII","CHIV","CHV","CHVI","CHVII","CHVIII","CHIX")
                          and _sgk_preview_enabled("SLM_SGK_G10_PRACTICE_BATCH_PREVIEW")
                          and path==_topic_bank_module().sgk_g10_practice_route(chapter))
        practice_batch = practice_batch or (grade==11 and chapter in ("CHI","CHII","CHIII","CHIV","CHV","CHVI","CHVII","CHVIII","CHIX")
                          and _sgk_preview_enabled("SLM_SGK_G11_PRACTICE_BATCH_PREVIEW")
                          and path==_topic_bank_module().sgk_g11_practice_route(chapter))
        practice_batch = practice_batch or (grade==12 and chapter in ("CHI","CHII","CHIII","CHIV","CHV","CHVI")
                          and _sgk_preview_enabled("SLM_SGK_G12_PRACTICE_BATCH_PREVIEW")
                          and path==_topic_bank_module().sgk_g12_practice_route(chapter))
        if not practice_batch and not _sgk_preview_enabled(flag):
            continue
        module = _topic_bank_module()
        if practice_batch:
            cache_key = (grade,chapter,"practice")
            if cache_key not in _SGK_G10_CANDIDATES:
                builder = {10:module.build_sgk_g10_practice_candidate,11:module.build_sgk_g11_practice_candidate,12:module.build_sgk_g12_practice_candidate}[grade]
                _SGK_G10_CANDIDATES[cache_key] = {path:builder(chapter)}
            payload_record = _SGK_G10_CANDIDATES[cache_key][path]
        elif pilot:
            if path not in module.sgk_g10_routes(chapter):
                continue
            if cache_key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[cache_key], _ = module.build_sgk_g10_candidate(chapter)
            payload_record = _SGK_G10_CANDIDATES[cache_key][path]
        else:
            route = {10:module.sgk_g10_end_route,11:module.sgk_g11_end_route,12:module.sgk_g12_end_route}[grade]
            builder = {10:module.build_sgk_g10_end_candidate,11:module.build_sgk_g11_end_candidate,12:module.build_sgk_g12_end_candidate}[grade]
            if path != route(chapter):
                continue
            if cache_key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[cache_key] = {path: builder(chapter)}
            payload_record = _SGK_G10_CANDIDATES[cache_key][path]
        if grade == 12 and not practice_batch:
            # END only: keep mixed Practice legacy shell/Written/D6 intact.
            asset = module.sgk_g12_end_legacy_script(chapter)
            pattern = r'<script\b[^>]*\bsrc="[^"]*' + re.escape(asset) + r'(?:\?[^"]*)?"[^>]*>\s*</script>'
            output, removed = re.subn(pattern, "", output)
            if removed != 1:
                raise RuntimeError("SGK G12 legacy renderer boundary mismatch: " + src)
        record = dict(payload_record, status="SGK_PUBLIC_BANK")
        payload = json.dumps(record, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
        payload = payload.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
        if output.count("</body>") != 1 or 'id="slm-sgk-public-bank"' in output:
            raise RuntimeError("SGK generated bank boundary mismatch: " + src)
        # Pin only the changed SGK runtime assets on the five active routes.
        # The existing assembly pins Topic assets independently; no new bank copy.
        from pathlib import Path
        import hashlib
        root = Path(__file__).resolve().parents[1] / "docs"
        extra = ("assets/javascripts/thpt-g12-golden-formative-modal-v1.js",
                 "assets/stylesheets/thpt-g12-golden-formative-modal-v1.css") if grade==12 and practice_batch else ()
        for asset in ("assets/javascripts/thpt-golden-runtime-v1.js",
                      "assets/javascripts/thpt-topic01-release-tabs-v1.js",
                      "assets/javascripts/thpt-r4-preview.js",
                      "assets/javascripts/thpt-g10-reviewed-selfcheck-v1.js",
                      "assets/javascripts/thpt-g11-reviewed-selfcheck-v1.js") + extra:
            version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
            attr = "href" if asset.endswith(".css") else "src"
            pattern = r'(' + attr + r'="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
            output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
            if count != 1:
                raise RuntimeError("SGK runtime cache binding mismatch: " + src + " " + asset)
        return output.replace("</body>", '\n<script type="application/json" id="slm-sgk-public-bank">' + payload + '</script>\n</body>', 1)
    match = re.fullmatch(r"thpt-preview/chuyen-de/(cd(?:0[1-9]|1[0-9]|2[0-2]))/(?:kien-thuc|luyen-tap|tu-kiem-tra)\.md", src)
    if src == "thpt-preview/thu-vien/ban-do-ky-nang.md":
        progress = json.dumps(_r3_progress_index(), ensure_ascii=False, sort_keys=True, separators=(",", ":")).replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
        return output.replace("</body>", '<script type="application/json" id="slm-r3-progress-index">' + progress + '</script></body>', 1)
    if not match and src != "thpt-preview/tien-do.md":
        return output
    topic = match.group(1).upper() if match else "CD01"
    element_id = "slm-cd01-public-bank" if topic == "CD01" else "slm-topic-public-bank"
    payload = json.dumps(_topic_bank_payload(topic), ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    payload = payload.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
    if output.count("</body>") != 1 or f'id="{element_id}"' in output:
        raise RuntimeError("Generated Topic bank boundary mismatch: " + src)
    scripts = '\n<script type="application/json" id="' + element_id + '">' + payload + '</script>\n'
    if not match:
        index = {t: sorted(q["item_id"] for q in _topic_bank_payload(t)["items"].values() if q["exercise_type"] == "INTERACTIVE")
                 for t in (f"CD{n:02d}" for n in range(1, 23))}
        scripts += '<script type="application/json" id="slm-topic-progress-index">' + json.dumps(index, sort_keys=True) + '</script>\n'
        progress = json.dumps(_r3_progress_index(), ensure_ascii=False, sort_keys=True, separators=(",", ":")).replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
        scripts += '<script type="application/json" id="slm-r3-progress-index">' + progress + '</script>\n'
    return output.replace("</body>", scripts + '</body>', 1)
, reference)
        headings = re.findall(r'(?m)^#{1,6} [^\n]*$', reference)
        raw_ids = re.findall(r"""(?i)\bid\s*=\s*["']([^"']+)["']""", reference)
        if len(ids) != len(headings) or raw_ids or len(set(ids)) != len(ids):
            raise RuntimeError("THCS CĐ draft reference IDs: " + src_path)
        if any(re.search(r'\{\s*#' + re.escape(i) + r'\s*\}|id=["\']' + re.escape(i) + r'["\']', view)
               for i in ids):
            raise RuntimeError("THCS CĐ duplicate reference alias: " + src_path)
        aliases = "\n".join(f'<span id="{i}"></span>' for i in ids)
        return view.rstrip() + "\n\n" + aliases + "\n"

    if os.environ.get("SLM_THCS_CD_GOLDEN_PILOT") == "1" and src_path in expanded_knowledge:
        topic, previous, following = expanded_knowledge[src_path]
        markdown = project_knowledge_without_draft_reference(markdown)
        start, finish = "\n## 1. ", "\n**Ôn lại:**"
        if markdown.count(start) != 1 or markdown.count(finish) != 1:
            raise RuntimeError("THCS CĐ Golden canonical boundary: " + src_path)
        links = (f'<a href="../{previous}/">← Chuyên đề trước</a>' if previous else '')
        links += (f'<a href="../{following}/">Chuyên đề sau →</a>'
                  '<a href="bai-tap/">Luyện tập</a><a href="tu-kiem-tra/">Tự kiểm tra</a>')
        nav = ('<div class="topic01-release-nav"><nav class="thpt-sgk-lesson-nav" aria-label="Điều hướng chuyên đề">'
               + links + '</nav></div>')
        begin = f'\n\n{nav}\n\n<div data-thcs-cd-golden-start="{topic}" hidden></div>\n'
        end = f'\n\n<div data-thcs-cd-golden-end="{topic}" hidden></div>\n'
        view = markdown.replace(start, begin + start, 1).replace(finish, end + finish, 1)
        # Same Markdown block-boundary treatment as the approved pilot.
        view, _ = re.subn(
            r"(?m)(^>[^\n]*\n)\n(?=>)",
            r'\1\n<div hidden data-thcs-cd-quote-boundary="1"></div>\n\n',
            view,
        )
        return view
    if os.environ.get("SLM_THCS_CD_GOLDEN_PILOT") == "1" and src_path in pilot_topics:
        topic, previous, following = pilot_topics[src_path]
        markdown = project_knowledge_without_draft_reference(markdown)
        start = "\n## 1. "
        finish = "\n**Ôn lại:**"
        if markdown.count(start) != 1 or markdown.count(finish) != 1:
            raise RuntimeError("THCS CĐ Golden canonical boundary: " + src_path)
        nav = (
            '<div class="topic01-release-nav"><nav class="thpt-sgk-lesson-nav" aria-label="Điều hướng chuyên đề">'
            f'<a href="../{previous}/">← Chuyên đề trước</a>'
            f'<a href="../{following}/">Chuyên đề sau →</a>'
            '<a href="bai-tap/">Luyện tập</a>'
            '<a href="tu-kiem-tra/">Tự kiểm tra</a></nav></div>'
        )
        # Leave the readable original DOM as fallback; never clone bank content.
        begin = f'\n\n{nav}\n\n<div data-thcs-cd-golden-start="{topic}" hidden></div>\n'
        end = f'\n\n<div data-thcs-cd-golden-end="{topic}" hidden></div>\n'
        view = markdown.replace(start, begin + start, 1).replace(finish, end + finish, 1)
        # Markdown merges adjacent quote paragraphs across an empty line.
        # Preserve each source block as a separate semantic card before rendering.
        # A hidden raw HTML block is a real Markdown block boundary.
        view, quote_boundaries = re.subn(
            r"(?m)(^>[^\n]*\n)\n(?=>)",
            r'\1\n<div hidden data-thcs-cd-quote-boundary="1"></div>\n\n',
            view,
        )
        if quote_boundaries != {"10": 2, "19": 1}[topic]:
            raise RuntimeError("THCS CĐ Golden quote boundary: " + src_path)
        # The four Golden navigation links already cover this historical footer.
        footer = (
            r"(?m)^\[Luyện tập\]\(bai-tap\.md\) · "
            r"\[Tự kiểm tra mức độ sẵn sàng\]\(tu-kiem-tra\.md\) · "
            r"\[Chuyên đề trước\]\(\.\./" + re.escape(previous) + r"/index\.md\) · "
            r"\[Chuyên đề sau\]\(\.\./" + re.escape(following) + r"/index\.md\)\.[ \t]*$"
        )
        view, count = re.subn(footer, "", view)
        if count != 1:
            raise RuntimeError("THCS CĐ Golden navigation boundary: " + src_path)
        return view
    if src_path in _NEXT_PILOT_PRACTICE:
        return _interactive_only_next_pilot(src_path)
    if re.fullmatch(r"kien-thuc/\d\d-[^/]+/index\.md", src_path):
        # MkDocs loads hooks by absolute filepath, without exposing the hooks package.
        # Load sibling editor by explicit file location (keeps source documents intact).
        import importlib.util
        from pathlib import Path
        spec = importlib.util.spec_from_file_location(
            "math_knowledge_editorial_r19", Path(__file__).with_name("knowledge_editorial_r19.py"))
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        view = module.transform(markdown, src_path)
        topic_id = "CT" + src_path.split("/")[1][:2]
        if topic_id not in ("CT01", "CT10"):
            # CT10 already has its real 10-row Entrance10 action table from R4.
            # The other §6 editorial links are validated against real banks.
            exam_spec = importlib.util.spec_from_file_location(
                "math_entrance10_links_r20",
                Path(__file__).with_name("entrance10_links_r20.py"))
            exam_module = importlib.util.module_from_spec(exam_spec)
            exam_spec.loader.exec_module(exam_module)
            view = exam_module.augment_exam_links(view, topic_id)
        return _unwrap_topic_actions(view)
    return markdown



# One generated projection per topic per build; canonical files remain the
# authority. Cache only in the build process, never as another editable bank.
_TOPIC_BANK_MODULE = None
_TOPIC_BANK_PAYLOADS = {}
_SGK_G10_CANDIDATES = {}



def _topic_bank_module():
    global _TOPIC_BANK_MODULE
    if _TOPIC_BANK_MODULE is None:
        from pathlib import Path
        import importlib.util
        root = Path(__file__).resolve().parents[1]
        if not (root / "prototypes/thpt/shared-items/exercise-bank/import-manifest.json").exists():
            raise RuntimeError("Canonical Topic bank missing during build")
        spec = importlib.util.spec_from_file_location("slm_bank_projection", root / "scripts/build-thpt-shared-exercise-projection.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        _TOPIC_BANK_MODULE = module
    return _TOPIC_BANK_MODULE


def _topic_bank_payload(topic):
    if topic not in _TOPIC_BANK_PAYLOADS:
        _TOPIC_BANK_PAYLOADS[topic] = _topic_bank_module().build_topic_projection(topic)
    return _TOPIC_BANK_PAYLOADS[topic]



# UI-only Vietnamese labels for existing public SGK skill IDs. No new skill,
# association, scoring, or canonical content. Prefer an unambiguous existing
# author label; these translations/short labels describe the exact public
# placement/skill and its linked source outcome (R01 #1091, 04/12).
_R3_SGK_DISPLAY_LABELS = {
    "G10-B02-MEMBERSHIP_SUBSET": "Phần tử thuộc tập hợp và tập con",
    "G10-B02-DIFFERENCE": "Hiệu hai tập hợp",
    "G10-B02-SET_EQUALITY": "Hai tập hợp bằng nhau",
    "G10-B05-CALCULATOR_ANGLE": "Dùng máy tính tìm góc",
    "G10-B09-DECOMP_S1": "Phân tích vectơ theo hai vectơ",
    "G10-B12-ABS_ERROR": "Sai số tuyệt đối",
    "G10-B12-CALCULATOR_APPROX": "Dùng máy tính tìm số gần đúng",
    "G10-B12-CALCULATOR": "Dùng máy tính cầm tay",
    "G10-B13-MEAN": "Số trung bình",
    "G10-B13-MEDIAN": "Trung vị",
    "G10-B14-RANGE_IQR": "Khoảng biến thiên và khoảng tứ phân vị",
    "G10-B14-VARIANCE": "Phương sai",
    "FUNCTION_MAPPING": "Nhận biết hàm số",
    "FUNCTION_DOMAIN": "Tập xác định của hàm số",
    "FUNCTION_PIECEWISE": "Hàm số cho bởi nhiều công thức",
    "FUNCTION_MONOTONICITY": "Đồng biến và nghịch biến",
    "FUNCTION_MODELING": "Mô hình hóa bằng hàm số",
    "FUNCTION_GRAPH_MEMBERSHIP": "Điểm thuộc đồ thị hàm số",
    "QUAD_SIGN": "Xét dấu tam thức bậc hai",
    "QUAD_DOUBLE_ROOT_SIGN": "Dấu tam thức có nghiệm kép",
    "QUAD_INEQUALITY": "Bất phương trình bậc hai",
    "QUAD_PARAMETER": "Tam thức bậc hai chứa tham số",
    "QUAD_MODELING": "Mô hình hóa bằng bất phương trình bậc hai",
    "RADICAL_CONDITION": "Điều kiện của phương trình chứa căn",
    "RADICAL_TWO_SIDES": "Phương trình có căn ở hai vế",
    "RADICAL_FILTER": "Thử và loại nghiệm ngoại lai",
    "RADICAL_DOMAIN": "Miền xác định của phương trình chứa căn",
    "RADICAL_MODELING": "Mô hình hóa bằng phương trình chứa căn",
    "B15_OUT_01": "Nhận biết hàm số",
    "B15_OUT_02": "Tập xác định và tập giá trị",
    "B15_OUT_03": "Điểm thuộc đồ thị hàm số",
    "B15_OUT_04": "Đồng biến và nghịch biến",
    "B15_OUT_05": "Vận dụng hàm số cho bởi nhiều công thức",
    "B16_OUT_01": "Nhận biết hàm số bậc hai",
    "B16_OUT_02": "Đỉnh, trục đối xứng và hướng mở của parabol",
    "B16_OUT_03": "Vẽ và đọc đồ thị parabol",
    "B16_OUT_04": "Giá trị lớn nhất, nhỏ nhất và tính đơn điệu",
    "B16_OUT_05": "Vận dụng hàm số bậc hai",
    "B17_OUT_01": "Xét dấu tam thức bậc hai",
    "B17_OUT_02": "Dấu tam thức có nghiệm kép",
    "B17_OUT_03": "Bất phương trình bậc hai",
    "B17_OUT_04": "Tam thức bậc hai chứa tham số",
    "B17_OUT_05": "Vận dụng bất phương trình bậc hai",
    "B18_OUT_01": "Phương trình có căn ở hai vế",
    "B18_OUT_02": "Điều kiện của phương trình chứa căn",
    "B18_OUT_03": "Thử và loại nghiệm ngoại lai",
    "B18_OUT_04": "Vận dụng phương trình chứa căn",
    "COUNT_ADDITION": "Quy tắc cộng",
    "COUNT_MULTIPLICATION": "Quy tắc nhân",
    "COUNT_REPETITION": "Đếm khi được phép lặp",
    "COUNT_PRODUCT_PATH": "Đếm đường đi theo quy tắc nhân",
    "COUNT_DISJOINT_OPTIONS": "Đếm các lựa chọn không trùng nhau",
    "COUNT_MENU": "Đếm cách kết hợp thực đơn",
    "PERMUTATION": "Hoán vị",
    "ARRANGEMENT": "Chỉnh hợp",
    "COMBINATION": "Tổ hợp",
    "ARRANGEMENT_WITH_ROLES": "Chỉnh hợp có phân vai",
    "PERMUTATION_LETTERS": "Hoán vị chữ cái",
    "COMBINATION_TWO_GROUPS": "Tổ hợp từ hai nhóm",
    "BINOMIAL_COEFFICIENT": "Hệ số nhị thức Newton",
    "BINOMIAL_X_POWER": "Hệ số của một lũy thừa",
    "BINOMIAL_NEGATIVE_COEFF": "Hệ số trong khai triển có dấu trừ",
    "BINOMIAL_CONSTANT_TERM": "Số hạng không chứa biến",
    "BINOMIAL_COMPOSITE_COEFF": "Hệ số của biểu thức ghép",
    "BINOMIAL_SECOND_HIGHEST": "Hệ số của số hạng bậc cao thứ hai",
    "COUNT_CASES_NO_REPEAT": "Chia trường hợp khi đếm không lặp",
    "COUNT_MIXED_SUM_PRODUCT": "Kết hợp quy tắc cộng và nhân",
    "COMBINATION_AT_LEAST_ONE": "Tổ hợp có điều kiện ít nhất một",
    "PERMUTATION_ADJACENT": "Hoán vị có điều kiện đứng cạnh nhau",
    "BINOMIAL_COEFF_NEGATIVE": "Hệ số trong khai triển có dấu trừ",
    "BINOMIAL_ODD_COEFF_SUM": "Tổng hệ số của các số hạng bậc lẻ",
    "G10-B25-CONSTANT_TERM": "Số hạng không chứa biến",
    "G10-B23-ADDITION": "Quy tắc cộng",
    "G10-B23-MULTIPLICATION": "Quy tắc nhân",
    "G10-B23-DIGIT_COUNT": "Đếm số lập từ các chữ số",
    "G10-B23-CASE_SPLIT": "Chia trường hợp khi đếm",
    "G10-B24-PERMUTATION": "Hoán vị",
    "G10-B24-ARRANGEMENT": "Chỉnh hợp",
    "G10-B24-COMBINATION": "Tổ hợp",
    "G10-B24-CONSTRAINTS": "Đếm có điều kiện",
    "G10-B25-NEWTON_EXPANSION": "Khai triển nhị thức Newton",
    "G10-B25-COEFFICIENT_SIGN": "Dấu của hệ số nhị thức",
    "G10-B25-COEFFICIENT_SUM": "Tổng các hệ số",
    "G10-B26-EXPERIMENT_SAMPLE_SPACE": "Phép thử và không gian mẫu",
    "G10-B26-CLASSICAL_RATIO": "Tính xác suất theo định nghĩa cổ điển",
    "G10-B26-COMPLEMENT": "Biến cố đối",
    "G10-B26-EVENT_SUBSET": "Biến cố là tập con của không gian mẫu",
    "G10-B26-SCOPE_SMALL_PROBABILITY": "Ý nghĩa của xác suất nhỏ",
    "G10-B27-TREE_SEQUENCE": "Sơ đồ cây cho phép thử nhiều bước",
    "G10-B27-COUNTING_OUTCOMES": "Đếm kết quả thuận lợi",
    "G10-B27-COMPLEMENT_PROBABILITY": "Tính xác suất qua biến cố đối",
    "G10-B27-MULTISTEP_CONTEXT": "Xác suất trong tình huống nhiều bước",
    "G10-B27-EQUIPROBABLE_MODELLING": "Mô hình các kết quả đồng khả năng",
    "G11-B04-COS_EQ": "Phương trình lượng giác cosin",
    "G11-B01-SIGNED_ROTATION": "Góc lượng giác có hướng",
    "G11-B01-COTERMINAL": "Các góc có cùng tia cuối",
    "G11-B01-UNIT_CIRCLE": "Đường tròn lượng giác",
    "G11-B01-TRIG_DOMAIN": "Điều kiện xác định của giá trị lượng giác",
    "G11-B07-GP-SUM": "Tổng các số hạng của cấp số nhân",
    "G11-B08-FREQUENCY-TABLE": "Bảng tần số ghép nhóm",
    "G11-B09-GROUPED-MEAN": "Số trung bình của mẫu ghép nhóm",
    "G11-B09-GROUPED-MEDIAN": "Trung vị của mẫu ghép nhóm",
    "G11-B09-GROUPED-MODE": "Mốt của mẫu ghép nhóm",
    "G11-B15-FINITE_SEQUENCE": "Giới hạn hữu hạn của dãy số",
    "G11-B15-INFINITE_SEQUENCE": "Giới hạn vô cực và dãy không có giới hạn",
    "G11-B15-GEOMETRIC": "Cấp số nhân lùi vô hạn",
    "G11-B15-LIMIT_ARITHMETIC": "Tính giới hạn của dãy số",
    "G11-B15-GEOMETRIC_APPLICATION": "Tổng cấp số nhân lùi vô hạn và vận dụng",
    "G11-B16-LIMIT_AT_POINT": "Giới hạn của hàm số tại một điểm",
    "G11-B16-ONE_SIDED": "Giới hạn một phía",
    "G11-B16-INFINITE_LIMIT": "Giới hạn vô cực của hàm số",
    "G11-B16-ALGEBRAIC_TECHNIQUES": "Biến đổi đại số khi tính giới hạn",
    "G11-B16-LIMIT_AT_INFINITY": "Giới hạn của hàm số tại vô cực",
    "G11-B16-REAL_CONTEXT": "Vận dụng giới hạn vào thực tế",
    "G11-B17-CONTINUITY_POINT": "Tính liên tục tại một điểm",
    "G11-B17-ELEMENTARY_CONTINUITY": "Tính liên tục của hàm số sơ cấp",
    "G11-B17-CONTINUITY_OPERATIONS": "Tính liên tục qua các phép toán",
    "G11-B17-ZERO_EXISTENCE": "Chứng minh tồn tại nghiệm nhờ tính liên tục",
    "G11-B17-CONTINUITY_INTERVAL": "Tính liên tục trên khoảng và đoạn",
    "G11-CHVI-INTEGRATED": "Tổng hợp hàm số mũ và lôgarit",
    "G11-CHVII-INTEGRATED": "Tổng hợp quan hệ vuông góc trong không gian",
    "G11-CHVIII-INTEGRATED": "Tổng hợp các quy tắc tính xác suất",
    "G11-B32-EXP_LOG_CHAIN": "Đạo hàm hàm hợp mũ và lôgarit",
    "G11-B33-ACCELERATION": "Gia tốc và đạo hàm",
    "G11-CHIX-INTEGRATED": "Tổng hợp đạo hàm",
    "G12-B01-MONOTONICITY_MEANING": "Ý nghĩa của tính đơn điệu",
    "G12-B01-DERIVATIVE_SIGN": "Dấu đạo hàm và tính đơn điệu",
    "G12-B01-EXTREMA_SIGN_CHANGE": "Cực trị và sự đổi dấu đạo hàm",
    "G12-B01-ZERO_DERIVATIVE_NOT_SUFFICIENT": "Điều kiện đạo hàm bằng không và cực trị",
    "G12-B01-DOMAIN_INTERVALS": "Tập xác định và khoảng đơn điệu",
    "G12-B01-MOTION_CONTEXT": "Vận dụng đạo hàm vào chuyển động",
    "G12-B02-EXTREMA_GLOBAL_MEANING": "Ý nghĩa của giá trị lớn nhất và nhỏ nhất",
    "G12-B02-CLOSED_INTERVAL_EXISTENCE": "Sự tồn tại giá trị lớn nhất, nhỏ nhất trên đoạn",
    "G12-B02-CRITICAL_END_POINTS": "So sánh giá trị tại điểm tới hạn và hai đầu mút",
    "G12-B02-OPEN_DOMAIN_NONATTAINMENT": "Giá trị lớn nhất, nhỏ nhất có thể không đạt trên miền mở",
    "G12-B02-CONSTRAINED_DOMAIN": "Tìm giá trị lớn nhất, nhỏ nhất trên miền ràng buộc",
    "G12-B02-OPTIMIZATION_MODEL": "Mô hình hóa bài toán tối ưu",
    "G12-B03-HORIZONTAL_LIMIT": "Giới hạn và tiệm cận ngang",
    "G12-B03-VERTICAL_ONE_SIDED": "Giới hạn một phía và tiệm cận đứng",
    "G12-B03-OBLIQUE_REMAINDER": "Tiệm cận xiên",
    "G12-B03-REMOVABLE_DISCONTINUITY": "Phân biệt gián đoạn có thể khử và tiệm cận đứng",
    "G12-B03-DOMAIN_SIDED_LIMITS": "Miền xác định và giới hạn một phía",
    "G12-B03-GRAPH_INTERPRETATION": "Đọc các tiệm cận và nhánh đồ thị",
    "G12-B04-SURVEY_WORKFLOW": "Quy trình khảo sát hàm số",
    "G12-B04-CUBIC_VARIATION": "Sự biến thiên của hàm số bậc ba",
    "G12-B04-RATIONAL_VARIATION": "Sự biến thiên của hàm phân thức",
    "G12-B04-INTERCEPTS_LIMITS": "Giao điểm với các trục và giới hạn",
    "G12-B04-CENTER_SYMMETRY": "Tâm đối xứng của đồ thị",
    "G12-B04-READ_VARIATION_TABLE": "Đọc bảng biến thiên",
    "G12-B04-DOMAIN_NONCONNECT": "Miền xác định không liền và các nhánh đồ thị",
    "G12-B05-RATE_INTERPRETATION": "Ý nghĩa tốc độ thay đổi",
    "G12-B05-MOTION_SPEED_ACCELERATION": "Vận tốc, tốc độ và gia tốc",
    "G12-B05-MARGINAL_COST": "Chi phí cận biên",
    "G12-B05-MODEL_VARIABLE_DOMAIN": "Biến và miền xác định của mô hình",
    "G12-B05-OPTIMIZATION_DERIVATIVE": "Tối ưu bằng đạo hàm",
    "G12-B05-BOUNDARY_FEASIBILITY": "Kiểm tra biên và tính khả thi",
    "G12-B05-UNIT_ASSUMPTION_CHECK": "Kiểm tra đơn vị và giả thiết của mô hình",
    "G12-CHI-INTEGRATED_VARIATION_EXTREMA": "Tổng hợp biến thiên và cực trị",
    "G12-CHI-INTEGRATED_ASYMPTOTE_GRAPH": "Tổng hợp tiệm cận và đồ thị",
    "G12-CHI-INTEGRATED_ERROR_DIAGNOSIS": "Nhận biết và sửa lỗi khi khảo sát hàm số",
    "G12-CHI-INTEGRATED_MODEL_RATE_OPTIMUM": "Tổng hợp tốc độ thay đổi và tối ưu",
    "G12-CHIII-B09-O01": "Đọc bảng ghép nhóm và hiểu giới hạn dữ liệu",
    "G12-CHIII-B09-O04": "Tìm nhóm chứa Q₁ và Q₃ theo tần số tích lũy",
    "G12-CHIII-B10-O02": "Hiểu phương sai là bình phương sai lệch trung bình",
    "G12-CHIII-B10-O05": "So sánh mức độ ổn định với cùng thang đo",
    "G12-SGK-YE-O01": "Biến thiên, cực trị và tối ưu hàm số",
    "G12-SGK-YE-O02": "Nguyên hàm và tích phân xác định",
    "G12-SGK-YE-O03": "Ứng dụng tích phân: chuyển động, diện tích, khối tròn xoay",
    "G12-SGK-YE-O04": "Vectơ, hình học Oxyz và kiểm mô hình hình chiếu",
    "G12-SGK-YE-O05": "Thống kê mẫu số liệu ghép nhóm",
    "G12-SGK-YE-O06": "Xác suất có điều kiện và Bayes",
}


def _r3_progress_index():
    """Read-only display index from existing public placements; no scoring data."""
    from pathlib import Path
    root = Path(__file__).resolve().parents[1]
    bank = _topic_bank_module()
    items = bank.record_map()
    interactive = {k for k, q in items.items() if q["exercise_type"] == "INTERACTIVE"}
    nav = (root / "mkdocs.yml").read_text(encoding="utf-8")
    names = {
        m[2]: m[1].strip('"') for m in re.finditer(r'(?m)^[ \t]*- ("?CĐ(\d{2}) · [^\n]+?):[ \t]*$', nav)
    }
    assert len(names) == 22, "R3 progress topic title inventory"
    result = {"sgk": [], "topic": []}
    # Display labels only: use exact outcome names and the existing named
    # practice groups, never a new skill mapping or mastery calculation.
    from collections import defaultdict
    labels_by_skill = defaultdict(set)
    topic_skills = {}
    for n in range(1, 23):
        topic = f"CD{n:02d}"
        source = (root / "docs/thpt-preview/chuyen-de" / topic.lower() / "kien-thuc.md").read_text(encoding="utf-8")
        lines = source.splitlines()
        labels = {}
        for i, line in enumerate(lines):
            marker = re.search(r"\bOUTCOME_ID:\s*([A-Z0-9_-]+)", line)
            if not marker or "LESSON_ID:" not in line:
                continue
            # W1/W2 comments precede the heading; later waves put them
            # immediately after the heading. Accept only adjacent headings.
            before = next((v.strip() for v in reversed(lines[:i]) if v.strip()), "")
            after = next((v.strip() for v in lines[i+1:] if v.strip()), "")
            headings = [v for v in (before, after) if v.startswith("### ")]
            if not headings:
                # Some exact LESSON_ID comments occur inside the same
                # outcome after the introductory paragraph.
                previous = next((v.strip() for v in reversed(lines[:i]) if v.strip().startswith("### ")), "")
                if previous:
                    headings = [previous]
            if len(headings) == 1:
                labels[marker[1]] = re.sub(r"^###\s+\d+(?:\.\d+)*\.?\s*", "", headings[0]).strip()
        for i, line in enumerate(lines):
            marker = re.search(r"\bPRIMARY_OUTCOME:\s*([A-Z0-9_-]+)", line)
            if marker and "ITEM_ID:" in line and marker[1] not in labels:
                previous = next((v.strip() for v in reversed(lines[:i]) if v.strip().startswith("### ")), "")
                if previous:
                    labels[marker[1]] = re.sub(r"^###\s+\d+(?:\.\d+)*\.?\s*", "", previous).strip()
        payload = _topic_bank_payload(topic)
        groups = {}
        practice = {p["item_id"]: p for ps in payload["placements"].values() for p in ps if p.get("group_title")}
        for ps in payload["placements"].values():
            for p in ps:
                ident = p["item_id"]
                if ident not in interactive:
                    continue
                outcome = p.get("outcome_id") or p.get("skill_id")
                name = labels.get(outcome)
                group = p.get("group_title")
                if name:
                    groups.setdefault(name, set()).add(ident)
                    if outcome in items[ident].get("skill_ids", []):
                        labels_by_skill[outcome].add(name)
                elif group:
                    groups.setdefault(group, set()).add(ident)
                else:
                    # FirstTry has an explicit D6 binding to the existing
                    # named Practice group, not an inferred new skill.
                    related = p.get("candidate_use", {}).get("related_practice_item_ids", [])
                    for title in {practice[r]["group_title"] for r in related if r in practice}:
                        groups.setdefault(title, set()).add(ident)
        topic_skills[topic] = [{"title": name, "ids": sorted(ids)} for name, ids in groups.items()]
    # Exact immutable source headings/table labels where the original
    # authoring record explicitly names the same skill ID.
    source_cache = {}
    for ident in interactive:
        q = items[ident]
        blob = q.get("source", {}).get("blob")
        if not blob:
            continue
        if blob not in source_cache:
            source_cache[blob] = bank.git("cat-file", "blob", blob)
        source = source_cache[blob]
        for skill in q.get("skill_ids", []):
            if not isinstance(skill, str) or not re.fullmatch(r"[A-Z0-9_-]+", skill):
                continue
            m = re.search(r"(?m)^#{2,5}\s+(?:Outcome\s+)?" + re.escape(skill) + r"\s+[—–]\s+([^\n]+)$", source)
            if m:
                labels_by_skill[skill].add(m[1].strip())
            else:
                # Exact source tables use either ID | Vietnamese label
                # or ID | Bxx | Vietnamese label.
                m = re.search(r"(?m)^\|\s*`?" + re.escape(skill) + r"`?\s*\|\s*(?:B\d+\s*\|\s*)?([^|\n]+)\|", source)
                if m and re.search(r"[àáạảãâăèéẹẻẽêìíịỉĩòóọỏõôơùúụủũưỳýỵỷỹđ]", m[1], re.I):
                    labels_by_skill[skill].add(m[1].strip())
    for grade in (10, 11, 12):
        prefix = "" if grade == 10 else f"lop-{grade}/"
        pages = root / "docs/thpt-preview/sgk" / prefix
        placements = bank.load(bank.BANK / "placements" / f"sgk-g{grade}.json")
        chapters = {}
        for p in placements:
            ident = p["item_id"]
            if ident not in interactive:
                continue
            parts = p["collection"].split(":")
            assert parts[:2] == ["SGK", f"G{grade}"], p
            ch = parts[2]
            if ch == "SUPPLEMENT":
                # Existing receipt namespace distinguishes EXP and YEAR.
                kind = "YEAR" if parts[3] == "YEAR" else "EXP"
                key = f"SUPPLEMENT_{kind}"
                title = "Ôn tập cuối năm" if kind == "YEAR" else "Hoạt động thực hành và trải nghiệm"
                route = (("bo-sung/luyen-tap-on-tap-cuoi-nam/" if grade == 11 else "on-tap-cuoi-nam/luyen-tap/") if kind == "YEAR" else "bo-sung/luyen-tap-trai-nghiem/")
            else:
                key, title, route = ch, "Chương " + ch[2:], "chuong-" + ch[2:].lower() + "/"
                chapter_file = pages / (route.rstrip("/") + ".md")
                if chapter_file.is_file():
                    heading = re.search(r"(?m)^#\s+(.+)$", chapter_file.read_text(encoding="utf-8"))
                    if heading:
                        title = re.sub(r"^(?:Toán|Lớp)\s+\d+\s*·\s*", "", heading[1]).strip()
            group = chapters.setdefault(key, {"key": key, "title": title,
                "route": "../sgk/" + prefix + route, "ids": set(), "lessons": {}, "skills": {}})
            group["ids"].add(ident)
            skill = p.get("skill_id") or p.get("outcome_id")
            for key in ([skill] if skill else items[ident].get("skill_ids", [])):
                named = labels_by_skill.get(key, set())
                # Existing unambiguous labels stay unchanged. Translate only
                # legacy/ambiguous display labels for exact existing IDs.
                label = next(iter(named)) if len(named) == 1 else _R3_SGK_DISPLAY_LABELS.get(key)
                if label:
                    group["skills"].setdefault(label, set()).add(ident)
            if ch != "SUPPLEMENT" and re.fullmatch(r"B\d+", parts[3]):
                n = int(parts[3][1:])
                lesson = group["lessons"].setdefault(n, {"ids": set()})
                lesson["ids"].add(ident)
        for group in chapters.values():
            group["ids"] = sorted(group["ids"])
            group["skills"] = [{"title": name, "ids": sorted(ids)} for name, ids in sorted(group["skills"].items())]
            lessons = []
            for n, row in sorted(group["lessons"].items()):
                file = pages / ("chuong-" + group["key"][2:].lower()) / f"bai-{n}.md"
                label = re.search(r"(?m)^#\s+(.+)$", file.read_text(encoding="utf-8"))
                assert label, file
                title = re.sub(r"^Toán\s+\d+\s*·\s*", "", label[1]).strip()
                lessons.append({"number": n, "title": title, "route": group["route"] + f"bai-{n}/", "ids": sorted(row["ids"])})
            group["lessons"] = lessons
        order = ["CH"+x for x in ("I","II","III","IV","V","VI","VII","VIII","IX")] + ["SUPPLEMENT_EXP","SUPPLEMENT_YEAR"]
        result["sgk"].append({"grade": grade, "chapters": [chapters[k] for k in order if k in chapters]})
    for n in range(1, 23):
        topic = f"CD{n:02d}"
        payload = _topic_bank_payload(topic)
        result["topic"].append({"key": topic, "title": names[f"{n:02d}"], "route": "../chuyen-de/"+topic.lower()+"/kien-thuc/",
            "ids": sorted(k for k, q in payload["items"].items() if q["exercise_type"] == "INTERACTIVE"), "skills": topic_skills[topic]})
    assert sum(len(c["lessons"]) for g in result["sgk"] for c in g["chapters"]) == 79, "R3 progress lesson inventory"
    return result


def _thcs_progress_index():
    # Read-only projection from the same canonical READY pages and placements.
    # Never publish stems, options, keys, rubrics or a second question bank.
    result=[]
    for (grade,roman),profile in _thcs_active_profiles().items():
        pages,payloads=_thcs_preview(grade,roman)
        bank=payloads["luyen-tap"]
        lessons=[]
        for n in profile["lessons"]:
            rows=[p for ps in bank["placements"].values() for p in ps if p["remediation_lesson"]==n]
            items=[{"id":p["item_id"],"version":bank["items"][p["item_id"]]["content_version"],
                    "skills":bank["items"][p["item_id"]]["skill_ids"]} for p in rows]
            title=pages[f"bai-{n}"].splitlines()[0].split(" · ",1)[1]
            lessons.append({"number":n,"title":title,"route":f"../hoc-theo-lop/lop-{grade}/chuong-{roman}/bai-{n}/","items":items})
        result.append({"grade":grade,"chapter":profile["chapter"],"title":profile["title"],"lessons":lessons})
    # Reuse exact legacy display labels; never infer a Family from a tag.
    import json
    from pathlib import Path
    registry=Path(__file__).resolve().parents[1]/"docs/assets/data/curriculum/skill-taxonomy-v2-registry-r1.json"
    candidates={}
    for row in json.loads(registry.read_text(encoding="utf-8")).get("legacy_mappings",[]):
        if row.get("legacy_id") and row.get("label"):
            candidates.setdefault(row["legacy_id"],set()).add(row["label"])
    labels={k:next(iter(v)) for k,v in candidates.items() if len(v)==1}
    return {"schema":"slm-thcs-progress-read-v1","chapters":result,"skill_labels":labels}


def on_post_page(output, page, config, **kwargs):
    """Generated public exercise projection, not an editable learner source."""
    import json
    src = page.file.src_uri
    if src in ("tien-do-hoc-tap/index.md","ban-do-ky-nang/index.md") and _thcs_active_profiles():
        payload=json.dumps(_thcs_progress_index(),ensure_ascii=False,sort_keys=True,separators=(",",":"))
        payload=payload.replace("<","\\u003c").replace(">","\\u003e").replace("&","\\u0026")
        if output.count("</head>")!=1 or 'id="slm-thcs-progress-index"' in output:
            raise RuntimeError("THCS progress read index boundary")
        return output.replace("</head>",'<script type="application/json" id="slm-thcs-progress-index">'+payload+'</script></head>',1)
    match=re.fullmatch(r"hoc-theo-lop/lop-([6-9])/chuong-(i|ii|iii|iv|v|vi|vii|viii|ix|x)/(bai-\d+|luyen-tap|tu-kiem-tra-chuong|tu-luan)\.md",src)
    if match:
        grade,roman,part=int(match.group(1)),match.group(2),match.group(3)
        if (grade,roman) in _thcs_active_profiles():
            record=_thcs_preview(grade,roman)[1][part]
            payload=json.dumps(record,ensure_ascii=False,sort_keys=True,separators=(",",":")).replace("<","\\u003c").replace(">","\\u003e").replace("&","\\u0026")
            # The route contract reads generated metadata before footer JS
            # runs. Public self-check disclosure is still controlled by Submit.
            if output.count("</head>")!=1 or 'id="slm-sgk-public-bank"' in output:
                raise RuntimeError("THCS SGK projection boundary mismatch")
            return output.replace("</head>", '\n<script type="application/json" id="slm-sgk-public-bank">'+payload+'</script>\n</head>',1)
    # Isolated SGK pilot build only until exact consumer/QA and publish scope
    # are approved. Production and other SGK chapters remain unchanged.
    import os
    # Separate opt-in preview for the four supplement consumers; never LIVE by default.
    if _sgk_preview_enabled("SLM_SGK_G12_SUPPLEMENT_PREVIEW"):
        supplement_routes = {
            "thpt-preview/sgk/lop-12/bo-sung/luyen-tap-trai-nghiem.md": ("EXP", "practice", "thpt-g12-exp01-exp02-r01.js"),
            "thpt-preview/sgk/lop-12/bo-sung/tu-kiem-tra-trai-nghiem.md": ("EXP", "selfcheck", "thpt-g12-exp01-exp02-r01.js"),
            "thpt-preview/sgk/lop-12/on-tap-cuoi-nam/luyen-tap.md": ("YEAR", "practice", "thpt-g12-yearend-r00.js"),
            "thpt-preview/sgk/lop-12/on-tap-cuoi-nam/tu-kiem-tra.md": ("YEAR", "selfcheck", "thpt-g12-yearend-r00.js"),
        }
        if src in supplement_routes:
            group, mode, consumer = supplement_routes[src]
            cache_key = (12, "SUPPLEMENT_" + group, mode)
            if cache_key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[cache_key] = _topic_bank_module().build_sgk_g12_supplement_candidate(group, mode)
            record = dict(_SGK_G10_CANDIDATES[cache_key], status="SGK_PUBLIC_BANK")
            payload = json.dumps(record, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
            payload = payload.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
            if output.count("</body>") != 1 or 'id="slm-sgk-public-bank"' in output:
                raise RuntimeError("SGK supplement projection boundary mismatch: " + src)
            from pathlib import Path
            import hashlib
            root = Path(__file__).resolve().parents[1] / "docs"
            for name in ("thpt-golden-runtime-v1.js", "thpt-topic01-release-tabs-v1.js", consumer):
                asset = "assets/javascripts/" + name
                version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
                pattern = r'(src="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
                output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
                if count != 1:
                    raise RuntimeError("SGK supplement cache binding mismatch: " + src + " " + asset)
            if mode == "practice":
                asset = "assets/stylesheets/thpt-g12-exp01-exp02-r01.css"
                version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
                pattern = r'(href="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
                output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
                if count != 1:
                    raise RuntimeError("SGK supplement CSS cache binding mismatch: " + src)
            return output.replace("</body>", '\n<script type="application/json" id="slm-sgk-public-bank">' + payload + '</script>\n</body>', 1)
    if _sgk_preview_enabled("SLM_SGK_G11_SUPPLEMENT_PREVIEW"):
        supplement_routes = {
            "thpt-preview/sgk/lop-11/bo-sung/luyen-tap-trai-nghiem.md": ("EXP", "practice", "thpt-g11-supplement-p99-p109-r00.js"),
            "thpt-preview/sgk/lop-11/bo-sung/tu-kiem-tra-trai-nghiem.md": ("EXP", "selfcheck", "thpt-g11-supplement-p99-p109-r00.js"),
            "thpt-preview/sgk/lop-11/bo-sung/luyen-tap-on-tap-cuoi-nam.md": ("YEAR", "practice", "thpt-g11-supplement-p99-p109-r00.js"),
            "thpt-preview/sgk/lop-11/bo-sung/tu-kiem-tra.md": ("YEAR", "selfcheck", "thpt-g11-supplement-p99-p109-r00.js"),
        }
        if src in supplement_routes:
            group, mode, consumer = supplement_routes[src]
            cache_key = (11, "SUPPLEMENT_" + group, mode)
            if cache_key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[cache_key] = _topic_bank_module().build_sgk_g11_supplement_candidate(group, mode)
            record = dict(_SGK_G10_CANDIDATES[cache_key], status="SGK_PUBLIC_BANK")
            payload = json.dumps(record, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
            payload = payload.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
            if output.count("</body>") != 1 or 'id="slm-sgk-public-bank"' in output:
                raise RuntimeError("SGK supplement projection boundary mismatch: " + src)
            from pathlib import Path
            import hashlib
            root = Path(__file__).resolve().parents[1] / "docs"
            for name in ("thpt-golden-runtime-v1.js", "thpt-topic01-release-tabs-v1.js", consumer):
                asset = "assets/javascripts/" + name
                version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
                pattern = r'(src="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
                output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
                if count != 1:
                    raise RuntimeError("SGK supplement cache binding mismatch: " + src + " " + asset)
            if mode == "practice":
                asset = "assets/stylesheets/thpt-g11-supplement-p99-p109-r00.css"
                version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
                pattern = r'(href="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
                output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
                if count != 1:
                    raise RuntimeError("SGK supplement CSS cache binding mismatch: " + src)
            return output.replace("</body>", '\n<script type="application/json" id="slm-sgk-public-bank">' + payload + '</script>\n</body>', 1)
    if _sgk_preview_enabled("SLM_SGK_G10_FIRST_TRY_PREVIEW") or _sgk_preview_enabled("SLM_SGK_G11_FIRST_TRY_PREVIEW") or _sgk_preview_enabled("SLM_SGK_G12_FIRST_TRY_PREVIEW") or _sgk_preview_enabled("SLM_SGK_WRITTEN_LIBRARY_PREVIEW"):
        module=_topic_bank_module()
        path="docs/"+src
        g10=_sgk_preview_enabled("SLM_SGK_G10_FIRST_TRY_PREVIEW") and module.sgk_g10_first_try_collection(path)
        g11=_sgk_preview_enabled("SLM_SGK_G11_FIRST_TRY_PREVIEW") and module.sgk_g11_first_try_collection(path)
        g12=_sgk_preview_enabled("SLM_SGK_G12_FIRST_TRY_PREVIEW") and module.sgk_g12_first_try_collection(path)
        written=_sgk_preview_enabled("SLM_SGK_WRITTEN_LIBRARY_PREVIEW") and module.sgk_written_library_profile(path)
        if g10 or g11 or g12 or written:
            key=("G10_FIRST_TRY",) if g10 else ("G11_FIRST_TRY",) if g11 else ("G12_FIRST_TRY",) if g12 else ("WRITTEN_LIBRARY",)
            if key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[key]=(module.build_sgk_g10_first_try_candidates() if g10 else module.build_sgk_g11_first_try_candidates() if g11 else module.build_sgk_g12_first_try_candidates() if g12 else module.build_sgk_written_library_candidates())
            record=dict(_SGK_G10_CANDIDATES[key][path],status="SGK_PUBLIC_BANK")
            payload=json.dumps(record,ensure_ascii=False,sort_keys=True,separators=(",",":")).replace("<","\\u003c").replace(">","\\u003e").replace("&","\\u0026")
            if output.count("</body>")!=1 or 'id="slm-sgk-public-bank"' in output:
                raise RuntimeError("SGK FirstTry public boundary: "+src)
            from pathlib import Path
            import hashlib
            root=Path(__file__).resolve().parents[1]/"docs"
            for name in ("thpt-golden-runtime-v1.js","thpt-topic01-release-tabs-v1.js","thpt-r4-preview.js","thpt-g10-reviewed-selfcheck-v1.js","thpt-g11-reviewed-selfcheck-v1.js"):
                asset="assets/javascripts/"+name
                version=hashlib.sha256((root/asset).read_bytes()).hexdigest()[:16]
                pattern=r'(src="[^"]*'+re.escape(asset)+r')(?:\?v=[a-f0-9]{16})?"'
                output,count=re.subn(pattern,lambda m:m[1]+"?v="+version+'"',output)
                if count!=1:
                    raise RuntimeError("SGK FirstTry cache binding: "+src+" "+asset)
            return output.replace("</body>",'\n<script type="application/json" id="slm-sgk-public-bank">'+payload+'</script>\n</body>',1)
    for grade, chapter in ([(g,c) for g in (10,11) for c in ("CHI","CHII","CHIII","CHIV","CHV","CHVI","CHVII","CHVIII","CHIX")] +
                           [(12,c) for c in ("CHI","CHII","CHIII","CHIV","CHV","CHVI")]):
        pilot = grade == 10 and chapter in ("CHI", "CHII")
        flag = f"SLM_SGK_G10_{chapter}_PREVIEW" if pilot else f"SLM_SGK_G{grade}_END_BATCH_PREVIEW"
        cache_key = (grade,chapter)
        path = "docs/" + src
        practice_batch = (grade==10 and chapter in ("CHIII","CHIV","CHV","CHVI","CHVII","CHVIII","CHIX")
                          and _sgk_preview_enabled("SLM_SGK_G10_PRACTICE_BATCH_PREVIEW")
                          and path==_topic_bank_module().sgk_g10_practice_route(chapter))
        practice_batch = practice_batch or (grade==11 and chapter in ("CHI","CHII","CHIII","CHIV","CHV","CHVI","CHVII","CHVIII","CHIX")
                          and _sgk_preview_enabled("SLM_SGK_G11_PRACTICE_BATCH_PREVIEW")
                          and path==_topic_bank_module().sgk_g11_practice_route(chapter))
        practice_batch = practice_batch or (grade==12 and chapter in ("CHI","CHII","CHIII","CHIV","CHV","CHVI")
                          and _sgk_preview_enabled("SLM_SGK_G12_PRACTICE_BATCH_PREVIEW")
                          and path==_topic_bank_module().sgk_g12_practice_route(chapter))
        if not practice_batch and not _sgk_preview_enabled(flag):
            continue
        module = _topic_bank_module()
        if practice_batch:
            cache_key = (grade,chapter,"practice")
            if cache_key not in _SGK_G10_CANDIDATES:
                builder = {10:module.build_sgk_g10_practice_candidate,11:module.build_sgk_g11_practice_candidate,12:module.build_sgk_g12_practice_candidate}[grade]
                _SGK_G10_CANDIDATES[cache_key] = {path:builder(chapter)}
            payload_record = _SGK_G10_CANDIDATES[cache_key][path]
        elif pilot:
            if path not in module.sgk_g10_routes(chapter):
                continue
            if cache_key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[cache_key], _ = module.build_sgk_g10_candidate(chapter)
            payload_record = _SGK_G10_CANDIDATES[cache_key][path]
        else:
            route = {10:module.sgk_g10_end_route,11:module.sgk_g11_end_route,12:module.sgk_g12_end_route}[grade]
            builder = {10:module.build_sgk_g10_end_candidate,11:module.build_sgk_g11_end_candidate,12:module.build_sgk_g12_end_candidate}[grade]
            if path != route(chapter):
                continue
            if cache_key not in _SGK_G10_CANDIDATES:
                _SGK_G10_CANDIDATES[cache_key] = {path: builder(chapter)}
            payload_record = _SGK_G10_CANDIDATES[cache_key][path]
        if grade == 12 and not practice_batch:
            # END only: keep mixed Practice legacy shell/Written/D6 intact.
            asset = module.sgk_g12_end_legacy_script(chapter)
            pattern = r'<script\b[^>]*\bsrc="[^"]*' + re.escape(asset) + r'(?:\?[^"]*)?"[^>]*>\s*</script>'
            output, removed = re.subn(pattern, "", output)
            if removed != 1:
                raise RuntimeError("SGK G12 legacy renderer boundary mismatch: " + src)
        record = dict(payload_record, status="SGK_PUBLIC_BANK")
        payload = json.dumps(record, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
        payload = payload.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
        if output.count("</body>") != 1 or 'id="slm-sgk-public-bank"' in output:
            raise RuntimeError("SGK generated bank boundary mismatch: " + src)
        # Pin only the changed SGK runtime assets on the five active routes.
        # The existing assembly pins Topic assets independently; no new bank copy.
        from pathlib import Path
        import hashlib
        root = Path(__file__).resolve().parents[1] / "docs"
        extra = ("assets/javascripts/thpt-g12-golden-formative-modal-v1.js",
                 "assets/stylesheets/thpt-g12-golden-formative-modal-v1.css") if grade==12 and practice_batch else ()
        for asset in ("assets/javascripts/thpt-golden-runtime-v1.js",
                      "assets/javascripts/thpt-topic01-release-tabs-v1.js",
                      "assets/javascripts/thpt-r4-preview.js",
                      "assets/javascripts/thpt-g10-reviewed-selfcheck-v1.js",
                      "assets/javascripts/thpt-g11-reviewed-selfcheck-v1.js") + extra:
            version = hashlib.sha256((root / asset).read_bytes()).hexdigest()[:16]
            attr = "href" if asset.endswith(".css") else "src"
            pattern = r'(' + attr + r'="[^"]*' + re.escape(asset) + r')(?:\?v=[a-f0-9]{16})?"'
            output, count = re.subn(pattern, lambda m: m[1] + "?v=" + version + '"', output)
            if count != 1:
                raise RuntimeError("SGK runtime cache binding mismatch: " + src + " " + asset)
        return output.replace("</body>", '\n<script type="application/json" id="slm-sgk-public-bank">' + payload + '</script>\n</body>', 1)
    match = re.fullmatch(r"thpt-preview/chuyen-de/(cd(?:0[1-9]|1[0-9]|2[0-2]))/(?:kien-thuc|luyen-tap|tu-kiem-tra)\.md", src)
    if src == "thpt-preview/thu-vien/ban-do-ky-nang.md":
        progress = json.dumps(_r3_progress_index(), ensure_ascii=False, sort_keys=True, separators=(",", ":")).replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
        return output.replace("</body>", '<script type="application/json" id="slm-r3-progress-index">' + progress + '</script></body>', 1)
    if not match and src != "thpt-preview/tien-do.md":
        return output
    topic = match.group(1).upper() if match else "CD01"
    element_id = "slm-cd01-public-bank" if topic == "CD01" else "slm-topic-public-bank"
    payload = json.dumps(_topic_bank_payload(topic), ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    payload = payload.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
    if output.count("</body>") != 1 or f'id="{element_id}"' in output:
        raise RuntimeError("Generated Topic bank boundary mismatch: " + src)
    scripts = '\n<script type="application/json" id="' + element_id + '">' + payload + '</script>\n'
    if not match:
        index = {t: sorted(q["item_id"] for q in _topic_bank_payload(t)["items"].values() if q["exercise_type"] == "INTERACTIVE")
                 for t in (f"CD{n:02d}" for n in range(1, 23))}
        scripts += '<script type="application/json" id="slm-topic-progress-index">' + json.dumps(index, sort_keys=True) + '</script>\n'
        progress = json.dumps(_r3_progress_index(), ensure_ascii=False, sort_keys=True, separators=(",", ":")).replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
        scripts += '<script type="application/json" id="slm-r3-progress-index">' + progress + '</script>\n'
    return output.replace("</body>", scripts + '</body>', 1)
