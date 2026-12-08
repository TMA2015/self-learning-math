# Toán 7 · Chương X — Author self-QA / source candidate

- Issue #1182; kế thừa ChIX e863e19500bd1dedfb2845381e4cb85f5965e4e6. Chỉ AUTHORING; chưa READY V2/RELEASE.
- Đọc văn bản SGK KNTT tập hai B36 trang in 85–91, luyện tập 92–93; B37 trang 94–99, luyện tập 100–101, cuối chương qua PDF https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf (đoạn dòng 3375–3913, trích văn bản và mô tả hình). Screenshot PDF 86,87,95,96,98 lỗi; SGKVN chỉ trích tìm kiếm. Chưa đọc SBT gốc; ví dụ và bài tập tự biên soạn, tự giải. Không tuyên bố đã đọc toàn bộ ảnh gốc.
- B36 đỉnh/cạnh/mặt/góc vuông/4 đường chéo khối, lập phương, khai triển, diện tích xung quanh/toàn phần/mặt chọn, thể tích, dung tích, nước dâng; B37 yếu tố lăng trụ đứng tam giác/tứ giác, khai triển, chu vi và diện tích đáy, diện tích xung quanh/toàn phần, thể tích, khối ghép. Không biến hoạt động trải nghiệm thành bài đánh số mới.

## Tự kiểm

- 2 bản thảo, 8 tab, 10 ví dụ, 2 Vận dụng giấy/Đối chiếu, 10 SVG (4 hình khối, 4 khai triển, lớp khối đơn vị, mặt cắt bể). 23 phép kiểm số học/kích thước ở phần kiến thức; đã chỉnh hướng hai tam giác của net B37 để cạnh 4 khớp mặt bên kế tiếp sau cạnh 5, cạnh 3 khớp mặt còn lại. Kiểm chiều dài bằng tọa độ; chưa gấp mô hình vật lý hoặc render browser.
- 17 INTERACTIVE mới, 4 Written mới, 8 ID CĐ20 dùng lại: 29 ID chính, 13 Core, 12 Practice, 4 Written; 2 First Try và 18 Self-check tham chiếu lại ID. CĐ24 được kiểm lọc nhưng không lấy câu vì không tìm thấy câu đúng phạm vi trong kết quả lọc.
- 28 phép đối chiếu số học và quan hệ kích thước cho bài tập, kiểm key/options, rubric, ID/placement. Hai bài Written yêu cầu vẽ khai triển trên giấy; lời giải mô tả cách dựng khớp mặt; không giả chấm nét vẽ. Tự kiểm tra chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Giữ ID/kho cũ, không sửa UI/runtime/scoring/Mastery.
- Chưa rà trùng toàn kho, chưa browser/MathJax, chưa READY V2, không independent NotebookLM PASS. Không merge/deploy. Đây là chương cuối của 37 bài SGK Toán 7; không suy ra toàn lớp đã tích hợp hoặc LIVE.

## Khóa nguồn

- THCS_G7_CHX_B36_CANONICAL.md: `8e5455fd0d086e720a57aa500037d8c14bbed93a`
- THCS_G7_CHX_B37_CANONICAL.md: `792aaa02848b63762b1ba1b63b045fe6b0d463d6`
- THCS_G7_CHX_ITEMS.json: `b5b47a17250e710aa69c5888cba32a09206394cc`
- THCS_G7_CHX_PLACEMENTS.json: `79a2a20db8a81386b4c096313cc7ca36e08beef7`
- CĐ20 micro: docs/assets/data/practice/20-hinh-hoc-tong-hop-micro-v1.json — `efaa4bff821023700381edee0168b294c2d3ea05`; reuse GEO20MICRO_004–006,022–026.


## Rà soát cuối lớp 7 — #1183 (07/12/2026)
B37 đặt đúng tiêu đề diện tích bạt hai mái (không phải toàn bộ Sxq), bổ sung yêu cầu tính Sxq/Stp/V trong ví dụ 3.4.
Giữ ID, đáp án, rubric, placement; cập nhật khóa nguồn; item đổi nội dung: không.

