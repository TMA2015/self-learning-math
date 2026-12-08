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
| THCS_G6_CHVI_B23_CANONICAL.md | 7dabd0744a15bc61ca41ecb878269998b7ad5cad |
| THCS_G6_CHVI_B24_CANONICAL.md | 83b99f5b7501244571bf34fe30f4b72baa6f7da1 |
| THCS_G6_CHVI_B25_CANONICAL.md | 52ad1a8db9b8e33a8867e1a31f1f9e89c4cedeb7 |
| THCS_G6_CHVI_B26_CANONICAL.md | b3a5d3125c1ad640715ea536cefef12e5322519e |
| THCS_G6_CHVI_B27_CANONICAL.md | e6cb3f60b3f00e8497bc49f128f3986609441850 |
| THCS_G6_CHVI_ITEMS.json | a7c60ec69556e3a83dc25342ff634974c473f912 |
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

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

Kế thừa đối chiếu SGK/SBT tập hai đã hoàn tất; đọc lại mạch Khám phá và Kiến thức SGK B23–27. B23 giải thích tích chéo, B24 nêu rõ phần nguyên và phần phân số, B25 bổ sung liên hệ quy tắc dấu ngoặc trong Khám phá, B25–26 làm rõ khung tính chất. B27 giữ nguyên. Không đổi ID, đáp án, placement; cập nhật khóa nguồn.

## Đối chiếu metadata V2 — 08/12/2026

Chuẩn hóa trường máy đọc từ chính bằng chứng tác giả đã ký ở trên và rà soát hình #1206 (nguồn bàn giao e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 99a914c19ff450da8854bd960edf1359c511e3d2). Không sửa bản thảo, item, placement, source lock con, không phải vòng duyệt độc lập hoặc quyền phát hành.

S1 bổ sung / giới hạn: SGK in 4–27, SBT in 4–22 đã đối chiếu ảnh gốc; giữ ghi chú giới hạn ở lượt bổ sung SBT 7–21, không suy đọc thêm trang.
OUTCOME_AUDIT: B23–27: phân số, rút gọn, quy đồng/so sánh, hỗn số, bốn phép tính, hai bài toán về phân số.
MATH_VERIFICATION: Tự giải bằng phân số chính xác, kiểm dấu/đơn vị/điều kiện, phương án và rubric; 22 INTERACTIVE + 3 Written mới, 21 item cũ; bổ sung 3 dạng từ SBT, HOLD S1 cũ đã giải quyết ở 1.0.2.
PED_VERIFICATION: 20 tab/23 ví dụ/6 SVG, tích chéo, phần nguyên/phân số, tính chất và điều kiện, minh họa phần/toàn thể; #1206 kiểm hình nguồn.
CANONICAL_Q15: 46 ID chính; 5 FIRST_TRY, 15 SELF_CHECK, 66 placements. Giữ ID/kho legacy, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: SELF_CHECK công khai reuse-only, nộp toàn lượt mới phản hồi theo receipt và hợp đồng pilot; Written tự đối chiếu rubric, không giả điểm. Không cấp Readiness chính thức.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — đối chiếu các phát hiện và delta đã chốt trong receipt tác giả; không khẳng định đã kiểm lại toàn bộ toán ngày 08/12, không suy PASS ngoài phạm vi.
