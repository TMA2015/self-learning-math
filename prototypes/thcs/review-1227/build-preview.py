"""Generate a local-only THCS mixed review proof from the existing SGK sources."""
import argparse
import html
import importlib.util
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PUBLIC = "https://tma2015.github.io/self-learning-math/"
SGK = {
    7: {"i": ["THCS-G7-CHI-B01-C01", "NUM02MICRO_053"],
        "iv": ["GEO14MICRO_001", "THCS-G7-CHIV-B14-P01"],
        "v": ["STA21MICRO_002", "STA21MICRO_021"]},
    8: {"ii": ["THCS-G8-CHII-B06-P01", "THCS-G8-CHII-B08-P01"],
        "iv": ["THCS-G8-CHIV-B16-C01", "THCS-G8-CHIV-B17-C01"],
        "viii": ["THCS-G8-CHVIII-B31-C01", "THCS-G8-CHVIII-B32-C01"]},
    9: {"iii": ["RAD11MICRO_004", "THCS-G9-CHIII-B10-C01"],
        "v": ["THCS-G9-CHV-B13-C01", "GEO19MICRO_003"],
        "vii": ["STA21MICRO_026", "THCS-G9-CHVII-B24-P01"]},
}
BASE = "docs/assets"
ORIGINAL = "javascripts/class-mixed-g6-pilot-v1.js"
CSS = "stylesheets/thpt-r3-catalog-v1.css"
TOKENS = "stylesheets/site-design-system.css"
CHOICES = "javascripts/thpt-topic01-release-tabs-v1.js"

def source_builder():
    spec = importlib.util.spec_from_file_location("sgk_projection", ROOT / "scripts/build-thpt-shared-exercise-projection.py")
    source = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(source)
    return source

def build_sets():
    source = source_builder()
    ready = {(p["grade"], p["roman"]):p for p in source.thcs_sgk_ready_profiles()}
    all_ids = set()
    result = {}
    for grade, chapters in SGK.items():
        groups, items = [], {}
        for ch, chosen in chapters.items():
            profile = ready[(grade, ch)]
            _, payloads = source.build_thcs_sgk(grade, ch)
            bank = payloads["luyen-tap"]
            placements = {p["item_id"]:p for rows in bank["placements"].values() for p in rows}
            lessons = set()
            groups.append({"group_id": ch, "topic": ch, "label": profile["title"],
                           "lesson_scope": f'Bài {profile["lessons"][0]}–{profile["lessons"][-1]}', "ids": chosen})
            for ident in chosen:
                p, q = placements[ident], bank["items"][ident]
                n, kind = p["remediation_lesson"], q["interaction"]
                opts = [o["text"] for o in q["options"]]
                opt_ids = [o["id"] for o in q["options"]]
                assert p["role"] in ("SGK_CORE", "SGK_PRACTICE") and kind["type"] == "SINGLE_CHOICE"
                assert len(opts) == len({x.strip() for x in opts}) == 4 and all(x.strip() for x in opts)
                assert kind["correct_option_ids"] == [q["answer_key"]] and q["answer_key"] in opt_ids
                assert q["stem"].strip() and q["worked_solution"].strip()
                assert ident not in all_ids and n in profile["lessons"] and n not in lessons
                assert re.fullmatch("[a-f0-9]{40}", q["source"]["blob"])
                all_ids.add(ident)
                lessons.add(n)
                items[ident] = dict(id=ident, version=q["content_version"], question=q["stem"],
                    options=opts, answer=opt_ids.index(q["answer_key"]), explanation=q["worked_solution"],
                    sourceLabel=profile["title"], topic=ch, source=q["source"],
                    review_url=f"{PUBLIC}hoc-theo-lop/lop-{grade}/chuong-{ch}/bai-{n}/")
        result[grade] = dict(grade=grade, version="preview-1227", selection_groups=groups, items=items)
    assert len(all_ids)==18
    return result

