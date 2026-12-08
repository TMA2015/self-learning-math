# Toán 9 · Chương V — Author self-QA / source candidate

- Issue #1199; kế thừa ChIV 34865a108e163717418cf8f3675e7e9fecda5bca. Phạm vi AUTHORING B13–17.
- Đọc ảnh PDF gốc trong kho App Toán của Owner: SGK Toán 9 KNTT tập 1 trang in 83–113; SBT Toán 9 KNTT tập 1 trang in 54–72. Đối chiếu nội dung từng bài, luyện tập chung và cuối chương. Nguồn riêng tư giữ trong Drive; ví dụ, bài mới và hình tự biên soạn.
- B13: đường tròn/hình tròn, vị trí điểm, đối xứng tâm/trục, trung tuyến cạnh huyền và tìm tâm; B14: dây, đường kính lớn nhất, trung trực dây, góc ở tâm, cung nhỏ/lớn, cộng số đo và cung bằng nhau; B15: độ dài cung, quạt, vành khuyên, viên phân, quãng đường lăn, tỉ lệ diện tích; B16: ba vị trí theo khoảng cách, dấu hiệu tiếp tuyến, tính chất và cách dựng hai tiếp tuyến; B17: năm vị trí hai đường tròn, trường hợp đồng tâm/trùng nhau, tiếp điểm thẳng hàng, dây chung và tiếp tuyến chung. Phần đọc thêm chắp nối trơn giới thiệu ở B17, không Core. Không đưa kiến thức góc nội tiếp/tứ giác/đa giác đều của chương sau vào chương V.
- 5 bản thảo, 20 tab, 27 ví dụ, 5 Vận dụng/Đối chiếu, 9 SVG riêng (20 vị trí). Tự giải và kiểm 54 quan hệ toán/cấu trúc; hình đúng vị trí tâm, bán kính, dây, cung, tiếp điểm và khoảng cách.
- 40 item mới (32 INTERACTIVE, 8 Written), 9 ID CĐ19 tái dùng; 49 ID chính (21 Core, 20 Practice, 8 Written), 5 First Try, 29 Self-check, 83 placements. Key mới A/B/C/D 8/7/9/8. Không nhân bản kho. Dùng day-va-tam cho các mục tâm/đường tròn/đối xứng B13 vì map hiện có gộp kiến thức nền này; các skill còn lại dùng đúng CĐ19/map G9, không sửa taxonomy.
- 40 phép kiểm đáp án, 236 kiểm dữ liệu khi tạo, 245 kiểm đọc lại nguồn/heading, key/rubric, placement, grade/skill, số hình và trùng stem chuẩn hóa trong lô. Đã thay phương án nhiễu tương đương ở B15-P03 trước khi lưu. Written tự đối chiếu, chấp nhận phương pháp tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHV_B13_CANONICAL.md: `ba22278213cf9d53284dde5ef4d892f56d37073c`
- THCS_G9_CHV_B14_CANONICAL.md: `54d63fd0adca4337eb3fb67473c584964f8a29c5`
- THCS_G9_CHV_B15_CANONICAL.md: `2548aa1058ce44a630226fcb04bf287302a5d2e3`
- THCS_G9_CHV_B16_CANONICAL.md: `ac82132b211605712bae358d25a4cd8775002d68`
- THCS_G9_CHV_B17_CANONICAL.md: `d3c1b0b44eb7729cf0cfac143be143acb8b0677a`
- THCS_G9_CHV_ITEMS.json: `87f9fc7378b218b92f8087976b83b6f3a018d802`
- THCS_G9_CHV_PLACEMENTS.json: `5e8ecbe952379fd8ba0d72eb23723dd75d4bcaac`
- CĐ19 docs/assets/data/practice/19-duong-tron-micro-v1.json: `fdd2e555bcb0af4befb0a50c395750aeb891d0b1`; GEO19MICRO_001–006,014–016.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B14: tách trường hợp đường kính, không dùng tam giác suy biến; B15: giới hạn công thức chu vi quạt cho 0° < n < 360°.
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.

