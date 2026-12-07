# Toán 8 · Chương IV — Author self-QA / source candidate

- Issue #1187; kế thừa ChIII 843b2304567b6ca2368656d17353be9c430406a5. Chỉ AUTHORING; chưa READY V2/RELEASE.
- SGK KNTT tập 1: đọc văn bản B15–17 trong PDF https://tailieuhoctap.tusach.vn/sach-giao-khoa-toan-8-ket-noi-tri-thuc-tap-1.pdf#page=78 (dòng 2950–3321 và phần liên quan), đối chiếu trích NXB https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491608918, mục lục SGKVN và trích SGV. Screenshot trang PDF 78,81,84,86 lỗi; chưa đọc đầy đủ ảnh SGK và SBT gốc. Lời giảng, hình và bài mới tự biên soạn.
- B15 tỉ số cùng đơn vị, đoạn thẳng tỉ lệ, Thalès thuận/đảo, đo gián tiếp, phối hợp hình bình hành; B16 định nghĩa, tính chất, chứng minh qua Thalès đảo/hình bình hành, chú ý nhận biết trung điểm qua song song; B17 phân giác trong, chứng minh bằng Thalès và tam giác cân, chú ý đảo, tính độ dài, phối hợp Thalès. Không đưa tam giác đồng dạng hoặc phân giác ngoài vào chương.

## Tự kiểm
- 3 bản thảo, 12 tab, 14 ví dụ, 3 Vận dụng giấy/Đối chiếu, 5 SVG riêng ở 8 vị trí. Kiểm 10 quan hệ tọa độ hình và 9 kiểm cấu trúc; điều chỉnh vùng sông để các điểm đo ở phía bờ an toàn, B ở bờ đối diện. Ví dụ phối hợp chuyển sang bài tự biên soạn, không dùng nguyên đề SGK.
- 21 INTERACTIVE mới + 6 Written mới, 4 ID CĐ17 dùng lại: 31 ID chính, 10 Core, 15 Practice, 6 Written; 3 First Try và 21 Self-check tham chiếu lại ID; 55 placements. Phân bố key A/B/C/D 5/5/5/6; kiểm đáp án, rubric, đúng một placement chính mỗi item mới, không trùng ID/placement.
- 69 đối chiếu số học/điều kiện tam giác, tỉ số, độ dài cho kiến thức và bài tập. Chứng minh bằng định lí phù hợp, không suy từ hình. Phân giác đảo đòi điểm trong cạnh; kiểm cùng đơn vị, đúng đoạn tương ứng, không lấy phần/cả cạnh lẫn nhau. Tự kiểm tra phản hồi sau nộp toàn lượt, không hint trước nộp. Written tự đối chiếu, không giả chấm.
- CĐ17 GEO17MICRO_002/_003 không tái sử dụng do điều kiện vị trí/giả thiết đề chưa đủ rõ; _007–015 không đưa vào chương này. Không sửa kho cũ, chương trước, UI/runtime/scoring/Mastery. Chưa rà trùng ngữ nghĩa toàn kho, chưa browser/MathJax/READY V2, không independent NotebookLM PASS, không merge/deploy.

## Khóa nguồn
- THCS_G8_CHIV_B15_CANONICAL.md: `a3e66a4a8434d62d5b3ea50d37f2e543e7d2ca14`
- THCS_G8_CHIV_B16_CANONICAL.md: `6e7bd6d535b3bbc56edefb200b5fc503fb7b0abf`
- THCS_G8_CHIV_B17_CANONICAL.md: `9ce8e4b2deaef4e769b84b60e0c558b8bf1dc322`
- THCS_G8_CHIV_ITEMS.json: `55a57dfd2b81067cc4a43a6127e945585e55b9f3`
- THCS_G8_CHIV_PLACEMENTS.json: `755a47f79a05f5945156b15ef2ad26ed06f05331`
- CĐ17 docs/assets/data/practice/17-thales-dong-dang-micro-v1.json — `01c8326343d050959aca0d98d7042e463c993612`; reuse GEO17MICRO_001,004–006.
