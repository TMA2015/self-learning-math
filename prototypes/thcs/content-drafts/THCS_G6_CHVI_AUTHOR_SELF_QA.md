# Toán 6 · Chương VI — gói nguồn biên soạn 1.0.2 — đã đối chiếu SGK/SBT gốc

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6 Chương VI, Bài 23–27.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md trên main; kế thừa mẫu ChV và yêu cầu Owner về hình.  
S1_RECEIPT: SGK PDF https://drive.google.com/file/d/1HPCcNG-6hittNt-YJqYAt-0CMR9K2ZE3/view ; SBT PDF https://drive.google.com/file/d/13rHA06d3Lr5a7Gawc7Ex5gT5h-JBjfy2/view. Đối chiếu ảnh trang PDF gốc NXB GDVN: SGK tập hai trang in 4–27 (PDF 5–28), SBT trang in 4–22 (PDF 5–23), ngày 06/12/2026. B23: mở rộng phân số, bằng nhau, tính chất và rút gọn; B24: quy đồng, so sánh, hỗn số dương; B25: cộng, số đối, tính chất cộng, trừ; B26: nhân, tính chất, chia/nghịch đảo; B27: hai bài toán, điều kiện m,n. Đã bao phủ các mục chính. Bổ sung rõ ước chung khác 0 ở B23; B24–27 giữ nội dung và bài tập đã chỉnh từ SBT. Không sao chép bài tập sách.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED; đã đối chiếu nguồn gốc, không phải independent review hoặc READY V2.
VERSION: 1.0.2

## Đối chiếu SBT bổ sung 06/12/2026

Owner cung cấp PDF 15 trang, metadata sách bài tập, trang in 7–21. Đã đọc nội dung B24 (7–9), B25 (10–12), B26 (13–16), B27 (17–19), sơ đồ ôn tập và câu hỏi trang 20–21 (trang cuối dừng giữa câu hỏi 5). Đây là SBT, không thay thế SGK trực tiếp. 
- B24: ghi rõ r là số tự nhiên trong hỗn số; thêm ví dụ qua số trung gian và bất đẳng thức có biên; thêm 1 bài tự biên soạn.
- B25: nhắc quy tắc dấu ngoặc và thêm ví dụ, 1 bài tập tự biên soạn.
- B26: quy tắc, tính chất và điều kiện phép chia đã phù hợp; không sửa tệp.
- B27: điều kiện m thuộc N, n thuộc N* ở bài toán 1, m,n thuộc N* ở bài toán 2 theo bảng SBT trang 17; thêm ví dụ năng suất, bài chuyển động tự biên soạn. 
- Giữ nguyên 43 item gốc về toán và đáp án, chỉ cập nhật truy nguyên blob của nguồn đổi; 3 item mới, không đổi 15 END, không thêm hình. B23, ChI–V và ChVII không đổi. HOLD S1 tại mốc 1.0.1 đã được giải quyết bằng đối chiếu PDF gốc ở 1.0.2.

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical candidate | Git blob |
|---|---|
| THCS_G6_CHVI_B23_CANONICAL.md | b76bfdd387816ef05ee0febc06e7e4b9f2d109e6 |
| THCS_G6_CHVI_B24_CANONICAL.md | cbf2404af576335d263baeec11f5643999f600f4 |
| THCS_G6_CHVI_B25_CANONICAL.md | 829fd372071ddb9d9d5122d89182a8f6f4976a21 |
| THCS_G6_CHVI_B26_CANONICAL.md | b9f06cbcf4445b272f386388b27dd69cb6ad561f |
| THCS_G6_CHVI_B27_CANONICAL.md | e6cb3f60b3f00e8497bc49f128f3986609441850 |
| THCS_G6_CHVI_ITEMS.json | 0a366e27a4e28996e2e309b322135ff26cfe9c21 |
| THCS_G6_CHVI_PLACEMENTS.json | 585d1d3aaafefe8f2d05ba3dadf0fbe84479ea4a |

21 ID cũ tham chiếu nguyên blob, giữ nội dung và metadata:
- docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json — 4e1776cf56fc9e8e56b40ce5b4d411f96b2e9685
- docs/assets/data/practice/02-so-va-phep-tinh-v1-03.json — 7ec0f1ef494acb96be3863101d86721a87ef09cf
- docs/assets/data/practice/02-so-va-phep-tinh-v1-04.json — 556fca88c5aef7b207e57153330c1dc284ac3955

## Bàn giao học liệu

| Bài | Mạch kiến thức | Core / Luyện tập / Written |
|---|---|---|
| 23 | Mở rộng phân số, tích chéo, tính chất cơ bản, rút gọn, mẫu dương | 3 / 4 / 0 |
| 24 | Quy đồng, so sánh phân số, hỗn số dương | 5 / 5 / 0 |
| 25 | Cộng, số đối, tính chất cộng, trừ | 4 / 5 / 1 |
| 26 | Nhân, tính chất, nghịch đảo, chia | 4 / 4 / 1 |
| 27 | Hai bài toán về phân số, toàn thể và phần, phần còn lại | 3 / 6 / 1 |

- 5 bài/20 tab, 23 ví dụ có lời giải, 6 SVG cùng phong cách ChV; nét chính 1.6, phụ 1.2, chữ 13, kích thước tối đa 300–320px, màu xanh nhạt, nền trong. Các thanh chia đều, phần tô đúng tỷ lệ; hình nhân có 8/15 ô giao nhau; sơ đồ phần/toàn thể có 3/5 tương ứng 42. Không sửa các chương trước.
- 22 INTERACTIVE mới và 3 Written mới, 21 item cũ; tự giải phép tính theo phân số chính xác và kiểm điều kiện, dấu, đơn vị, phương án. Không sử dụng câu có nhiều đáp án tương đương nhưng chỉ chấp nhận một mà không nêu tối giản. Câu Written tự đối chiếu rubric, không giả điểm hệ thống.
- 46 ID chính, 5 FIRST_TRY, 15 SELF_CHECK reuse-only, tổng 66 placements. SELF_CHECK chỉ phản hồi sau nộp toàn lượt. Không nhân bản nội dung kho cũ, không cấp skill/Mastery mới.
- Đã chốt đối chiếu nguồn học thuật cấp tác giả; chưa tích hợp, chưa phát hành. Không chạy CI, không sửa test/workflow/runtime, không mở rộng phạm vi pilot, không tự merge/deploy. ChI–V bất biến.
AUTHOR_SIGNOFF: tự kiểm cấp tác giả, đã đối chiếu SGK/SBT gốc; không mạo danh reviewer độc lập.
