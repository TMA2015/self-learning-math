# Toán 6 · Chương IX — gói nguồn biên soạn 1.0.0

AUTHOR_SELF_QA_RECEIPT — 06/12/2026
PHẠM VI: SGK KNTT lớp 6 Chương IX, Bài 38–43.
CHUẨN: governance/SLM_CONTENT_STANDARD.md trên main; mẫu ChV–VIII; yêu cầu Owner giữ phong cách hình nhất quán.
S1_RECEIPT: SGK PDF gốc NXB GDVN https://drive.google.com/file/d/1HPCcNG-6hittNt-YJqYAt-0CMR9K2ZE3/view, trang in 68–98 (PDF 69–99), SBT PDF https://drive.google.com/file/d/13rHA06d3Lr5a7Gawc7Ex5gT5h-JBjfy2/view, trang in 61–91 (PDF 62–92). Đã mở trực tiếp ảnh trang và đối chiếu mục kiến thức, phương pháp, dạng toán, ngày 06/12/2026. Không dùng nguồn web thay SGK. Dữ liệu, lời giảng, hình và bài mới tự biên soạn.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED; không phải independent review hoặc READY V2.
VERSION: 1.0.0

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical candidate | Git blob |
|---|---|
| THCS_G6_CHIX_B38_CANONICAL.md | 72534c18a86588546dd1b43a58c3e831edbc10ac |
| THCS_G6_CHIX_B39_CANONICAL.md | f1016906053d9ce7a1c0ce4f18be9ac43cbac9ff |
| THCS_G6_CHIX_B40_CANONICAL.md | 5014bf6783b5d1586bcfa223623f57ef1e74354a |
| THCS_G6_CHIX_B41_CANONICAL.md | e1ad66045a3ed7d60d8fca9cb32824cca893a854 |
| THCS_G6_CHIX_B42_CANONICAL.md | 81f07fa9b1ddac6f274dcdd71a72b524fad83773 |
| THCS_G6_CHIX_B43_CANONICAL.md | 4c79a3144a99fa4fc0a8a0b3752bbd01d2e3dab8 |
| THCS_G6_CHIX_ITEMS.json | 11890c6455cdde861209341fa37fba1212656a61 |
| THCS_G6_CHIX_PLACEMENTS.json | dcfd92e9cefe1a66e04ab7125eb8c5a3e7b9e12a |

14 ID tái sử dụng, tham chiếu kho cũ nguyên blob:
- docs/assets/data/practice/21-thong-ke-micro-v1.json — 96b5bb27b4aec62ed69a1f591681032d5b74e507
- docs/assets/data/practice/23-xac-suat-micro-v1.json — d1c0d3dfc71418688811ab54e593707cef716162

## Bàn giao học liệu

| Bài | Mạch kiến thức | Core / Luyện tập / Written |
|---|---|---|
| 38 | Dữ liệu số/không phải số, hợp lí, thu thập | 4 / 2 / 1 |
| 39 | Bảng thống kê, biểu đồ tranh, chú giải và hình lẻ | 3 / 2 / 1 |
| 40 | Vẽ, đọc và phân tích biểu đồ cột, cột âm | 3 / 3 / 1 |
| 41 | Vẽ, đọc và phân tích biểu đồ cột kép | 3 / 2 / 1 |
| 42 | Liệt kê kết quả có thể, xét sự kiện xảy ra | 3 / 4 / 0 |
| 43 | Xác suất thực nghiệm, mẫu số và diễn giải | 3 / 4 / 1 |

