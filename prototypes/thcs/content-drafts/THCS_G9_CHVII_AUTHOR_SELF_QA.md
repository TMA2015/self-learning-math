# Toán 9 · Chương VII — Author self-QA / source candidate

- Issue #1201; kế thừa ChVI 44c8ed71945651dfbfe3a7a314521cf526834a4b. Phạm vi AUTHORING B22–24.
- Đọc ảnh PDF gốc trong kho App Toán của Owner: SGK Toán 9 KNTT tập 2 trang in 32–55; SBT tập 2 trang in 22–41. Đối chiếu kiến thức, luyện tập chung và cuối chương; số liệu/ví dụ/item mới và biểu đồ tự biên soạn.
- B22: mẫu/cỡ mẫu, tần số, lập bảng từ dữ liệu liệt kê hoặc biểu đồ, cột/đoạn thẳng, đọc thang đo. B23: tần số tương đối, chuyển đổi số đếm/tỉ lệ, cột/quạt, góc ở tâm, ước lượng xác suất, làm tròn và lựa chọn chồng lấn. B24: khoảng nửa kín, bảng ghép nhóm, cột liền nhau với độ dài nhóm bằng nhau, đoạn thẳng theo giá trị đại diện, so sánh mẫu khác cỡ và giới hạn dữ liệu ghép nhóm; nhóm không đều giữ ở phần đọc thêm.
- 3 bản thảo, 12 tab, 15 ví dụ, 3 Vận dụng/Đối chiếu, 7 SVG riêng (13 vị trí). 35 phép kiểm cấu trúc, đếm mẫu, biên nhóm, tổng/tỉ lệ, góc quạt. Biểu đồ được tạo từ dãy số của ví dụ, chiều cao/điểm và góc quạt tính theo thang thống nhất.
- 31 item mới (24 INTERACTIVE, 7 Written), 8 ID CĐ21 grade 9 tái dùng; 39 ID chính (15 Core,17 Practice,7 Written), 3 First Try,22 Self-check,64 placements. Key mới A/B/C/D 6/6/6/6. Dùng các skill proposed trong map G9 (bieu-do-tan-so, bieu-do-tan-so-tuong-doi, bang-tan-so-tuong-doi, bang-tan-so-ghep-nhom) làm metadata ứng viên; không sửa taxonomy. Không lấy item lớp khác hay nhân bản CĐ.
- 31 kiểm đáp án, 182 kiểm dữ liệu khi tạo, 191 kiểm đọc lại source, heading, key/rubric, placement, grade/skill, hình và trùng stem chuẩn hóa trong lô. Written tự đối chiếu và chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHVII_B22_CANONICAL.md: `8db3e905f4850c130cb36e1b2cdf6cbdcf509c86`
- THCS_G9_CHVII_B23_CANONICAL.md: `3cdee7fcbe575de7e59356a9bc42ec5ce43b9b80`
- THCS_G9_CHVII_B24_CANONICAL.md: `97fe753f20907601e89624eadb6eb48fb1574bba`
- THCS_G9_CHVII_ITEMS.json: `26ed9c4778a0c9f7077b1a1f4c1b100b44dc09a1`
- THCS_G9_CHVII_PLACEMENTS.json: `b0ae31f0697f3e772e8b0f70b1427d29b4dc205f`
- CĐ21 docs/assets/data/practice/21-thong-ke-micro-v1.json: `96b5bb27b4aec62ed69a1f591681032d5b74e507`; STA21MICRO_025–032.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B22: ví dụ 3.3 thêm hai hình đã có, 3.4 đủ giá trị quan sát; B23: ví dụ 3.3 đủ dữ kiện và hình quạt; B24: ví dụ 3.4 đủ dữ kiện nhóm và hình đoạn thẳng. Giữ nguyên SVG, bổ sung 4 vị trí minh họa (7 SVG riêng, 17 vị trí sau rà soát).
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.