## Rà soát hình THCS — Issue #1206

- B13: dời nhãn O khỏi đường chéo; B15: dùng fill-rule evenodd để phần rỗng vành khuyên thích ứng theme, dời nhãn viên phân ra ngoài và thêm đường chỉ. FNV b3813216→a73e3aaf, 55680b8a→8ca12c95, b94f3d17→a6e488da. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 16 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1205 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc addf69501538f50258524cfb2881308fecaa33a0. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: Đọc ảnh PDF gốc trong kho App Toán của Owner: SGK Toán 9 KNTT tập 1 trang in 83–113; SBT Toán 9 KNTT tập 1 trang in 54–72. Đối chiếu nội dung từng bài, luyện tập chung và cuối chương. Nguồn riêng tư giữ trong Drive; ví dụ, bài mới và hình tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
OUTCOME_AUDIT: B13: đường tròn/hình tròn, vị trí điểm, đối xứng tâm/trục, trung tuyến cạnh huyền và tìm tâm; B14: dây, đường kính lớn nhất, trung trực dây, góc ở tâm, cung nhỏ/lớn, cộng số đo và cung bằng nhau; B15: độ dài cung, quạt, vành khuyên, viên phân, quãng đường lăn, tỉ lệ diện tích; B16: ba vị trí theo khoảng cách, dấu hiệu tiếp tuyến, tính chất và cách dựng hai tiếp tuyến; B17: năm vị trí hai đường tròn, trường hợp đồng tâm/trùng nhau, tiếp điểm thẳng hàng, dây chung và tiếp tuyến chung. Phần đọc thêm chắp nối trơn giới thiệu ở B17, không Core. Không đưa kiến thức góc nội tiếp/tứ giác/đa giác đều của chương sau vào chương V.
MATH_VERIFICATION: 5 bản thảo, 20 tab, 27 ví dụ, 5 Vận dụng/Đối chiếu, 9 SVG riêng (20 vị trí). Tự giải và kiểm 54 quan hệ toán/cấu trúc; hình đúng vị trí tâm, bán kính, dây, cung, tiếp điểm và khoảng cách. 40 phép kiểm đáp án, 236 kiểm dữ liệu khi tạo, 245 kiểm đọc lại nguồn/heading, key/rubric, placement, grade/skill, số hình và trùng stem chuẩn hóa trong lô. Đã thay phương án nhiễu tương đương ở B15-P03 trước khi lưu. Written tự đối chiếu, chấp nhận phương pháp tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi. Delta #1205: - B14: tách trường hợp đường kính, không dùng tam giác suy biến; B15: giới hạn công thức chu vi quạt cho 0° < n < 360°.
PED_VERIFICATION: 5 bản thảo, 20 tab, 27 ví dụ, 5 Vận dụng/Đối chiếu, 9 SVG riêng (20 vị trí). Tự giải và kiểm 54 quan hệ toán/cấu trúc; hình đúng vị trí tâm, bán kính, dây, cung, tiếp điểm và khoảng cách. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
CANONICAL_Q15: 40 item mới (32 INTERACTIVE, 8 Written), 9 ID CĐ19 tái dùng; 49 ID chính (21 Core, 20 Practice, 8 Written), 5 First Try, 29 Self-check, 83 placements. Key mới A/B/C/D 8/7/9/8. Không nhân bản kho. Dùng day-va-tam cho các mục tâm/đường tròn/đối xứng B13 vì map hiện có gộp kiến thức nền này; các skill còn lại dùng đúng CĐ19/map G9, không sửa taxonomy. #1205 kiểm 307 item mới, 105 reuse, 662 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric, không cấp Readiness chính thức. First Try là Vận dụng không khóa Core; giữ phạm vi kiểm trùng stem trong lô.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — receipt tác giả ghi không có blocker AUTHORING và #1205 đã chốt delta; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
