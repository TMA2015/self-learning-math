"""Publish the signed Logic G3 Models R1.1 as an isolated full-page SLM learning route."""
from pathlib import Path
import hashlib

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "prototypes/logic/SLM-Logic-G3-Candidate.html"
SHA256 = "c9020bdadb3f2439d5ab87357f7389aa0243c6ed00a02089984a775820908157"
ROUTE = "logic/index.md"

def _replace_once(text, old, new):
    if text.count(old) != 1:
        raise RuntimeError("Logic G3 Models R1.1 signed document shape changed: " + old[:80])
    return text.replace(old, new, 1)

def render_logic():
    # Like Math Lab's full-page viewers: run only the approved learning
    # module, never Material's shared assessment, evidence or Tutor scripts.
    raw = SOURCE.read_bytes()
    if hashlib.sha256(raw).hexdigest() != SHA256:
        raise RuntimeError("Logic G3 Models R1.1 approved source SHA mismatch")
    html = raw.decode("utf-8")
    head = (
        '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; '
        "script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: 'self'; "
        "connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'\">"
        '<link rel="icon" href="../assets/branding/math-app-icon.svg" type="image/svg+xml">'
    )
    html = _replace_once(html, '<head>', '<head>' + head)
    # Match the existing SLM programme gateway and keep the approved Logic
    # navigation. A same-origin return link must work at root and Pages prefix.
    html = _replace_once(html, '<nav class="topnav" aria-label="Logic">',
        '<nav class="topnav" aria-label="Logic"><a class="logic-program-link" href="../">'
        '← Chọn chương trình</a>')
    html = _replace_once(html, '</style>',
        '.topnav .logic-program-link{display:inline-flex;align-items:center;min-height:44px;'
        'padding:8px 14px;border:1px solid transparent;border-radius:9px;'
        'font-weight:650;line-height:1.35;text-decoration:none;color:var(--navy)}'
        '.topnav .logic-program-link:hover,.topnav .logic-program-link:focus-visible{'
        'border-color:var(--accent);background:var(--pale)}</style>')
    html = _replace_once(html, 'Pilot chạy trong tệp này, không AI, không máy chủ. Tiến độ lưu cục bộ nếu trình duyệt cho phép; có thể xuất bản sao JSON trước khi chuyển thiết bị.',
        'Logic không sử dụng AI hay gửi bài làm lên máy chủ. Tiến độ lưu cục bộ nếu trình duyệt cho phép; có thể xuất bản sao JSON trước khi chuyển thiết bị. Nếu từng học bản Pilot ngoài website, hãy xuất bản sao JSON từ bản cũ rồi nhập tại đây.')
    return html

def on_post_page(output, page, config, **kwargs):
    if page.file.src_uri != ROUTE:
        return output
    return render_logic()
