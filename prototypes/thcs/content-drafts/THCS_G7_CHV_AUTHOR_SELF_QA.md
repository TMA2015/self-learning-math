# Toán 7 · Chương V — Author self-QA / source candidate

- Issue #1177; kế thừa ChIV eaf780df3e7a3c22b144b25fa61cea76749a7587. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập một: https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/10/8/sgk-toan-7-tap-1-kntt-1759918349699672634174.pdf . Đọc trích văn bản các mục B17–19, kể cả mô tả hình, ví dụ và thực hành; screenshot trang PDF 88,90,94,100,103 không truy cập được. Chưa đọc SBT gốc; không tuyên bố đã kiểm đầy đủ ảnh và từng trang bài tập.
- B17: phỏng vấn/bảng hỏi, định lượng, định tính có/không thứ tự, mã số, tính đại diện. B18: đọc, mô tả, hoàn thiện hình quạt cho sẵn, phân tích; góc ở tâm bổ trợ để kiểm kích thước, không đặt dựng từ đầu thành yêu cầu bắt buộc SGK. B19: thành phần, đọc/phân tích một và hai dãy, vẽ, ảnh hưởng thang trục. Số liệu tự biên soạn là giả định.

## Tự kiểm

- 3 bản thảo, 12 tab, 12 ví dụ, 3 Vận dụng giấy/Đối chiếu; 9 SVG (2 phân loại/đại diện, 3 quạt tròn, 4 đoạn thẳng). Kiểm tổng 100%, góc đủ 360°, ánh xạ giá trị theo trục, nhóm màu/ký hiệu, nhãn/đơn vị; hai biểu đồ cùng dữ liệu khác thang trục. Không suy diễn nguyên nhân, không suy rộng từ mẫu lệch. Chưa render website.
- 16 INTERACTIVE mới, 3 Written mới, 9 ID CĐ21 dùng lại: 28 ID chính; 11 Core, 14 Practice, 3 Written. 3 First Try, 16 Self-check dùng lại ID. Giữ nguồn cũ, không nhân bản; không dùng STA21MICRO_023 vì biểu đồ cột là tiền đề, không trọng tâm chương.
- Tự giải, kiểm options/key, rubric, placement; 35 phép tính và 12 kiểm tra tỉ lệ/trục bằng JS. Written tự đối chiếu, chấp nhận cách giải tương đương. Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Các bài dựng biểu đồ trên giấy được đánh giá qua rubric; câu tương tác dùng dữ liệu mô tả bằng chữ, chưa có xác minh hỗ trợ stem chứa biểu đồ của runtime.
- Chưa rà trùng toàn kho, không independent NotebookLM PASS, chưa kiểm browser/MathJax thực tế/READY V2, không merge/deploy, không sửa scoring/Mastery.

## Khóa nguồn

- THCS_G7_CHV_B17_CANONICAL.md: `31404e8d4e8a092217a3634d19c287c0a2505002`
- THCS_G7_CHV_B18_CANONICAL.md: `01617b10ae3454fad5568c35a03c3695f190b62a`
- THCS_G7_CHV_B19_CANONICAL.md: `abb19f93852817151db4281d3e0751b3a02e0ba3`
- THCS_G7_CHV_ITEMS.json: `a7252cba778d25535de475121eef6e2113c80e9c`
- THCS_G7_CHV_PLACEMENTS.json: `c9e342e8ea61e9574f9f7259dc9eb611c96dabf5`
- CĐ21 micro: docs/assets/data/practice/21-thong-ke-micro-v1.json — `96b5bb27b4aec62ed69a1f591681032d5b74e507`; reuse STA21MICRO_002,003,007,008,010,014,021,022,024.


## Rà soát cuối lớp 7 — #1183 (07/12/2026)
B18/B19 dùng lại SVG ở ví dụ 3.1 để tab Ví dụ đọc độc lập; bổ sung bảng dữ liệu trong lời giải đúng yêu cầu. Giữ nguyên nội dung item, ID, đáp án, rubric, placement; cập nhật khóa nguồn.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc d3e64651241e39bd50c411aa6a42b3b358b52d6e. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập một: https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/10/8/sgk-toan-7-tap-1-kntt-1759918349699672634174.pdf . Đọc trích văn bản các mục B17–19, kể cả mô tả hình, ví dụ và thực hành; screenshot trang PDF 88,90,94,100,103 không truy cập được. Chưa đọc SBT gốc; không tuyên bố đã kiểm đầy đủ ảnh và từng trang bài tập. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B17: phỏng vấn/bảng hỏi, định lượng, định tính có/không thứ tự, mã số, tính đại diện. B18: đọc, mô tả, hoàn thiện hình quạt cho sẵn, phân tích; góc ở tâm bổ trợ để kiểm kích thước, không đặt dựng từ đầu thành yêu cầu bắt buộc SGK. B19: thành phần, đọc/phân tích một và hai dãy, vẽ, ảnh hưởng thang trục. Số liệu tự biên soạn là giả định.
MATH_VERIFICATION: Tự giải, kiểm options/key, rubric, placement; 35 phép tính và 12 kiểm tra tỉ lệ/trục bằng JS. Written tự đối chiếu, chấp nhận cách giải tương đương. Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Các bài dựng biểu đồ trên giấy được đánh giá qua rubric; câu tương tác dùng dữ liệu mô tả bằng chữ, chưa có xác minh hỗ trợ stem chứa biểu đồ của runtime. Delta #1183: B18/B19 dùng lại SVG ở ví dụ 3.1 để tab Ví dụ đọc độc lập; bổ sung bảng dữ liệu trong lời giải đúng yêu cầu. Giữ nguyên nội dung item, ID, đáp án, rubric, placement; cập nhật khóa nguồn.
PED_VERIFICATION: 3 bản thảo, 12 tab, 12 ví dụ, 3 Vận dụng giấy/Đối chiếu; 9 SVG (2 phân loại/đại diện, 3 quạt tròn, 4 đoạn thẳng). Kiểm tổng 100%, góc đủ 360°, ánh xạ giá trị theo trục, nhóm màu/ký hiệu, nhãn/đơn vị; hai biểu đồ cùng dữ liệu khác thang trục. Không suy diễn nguyên nhân, không suy rộng từ mẫu lệch. Chưa render website. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 16 INTERACTIVE mới, 3 Written mới, 9 ID CĐ21 dùng lại: 28 ID chính; 11 Core, 14 Practice, 3 Written. 3 First Try, 16 Self-check dùng lại ID. Giữ nguồn cũ, không nhân bản; không dùng STA21MICRO_023 vì biểu đồ cột là tiền đề, không trọng tâm chương. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
