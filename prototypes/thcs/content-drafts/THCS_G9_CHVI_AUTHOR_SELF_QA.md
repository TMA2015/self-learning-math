# Toán 9 · Chương VI — Author self-QA / source candidate

- Issue #1200; kế thừa ChV 0b6b85a6b378adaa897677f9d0150eadcf17e472. Phạm vi AUTHORING B18–21.
- Đọc ảnh PDF gốc trong kho App Toán của Owner: SGK Toán 9 KNTT tập 2, trang in 4–31; SBT tập 2, trang in 3–21. Đối chiếu từng bài, luyện tập chung và cuối chương. Ví dụ, câu mới và hình tự biên soạn.
- B18: hàm số, bảng giá trị, vẽ ít nhất năm điểm, đỉnh/trục và dấu a, đọc đồ thị, cổng vòm và giao điểm theo SBT. B19: nhận dạng, hệ số, dạng khuyết, hoàn thành bình phương, công thức Delta/Delta phẩy, MTCT, mô hình thực tế. B20: điều kiện có nghiệm thực, Viète, nhẩm ±1, nghiệm đã biết, tìm hai số, biểu thức đối xứng, phân tích nhân tử, hiệu/tích. B21: lập phương trình và kiểm nghiệm, kích thước, chuyển động, lãi kép, năng suất, khối lượng riêng và doanh thu. Không mở rộng biện luận tham số (map exclude).
- 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và 86 kiểm tra công thức, tọa độ, nghiệm, cấu trúc; 4/4 blob đọc lại đúng nội dung.
- 35 item mới (27 INTERACTIVE, 8 Written), 20 ID tái dùng (3 CĐ10, 17 CĐ12); 55 ID chính (23 Core, 24 Practice, 8 Written), 4 First Try, 25 Self-check, 84 placements. Key mới A/B/C/D 7/8/6/6. B21 dùng skill giai-pt-bac-hai hiện có cho bài lập phương trình; CĐ24 không có item grade 9, không sửa taxonomy. B20 bieu-thuc-doi-xung dùng Luyện tập sau kiểm S/P/điều kiện; không đưa tham số số nghiệm vào lô.
- 35 kiểm đáp án, 228 kiểm dữ liệu khi tạo, 238 kiểm đọc lại nguồn, heading, key/rubric, placement, grade/skill, hình và trùng stem trong lô. Đã chỉnh dữ kiện chuyển động về 100 km trước lưu, chỉnh phương án nhiễu tương đương ở B19-P03; nghiệm và đáp án không đổi. Written chấp nhận cách giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHVI_B18_CANONICAL.md: `3012f0fd141f8586c64865bfa8378e515887ed9e`
- THCS_G9_CHVI_B19_CANONICAL.md: `b4ff531e92d0a412e0d96454469365417a7f3aa1`
- THCS_G9_CHVI_B20_CANONICAL.md: `aac232cd03f7423088af6fa0a537555d77ae3282`
- THCS_G9_CHVI_B21_CANONICAL.md: `ae213767bb3f2e79118f3fadb2c48de9872925db`
- THCS_G9_CHVI_ITEMS.json: `13465e8f791213d8933121b669cdb7be1bb569db`
- THCS_G9_CHVI_PLACEMENTS.json: `1b69903a7500ef47caaffe78a68e7974dd2998fa`
- docs/assets/data/practice/10-ham-so-do-thi-micro-v1.json: `5ed48b26af58f0104d18b2a1d04210773fb38434`; FUN10MICRO_013, FUN10MICRO_014, FUN10MICRO_015
- docs/assets/data/practice/12-phuong-trinh-bac-hai-viete-micro-v1.json: `c943b9e67cd21b25988b467f80acdf1e58638087`; QUA12MICRO_001, QUA12MICRO_002, QUA12MICRO_003, QUA12MICRO_004, QUA12MICRO_005, QUA12MICRO_006, QUA12MICRO_007, QUA12MICRO_008, QUA12MICRO_009, QUA12MICRO_010, QUA12MICRO_012, QUA12MICRO_013, QUA12MICRO_015, QUA12MICRO_016, QUA12MICRO_017, QUA12MICRO_018, QUA12MICRO_019

## Rà soát hình THCS — Issue #1206

- B18: tách nhãn điểm/phương trình khỏi đường parabol và đường thẳng, giữ toàn bộ điểm và nét đồ thị. FNV 5ccf16db→4fc0d36e, 6ed86bcd→2b13e9, 822bfc58→71244a91. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 8 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1205 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 484a5bd887a24243f2e895855f47eba9d116383f. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: Đọc ảnh PDF gốc trong kho App Toán của Owner: SGK Toán 9 KNTT tập 2, trang in 4–31; SBT tập 2, trang in 3–21. Đối chiếu từng bài, luyện tập chung và cuối chương. Ví dụ, câu mới và hình tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
OUTCOME_AUDIT: B18: hàm số, bảng giá trị, vẽ ít nhất năm điểm, đỉnh/trục và dấu a, đọc đồ thị, cổng vòm và giao điểm theo SBT. B19: nhận dạng, hệ số, dạng khuyết, hoàn thành bình phương, công thức Delta/Delta phẩy, MTCT, mô hình thực tế. B20: điều kiện có nghiệm thực, Viète, nhẩm ±1, nghiệm đã biết, tìm hai số, biểu thức đối xứng, phân tích nhân tử, hiệu/tích. B21: lập phương trình và kiểm nghiệm, kích thước, chuyển động, lãi kép, năng suất, khối lượng riêng và doanh thu. Không mở rộng biện luận tham số (map exclude).
MATH_VERIFICATION: 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và 86 kiểm tra công thức, tọa độ, nghiệm, cấu trúc; 4/4 blob đọc lại đúng nội dung. 35 kiểm đáp án, 228 kiểm dữ liệu khi tạo, 238 kiểm đọc lại nguồn, heading, key/rubric, placement, grade/skill, hình và trùng stem trong lô. Đã chỉnh dữ kiện chuyển động về 100 km trước lưu, chỉnh phương án nhiễu tương đương ở B19-P03; nghiệm và đáp án không đổi. Written chấp nhận cách giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Giữ chứng cứ bản không đổi theo #1205.
PED_VERIFICATION: 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và 86 kiểm tra công thức, tọa độ, nghiệm, cấu trúc; 4/4 blob đọc lại đúng nội dung. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
CANONICAL_Q15: 35 item mới (27 INTERACTIVE, 8 Written), 20 ID tái dùng (3 CĐ10, 17 CĐ12); 55 ID chính (23 Core, 24 Practice, 8 Written), 4 First Try, 25 Self-check, 84 placements. Key mới A/B/C/D 7/8/6/6. B21 dùng skill giai-pt-bac-hai hiện có cho bài lập phương trình; CĐ24 không có item grade 9, không sửa taxonomy. B20 bieu-thuc-doi-xung dùng Luyện tập sau kiểm S/P/điều kiện; không đưa tham số số nghiệm vào lô. #1205 kiểm 307 item mới, 105 reuse, 662 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric, không cấp Readiness chính thức. First Try là Vận dụng không khóa Core; giữ phạm vi kiểm trùng stem trong lô.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — receipt tác giả ghi không có blocker AUTHORING và #1205 đã chốt delta; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
