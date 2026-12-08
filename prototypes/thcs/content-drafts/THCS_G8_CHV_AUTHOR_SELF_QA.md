# Toán 8 · Chương V — Author self-QA / source candidate

- Issue #1188; kế thừa ChIV e990bbcb2203419506b912a445eeb531897154ee. Chỉ AUTHORING; chưa READY V2/RELEASE.
- SGK KNTT tập 1: văn bản B18–20, mục lục trang 90–105, PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-1.pdf#page=92 (đoạn 6372–6535, 6540–6799, 6949–7384 và đoạn liên quan). Screenshot 90,94,99 lỗi, chưa đọc đầy đủ ảnh SGK và SBT gốc. Dữ liệu, hình, lời giảng và bài mới tự biên soạn.
- B18 thu thập trực tiếp/gián tiếp, tính đại diện, số liệu rời rạc/liên tục, dữ liệu không là số có/không thứ tự, hợp lí; B19 lựa chọn/chuyển đổi tranh, cột, đoạn thẳng, cột kép, quạt tròn; B20 thang trục, thời gian không đều, phân tích và phối hợp số liệu, phần trăm/điểm phần trăm, giới hạn kết luận và liên môn. Không đưa tần số/tần số tương đối/ghép nhóm thành nội dung mới.

## Tự kiểm
- 3 bản thảo, 12 tab, 14 ví dụ, 3 Vận dụng giấy/Đối chiếu, 13 SVG. 86 kiểm dữ liệu/hình biểu đồ và 9 kiểm cấu trúc trong quá trình sinh bản thảo. Đã nêu rõ dữ liệu giả định, thang thời gian, tổng tỉ lệ làm tròn 99,99%; không đánh đồng số lượt và số người.
- 20 INTERACTIVE mới + 5 Written mới; 16 ID CĐ21 tái sử dụng: 41 ID chính, 17 Core, 19 Practice, 5 Written; 3 First Try và 20 Self-check tham chiếu lại ID; 64 placements. Đáp án mới A/B/C/D mỗi loại 5. Kiểm đúng một placement chính/item mới, không trùng ID/placement; đối chiếu ID và SHA CĐ21; không tạo bản sao nội dung CĐ. Written vẽ biểu đồ trên giấy và tự đối chiếu theo rubric, không giả chấm. Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- 59 phép đối chiếu số học cho lời giảng và bài tập. Kiểm lựa chọn duy nhất, key, rubric, nguồn và vai trò placement; đọc lại 5 blob bản thảo/item/placement không lỗi trong kiểm cấu trúc và tham chiếu. Không suy từ biểu đồ về nguyên nhân không được dữ liệu hỗ trợ. Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS; không sửa kho cũ, chương trước, UI/runtime/scoring/Mastery; không merge/deploy.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành, bao gồm bổ sung SBT tại #1192 và delta #1194. B19 chuẩn hóa nhãn phần trăm, thêm bảng và biểu đồ cột bội minh họa. Cập nhật 10 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 26 item mới; 42 ID chính, 65 placement. Vai trò: {"SGK_CORE":17,"SGK_PRACTICE":20,"SGK_WRITTEN":5,"SGK_FIRST_TRY":3,"SGK_CHAPTER_READINESS":20}. Không suy PASS độc lập hoặc release.

## Khóa nguồn
- THCS_G8_CHV_B18_CANONICAL.md: `6a97eceae4298f2ab75f60d3f2fb51771a5689f6`
- THCS_G8_CHV_B19_CANONICAL.md: `ac923a282900305ff2f7bb7139af49055695502c`
- THCS_G8_CHV_B20_CANONICAL.md: `12b0fd724a716ea4d921eca1ce89bf7fb873201b`
- THCS_G8_CHV_ITEMS.json: `227efb661c19d8aeec93f7b82fb59a4195cc4af8`
- THCS_G8_CHV_PLACEMENTS.json: `28a68a26b026aa2eb89830369b1c36b0290d9cd9`
- CĐ21 docs/assets/data/practice/21-thong-ke-micro-v1.json — `96b5bb27b4aec62ed69a1f591681032d5b74e507`; reuse STA21MICRO_001–003,005–007,010–016,021,023,024.