## Rà soát hình THCS — Issue #1206

- B36–37: kiểm trực quan 10 SVG nguồn trong Chromium trên nền sáng/tối, vùng 350px, viewport 390. Dời nhãn B′ của hình hộp và hình lập phương, C của lăng trụ tam giác, D và B′ của lăng trụ tứ giác khỏi cạnh/đường khuất. Giữ nguyên mọi đường vẽ, dữ kiện, nội dung, đáp án/ID/version/placement. Render lại 4 hình: FNV 89ef81dc→ad5b291e, b4d9889e→d0052db7, 166f2792→890b40d8, 5a523e78→7999b367. Giữ 6 hình khai triển/mô hình còn lại; cập nhật 21 source.blob B36/B37; không phải kiểm site tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc ec0782352b388b79d4b9412df6cd634989e3a07f. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: Đọc văn bản SGK KNTT tập hai B36 trang in 85–91, luyện tập 92–93; B37 trang 94–99, luyện tập 100–101, cuối chương qua PDF https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf (đoạn dòng 3375–3913, trích văn bản và mô tả hình). Screenshot PDF 86,87,95,96,98 lỗi; SGKVN chỉ trích tìm kiếm. Chưa đọc SBT gốc; ví dụ và bài tập tự biên soạn, tự giải. Không tuyên bố đã đọc toàn bộ ảnh gốc. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B36 đỉnh/cạnh/mặt/góc vuông/4 đường chéo khối, lập phương, khai triển, diện tích xung quanh/toàn phần/mặt chọn, thể tích, dung tích, nước dâng; B37 yếu tố lăng trụ đứng tam giác/tứ giác, khai triển, chu vi và diện tích đáy, diện tích xung quanh/toàn phần, thể tích, khối ghép. Không biến hoạt động trải nghiệm thành bài đánh số mới.
MATH_VERIFICATION: 2 bản thảo, 8 tab, 10 ví dụ, 2 Vận dụng giấy/Đối chiếu, 10 SVG (4 hình khối, 4 khai triển, lớp khối đơn vị, mặt cắt bể). 23 phép kiểm số học/kích thước ở phần kiến thức; đã chỉnh hướng hai tam giác của net B37 để cạnh 4 khớp mặt bên kế tiếp sau cạnh 5, cạnh 3 khớp mặt còn lại. Kiểm chiều dài bằng tọa độ; chưa gấp mô hình vật lý hoặc render browser. 28 phép đối chiếu số học và quan hệ kích thước cho bài tập, kiểm key/options, rubric, ID/placement. Hai bài Written yêu cầu vẽ khai triển trên giấy; lời giải mô tả cách dựng khớp mặt; không giả chấm nét vẽ. Tự kiểm tra chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Giữ ID/kho cũ, không sửa UI/runtime/scoring/Mastery. Delta #1183: B37 đặt đúng tiêu đề diện tích bạt hai mái (không phải toàn bộ Sxq), bổ sung yêu cầu tính Sxq/Stp/V trong ví dụ 3.4. Giữ ID, đáp án, rubric, placement; cập nhật khóa nguồn; item đổi nội dung: không.
PED_VERIFICATION: 2 bản thảo, 8 tab, 10 ví dụ, 2 Vận dụng giấy/Đối chiếu, 10 SVG (4 hình khối, 4 khai triển, lớp khối đơn vị, mặt cắt bể). 23 phép kiểm số học/kích thước ở phần kiến thức; đã chỉnh hướng hai tam giác của net B37 để cạnh 4 khớp mặt bên kế tiếp sau cạnh 5, cạnh 3 khớp mặt còn lại. Kiểm chiều dài bằng tọa độ; chưa gấp mô hình vật lý hoặc render browser. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 17 INTERACTIVE mới, 4 Written mới, 8 ID CĐ20 dùng lại: 29 ID chính, 13 Core, 12 Practice, 4 Written; 2 First Try và 18 Self-check tham chiếu lại ID. CĐ24 được kiểm lọc nhưng không lấy câu vì không tìm thấy câu đúng phạm vi trong kết quả lọc. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
