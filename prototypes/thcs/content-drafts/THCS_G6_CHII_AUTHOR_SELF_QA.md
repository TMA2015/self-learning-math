# Toán 6 · Chương II — bàn giao nguồn biên soạn 1.0.1

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6, Chương II, Bài 8–12; source candidate, chưa tích hợp.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md và governance/SLM_TECHNICAL_STANDARD.md trên main 69a6ae21c91bdc021fd695d9ecb8c1de0025e937.  
S1_RECEIPT: SGK NXB GDVN tập một https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; đọc trực tiếp trang in 29–41, 43–53 ngày 06/12/2026; trang 42 không tải được, chưa xác nhận phần đó; chưa đối chiếu SBT. Đã đọc các phần lý thuyết chính của B8–12, đối chiếu map KNTT lớp 6. Ví dụ và bài tập mới tự biên soạn.  
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED (phạm vi tự kiểm nguồn, không phải independent review hoặc READY V2).  
VERSION: 1.0.1

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

Đọc lại 5 bài và kiểm bố cục 4 tab, đủ nội dung chính; mở lại SGK NXB tập một trang 30–31, 39–40, 42. B8 bổ sung ký hiệu không chia hết và ước của 0; B10 bổ sung thuật ngữ ước nguyên tố và hình cây 84 = 4×21 = 2²×3×7, trang 42 đã đối chiếu (bài tập và đọc thêm sàng Eratosthenes). B11–12 gọi tên ƯCLN/BCNN ngay từ tình huống, tách khung khái niệm. Không sửa câu hỏi/đáp án/placement; cập nhật blob nguồn. Không nghiệm thu hiển thị trong lượt này.

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical | Git blob |
|---|---|
| THCS_G6_CHII_B08_CANONICAL.md | afe73d53e2501be87b5a76b525bbfda4791262b6 |
| THCS_G6_CHII_B09_CANONICAL.md | ebd941babd05a9177ae529aa35465f13ffb5fab6 |
| THCS_G6_CHII_B10_CANONICAL.md | 20fb651bd5a9a42507dea5f3ebb3a92478a893c9 |
| THCS_G6_CHII_B11_CANONICAL.md | fa0fe523b5634fbf0e1eb129c2652f17e161a0d7 |
| THCS_G6_CHII_B12_CANONICAL.md | 5de9bab0913774c6b4d6ceb54ed2ee16e6831d1a |
| THCS_G6_CHII_ITEMS.json | 6df7bbd5a046b8816c02a4affbfbb19c465a75d2 |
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
