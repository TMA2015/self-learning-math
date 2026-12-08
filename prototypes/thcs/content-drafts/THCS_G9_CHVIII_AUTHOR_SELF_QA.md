# Toán 9 · Chương VIII — Author self-QA / source candidate

- Issue #1202; kế thừa ChVII be2f86eaf08ef7d67497963eef88c095a2651612. Phạm vi AUTHORING B25–26.
- Đọc ảnh PDF gốc: SGK Toán 9 KNTT tập 2 trang in 56–66, SBT tập 2 trang in 42–48. Đối chiếu kiến thức, luyện tập chung và cuối chương; ví dụ/item mới/bảng/sơ đồ tự biên soạn.
- B25: phép thử nhiều hành động, không gian mẫu, cặp có thứ tự, bảng, sơ đồ nhánh, hoàn lại/không hoàn lại, chọn từ hai nhóm, xếp chỗ, ba hành động và mô hình gene. B26: kết quả thuận lợi, bốn bước tính P(E), điều kiện đồng khả năng, tổng/tích/so sánh, và/hoặc, đúng một/ít nhất một, đếm cặp không hoàn lại, gene với giả thiết rõ, ba hành động theo SBT. Không dùng công thức xác suất có điều kiện/định lí nhân tổng quát.
- 2 bản thảo, 8 tab, 14 ví dụ, 2 Vận dụng/Đối chiếu, 2 SVG riêng (5 vị trí), bảng liệt kê kết quả. Tự giải, kiểm 32 quan hệ đếm và cấu trúc; sơ đồ biểu diễn mỗi nhánh hợp lệ đúng một lần.
- 29 item mới (23 INTERACTIVE, 6 Written), 5 ID CĐ23 grade 9 tái dùng, 34 ID chính (10 Core,18 Practice,6 Written), 2 First Try,19 Self-check,55 placements. Key mới A/B/C/D 6/5/7/5. Khi đọc lời giải CĐ23, loại PRO23MICRO_025,027 khỏi placement vì lời giải dùng nhân xác suất theo lượt; thay bằng hai bài mới dùng đếm kết quả đồng khả năng. Không dùng 026 vì thuộc xác suất có điều kiện. Giữ nguyên kho CĐ và taxonomy.
- 29 kiểm đáp án, 158 kiểm dữ liệu trong lô ban đầu, 179 kiểm đọc lại source/heading, key/rubric, placement, grade/skill, hình, thứ tự và trùng stem chuẩn hóa. Written tự đối chiếu, chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHVIII_B25_CANONICAL.md: `51bfd03c978a1e2b911f0eb10f8afed1c6fe9543`
- THCS_G9_CHVIII_B26_CANONICAL.md: `e65f8af1e59296e010b8fd08f6fedcb14e95d717`
- THCS_G9_CHVIII_ITEMS.json: `a47555f640cab1b9618ae4f84d6590565db6e3d5`
- THCS_G9_CHVIII_PLACEMENTS.json: `3054ed1dc0db1896ef05dbc53fa19cd1395480c6`
- CĐ23 docs/assets/data/practice/23-xac-suat-micro-v1.json: `d1c0d3dfc71418688811ab54e593707cef716162`; PRO23MICRO_021–024,028.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B25: giả thiết các tổ hợp allele; B26: quy ước S/N, ví dụ gene đủ dữ kiện và bảng 8 kết quả.
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.

## Rà soát hình THCS — Issue #1206

- B25/B26: hai SVG cây xác suất trùng nguyên văn giữa hai bài; bổ sung max-width:100%, height:auto, giữ kết quả, vị trí, tỷ lệ. FNV 264c8cc3→e03cb742, 906328e9→11e68862 (4 theo bài, 2 SVG khác nhau). Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 29 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1205 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 2a2f2629ce779f6ca0f76b41cc597c6dcb1db794. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: Đọc ảnh PDF gốc: SGK Toán 9 KNTT tập 2 trang in 56–66, SBT tập 2 trang in 42–48. Đối chiếu kiến thức, luyện tập chung và cuối chương; ví dụ/item mới/bảng/sơ đồ tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
OUTCOME_AUDIT: B25: phép thử nhiều hành động, không gian mẫu, cặp có thứ tự, bảng, sơ đồ nhánh, hoàn lại/không hoàn lại, chọn từ hai nhóm, xếp chỗ, ba hành động và mô hình gene. B26: kết quả thuận lợi, bốn bước tính P(E), điều kiện đồng khả năng, tổng/tích/so sánh, và/hoặc, đúng một/ít nhất một, đếm cặp không hoàn lại, gene với giả thiết rõ, ba hành động theo SBT. Không dùng công thức xác suất có điều kiện/định lí nhân tổng quát.
MATH_VERIFICATION: 2 bản thảo, 8 tab, 14 ví dụ, 2 Vận dụng/Đối chiếu, 2 SVG riêng (5 vị trí), bảng liệt kê kết quả. Tự giải, kiểm 32 quan hệ đếm và cấu trúc; sơ đồ biểu diễn mỗi nhánh hợp lệ đúng một lần. 29 kiểm đáp án, 158 kiểm dữ liệu trong lô ban đầu, 179 kiểm đọc lại source/heading, key/rubric, placement, grade/skill, hình, thứ tự và trùng stem chuẩn hóa. Written tự đối chiếu, chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi. Delta #1205: - B25: giả thiết các tổ hợp allele; B26: quy ước S/N, ví dụ gene đủ dữ kiện và bảng 8 kết quả.
PED_VERIFICATION: 2 bản thảo, 8 tab, 14 ví dụ, 2 Vận dụng/Đối chiếu, 2 SVG riêng (5 vị trí), bảng liệt kê kết quả. Tự giải, kiểm 32 quan hệ đếm và cấu trúc; sơ đồ biểu diễn mỗi nhánh hợp lệ đúng một lần. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
CANONICAL_Q15: 29 item mới (23 INTERACTIVE, 6 Written), 5 ID CĐ23 grade 9 tái dùng, 34 ID chính (10 Core,18 Practice,6 Written), 2 First Try,19 Self-check,55 placements. Key mới A/B/C/D 6/5/7/5. Khi đọc lời giải CĐ23, loại PRO23MICRO_025,027 khỏi placement vì lời giải dùng nhân xác suất theo lượt; thay bằng hai bài mới dùng đếm kết quả đồng khả năng. Không dùng 026 vì thuộc xác suất có điều kiện. Giữ nguyên kho CĐ và taxonomy. #1205 kiểm 307 item mới, 105 reuse, 662 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric, không cấp Readiness chính thức. First Try là Vận dụng không khóa Core; giữ phạm vi kiểm trùng stem trong lô.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — receipt tác giả ghi không có blocker AUTHORING và #1205 đã chốt delta; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
