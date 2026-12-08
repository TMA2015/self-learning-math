# Toán 7 · Chương VIII — Author self-QA / source candidate

- Issue #1180; kế thừa ChVII 615d3141e66f3a17bac349dcc9d8db5b74f70808. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập hai: đối chiếu văn bản trang in 47–55 trên sachgiaokhoa247.com (B29: bai-29-lam-quen-voi-bien-co-9532.html; B30: bai-30-lam-quen-voi-xac-suat-cua-bien-co-9533.html), trích SGK https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf#page=55 và #page=57 (trang in 54,56). Dạng bài 57–58 tham khảo thuvienthayco.com/giai-sgk/toan-7-ket-noi-tri-thuc/luyen-tap-chung-14 và bai-tap-cuoi-chuong-viii. PDF trực tiếp/screenshot không truy cập được; SBT mới truy xuất chỉ mục/đoạn ôn, chưa đọc đầy đủ.
- B29 biến cố đời sống, ba loại, thẻ/số, hai xúc xắc, thiết kế hộp; B30 thang 0–1, đổi dạng/so sánh, xác suất chắc chắn/không thể, đồng khả năng và đúng một trong k biến cố, 1/k, nhóm bằng nhau. Không đưa định nghĩa cổ điển m/n tổng quát của lớp 8 thành kiến thức bắt buộc. Ví dụ và hình tự biên soạn.

## Tự kiểm

- 2 bản thảo, 8 tab, 9 ví dụ, 2 Vận dụng giấy/Đối chiếu, 3 SVG (thẻ, thang 0–1, vòng quay sáu ô bằng nhau và ba nhóm). Kiểm nhãn, góc 60 độ từng ô và nhóm hai ô; chưa render website.
- 15 INTERACTIVE mới, 3 Written mới, 6 ID CĐ23 dùng lại: 24 ID chính; 9 Core, 12 Practice, 3 Written; 2 First Try, 16 Self-check tham chiếu ID. PRO23MICRO_007 có thể giải bằng 3 nhóm bằng nhau, _008 bằng 2 nhóm bằng nhau; giữ nguyên ID và lời giải cũ. Không đưa _009 (nhóm 7/12 không chia nhóm bằng nhau) vào phạm vi này.
- Tự giải, kiểm key/options, rubric, ID/placement; 39 đối chiếu bằng JS về liệt kê, phân loại, số học, nhóm, trường hợp đồng thời xảy ra và không xảy ra. Written tự đối chiếu; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Không sửa kho cũ, runtime/scoring/Mastery.
- Chưa rà trùng toàn kho, chưa browser/MathJax, chưa READY V2, không independent NotebookLM PASS. Không merge/deploy.

## Khóa nguồn

- THCS_G7_CHVIII_B29_CANONICAL.md: `3f68d63fda548980b48f64c0732bd25d64bea226`
- THCS_G7_CHVIII_B30_CANONICAL.md: `91f2f1afd2430aaea21e48fdb0d04d68c2256b3e`
- THCS_G7_CHVIII_ITEMS.json: `e05814f207b47c29c1f2d5fa8993f9833cc98da7`
- THCS_G7_CHVIII_PLACEMENTS.json: `c9204e71c50679561ab426a22f95dc17609a44b8`
- CĐ23 micro: docs/assets/data/practice/23-xac-suat-micro-v1.json — `d1c0d3dfc71418688811ab54e593707cef716162`; reuse PRO23MICRO_004,005,006,007,008,016.


## Rà soát cuối lớp 7 — #1183 (07/12/2026)
B30 giới thiệu ký hiệu P(A) trước bài tập sử dụng ký hiệu này; B29-C01 hỏi rõ biến cố về kết quả gieo.
Giữ ID, đáp án, rubric, placement; cập nhật khóa nguồn; item đổi nội dung: THCS-G7-CHVIII-B29-C01.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 10754c0bd5e3cae231b6d64b0afb77976d99a7e2. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập hai: đối chiếu văn bản trang in 47–55 trên sachgiaokhoa247.com (B29: bai-29-lam-quen-voi-bien-co-9532.html; B30: bai-30-lam-quen-voi-xac-suat-cua-bien-co-9533.html), trích SGK https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf#page=55 và #page=57 (trang in 54,56). Dạng bài 57–58 tham khảo thuvienthayco.com/giai-sgk/toan-7-ket-noi-tri-thuc/luyen-tap-chung-14 và bai-tap-cuoi-chuong-viii. PDF trực tiếp/screenshot không truy cập được; SBT mới truy xuất chỉ mục/đoạn ôn, chưa đọc đầy đủ. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B29 biến cố đời sống, ba loại, thẻ/số, hai xúc xắc, thiết kế hộp; B30 thang 0–1, đổi dạng/so sánh, xác suất chắc chắn/không thể, đồng khả năng và đúng một trong k biến cố, 1/k, nhóm bằng nhau. Không đưa định nghĩa cổ điển m/n tổng quát của lớp 8 thành kiến thức bắt buộc. Ví dụ và hình tự biên soạn.
MATH_VERIFICATION: Tự giải, kiểm key/options, rubric, ID/placement; 39 đối chiếu bằng JS về liệt kê, phân loại, số học, nhóm, trường hợp đồng thời xảy ra và không xảy ra. Written tự đối chiếu; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Không sửa kho cũ, runtime/scoring/Mastery. Delta #1183: B30 giới thiệu ký hiệu P(A) trước bài tập sử dụng ký hiệu này; B29-C01 hỏi rõ biến cố về kết quả gieo. Giữ ID, đáp án, rubric, placement; cập nhật khóa nguồn; item đổi nội dung: THCS-G7-CHVIII-B29-C01.
PED_VERIFICATION: 2 bản thảo, 8 tab, 9 ví dụ, 2 Vận dụng giấy/Đối chiếu, 3 SVG (thẻ, thang 0–1, vòng quay sáu ô bằng nhau và ba nhóm). Kiểm nhãn, góc 60 độ từng ô và nhóm hai ô; chưa render website. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 15 INTERACTIVE mới, 3 Written mới, 6 ID CĐ23 dùng lại: 24 ID chính; 9 Core, 12 Practice, 3 Written; 2 First Try, 16 Self-check tham chiếu ID. PRO23MICRO_007 có thể giải bằng 3 nhóm bằng nhau, _008 bằng 2 nhóm bằng nhau; giữ nguyên ID và lời giải cũ. Không đưa _009 (nhóm 7/12 không chia nhóm bằng nhau) vào phạm vi này. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
