# Toán 6 · Chương I — bàn giao nguồn biên soạn 1.0.1

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6, Chương I, Bài 1–7; source candidate, chưa tích hợp.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md và governance/SLM_TECHNICAL_STANDARD.md trên main 69a6ae21c91bdc021fd695d9ecb8c1de0025e937; giữ các yêu cầu Q01–Q18 còn áp dụng.  
S1_RECEIPT: SGK NXB GDVN tập một https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; đối chiếu tr.5–11,13–20,22–26 theo #1169; tr.12/21 chưa truy xuất, là trang bài tập/luyện tập; không nhận đã đọc SBT. Không sao chép đề SGK/SBT.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED (phạm vi học liệu nguồn đã tự kiểm, không phải independent review hoặc READY V2).
VERSION: 1.0.1

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

Đọc lại 7 bài/4 tab, mạch và phát biểu, công thức/điều kiện theo nguồn đã đối chiếu. Kiểm lại trang SGK 11 (La Mã), 13–14 (thứ tự), 19–20 (phép tính/luyện tập), 22–23 (lũy thừa). Trang 12/21 chưa mở được, chỉ thuộc phần bài tập/luyện tập giữa bài, không coi đã đọc. B5 bổ sung tính phân phối với hiệu trong N (b ≥ c), minh họa 21×49=1029; B6 đưa công thức nhân/chia vào đúng khung công thức. Giữ các bài tập và placement, cập nhật blob nguồn. Không thay nghiệm thu cũ; chưa nghiệm thu hiển thị.

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical | Git blob |
|---|---|
| THCS_G6_CHI_B01_CANONICAL.md | 5d57c173a9cab907bfca5b0c7407f2d9ff73245b |
| THCS_G6_CHI_B02_CANONICAL.md | 8009a0376f6cb17e1133aaaad091f2de54fb2925 |
| THCS_G6_CHI_B03_CANONICAL.md | 1141e547e7aeb4cabed47048d8f8a1073c7bfc7c |
| THCS_G6_CHI_B04_CANONICAL.md | 992c18a3d7280df3e55ad13d351b0174e080801d |
| THCS_G6_CHI_B05_CANONICAL.md | da4eb3f9614bf3ef26c2461c5bf50b0cf0ff61bf |
| THCS_G6_CHI_B06_CANONICAL.md | 7ecf32618bb240391cc3ebc3982a789fcb5e1571 |
| THCS_G6_CHI_B07_CANONICAL.md | 16de892eba18c14dcb6f98f303f98df6ceacf4a5 |
| THCS_G6_CHI_ITEMS.json | fb1394ced94610a802bf71a24913b46ac512364f |
| THCS_G6_CHI_PLACEMENTS.json | 93272c84ca08e239be0861aaad2895074ed19d90 |

18 ID cũ chỉ tham chiếu nguồn, không chép đề/key/rule/solution. 
- docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json — 4e1776cf56fc9e8e56b40ce5b4d411f96b2e9685
- docs/assets/data/practice/02-so-va-phep-tinh-v1-01.json — 42bbc54fafede2294ae3d2a39b6196533a886463
- docs/assets/data/practice/02-so-va-phep-tinh-rich-w1-v1.json — 00327bb12a8f06bcd278c558d3fee577599dc4d7

## OUTCOME_AUDIT / MATH_VERIFICATION / PED_VERIFICATION

| Bài | Kiến thức và mạch học | Core / Luyện tập / Written |
|---|---|---|
| B1 | Phần tử, thuộc/không thuộc, hai cách mô tả, N/N*, liệt kê không lặp | 2 / 3 / 1 |
| B2 | Hệ thập phân, giá trị hàng, lớp, La Mã 1–30 | 3 / 2 / 0 |
| B3 | Tia số, thứ tự, liền trước/sau, biên và bắc cầu | 4 / 2 / 0 |
| B4 | Cộng, tính chất, trừ và điều kiện | 3 / 2 / 0 |
| B5 | Nhân, phân phối, chia hết/chia dư, sức chứa thực tế | 2 / 5 / 1 |
| B6 | Cơ số/số mũ, quy tắc nhân/chia và quy ước mũ 0 | 5 / 2 / 0 |
| B7 | Ưu tiên, cùng mức từ trái sang phải, ngoặc, thay chữ, tổng hợp | 3 / 8 / 1 |

