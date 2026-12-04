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


def on_page_markdown(markdown, page, config, files):
    src_path = getattr(getattr(page, "file", None), "src_path", "") or ""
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


def _r3_skill_labels(root, wanted):
    """Read existing reviewed outcome names, not ID translations or a new taxonomy."""
    from collections import defaultdict
    candidates = defaultdict(set)
    # Exact explicit outcome tables in the original reviewed source packets.
    # Skip formula/ID-only rows, item inventory and English technical aliases.
    for folder in ("content-drafts", "shared-items", "release-handoffs"):
        for file in (root / "prototypes/thpt" / folder).rglob("*.md"):
            for line in file.read_text(encoding="utf-8").splitlines():
                if not line.lstrip().startswith("|"):
                    continue
                cells = [x.strip() for x in line.strip().strip("|").split("|")]
                if not cells:
                    continue
                ident = cells[0].strip("`")
                if ident not in wanted:
                    continue
                rest = cells[1:]
                if rest and re.fullmatch(r"B\d+|Lớp \d+", rest[0].strip("`")):
                    rest = rest[1:]
                if not rest:
                    continue
                label = rest[0].strip("* ").strip()
                if (not label or len(label) > 250 or not re.search(r"[À-ỹĐđ]", label)
                        or label.startswith("`") or re.search(r"THPT-|SGK_CORE|SGK_PRACTICE|^B\d+-|^HELP-", label)):
                    continue
                candidates[ident].add(label)
    # Topic current learner source identifies exact outcome and heading.
    # This source is preferred over older editorial descriptions.
    labels = {}
    for n in range(1, 23):
        text = (root / f"docs/thpt-preview/chuyen-de/cd{n:02d}/kien-thuc.md").read_text(encoding="utf-8")
        for m in re.finditer(r'(?m)^\s*<!--[^\n]*?OUTCOME_ID:\s*(TOP\d+-O\d+)[^\n]*?-->\s*\n\s*#{2,4}\s+([^\n]+)', text):
            title = re.sub(r"^\d+(?:\.\d+)*\.?\s+", "", m[2]).strip()
            if title:
                labels[m[1]] = title
    # Exact matching, unambiguous reviewed descriptions only. If multiple
    # historic wordings disagree, retain no name rather than invent a mapping.
    for ident, values in candidates.items():
        if ident not in labels and len(values) == 1:
            labels[ident] = next(iter(values))
    return labels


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
    wanted = set()
    def add_skill(group, p):
        ident = p["item_id"]
        tag = p.get("skill_id") or p.get("outcome_id")
        if tag:
            group.setdefault("skills", {}).setdefault(tag, set()).add(ident)
            wanted.add(tag)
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
            group = chapters.setdefault(key, {"key": key, "title": title,
                "route": "../sgk/" + prefix + route, "ids": set(), "lessons": {}})
            group["ids"].add(ident)
            add_skill(group, p)
            if ch != "SUPPLEMENT" and re.fullmatch(r"B\d+", parts[3]):
                n = int(parts[3][1:])
                lesson = group["lessons"].setdefault(n, {"ids": set()})
                lesson["ids"].add(ident)
                add_skill(lesson, p)
        for group in chapters.values():
            group["ids"] = sorted(group["ids"])
            lessons = []
            for n, row in sorted(group["lessons"].items()):
                file = pages / ("chuong-" + group["key"][2:].lower()) / f"bai-{n}.md"
                label = re.search(r"(?m)^#\s+(.+)$", file.read_text(encoding="utf-8"))
                assert label, file
                title = re.sub(r"^Toán\s+\d+\s*·\s*", "", label[1]).strip()
                lessons.append({"number": n, "title": title, "route": group["route"] + f"bai-{n}/", "ids": sorted(row["ids"]), "skills": row.get("skills", {})})
            group["lessons"] = lessons
        order = ["CH"+x for x in ("I","II","III","IV","V","VI","VII","VIII","IX")] + ["SUPPLEMENT_EXP","SUPPLEMENT_YEAR"]
        result["sgk"].append({"grade": grade, "chapters": [chapters[k] for k in order if k in chapters]})
    for n in range(1, 23):
        topic = f"CD{n:02d}"
        payload = _topic_bank_payload(topic)
        group = {"key": topic, "title": names[f"{n:02d}"], "route": "../chuyen-de/"+topic.lower()+"/kien-thuc/",
            "ids": sorted(k for k, q in payload["items"].items() if q["exercise_type"] == "INTERACTIVE")}
        for rows in payload["placements"].values():
            for p in rows:
                if p["item_id"] in interactive:
                    add_skill(group, p)
        result["topic"].append(group)
    labels = _r3_skill_labels(root, wanted)
    # Emit only learner labels and public item membership; technical IDs
    # remain in the source, not in the visible learner table.
    for group in [c for g in result["sgk"] for c in g["chapters"]] + [l for g in result["sgk"] for c in g["chapters"] for l in c["lessons"]] + result["topic"]:
        raw = group.pop("skills", {})
        group["skills"] = [{"label": labels[k], "ids": sorted(v)} for k, v in raw.items() if k in labels]
        group["unnamed_skill_count"] = sum(k not in labels for k in raw)
        # Preserve every unresolved skill's actual item membership, aggregated
        # explicitly as unnamed rather than inventing a Vietnamese skill title.
        if group["unnamed_skill_count"]:
            group["skills"].append({"label": "Kỹ năng chưa có tên hiển thị (" + str(group["unnamed_skill_count"]) + ")", "ids": sorted(set().union(*(v for k, v in raw.items() if k not in labels)))})
    print(f"R3 progress exact source skill labels: {len(labels.keys() & wanted)}/{len(wanted)}")
    assert sum(len(c["lessons"]) for g in result["sgk"] for c in g["chapters"]) == 79, "R3 progress lesson inventory"
    return result


def on_post_page(output, page, config, **kwargs):
    """Generated public exercise projection, not an editable learner source."""
    import json
    src = page.file.src_uri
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
