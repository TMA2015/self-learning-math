# Toán 8 · Chương III — Author self-QA / source candidate

- Issue #1186; kế thừa ChII 13ca15799708e74cc56a29747eba7650fe83ad94. AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập 1 B10–14: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-1.pdf#page=50 (chương III, các đoạn 3314–5140, xem mục định nghĩa/tính chất/dấu hiệu); B10/11 đối chiếu sachgiaokhoa247.com mã 6142,6155; SGV https://rs.olm.vn/thu-vien-so/doc-sach/sach.4491606641.4491606641. Screenshot PDF 49,53,59,65,68 lỗi, chưa đọc đầy đủ ảnh/SBT gốc. Ví dụ/hình/bài mới tự biên soạn, chứng minh hình học.
- B10 tứ giác lồi, đường chéo, tổng góc; B11 thang/cân, góc, cạnh, chéo, dấu hiệu chéo bằng; B12 bình hành, tính chất và 5 cách nhận biết; B13 chữ nhật, chéo, trung tuyến cạnh huyền, dấu hiệu; B14 thoi/vuông, tính chất, dấu hiệu và bao hàm. Không đưa Thalès/đường trung bình vào chương.

## Tự kiểm
- 5 bản thảo × 4 tab, 22 ví dụ, 5 Vận dụng/Đối chiếu, 7 SVG; 19 kiểm quan hệ tọa độ hình, 43 đối chiếu số học ban đầu. Chứng minh hình học không dựa vào tọa độ hoặc hình vẽ.
- Sau tự đọc lại, sửa dữ kiện B11-W01 thành tam giác đều (60°, BC=12, MN=8, MB=4) để hình thực sự tồn tại; chu vi 28 cm. B12-W02 sửa góc P=120°: với nửa đường chéo 6 và 4, góc tại P có thể đạt 120° (kiểm nội bộ: khi vuông góc là 2 arctan(6/4)≈112,62°, khi tiến tới thẳng hàng là 180°). B13-C01 thêm tên ABCD; B11 ví dụ 3.2 thêm AB∥CD. Kiểm lại số liệu và khả thi, giữ ID. 260 kiểm cuối gồm tab, delimiter, Đối chiếu, source/key/rubric, đúng một placement chính, vai trò, liên kết, điều kiện Self-check, số liệu hai bài sửa, phân bố key; không lỗi.
- 28 INTERACTIVE mới + 7 Written mới, 11 ID CĐ16 tái sử dụng, 46 ID chính; 20 Core, 19 Practice, 7 Written, 5 First Try, 28 Self-check chỉ tham chiếu ID; 79 placement. Đáp án A/B/C/D mỗi loại 7. Không sao chép item cũ, không giả chấm Written; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp.
- Không reuse GEO16MICRO_008/_009 (hình chữ nhật cũng là hình thang cân), _012 (hình thoi cũng là hình thang), _015 (hình vuông cũng là hình thang cân); _006 không chọn vì đề chưa nêu tứ giác lồi ABCD rõ ràng. Không sửa kho cũ ngoài scope. Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS, không merge/deploy.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. B13 bổ sung nhận xét đảo trung tuyến theo SGK trang 66, chứng minh, ví dụ và hình. Cập nhật 6 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 35 item mới; 46 ID chính, 79 placement. Vai trò: {"SGK_CORE":20,"SGK_PRACTICE":19,"SGK_WRITTEN":7,"SGK_FIRST_TRY":5,"SGK_CHAPTER_READINESS":28}. Không suy PASS độc lập hoặc release.

