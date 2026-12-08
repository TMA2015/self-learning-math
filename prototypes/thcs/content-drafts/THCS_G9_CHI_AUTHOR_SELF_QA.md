# Toán 9 · Chương I — Author self-QA / source candidate

- Issue #1195; kế thừa Toán 8 đã chốt 7a05da79838cdbb6c26f6ab1891749585f258de6. Phạm vi AUTHORING B01–03.
- Đọc ảnh PDF gốc trên Drive: SGK Toán 9 KNTT tập 1, trang in 5–25, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT tập 1, trang in 4–19, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view . Đối chiếu mục kiến thức, luyện tập chung, bài tập cuối chương; ví dụ và câu hỏi mới tự biên soạn.
- B01: phương trình bậc nhất hai ẩn, điều kiện hệ số, nghiệm tổng quát và đường thẳng, hệ hai phương trình và nghiệm chung. B02: phương pháp thế, cộng đại số, ba trường hợp nghiệm, máy tính cầm tay theo SGK/SBT, giải hình học ở phần đọc thêm, khử mẫu và tham số giá trị cho trước. B03: các bước lập hệ, điều kiện ẩn, bài toán số, mua bán, chuyển động, năng suất/ẩn phụ, hỗn hợp, hòa vốn tham khảo SBT. Không mở rộng sang biện luận tham số tổng quát.
- 3 bản thảo, 12 tab, 15 ví dụ, 3 Vận dụng/Đối chiếu, 3 SVG riêng (4 vị trí). Tự giải ví dụ và vận dụng, kiểm 29 quan hệ số học; kiểm đúng điểm, hệ số và đường thẳng trong hình.
- 27 item mới (22 INTERACTIVE, 5 Written), 12 ID CĐ09 tái dùng đúng grade 9; 39 ID chính (16 Core, 18 Practice, 5 Written), 3 First Try và 17 Self-check tham chiếu lại ID, 59 placements. CĐ24 không có item grade 9 phù hợp. Chọn 12/17 câu CĐ09 để giảm lặp dạng, giữ nguyên kho.
- 27 phép kiểm toán học và 166 kiểm dữ liệu khi tạo item/placement; 112 kiểm đọc lại nguồn, heading, rubric/key, placement, grade/skill và self-check. Tự đối chiếu Written theo rubric, chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và dữ liệu bài tập đã tự kiểm, không thay đổi lớp 6–8 hoặc kho CĐ. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHI_B01_CANONICAL.md: `1c591014e581a7c56d146282356602da9731eb05`
- THCS_G9_CHI_B02_CANONICAL.md: `f2b09ed49f5bde18e8cd6bf91f8f10ff0509bb63`
- THCS_G9_CHI_B03_CANONICAL.md: `0b1b3dd9919a61404b3715908cfda5b3c9eb25c4`
- THCS_G9_CHI_ITEMS.json: `ed314afe3883e6ff03c103af3171c1c077e036be`
- THCS_G9_CHI_PLACEMENTS.json: `7f504cfe10bb06357d42f0c611fa189319a61fa8`
- CĐ09 docs/assets/data/practice/09-he-phuong-trinh-micro-v1.json: `45cc609b739547fa8a9ea47234179d40fb3b6cf4`; SYS09MICRO_001,002,003,005,008,009,011,012,013,014,015,017.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B03: làm rõ phép chia có dư và miền chữ số hàng đơn vị.
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.

## Rà soát hình THCS — Issue #1206

- B01: tách số 3, 2 khỏi nét đồ thị x=3 và y=2; FNV 67b9a38a→acabffdf. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 7 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1205 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 0d69b890333f2d1ad7f5a04b90dc7b3aa0384b37. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: Đọc ảnh PDF gốc trên Drive: SGK Toán 9 KNTT tập 1, trang in 5–25, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT tập 1, trang in 4–19, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view . Đối chiếu mục kiến thức, luyện tập chung, bài tập cuối chương; ví dụ và câu hỏi mới tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
OUTCOME_AUDIT: B01: phương trình bậc nhất hai ẩn, điều kiện hệ số, nghiệm tổng quát và đường thẳng, hệ hai phương trình và nghiệm chung. B02: phương pháp thế, cộng đại số, ba trường hợp nghiệm, máy tính cầm tay theo SGK/SBT, giải hình học ở phần đọc thêm, khử mẫu và tham số giá trị cho trước. B03: các bước lập hệ, điều kiện ẩn, bài toán số, mua bán, chuyển động, năng suất/ẩn phụ, hỗn hợp, hòa vốn tham khảo SBT. Không mở rộng sang biện luận tham số tổng quát.
MATH_VERIFICATION: 3 bản thảo, 12 tab, 15 ví dụ, 3 Vận dụng/Đối chiếu, 3 SVG riêng (4 vị trí). Tự giải ví dụ và vận dụng, kiểm 29 quan hệ số học; kiểm đúng điểm, hệ số và đường thẳng trong hình. 27 phép kiểm toán học và 166 kiểm dữ liệu khi tạo item/placement; 112 kiểm đọc lại nguồn, heading, rubric/key, placement, grade/skill và self-check. Tự đối chiếu Written theo rubric, chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi. Delta #1205: - B03: làm rõ phép chia có dư và miền chữ số hàng đơn vị.
PED_VERIFICATION: 3 bản thảo, 12 tab, 15 ví dụ, 3 Vận dụng/Đối chiếu, 3 SVG riêng (4 vị trí). Tự giải ví dụ và vận dụng, kiểm 29 quan hệ số học; kiểm đúng điểm, hệ số và đường thẳng trong hình. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
CANONICAL_Q15: 27 item mới (22 INTERACTIVE, 5 Written), 12 ID CĐ09 tái dùng đúng grade 9; 39 ID chính (16 Core, 18 Practice, 5 Written), 3 First Try và 17 Self-check tham chiếu lại ID, 59 placements. CĐ24 không có item grade 9 phù hợp. Chọn 12/17 câu CĐ09 để giảm lặp dạng, giữ nguyên kho. #1205 kiểm 307 item mới, 105 reuse, 662 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric, không cấp Readiness chính thức. First Try là Vận dụng không khóa Core; giữ phạm vi kiểm trùng stem trong lô.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — receipt tác giả ghi không có blocker AUTHORING và #1205 đã chốt delta; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
