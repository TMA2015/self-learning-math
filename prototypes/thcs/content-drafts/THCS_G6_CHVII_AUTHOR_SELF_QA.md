# Toán 6 · Chương VII — gói nguồn biên soạn 1.0.1 — đã đối chiếu SGK/SBT gốc

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6 Chương VII, Bài 28–31.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md trên main; kế thừa mẫu ChV–VI.  
S1_RECEIPT: SGK PDF https://drive.google.com/file/d/1HPCcNG-6hittNt-YJqYAt-0CMR9K2ZE3/view ; SBT PDF https://drive.google.com/file/d/13rHA06d3Lr5a7Gawc7Ex5gT5h-JBjfy2/view. Đối chiếu ảnh PDF gốc NXB GDVN, SGK trang in 28–42 (PDF 29–43), SBT trang in 23–39 (PDF 24–40), ngày 06/12/2026. B28: phân số thập phân, dấu, số đối, phần số nguyên/phần thập phân, so sánh; bổ sung cách đọc và đổi ngược. B29: cộng/trừ, nhân/chia, tính chất và thứ tự phép tính; B30: làm tròn, số âm và ước lượng; B31: tỉ số, tỉ số phần trăm, hai bài toán. Giữ các bài tập, hình và ví dụ không đổi; đối chiếu dạng bài SBT, không sao chép.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED, đã đối chiếu nguồn gốc, không phải independent review hoặc READY V2.
VERSION: 1.0.1

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical candidate | Git blob |
|---|---|
| THCS_G6_CHVII_B28_CANONICAL.md | f0cd70b998ebf659d167f78bc7bd005ed3c73cac |
| THCS_G6_CHVII_B29_CANONICAL.md | d38d08e030f55ca5cc6c46a94ba64a1d5fa5d23e |
| THCS_G6_CHVII_B30_CANONICAL.md | b0a3f2de659e87571ccffcfe8b62c1401c954c58 |
| THCS_G6_CHVII_B31_CANONICAL.md | a7f7346664fd8db81a726d5cbc9807761ad30cb8 |
| THCS_G6_CHVII_ITEMS.json | c1b8899a3159aeeaeddb0dd23b8779a1f54f7fa1 |
| THCS_G6_CHVII_PLACEMENTS.json | 794f77c73e507abf90537cd9d55dbd35d22c779a |

17 ID cũ tham chiếu nguyên blob, giữ nội dung và metadata:
- docs/assets/data/practice/02-so-va-phep-tinh-v1-03.json — 7ec0f1ef494acb96be3863101d86721a87ef09cf
- docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json — 4e1776cf56fc9e8e56b40ce5b4d411f96b2e9685
- docs/assets/data/practice/03-ti-le-ti-le-thuc-micro-v1.json — 303dc424e94db8de6271aaef279d8f8d07fa088a
- docs/assets/data/practice/03-ti-le-ti-le-thuc-v1-01.json — 8146877169c2c4d4d37f2512d768e293271e1ccb
- docs/assets/data/practice/02-so-va-phep-tinh-v1-04.json — 556fca88c5aef7b207e57153330c1dc284ac3955

## Bàn giao học liệu

| Bài | Mạch kiến thức | Core / Luyện tập / Written |
|---|---|---|
| 28 | Phân số thập phân, số âm, số đối, thứ tự | 4 / 3 / 0 |
| 29 | Bốn phép tính có dấu, thứ tự, tính hợp lí, dịch dấu phẩy | 5 / 4 / 1 |
| 30 | Làm tròn dương/âm, ước lượng, giới hạn thực tế | 3 / 4 / 1 |
| 31 | Tỉ số, đổi đơn vị, phần trăm, hai bài toán và ứng dụng | 5 / 6 / 2 |

- 4 bài/16 tab, 17 ví dụ có lời giải, 3 SVG nét chính 1.6, phụ 1.2, nhãn 13, rộng tối đa 320px, nền trong, xanh nhạt; trục số có khoảng chia đều, điểm 6,27 đúng vị trí 70% khoảng 6,2–6,3, thanh phần trăm 2/5 = 40%. Không ép hình vào B29.
- 17 INTERACTIVE mới, 4 Written mới, 17 item cũ; tự giải đáp án, kiểm dấu, thứ tự, đơn vị, các trường hợp làm tròn và đại lượng gốc. Bài tiền gửi chỉ là tình huống toán giả định. Không đưa số vô hạn tuần hoàn hoặc tỉ lệ thức lớp sau vào bài.
- 38 ID chính, 4 FIRST_TRY, 18 SELF_CHECK reuse-only; tổng 60 placements. SELF_CHECK chỉ phản hồi sau nộp toàn lượt; Written tự đối chiếu, không giả điểm. Không nhân bản câu cũ, không cấp Mastery mới.
- Đã chốt đối chiếu nguồn cấp tác giả; chưa tích hợp/phát hành. ChI–VI giữ nguyên tại mốc kế thừa đã cập nhật ChVI. Không sửa runtime/test/workflow, không chủ động chạy CI, không tự merge/deploy. Khi tích hợp cần dùng đúng kho CĐ02/CĐ03.
AUTHOR_SIGNOFF: tự kiểm cấp tác giả, đã đối chiếu SGK/SBT gốc; không mạo danh reviewer độc lập.

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

Kế thừa đối chiếu SGK/SBT tập hai; đọc lại B28–31. B28 bổ sung cách đọc và đổi ngược sang phân số thập phân trong Khám phá; B29 phân biệt nhiệt độ ban đầu với lượng thay đổi và giải thích độ lớn; B30 diễn đạt điều kiện ước lượng dễ hiểu; B31 giữ nguyên. Không đổi ID, đáp án, placement; cập nhật khóa nguồn.

## Đối chiếu metadata V2 — 08/12/2026

Chuẩn hóa trường máy đọc từ chính bằng chứng tác giả đã ký ở trên và rà soát hình #1206 (nguồn bàn giao e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 15f7d11e608fc9b3f73b065a52fbba48ba7dedae). Không sửa bản thảo, item, placement, source lock con, không phải vòng duyệt độc lập hoặc quyền phát hành.

S1 bổ sung / giới hạn: SGK in 28–42, SBT in 23–39 đã đối chiếu ảnh gốc theo receipt.
OUTCOME_AUDIT: B28–31: số thập phân, bốn phép tính, làm tròn/ước lượng, tỉ số/phần trăm và hai bài toán.
MATH_VERIFICATION: Tự giải 17 INTERACTIVE + 4 Written mới và đối chiếu 17 item cũ; kiểm dấu, thứ tự, đơn vị, làm tròn, đại lượng gốc; delta B28–30 đã rà.
PED_VERIFICATION: 16 tab/17 ví dụ/3 SVG, tia số, thanh 2/5 = 40%, đọc/đổi phân số thập phân, phân biệt nhiệt độ và độ thay đổi; #1206 kiểm hình.
CANONICAL_Q15: 38 ID chính; 4 FIRST_TRY, 18 SELF_CHECK, 60 placements. Giữ ID/kho legacy, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: SELF_CHECK công khai reuse-only, nộp toàn lượt mới phản hồi theo receipt và hợp đồng pilot; Written tự đối chiếu rubric, không giả điểm. Không cấp Readiness chính thức.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — đối chiếu các phát hiện và delta đã chốt trong receipt tác giả; không khẳng định đã kiểm lại toàn bộ toán ngày 08/12, không suy PASS ngoài phạm vi.
