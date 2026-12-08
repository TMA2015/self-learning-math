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

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1194 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc a26313d0c4a5644e2605322818c18f44c3ef252b. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: SGK Toán 8 KNTT tập 1, B06–09: trích văn bản từng bài trên sachgiaokhoa247.com, mã 6065 (29–33), 6081 (34–36), 6090 (37–39), 6108 (42–44), mục lục SGKVN https://sgkvn.com/lop-8-11/ket-noi-tri-thuc-voi-cuoc-song-3/toan-8-tap-1-931.html; nguồn bài tập bổ trợ thuvienthayco.com/giai-sgk/toan-8-ket-noi-tri-thuc và chỉ mục SBT. PDF https://tailieuhoctap.tusach.vn/sach-giao-khoa-toan-8-ket-noi-tri-thuc-tap-1.pdf mở/screenshot lỗi; chưa đọc đầy đủ ảnh SGK và SBT gốc. Tự chứng minh công thức bằng phép nhân; ví dụ, hình và bài mới tự biên soạn. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
OUTCOME_AUDIT: B06 hằng đẳng thức, hiệu bình phương, bình phương tổng/hiệu; B07 lập phương tổng/hiệu; B08 tổng/hiệu lập phương và bảng bảy công thức; B09 nhân tử chung, nhóm, hằng đẳng thức, phối hợp, tính giá trị và tìm x. Không đưa tách hạng tử giữa thành Core. B6 có ứng dụng bổ trợ bình phương không âm.
MATH_VERIFICATION: 69 đối chiếu toán học/hệ số/giá trị/nhân ngược và 12 kiểm cấu trúc, không lỗi trong các phép kiểm. B07-P01 chỉnh sang (2a+3b)^3 để khác ví dụ khám phá; kiểm lại ba hệ số giữa/cuối và phương án. B07-P04 chuẩn hóa lời dẫn. Kiểm key, rubric, ID, source, placement. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành; bao gồm bổ sung SBT tại #1192 và delta #1194. Sửa bản thảo B7, B9; cập nhật 17 source lock, không thay đề/đáp án/ID/placement.
PED_VERIFICATION: 4 bản thảo, 16 tab, 22 ví dụ, 4 Vận dụng giấy/Đối chiếu, 2 SVG; bảng thể tích lập phương ở B07; chứng minh đại số không dựa vào hình. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
CANONICAL_Q15: Hiện hành: 31 item mới; 57 ID chính, 86 placement. Vai trò: {"SGK_CORE":21,"SGK_PRACTICE":31,"SGK_WRITTEN":5,"SGK_FIRST_TRY":4,"SGK_CHAPTER_READINESS":25}. Không suy PASS độc lập hoặc release. #1194 kiểm 303 item mới, 120 reuse đúng nguồn, 664 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. First Try là Vận dụng không khóa Core. Giữ giới hạn rà trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1194; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
