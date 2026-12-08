# Toán 6 · Chương III — bàn giao nguồn biên soạn 1.0.1

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6, Chương III, Bài 13–17; source candidate, chưa tích hợp.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md trên main 69a6ae21; kế thừa mẫu nguồn ChI/II.  
S1_RECEIPT: SGK NXB GDVN tập một https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; đã đọc trực tiếp trang in 57–76 (cả Luyện tập chung và bài tập cuối chương) ngày 06/12/2026. Chưa đọc SBT.  
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED (tự kiểm nguồn; không phải independent review hoặc READY V2).  
VERSION: 1.0.1

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

Đọc lại 5 bài theo mạch SGK đã đối chiếu: số nguyên, trục số, thứ tự, cộng/trừ, số đối, dấu ngoặc, nhân, chia hết/ước/bội. B13 giải nghĩa phần số tự nhiên của số âm trước khi so sánh; B17 bổ sung ký hiệu không chia hết; chuẩn hóa display MathJax mở/thân/đóng ở các dòng riêng, giữ nguyên toán. B17-P03 chỉnh lời gợi ý cho đúng chiều quan hệ chia hết. Giữ ID, đáp án và placement; cập nhật blob nguồn. Chưa nghiệm thu hiển thị.

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical | Git blob |
|---|---|
| THCS_G6_CHIII_B13_CANONICAL.md | 73bf639d3a40757afbc0af8700008e3e97e77464 |
| THCS_G6_CHIII_B14_CANONICAL.md | a2487f83e073d753893372e8f4bd92f363074cb1 |
| THCS_G6_CHIII_B15_CANONICAL.md | 81fe480efe525d1eb92e28c507b20859703d9b8d |
| THCS_G6_CHIII_B16_CANONICAL.md | 666120362f1940ef55a3be6f4b8e293e724da83c |
| THCS_G6_CHIII_B17_CANONICAL.md | 68b175c961fa875faae25a7fcd0817ad143766b6 |
| THCS_G6_CHIII_ITEMS.json | 309cc91ee294b8550d7071c97e9c1be52a6d5eae |
| THCS_G6_CHIII_PLACEMENTS.json | 5fe04bd1bd2e663d23376ce97bbb40f2f6fe7ece |

14 ID cũ chỉ tham chiếu, không chép đề/key/rule/solution.
- docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json — 4e1776cf56fc9e8e56b40ce5b4d411f96b2e9685
- docs/assets/data/practice/02-so-va-phep-tinh-v1-01.json — 42bbc54fafede2294ae3d2a39b6196533a886463

## Bàn giao học liệu

| Bài | Kiến thức bắt buộc | Core / Luyện tập / Written |
|---|---|---|
| 13 | Số nguyên âm/dương/0; trục số, thứ tự, biểu diễn thực tế | 3 / 3 / 0 |
| 14 | Cộng cùng/khác dấu, số đối, tính chất cộng, phép trừ | 4 / 6 / 0 |
| 15 | Bỏ/đặt ngoặc, nhóm số hạng, tính hợp lí | 3 / 3 / 1 |
| 16 | Nhân cùng/khác dấu, 0, dấu tích, tính chất | 3 / 4 / 0 |
| 17 | Chia hết, dấu thương, ước/bội có dấu, ước chung | 3 / 4 / 1 |

- 5 bài, 20 tab, 20 ví dụ giải, 7 Vận dụng trên giấy, 1 trục số SVG có vạch cách đều và bảng quy tắc. Tự kiểm lời giảng, dấu, phép tính và đầu mút khi viết; số đối đặt ở B14 theo SGK, không đưa ký hiệu giá trị tuyệt đối thành kiến thức bắt buộc B13 chỉ vì map cũ có ghi. 
- 22 INTERACTIVE mới và 2 Written: tự giải, đối chiếu key, lựa chọn và rubric; 14 item cũ kiểm đề, key, lời giải và phạm vi. Không dùng câu cũ đòi hỏi ký hiệu giá trị tuyệt đối chưa dạy; không nhân ID. Kho Written đã có WX02-NUM-004 (trục số/khoảng cách), giữ nguyên, không sao chép; 2 Written mới về ngoặc và ước/bội là bài khác dạng.
- 38 ID duy nhất tại 38 placement chính; 5 FIRST_TRY và 10 SELF_CHECK dùng lại câu, 2 câu/bài, tổng 53 placements. SELF_CHECK chỉ đối chiếu sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu, không tự chấm điểm. Giữ metadata nguồn cũ; skill_id ở placement không cấp skill/Mastery mới cho item cũ.
- Chưa tích hợp, chưa chạy CI hoặc kiểm browser; không tuyên bố đủ quyền phát hành. Không tạo test/workflow mới. Nguồn đã hoàn thiện ở cấp tác giả, giữ ChI/II bất biến.
AUTHOR_SIGNOFF: ChatGPT tự kiểm nguồn, không mạo danh reviewer độc lập.

## Phạm vi sử dụng

Bàn giao nguồn độc lập theo yêu cầu Owner tiếp tục biên soạn, không mở rộng tích hợp trước nghiệm thu pilot #1168/#1170. Không tự sửa renderer, V2, gate, main hoặc deploy.

## Đối chiếu metadata V2 — 08/12/2026

Chuẩn hóa trường máy đọc từ chính bằng chứng tác giả đã ký ở trên và rà soát hình #1206 (nguồn bàn giao e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 1d68179e3ab3c844ef0c2c453a68a6a74c219d5f). Không sửa bản thảo, item, placement, source lock con, không phải vòng duyệt độc lập hoặc quyền phát hành.

S1 bổ sung / giới hạn: SBT_REFERENCE_GAP_DOCUMENTED — chưa đọc SBT; giữ giới hạn nguồn, SGK trang in 57–76 đã đọc, họ dạng và tự kiểm như mục Bàn giao học liệu.
OUTCOME_AUDIT: B13–17: số nguyên, trục số, thứ tự, cộng/trừ, số đối, dấu ngoặc, nhân, chia hết/ước/bội.
MATH_VERIFICATION: Đã tự giải 22 INTERACTIVE và 2 Written mới, đối chiếu 14 item cũ; kiểm dấu, phép tính, phạm vi ký hiệu và đầu mút. Delta cuối sửa gợi ý B17-P03 đúng chiều chia hết.
PED_VERIFICATION: 20 tab/20 ví dụ, 7 Vận dụng giấy; trục số SVG và bảng quy tắc; B13 làm rõ cách so sánh số âm. #1206 xác minh hình nguồn.
CANONICAL_Q15: 38 ID chính; 5 FIRST_TRY, 10 SELF_CHECK reuse, 53 placements. Giữ ID/kho legacy, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: SELF_CHECK công khai reuse-only, nộp toàn lượt mới phản hồi theo receipt và hợp đồng pilot; Written tự đối chiếu rubric, không giả điểm. Không cấp Readiness chính thức.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — đối chiếu các phát hiện và delta đã chốt trong receipt tác giả; không khẳng định đã kiểm lại toàn bộ toán ngày 08/12, không suy PASS ngoài phạm vi.
