"""Project reviewed public SGK Core/Practice references; not an assessment bank."""
from functools import lru_cache
import hashlib
import importlib.util
import json
from pathlib import Path
import re

ROOT=Path(__file__).resolve().parents[1]
LOCK=ROOT/"prototypes/thcs/review-1227/selection.json"
CHAPTERS="i ii iii iv v vi vii viii ix x".split()

def unique(pairs):
    obj=dict(pairs)
    if len(obj)!=len(pairs):
        raise ValueError("Duplicate review key")
    return obj

def packed(obj):
    return json.dumps(obj,ensure_ascii=False,separators=(",",":"))

@lru_cache(maxsize=1)
def projection_module():
    path=ROOT/"scripts/build-thpt-shared-exercise-projection.py"
    spec=importlib.util.spec_from_file_location("slm_review_sgk",path)
    module=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

@lru_cache(maxsize=1)
def reviewed_sets():
    source=projection_module()
    ready={(p["grade"],p["roman"]):p for p in source.thcs_sgk_ready_profiles()}
    selected=json.loads(LOCK.read_text(encoding="utf8"),object_pairs_hook=unique)
    if set(selected)!={"7","8","9"}:
        raise ValueError("Wrong class review grade inventory")
    seen=set()
    result={}
    for grade in (7,8,9):
        chs=selected[str(grade)]
        if set(chs)!=set(CHAPTERS):
            raise ValueError(f"Wrong class review chapter inventory: {grade}")
        items,groups={},[]
        for chapter in CHAPTERS:
            p=ready[(grade,chapter)]
            refs=chs[chapter]
            if not 2<=len(refs)<=3:
                raise ValueError(f"Wrong reviewed group size: {grade} {chapter}")
            pages,bank=source.build_thcs_sgk(grade,chapter)
            public=bank["luyen-tap"]
            placements={r["item_id"]:r for rows in public["placements"].values() for r in rows}
            ids=[]
            for ident,digest in refs:
                row,q=placements[ident],public["items"][ident]
                n,kind=row["remediation_lesson"],q["interaction"]
                opts=[o["text"] for o in q["options"]]
                opt_ids=[o["id"] for o in q["options"]]
                role=row["role"]
                # Use only already-public Core/Practice, never read a private
                # assessment or adopt any tier/grade from a display tag.
                if (ident in seen or role not in ("SGK_CORE","SGK_PRACTICE") or kind["type"]!="SINGLE_CHOICE"
                     or kind["correct_option_ids"]!=[q["answer_key"]] or len(opts)!=4
                     or len({x.strip() for x in opts if x.strip()})!=4 or not q["worked_solution"].strip()
                     or not q["stem"].strip() or n not in p["lessons"] or f"bai-{n}" not in pages):
                    raise ValueError(f"Unusable public review item {ident}")
                witness=[ident,q["content_version"],role,n,q["stem"],opts,q["answer_key"],q["worked_solution"],
                         q["source"]["path"],q["source"]["blob"]]
                if not re.fullmatch(r"[a-f0-9]{64}",digest) or hashlib.sha256(packed(witness).encode()).hexdigest()!=digest:
                    raise ValueError(f"Reviewed item changed: {ident}")
                seen.add(ident)
                ids.append(ident)
                items[ident]=dict(id=ident,version=q["content_version"],topic=chapter,sourceLabel=p["title"],
                    question=q["stem"],options=opts,answer=opt_ids.index(q["answer_key"]),explanation=q["worked_solution"],
                    review_url=f"../lop-{grade}/chuong-{chapter}/bai-{n}/")
            groups.append(dict(group_id=chapter,topic=chapter,label=p["title"],
                       lesson_scope=f'Bài {p["lessons"][0]}–{p["lessons"][-1]}',ids=ids))
        result[grade]=dict(grade=grade,version="sgk-mixed-r1",max_items=10,selection_groups=groups,items=items)
    return result

def render(grade):
    data=packed(reviewed_sets()[grade]).replace("<","\\u003c")
    asset=ROOT/"docs/assets/javascripts/class-mixed-g6-pilot-v1.js"
    version=hashlib.sha256(asset.read_bytes()).hexdigest()[:16]
    return (f"---\ntitle: Ôn tập tổng hợp lớp {grade}\nhide:\n  - toc\n---\n\n"
            f"# Ôn tập tổng hợp · Lớp {grade}\n\n"
            "Chọn các nhóm kiến thức em đã học. Đây là bài tự luyện, không tính vào Tiến độ. "
            "Kết quả chỉ hiện trong lượt làm này.\n\n"
            f'<div data-class-mixed-g6-qa data-class-review-grade="{grade}"></div>\n\n'
            f'<script type="application/json" id="slm-class-review-data">{data}</script>\n\n'
            '<link rel="stylesheet" href="../../assets/stylesheets/thpt-r3-catalog-v1.css">\n'
            f'<script defer src="../../assets/javascripts/class-mixed-g6-pilot-v1.js?v={version}"></script>\n')

if __name__=="__main__":
    sets=reviewed_sets()
    import sys
    if "--site" in sys.argv:
        site=ROOT/"site"
        catalog=(site/"hoc-theo-lop/index.html").read_text(encoding="utf8")
        for grade,data in sets.items():
            route=f"on-tap-tong-hop-lop-{grade}"
            raw=(site/f"hoc-theo-lop/{route}/index.html").read_text(encoding="utf8")
            matches=re.findall(r'<script type="application/json" id="slm-class-review-data">([\s\S]*?)</script>',raw)
            assert len(matches)==1 and json.loads(matches[0])==data, grade
            assert catalog.count(f'href="{route}/"')==1, grade
            assert len(re.findall(r'class-mixed-g6-pilot-v1\.js\?v=[a-f0-9]{16}',raw))==1, grade
            for q in data["items"].values():
                assert (site/"hoc-theo-lop"/q["review_url"].removeprefix("../")/"index.html").is_file(),q["id"]
        print("PASS three assembled class review routes, literal projections and all review destinations")
    print("PASS reviewed public class source locks",[(g,len(s["selection_groups"]),len(s["items"])) for g,s in sets.items()])
