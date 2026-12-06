# Toán 6 · Chương II — bàn giao nguồn biên soạn 1.0.0

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6, Chương II, Bài 8–12; source candidate, chưa tích hợp.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md và governance/SLM_TECHNICAL_STANDARD.md trên main 69a6ae21c91bdc021fd695d9ecb8c1de0025e937.  
S1_RECEIPT: SGK NXB GDVN tập một https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; đọc trực tiếp trang in 29–41, 43–53 ngày 06/12/2026; trang 42 không tải được, chưa xác nhận phần đó; chưa đối chiếu SBT. Đã đọc các phần lý thuyết chính của B8–12, đối chiếu map KNTT lớp 6. Ví dụ và bài tập mới tự biên soạn.  
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED (phạm vi tự kiểm nguồn, không phải independent review hoặc READY V2).  
VERSION: 1.0.0

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical | Git blob |
|---|---|
| THCS_G6_CHII_B08_CANONICAL.md | fd10e1baa80704c124cbcb5d52e82ace2eaf0e6c |
| THCS_G6_CHII_B09_CANONICAL.md | ebd941babd05a9177ae529aa35465f13ffb5fab6 |
| THCS_G6_CHII_B10_CANONICAL.md | b018a36fc9283edc65b6ab196b313f28b34a3277 |
| THCS_G6_CHII_B11_CANONICAL.md | e6b7933867a901dae27f18e78cf10690b74e3298 |
| THCS_G6_CHII_B12_CANONICAL.md | e29959a417b9f2fd77fdce29994f29a209a00c29 |
| THCS_G6_CHII_ITEMS.json | 17e7bec5c7725dbf1ceaec7cb97e33c49fbcdd5b |
| THCS_G6_CHII_PLACEMENTS.json | 19190c0cdd0aa69e9a0d2938c3c7e0ca887236d8 |

11 ID cũ chỉ tham chiếu, không chép đề/key/rule/solution.
- docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json — 4e1776cf56fc9e8e56b40ce5b4d411f96b2e9685

## OUTCOME_AUDIT / MATH_VERIFICATION / PED_VERIFICATION

| Bài | Kiến thức và mạch học | Core / Luyện tập / Written |
|---|---|---|
| 8 | Ước/bội, chia hết, tổng/hiệu | 4 / 3 / 0 |
| 9 | Dấu hiệu 2, 5, 3, 9; điền chữ số | 3 / 2 / 0 |
| 10 | Nguyên tố/hợp số; phân tích cây/cột | 3 / 2 / 0 |
| 11 | ƯC, ƯCLN, nguyên tố cùng nhau, rút gọn | 3 / 3 / 1 |
| 12 | BC, BCNN, chu kì, quy đồng/cộng trừ | 2 / 6 / 1 |

- 5 bài, 20 tab, 20 ví dụ giải và 7 vận dụng trên giấy. Đã đọc lại các ví dụ, điều kiện, đáp án; sửa diễn giải chứng minh 23 nguyên tố và điều kiện độ dài nguyên trong bài toán ƯCLN trước khi khóa.
- 20 INTERACTIVE mới và 2 Written. Kiểm 22/22 phép tính/điều kiện bằng JS riêng với khai báo đáp án; kiểm option ID, rubric tổng và các nguồn blob; 11 ID cũ đã đọc đề, phương án, key, lời giải, kiểm metadata grade 6 và đối chiếu key. Không suy PASS cho cả kho CĐ02.
- CANONICAL_Q15: 33 ID duy nhất ở 33 placement chính (15 Core,16 Luyện tập,2 Written); 5 FIRST_TRY và 10 SELF_CHECK dùng lại ID, tổng 48 placement. Không đổi kho cũ; skill_id placement theo map lớp 6, không cấp skill/Mastery mới cho ID cũ.
- ASSESSMENT_Q16: Tự kiểm tra cuối chương 10 câu, 2 câu/bài; chỉ chấm/hiện kết quả sau nộp toàn lượt, không hint trước submit; tự kiểm tra công khai không tuyên bố khảo thí độc lập; Written rubric tự đối chiếu. auto_grade=false là staging nguồn, không phải điểm thật. Không tự gán điểm hoặc tạo thuật toán Mastery.
- P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0; giới hạn trang 42/SBT như trên. Chưa kiểm build/render/runtime ChII, chưa đánh giá độc lập.
AUTHOR_SIGNOFF: ChatGPT tự kiểm nguồn biên soạn, không mạo danh reviewer độc lập.

## Bàn giao và giới hạn

Nguồn ChII đã biên soạn theo #1171. V2 hiện chưa nhận handoff THCS nhiều blob, không tự cấp CONTENT_READY. Kế thừa ChI 922624b bất biến; ChI integration #1170 PASS preview 0d0a354, không LIVE. Không tích hợp ChII vào runtime hardcoded ChI, không merge/deploy hoặc chạy FULL không cần thiết. Tiếp tục xử lý hợp đồng tiếp nhận nguồn và tái sử dụng Golden cho ChII theo phạm vi được Owner giao.