- 6 bài/24 tab, 18 ví dụ có lời giải, 5 SVG: biểu đồ tranh, 2 biểu đồ cột (có cột âm), cột kép, vòng quay. Nét mảnh 1.2–1.6, lưới .65–.7, nhãn 11–13, rộng 300–330px, màu xanh nhạt, thêm vàng nhẹ để phân biệt hai dãy, cùng phong cách ChV. Trục số liệu có vạch đều, đơn vị, chú giải, giá trị khớp bảng. Vòng quay phân biệt ô với chữ; không dùng số ô để suy xác suất lý thuyết. Chưa kiểm render website.
- 22 INTERACTIVE mới, 5 Written mới (khảo sát, dựng bảng/biểu đồ, phân tích), 14 câu cũ. Tự kiểm số đếm, phép tính, đáp án, điều kiện, rubric; dữ liệu ví dụ là giả định, không trình bày như khảo sát thực tế. Không đưa xác suất lý thuyết lớp trên vào yêu cầu.
- 41 ID chính, 6 FIRST_TRY, 17 SELF_CHECK reuse-only, tổng 64 placements. SELF_CHECK chỉ phản hồi sau nộp toàn lượt. Written tự đối chiếu, không giả điểm hệ thống. Không nhân bản kho cũ, không cấp Mastery mới.
- Đây là lô nguồn SGK cuối cùng Toán 6, kế thừa ChI–VIII, trong đó ChVI–VIII đã cập nhật đối chiếu trực tiếp PDF gốc. Không bao gồm các hoạt động thực hành trải nghiệm ngoài 43 bài đánh số, không tự mở phạm vi. Chưa tích hợp/phát hành. Không sửa test/workflow/runtime, không chủ động chạy CI, không tự merge/deploy. Khi tích hợp dùng đúng kho CĐ21/CĐ23 và engine hiện hữu.
AUTHOR_SIGNOFF: tự kiểm cấp tác giả, đã đối chiếu SGK/SBT gốc; không mạo danh reviewer độc lập.

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

Đọc lại B38–43, kế thừa đối chiếu trực tiếp SGK/SBT. B38 dùng thuật ngữ số không nguyên; B40 sửa cách hỏi chênh lệch khi hai tổng bằng nhau; B42 diễn đạt khái niệm kết quả có thể; B43 công thức xác suất thực nghiệm dùng phân số k/N với ý nghĩa tử, mẫu và điều kiện N>0, tránh phân số dài chứa cả câu. B39 và B41 giữ nguyên. Không đổi ID, đáp án, placement; cập nhật khóa nguồn.

## Rà soát hình THCS — Issue #1206

- B42: mũi tên vòng quay che chữ A. Đổi hướng kim trong cùng ô A (vẫn chỉ đúng kết quả A, không đổi các cung/nhãn/diện tích ô), FNV 759b4259→3543f43d. Chromium render nguồn và bản sửa trên nền sáng/tối; 4 biểu đồ còn lại ChIX đã đọc trực quan, giữ nguyên. Cập nhật 4 source.blob B42, giữ nội dung/đáp án/ID/version/placement. Không phải render website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

Chuẩn hóa trường máy đọc từ chính bằng chứng tác giả đã ký ở trên và rà soát hình #1206 (nguồn bàn giao e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc b4a787baa45573296f0eba9dc170b0633e9a5ce3). Không sửa bản thảo, item, placement, source lock con, không phải vòng duyệt độc lập hoặc quyền phát hành.

S1 bổ sung / giới hạn: SGK in 68–98, SBT in 61–91 đã đọc ảnh gốc theo receipt.
OUTCOME_AUDIT: B38–43: dữ liệu và thu thập, bảng/biểu đồ tranh/cột/cột kép, kết quả có thể, xác suất thực nghiệm.
MATH_VERIFICATION: Tự kiểm 22 INTERACTIVE + 5 Written mới và 14 câu cũ: số đếm, phép tính, điều kiện, rubric; B43 k/N với N>0, không suy xác suất lý thuyết từ số ô; delta B38/B40/B42/B43 đã rà.
PED_VERIFICATION: 24 tab/18 ví dụ/5 SVG, bảng/biểu đồ có đơn vị/chú giải, vòng quay; #1206 kiểm 5 hình, sửa kim B42 không đổi kết quả.
CANONICAL_Q15: 41 ID chính; 6 FIRST_TRY, 17 SELF_CHECK, 64 placements. Giữ ID/kho legacy, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: SELF_CHECK công khai reuse-only, nộp toàn lượt mới phản hồi theo receipt và hợp đồng pilot; Written tự đối chiếu rubric, không giả điểm. Không cấp Readiness chính thức.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — đối chiếu các phát hiện và delta đã chốt trong receipt tác giả; không khẳng định đã kiểm lại toàn bộ toán ngày 08/12, không suy PASS ngoài phạm vi.
