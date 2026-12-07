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

- THCS_G7_CHX_B36_CANONICAL.md: `4bc883159b507751b35bcae02768e019dde7f78e`
- THCS_G7_CHX_B37_CANONICAL.md: `441e9b8c77e9dcf1a9386d32394ca6d2c4d9ec73`
- THCS_G7_CHX_ITEMS.json: `b0d67ecf42b0d345e9afaffa2d406088e63b62e8`
- THCS_G7_CHX_PLACEMENTS.json: `79a2a20db8a81386b4c096313cc7ca36e08beef7`
- CĐ20 micro: docs/assets/data/practice/20-hinh-hoc-tong-hop-micro-v1.json — `efaa4bff821023700381edee0168b294c2d3ea05`; reuse GEO20MICRO_004–006,022–026.
