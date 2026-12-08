# Toán 9 · Chương VII — Author self-QA / source candidate

- Issue #1201; kế thừa ChVI 44c8ed71945651dfbfe3a7a314521cf526834a4b. Phạm vi AUTHORING B22–24.
- Đọc ảnh PDF gốc trong kho App Toán của Owner: SGK Toán 9 KNTT tập 2 trang in 32–55; SBT tập 2 trang in 22–41. Đối chiếu kiến thức, luyện tập chung và cuối chương; số liệu/ví dụ/item mới và biểu đồ tự biên soạn.
- B22: mẫu/cỡ mẫu, tần số, lập bảng từ dữ liệu liệt kê hoặc biểu đồ, cột/đoạn thẳng, đọc thang đo. B23: tần số tương đối, chuyển đổi số đếm/tỉ lệ, cột/quạt, góc ở tâm, ước lượng xác suất, làm tròn và lựa chọn chồng lấn. B24: khoảng nửa kín, bảng ghép nhóm, cột liền nhau với độ dài nhóm bằng nhau, đoạn thẳng theo giá trị đại diện, so sánh mẫu khác cỡ và giới hạn dữ liệu ghép nhóm; nhóm không đều giữ ở phần đọc thêm.
- 3 bản thảo, 12 tab, 15 ví dụ, 3 Vận dụng/Đối chiếu, 7 SVG riêng (13 vị trí). 35 phép kiểm cấu trúc, đếm mẫu, biên nhóm, tổng/tỉ lệ, góc quạt. Biểu đồ được tạo từ dãy số của ví dụ, chiều cao/điểm và góc quạt tính theo thang thống nhất.
- 31 item mới (24 INTERACTIVE, 7 Written), 8 ID CĐ21 grade 9 tái dùng; 39 ID chính (15 Core,17 Practice,7 Written), 3 First Try,22 Self-check,64 placements. Key mới A/B/C/D 6/6/6/6. Dùng các skill proposed trong map G9 (bieu-do-tan-so, bieu-do-tan-so-tuong-doi, bang-tan-so-tuong-doi, bang-tan-so-ghep-nhom) làm metadata ứng viên; không sửa taxonomy. Không lấy item lớp khác hay nhân bản CĐ.
- 31 kiểm đáp án, 182 kiểm dữ liệu khi tạo, 191 kiểm đọc lại source, heading, key/rubric, placement, grade/skill, hình và trùng stem chuẩn hóa trong lô. Written tự đối chiếu và chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHVII_B22_CANONICAL.md: `d1f555e7405452a88f35712d7308923ca06509ac`
- THCS_G9_CHVII_B23_CANONICAL.md: `17f73aec0eca39b951719c0233aa967fb3a011d0`
- THCS_G9_CHVII_B24_CANONICAL.md: `f103bef12b1fecefcc7a254e0055e2cafc94c048`
- THCS_G9_CHVII_ITEMS.json: `c415051530f47654537226e7fbb0ba7f72f6d30a`
- THCS_G9_CHVII_PLACEMENTS.json: `b0ae31f0697f3e772e8b0f70b1427d29b4dc205f`
- CĐ21 docs/assets/data/practice/21-thong-ke-micro-v1.json: `96b5bb27b4aec62ed69a1f591681032d5b74e507`; STA21MICRO_025–032.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B22: ví dụ 3.3 thêm hai hình đã có, 3.4 đủ giá trị quan sát; B23: ví dụ 3.3 đủ dữ kiện và hình quạt; B24: ví dụ 3.4 đủ dữ kiện nhóm và hình đoạn thẳng. Giữ nguyên SVG, bổ sung 4 vị trí minh họa (7 SVG riêng, 17 vị trí sau rà soát).
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.

## Rà soát hình THCS — Issue #1206