## Rà soát hình THCS — Issue #1206

- B19/B20: chỉnh màu chữ phần trăm tương phản với từng vùng quạt, giữ màu vùng, số liệu và góc. FNV cec74cc0→38f1eb59, 34f9e295→837d79fd, 64d5f65e→65894d8a, c98a00→dc414ba0. Giữ nguyên cặp biểu đồ trục rút gọn/toàn phần và mốc thời gian cố ý sai/đúng theo ngữ cảnh sư phạm B20. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 19 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1194 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc e20de8a3efda325ecd20b36df0f17fbb2410793e. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập 1: văn bản B18–20, mục lục trang 90–105, PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-1.pdf#page=92 (đoạn 6372–6535, 6540–6799, 6949–7384 và đoạn liên quan). Screenshot 90,94,99 lỗi, chưa đọc đầy đủ ảnh SGK và SBT gốc. Dữ liệu, hình, lời giảng và bài mới tự biên soạn. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
OUTCOME_AUDIT: B18 thu thập trực tiếp/gián tiếp, tính đại diện, số liệu rời rạc/liên tục, dữ liệu không là số có/không thứ tự, hợp lí; B19 lựa chọn/chuyển đổi tranh, cột, đoạn thẳng, cột kép, quạt tròn; B20 thang trục, thời gian không đều, phân tích và phối hợp số liệu, phần trăm/điểm phần trăm, giới hạn kết luận và liên môn. Không đưa tần số/tần số tương đối/ghép nhóm thành nội dung mới.
MATH_VERIFICATION: 3 bản thảo, 12 tab, 14 ví dụ, 3 Vận dụng giấy/Đối chiếu, 13 SVG. 86 kiểm dữ liệu/hình biểu đồ và 9 kiểm cấu trúc trong quá trình sinh bản thảo. Đã nêu rõ dữ liệu giả định, thang thời gian, tổng tỉ lệ làm tròn 99,99%; không đánh đồng số lượt và số người. 59 phép đối chiếu số học cho lời giảng và bài tập. Kiểm lựa chọn duy nhất, key, rubric, nguồn và vai trò placement; đọc lại 5 blob bản thảo/item/placement không lỗi trong kiểm cấu trúc và tham chiếu. Không suy từ biểu đồ về nguyên nhân không được dữ liệu hỗ trợ. Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS; không sửa kho cũ, chương trước, UI/runtime/scoring/Mastery; không merge/deploy. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành, bao gồm bổ sung SBT tại #1192 và delta #1194. B19 chuẩn hóa nhãn phần trăm, thêm bảng và biểu đồ cột bội minh họa. Cập nhật 10 source lock, không thay đề/đáp án/ID/placement.
PED_VERIFICATION: 3 bản thảo, 12 tab, 14 ví dụ, 3 Vận dụng giấy/Đối chiếu, 13 SVG. 86 kiểm dữ liệu/hình biểu đồ và 9 kiểm cấu trúc trong quá trình sinh bản thảo. Đã nêu rõ dữ liệu giả định, thang thời gian, tổng tỉ lệ làm tròn 99,99%; không đánh đồng số lượt và số người. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
CANONICAL_Q15: Hiện hành: 26 item mới; 42 ID chính, 65 placement. Vai trò: {"SGK_CORE":17,"SGK_PRACTICE":20,"SGK_WRITTEN":5,"SGK_FIRST_TRY":3,"SGK_CHAPTER_READINESS":20}. Không suy PASS độc lập hoặc release. #1194 kiểm 303 item mới, 120 reuse đúng nguồn, 664 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. First Try là Vận dụng không khóa Core. Giữ giới hạn rà trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1194; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
