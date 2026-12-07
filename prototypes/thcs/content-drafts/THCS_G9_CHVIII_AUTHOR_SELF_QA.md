# Toán 9 · Chương VIII — Author self-QA / source candidate

- Issue #1202; kế thừa ChVII be2f86eaf08ef7d67497963eef88c095a2651612. Phạm vi AUTHORING B25–26.
- Đọc ảnh PDF gốc: SGK Toán 9 KNTT tập 2 trang in 56–66, SBT tập 2 trang in 42–48. Đối chiếu kiến thức, luyện tập chung và cuối chương; ví dụ/item mới/bảng/sơ đồ tự biên soạn.
- B25: phép thử nhiều hành động, không gian mẫu, cặp có thứ tự, bảng, sơ đồ nhánh, hoàn lại/không hoàn lại, chọn từ hai nhóm, xếp chỗ, ba hành động và mô hình gene. B26: kết quả thuận lợi, bốn bước tính P(E), điều kiện đồng khả năng, tổng/tích/so sánh, và/hoặc, đúng một/ít nhất một, đếm cặp không hoàn lại, gene với giả thiết rõ, ba hành động theo SBT. Không dùng công thức xác suất có điều kiện/định lí nhân tổng quát.
- 2 bản thảo, 8 tab, 14 ví dụ, 2 Vận dụng/Đối chiếu, 2 SVG riêng (5 vị trí), bảng liệt kê kết quả. Tự giải, kiểm 32 quan hệ đếm và cấu trúc; sơ đồ biểu diễn mỗi nhánh hợp lệ đúng một lần.
- 29 item mới (23 INTERACTIVE, 6 Written), 5 ID CĐ23 grade 9 tái dùng, 34 ID chính (10 Core,18 Practice,6 Written), 2 First Try,19 Self-check,55 placements. Key mới A/B/C/D 6/5/7/5. Khi đọc lời giải CĐ23, loại PRO23MICRO_025,027 khỏi placement vì lời giải dùng nhân xác suất theo lượt; thay bằng hai bài mới dùng đếm kết quả đồng khả năng. Không dùng 026 vì thuộc xác suất có điều kiện. Giữ nguyên kho CĐ và taxonomy.
- 29 kiểm đáp án, 158 kiểm dữ liệu trong lô ban đầu, 179 kiểm đọc lại source/heading, key/rubric, placement, grade/skill, hình, thứ tự và trùng stem chuẩn hóa. Written tự đối chiếu, chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHVIII_B25_CANONICAL.md: `0f6c580244462bb303da9444d66160de0828e620`
- THCS_G9_CHVIII_B26_CANONICAL.md: `68c998c20a6b21200b1bfb68e789c91145db3b78`
- THCS_G9_CHVIII_ITEMS.json: `9f1ab1ff3851f808386c06b26e63636b6a5a2963`
- THCS_G9_CHVIII_PLACEMENTS.json: `3054ed1dc0db1896ef05dbc53fa19cd1395480c6`
- CĐ23 docs/assets/data/practice/23-xac-suat-micro-v1.json: `d1c0d3dfc71418688811ab54e593707cef716162`; PRO23MICRO_021–024,028.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B25: giả thiết các tổ hợp allele; B26: quy ước S/N, ví dụ gene đủ dữ kiện và bảng 8 kết quả.
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.