## Khóa nguồn
- THCS_G8_CHIII_B10_CANONICAL.md: `14da05f20eff3ff6bd77e75171797a962f593532`
- THCS_G8_CHIII_B11_CANONICAL.md: `dc7fa455194442bee7343315c658becbc624b003`
- THCS_G8_CHIII_B12_CANONICAL.md: `23b65992c66fee45239751f78ab3a5a52d454e48`
- THCS_G8_CHIII_B13_CANONICAL.md: `2b3a5af80b70c9fa37fb6eb5b2d26da08f4efa58`
- THCS_G8_CHIII_B14_CANONICAL.md: `6202b009233466c4e9a2d3b1cd6a2810b247ce7f`
- THCS_G8_CHIII_ITEMS.json: `9241ac973f263ab013db433ff60c7eb86349209e`
- THCS_G8_CHIII_PLACEMENTS.json: `0f92e47243bb25570aaacaf1cab3f08d3bffa229`
- CĐ16 docs/assets/data/practice/16-tu-giac-micro-v1.json — `3947efce07ae2426b6e73ed8bbf962907b07dd33`; reuse GEO16MICRO_001–005,007,010,011,013,014,016.

## Rà soát hình THCS — Issue #1206

- B13: dời nhãn M khỏi đường chéo, FNV dfd8a2e0→58a62b9e. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 6 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1194 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc fd07cf6ee61a9915a0d476820cfed4294c116d6e. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập 1 B10–14: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-1.pdf#page=50 (chương III, các đoạn 3314–5140, xem mục định nghĩa/tính chất/dấu hiệu); B10/11 đối chiếu sachgiaokhoa247.com mã 6142,6155; SGV https://rs.olm.vn/thu-vien-so/doc-sach/sach.4491606641.4491606641. Screenshot PDF 49,53,59,65,68 lỗi, chưa đọc đầy đủ ảnh/SBT gốc. Ví dụ/hình/bài mới tự biên soạn, chứng minh hình học. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
OUTCOME_AUDIT: B10 tứ giác lồi, đường chéo, tổng góc; B11 thang/cân, góc, cạnh, chéo, dấu hiệu chéo bằng; B12 bình hành, tính chất và 5 cách nhận biết; B13 chữ nhật, chéo, trung tuyến cạnh huyền, dấu hiệu; B14 thoi/vuông, tính chất, dấu hiệu và bao hàm. Không đưa Thalès/đường trung bình vào chương.
MATH_VERIFICATION: 5 bản thảo × 4 tab, 22 ví dụ, 5 Vận dụng/Đối chiếu, 7 SVG; 19 kiểm quan hệ tọa độ hình, 43 đối chiếu số học ban đầu. Chứng minh hình học không dựa vào tọa độ hoặc hình vẽ. Sau tự đọc lại, sửa dữ kiện B11-W01 thành tam giác đều (60°, BC=12, MN=8, MB=4) để hình thực sự tồn tại; chu vi 28 cm. B12-W02 sửa góc P=120°: với nửa đường chéo 6 và 4, góc tại P có thể đạt 120° (kiểm nội bộ: khi vuông góc là 2 arctan(6/4)≈112,62°, khi tiến tới thẳng hàng là 180°). B13-C01 thêm tên ABCD; B11 ví dụ 3.2 thêm AB∥CD. Kiểm lại số liệu và khả thi, giữ ID. 260 kiểm cuối gồm tab, delimiter, Đối chiếu, source/key/rubric, đúng một placement chính, vai trò, liên kết, điều kiện Self-check, số liệu hai bài sửa, phân bố key; không lỗi. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. B13 bổ sung nhận xét đảo trung tuyến theo SGK trang 66, chứng minh, ví dụ và hình. Cập nhật 6 source lock, không thay đề/đáp án/ID/placement.
PED_VERIFICATION: 5 bản thảo × 4 tab, 22 ví dụ, 5 Vận dụng/Đối chiếu, 7 SVG; 19 kiểm quan hệ tọa độ hình, 43 đối chiếu số học ban đầu. Chứng minh hình học không dựa vào tọa độ hoặc hình vẽ. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
CANONICAL_Q15: Hiện hành: 35 item mới; 46 ID chính, 79 placement. Vai trò: {"SGK_CORE":20,"SGK_PRACTICE":19,"SGK_WRITTEN":7,"SGK_FIRST_TRY":5,"SGK_CHAPTER_READINESS":28}. Không suy PASS độc lập hoặc release. #1194 kiểm 303 item mới, 120 reuse đúng nguồn, 664 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. First Try là Vận dụng không khóa Core. Giữ giới hạn rà trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1194; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