- B22–24: khống chế max-width:100%, height:auto để hình không tràn, tăng chữ 11/12→13 ở 6 SVG 400 px, giữ tỷ lệ, dữ liệu, trục, nhãn và màu. FNV c69218c6→9563d923, b628802e→c3500353, d9627fd0→6d38cc9d, 2f369d1b→5ede459a, 4fbd851b→fb50561c, 4024f314→57ef20b5, b753237f→c12e7812. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 31 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1205 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc dd193319ad58978840cd8c1861f9eee78985010e. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: Đọc ảnh PDF gốc trong kho App Toán của Owner: SGK Toán 9 KNTT tập 2 trang in 32–55; SBT tập 2 trang in 22–41. Đối chiếu kiến thức, luyện tập chung và cuối chương; số liệu/ví dụ/item mới và biểu đồ tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
OUTCOME_AUDIT: B22: mẫu/cỡ mẫu, tần số, lập bảng từ dữ liệu liệt kê hoặc biểu đồ, cột/đoạn thẳng, đọc thang đo. B23: tần số tương đối, chuyển đổi số đếm/tỉ lệ, cột/quạt, góc ở tâm, ước lượng xác suất, làm tròn và lựa chọn chồng lấn. B24: khoảng nửa kín, bảng ghép nhóm, cột liền nhau với độ dài nhóm bằng nhau, đoạn thẳng theo giá trị đại diện, so sánh mẫu khác cỡ và giới hạn dữ liệu ghép nhóm; nhóm không đều giữ ở phần đọc thêm.
MATH_VERIFICATION: 3 bản thảo, 12 tab, 15 ví dụ, 3 Vận dụng/Đối chiếu, 7 SVG riêng (13 vị trí). 35 phép kiểm cấu trúc, đếm mẫu, biên nhóm, tổng/tỉ lệ, góc quạt. Biểu đồ được tạo từ dãy số của ví dụ, chiều cao/điểm và góc quạt tính theo thang thống nhất. 31 kiểm đáp án, 182 kiểm dữ liệu khi tạo, 191 kiểm đọc lại source, heading, key/rubric, placement, grade/skill, hình và trùng stem chuẩn hóa trong lô. Written tự đối chiếu và chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi. Delta #1205: - B22: ví dụ 3.3 thêm hai hình đã có, 3.4 đủ giá trị quan sát; B23: ví dụ 3.3 đủ dữ kiện và hình quạt; B24: ví dụ 3.4 đủ dữ kiện nhóm và hình đoạn thẳng. Giữ nguyên SVG, bổ sung 4 vị trí minh họa (7 SVG riêng, 17 vị trí sau rà soát).
PED_VERIFICATION: 3 bản thảo, 12 tab, 15 ví dụ, 3 Vận dụng/Đối chiếu, 7 SVG riêng (13 vị trí). 35 phép kiểm cấu trúc, đếm mẫu, biên nhóm, tổng/tỉ lệ, góc quạt. Biểu đồ được tạo từ dãy số của ví dụ, chiều cao/điểm và góc quạt tính theo thang thống nhất. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
CANONICAL_Q15: 31 item mới (24 INTERACTIVE, 7 Written), 8 ID CĐ21 grade 9 tái dùng; 39 ID chính (15 Core,17 Practice,7 Written), 3 First Try,22 Self-check,64 placements. Key mới A/B/C/D 6/6/6/6. Dùng các skill proposed trong map G9 (bieu-do-tan-so, bieu-do-tan-so-tuong-doi, bang-tan-so-tuong-doi, bang-tan-so-ghep-nhom) làm metadata ứng viên; không sửa taxonomy. Không lấy item lớp khác hay nhân bản CĐ. #1205 kiểm 307 item mới, 105 reuse, 662 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric, không cấp Readiness chính thức. First Try là Vận dụng không khóa Core; giữ phạm vi kiểm trùng stem trong lô.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — receipt tác giả ghi không có blocker AUTHORING và #1205 đã chốt delta; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