def variant(js):
    # Reuse the exact G6 renderer; patch only pilot source loading and
    # disclosure copy. Fail if a future G6 revision invalidates an anchor.
    def replace(a, b):
        nonlocal js
        assert js.count(a)==1, a
        js=js.replace(a,b)
    a=js.index('    let manifest;')
    b=js.index('    root.innerHTML=',a)
    replace(js[a:b], '''    const manifest = JSON.parse(document.getElementById("review-pilot-data").textContent);
    if (![7,8,9].includes(manifest.grade) || !manifest.selection_groups.length)
      throw new Error("Nguồn bản thử không đúng lớp.");
''')
    a=js.index('      const selectedTopics=')
    b=js.index('        const expectedCount=',a)
    replace(js[a:b], '''      try {
        const items=selectedGroups.flatMap(g=>g.ids.map(id=>manifest.items[id]));
''')
    replace('G6-"+Date.now()', 'G"+manifest.grade+"-"+Date.now()')
    replace('form_version:manifest.version,grade:6,','form_version:manifest.version,grade:manifest.grade,')
    replace('const persisted=writeHistory(entry);','const persisted={ok:true}; // no history writes in this isolated prototype')
    replace('Ôn thẻ Core liên quan','Ôn bài SGK liên quan')
    replace('new URL("../../kien-thuc/"+item.topic+"/core/",window.location.href).toString()', 'item.review_url')
    replace('Chọn đủ 8 nhóm sẽ có 10 câu. Chọn ít nhóm hơn thì số câu ít hơn. Em chỉ làm những câu thuộc nhóm đã chọn.',
            'Bản thử gồm ba nhóm. Chọn ít nhất hai nhóm em đã học; mỗi nhóm có hai câu.')
    replace('Chọn các kiến thức đã học thuộc ít nhất 2 chuyên đề khác nhau.', 'Chọn ít nhất 2 nhóm kiến thức đã học.')
    replace('" nhóm trong "+topicCount+" chuyên đề · bộ ôn tập "', '" nhóm · bộ ôn tập "')
    return js

def page(g, payload=None):
    title=f"Ôn tập tổng hợp · Lớp {g}"
    head='''<!doctype html><html lang="vi"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="../../assets/stylesheets/site-design-system.css">
<link rel="stylesheet" href="../../assets/stylesheets/thpt-r3-catalog-v1.css">
<script defer src="../../assets/javascripts/thpt-topic01-release-tabs-v1.js"></script>
<style>body{margin:0;background:#f6f8fc;color:#17334b;font:16px/1.5 system-ui,sans-serif}
main{box-sizing:border-box;max-width:780px;margin:auto;padding:18px} [hidden]{display:none!important}
a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid #075bc6;outline-offset:3px}</style>
<script>window.MathJax={startup:{typeset:false}};</script>
<script defer src="../../assets/mathjax/tex-chtml.js"></script>'''
    data="" if payload is None else '<script type="application/json" id="review-pilot-data">'+json.dumps(payload,ensure_ascii=False).replace("<","\\u003c")+"</script>"
    js="class-mixed-g6-pilot-v1.js" if payload is None else "class-mixed-789-preview.js"
    nav=" ".join(f'<a href="../lop-{n}/">Lớp {n}</a>' for n in (6,7,8,9))
    copy="Bản đối chiếu lớp 6 (renderer và nguồn không đổi)." if g==6 else "Bản thử ba nhóm, không lưu dữ liệu học tập."
    return f'{head}<title>{title}</title><body data-slm-r3-shell data-slm-r3-thcs><main class="md-typeset"><nav aria-label="Chọn lớp">{nav}</nav><h1>{title}</h1><p>{html.escape(copy)}</p><div data-class-mixed-g6-qa></div>{data}<script defer src="../../assets/javascripts/{js}"></script></main></body></html>'

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--out", type=Path, required=True)
    p.add_argument("--mathjax-es5", type=Path, required=True)
    args=p.parse_args()
    out=args.out.resolve()
    assert ROOT not in out.parents, "Prototype must remain outside the checkout"
    def copy(src, dst):
        dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src,dst)
    sets=build_sets()
    for name in (ORIGINAL,CSS,TOKENS,CHOICES):
        copy(ROOT/BASE/name,out/"assets"/name)
    g6=json.loads((ROOT/BASE/"data/class-mixed/g6-pilot-v1.json").read_text())
    sources=["data/class-mixed/g6-pilot-v1.json"]
    for topic in g6["topic_sources"]:
        slug=topic["slug"]; sources.extend([f"data/practice/{slug}-micro-v1.json",f"data/curriculum/topic{slug[:2]}-learning-workspace.json"])
    for name in sources:
        copy(ROOT/BASE/name,out/"assets"/name)
    shutil.copytree(args.mathjax_es5,out/"assets/mathjax",dirs_exist_ok=True)
    (out/"assets/javascripts/class-mixed-789-preview.js").write_text(variant((ROOT/BASE/ORIGINAL).read_text()))
    for g in (6,7,8,9):
        dest=out/f"hoc-theo-lop/lop-{g}/index.html";dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_text(page(g,sets.get(g)))
    print("PASS: 18 exact READY public SGK IDs, 9 groups, grade 6 original JS/JSON")
if __name__ == "__main__":
    main()
