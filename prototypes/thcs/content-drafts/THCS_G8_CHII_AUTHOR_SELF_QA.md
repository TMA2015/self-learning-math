# Toán 8 · Chương II — Author self-QA / source candidate

- Issue #1185; kế thừa ChI 9b205631b5c1dee1aaa85021e2bdf43f8b13ad2d. Chỉ AUTHORING; chưa READY V2/RELEASE.
- SGK Toán 8 KNTT tập 1, B06–09: trích văn bản từng bài trên sachgiaokhoa247.com, mã 6065 (29–33), 6081 (34–36), 6090 (37–39), 6108 (42–44), mục lục SGKVN https://sgkvn.com/lop-8-11/ket-noi-tri-thuc-voi-cuoc-song-3/toan-8-tap-1-931.html; nguồn bài tập bổ trợ thuvienthayco.com/giai-sgk/toan-8-ket-noi-tri-thuc và chỉ mục SBT. PDF https://tailieuhoctap.tusach.vn/sach-giao-khoa-toan-8-ket-noi-tri-thuc-tap-1.pdf mở/screenshot lỗi; chưa đọc đầy đủ ảnh SGK và SBT gốc. Tự chứng minh công thức bằng phép nhân; ví dụ, hình và bài mới tự biên soạn.
- B06 hằng đẳng thức, hiệu bình phương, bình phương tổng/hiệu; B07 lập phương tổng/hiệu; B08 tổng/hiệu lập phương và bảng bảy công thức; B09 nhân tử chung, nhóm, hằng đẳng thức, phối hợp, tính giá trị và tìm x. Không đưa tách hạng tử giữa thành Core. B6 có ứng dụng bổ trợ bình phương không âm.

## Tự kiểm
- 4 bản thảo, 16 tab, 22 ví dụ, 4 Vận dụng giấy/Đối chiếu, 2 SVG; bảng thể tích lập phương ở B07; chứng minh đại số không dựa vào hình. 
- 25 INTERACTIVE mới, 5 Written mới, 26 ID CĐ05/06 dùng lại, 56 ID chính; 21 Core, 30 Practice, 5 Written, 4 First Try và 25 Self-check tham chiếu ID; 85 placement. Phân bố key A/B/C/D 6/7/6/6. Kiểm từng vai trò bằng hậu tố chính xác, đúng một placement chính mỗi item mới; Written không vào Core/Self-check. Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- 69 đối chiếu toán học/hệ số/giá trị/nhân ngược và 12 kiểm cấu trúc, không lỗi trong các phép kiểm. B07-P01 chỉnh sang (2a+3b)^3 để khác ví dụ khám phá; kiểm lại ba hệ số giữa/cuối và phương án. B07-P04 chuẩn hóa lời dẫn. Kiểm key, rubric, ID, source, placement. 
- CĐ06 FAC06MICRO_010 và _012 có phương án D tương đương phương án A về đại số (khác cách đưa hệ số ra ngoài); không tái sử dụng hai câu. _001 không dùng do cách diễn đạt nhân tử chung lớn nhất cần quy ước hệ số; _005 không chọn. Không sửa kho cũ, lớp 6–7, ChI, UI/runtime/scoring/Mastery. Chưa rà trùng ngữ nghĩa toàn kho; chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS, không merge/deploy.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành; bao gồm bổ sung SBT tại #1192 và delta #1194. Sửa bản thảo B7, B9; cập nhật 17 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 31 item mới; 57 ID chính, 86 placement. Vai trò: {"SGK_CORE":21,"SGK_PRACTICE":31,"SGK_WRITTEN":5,"SGK_FIRST_TRY":4,"SGK_CHAPTER_READINESS":25}. Không suy PASS độc lập hoặc release.

## Khóa nguồn

- THCS_G8_CHII_B06_CANONICAL.md: `73e4b9a0d4cf908a141498208add480590243136`
- THCS_G8_CHII_B07_CANONICAL.md: `bef197cc24a5954c56f8afa7bc339cd68ad7f04f`
- THCS_G8_CHII_B08_CANONICAL.md: `69098d475059df2a11763e7a4e5ca6f8a7b349af`
- THCS_G8_CHII_B09_CANONICAL.md: `fd57a780d95138ab93d62706bd571a36834dddbd`
- THCS_G8_CHII_ITEMS.json: `b3a53230b790c7a34d0ae604698bd1178c6fe7b8`
- THCS_G8_CHII_PLACEMENTS.json: `c60c7a301bfd3452ce1f1a3ff4f33e9bd4200a63`
- CĐ05 docs/assets/data/practice/05-7-hang-dang-thuc-micro-v1.json — `5d98b632888d6064ecf592762b0479a56253e50f`; ID05MICRO_001–015.
- CĐ06 docs/assets/data/practice/06-phan-tich-da-thuc-micro-v1.json — `c591e6e6467f436287647bbbf33eef8634c74c97`; FAC06MICRO_002–004,006–009,011,013–015.