- Kế thừa 7 bản thảo exact blob: 28 tab, 27 ví dụ, 14 Vận dụng trên giấy với Đối chiếu; tự kiểm mạch, điều kiện, số liệu, hình tia số và 34 phép tính theo checkpoint 1ac1dc4. Không sửa các bản thảo đó trong delta này.
- Bổ sung 28 INTERACTIVE (26 SINGLE_CHOICE, 2 MULTIPLE_CHOICE) và 3 Written. Tự giải độc lập theo đề, kiểm đúng/sai từng lựa chọn, so key với tập đáp án; kiểm 28/28 bằng JS (nhận diện logic, tập hợp, số La Mã, số học, phép chia dư, điều kiện lũy thừa); 3/3 Written tính kết quả, kiểm rubric tổng và chấp nhận lời giải khác đúng. Không dùng fixture thay kiểm toán. Sửa distractor B1-P01 trùng nghĩa tập hợp trước khi khóa. 
- 18/19 câu cũ phù hợp, kế thừa kiểm đáp án 19/19 checkpoint trước; bỏ NUM02V1_025 vì nhiễu số âm ngoài mạch. Câu thuộc B6 giữ đúng bối cảnh số tự nhiên. Không suy PASS cho cả kho CĐ02.

CANONICAL_Q15: 49 ID duy nhất; 46 tương tác và 3 Written. 49 placement chính không lặp ID; 7 Vận dụng và 14 END tái sử dụng cùng ID. Kiểm đúng loại câu/role, khóa nguồn, mỗi bài có Core và Luyện tập, 2 câu END mỗi bài; 70 placement tổng. Bộ phân loại suffix trước đó trùng "-CHI" đã được sửa trước commit nhánh (19 entry role dư bị loại); kiểm âm Written/P không vào Core và unique primary. Skill_id placement là mục tiêu curriculum hiện hữu, không cấp runtime skill/Mastery hoặc sửa metadata item cũ.

ASSESSMENT_Q16: Tự kiểm tra công khai cuối chương gồm 14 câu, chọn/đổi câu và nộp toàn lượt rồi mới chấm/hiện feedback; không hint, Tutor, key hoặc đúng/sai trước nộp. Tái dùng câu công khai để đánh giá học tập, không tuyên bố khảo thí độc lập. Không private RD1, không đặt thang điểm/Mastery mới. auto_grade=false chỉ là staging nguồn; INTERACTIVE phải chấm thật khi tích hợp, Written theo rubric tự đối chiếu, không ghi điểm giả.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0. Không phải kết luận P0/P1 kỹ thuật hoặc nghiệm thu website.
AUTHOR_SIGNOFF: ChatGPT tự kiểm nguồn biên soạn; không mạo danh independent reviewer.

## Bàn giao và giới hạn

Gói này hoàn thành nội dung nguồn theo Issue #1169, chưa CONTENT_READY theo cơ chế READY V2 đang hoạt động. Consumer test-thpt-handoff-gate-v2.cjs khóa source/receipt Markdown dưới prototypes/thpt, một academic source blob; không tự cấp READY THPT cho chín nguồn THCS hoặc thay gate. Bước 4 cần tích hợp Golden bốn tab thực, resolver placement tham chiếu nguồn cũ và mới, các Vận dụng INTERACTIVE đúng mode, Core/Luyện tập/Written và END theo chương; kiểm source fidelity, ghi nhận và bảo vệ, rồi thực hiện gate tương thích theo quyền Owner. Không cần di trú kho toàn THCS, không kiểm lại phần UI độc lập đã PASS nếu không đổi. Main/published không thay đổi; không merge/deploy.
