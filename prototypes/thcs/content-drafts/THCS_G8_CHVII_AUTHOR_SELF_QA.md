# Toán 8 · Chương VII — Author self-QA / source candidate

- Issue #1190; kế thừa ChVI a638ab821244584216be591d572bfaa33df82cb9. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập 2: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-2.pdf#page=29, trang in 27–58 (mục lục, định nghĩa, quy tắc, ví dụ truy xuất được). Screenshot 28,41,52 lỗi, chưa đọc SBT gốc. Ví dụ và câu mới tự biên soạn.
- B25 phương trình/nghiệm, ax+b=0, quy tắc, biến đổi và khử mẫu số; B26 lập phương trình với điều kiện, đơn vị và kết luận thực tế; B27 hàm số, bảng, hệ trục, tọa độ và đồ thị; B28 hàm số bậc nhất, vẽ qua hai điểm và mô hình; B29 hệ số góc, góc với Ox, vị trí tương đối, tham số và giao điểm. Không đưa bất phương trình, PT tích/chứa ẩn ở mẫu, parabol, hệ PT vào kiến thức mới.

## Tự kiểm

- 5 bản thảo, 20 tab, 25 ví dụ, 5 Vận dụng giấy/Đối chiếu, 6 SVG riêng (14 lần dùng); 103 phép kiểm cấu trúc, giá trị, nghiệm và tọa độ/đường thẳng.
- 29 INTERACTIVE + 7 Written mới; 17 ID CĐ08/CĐ10 tái sử dụng: 53 ID chính, 24 Core, 22 Practice, 7 Written; 5 First Try và 11 Self-check tham chiếu lại ID; 69 placements. Phân bố key mới A/B/C/D: 7/7/8/7. Không lấy FUN10MICRO_010 vì thuật ngữ đồng/nghịch biến không được đặt làm kiến thức bắt buộc; không lấy _013–015 (parabol); không đưa Core-Support CĐ24 thành Core lớp 8. Không sửa kho cũ.
- 306 phép kiểm lúc tạo câu và placements (toán học/đáp án, khóa nguồn, key/rubric, ID, tham chiếu, self-check); kiểm lại 36 heading sau sửa 9 tham chiếu; kiểm chính xác 17 ID/skill/grade và source hash trong kho cũ; mỗi ID có đúng một placement chính. Đọc lại nghiệm, điều kiện, đơn vị, đồ thị và vị trí tương đối. Các skill vị trí/giao điểm ở B29 chỉ là placement học liệu, không kích hoạt taxonomy/runtime.
- Written tự đối chiếu, không giả chấm; First Try là tham chiếu ứng viên theo cấu trúc cũ, không bắt buộc học trước; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS; không sửa chương trước, kho CĐ, UI/runtime/scoring/Mastery/main; không merge/deploy.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. Bao gồm bổ sung SBT #1192; B25 nêu rõ điều kiện xác định khi xét nghiệm, B27 dùng đại lượng liên tục phù hợp với mô hình hàm số. Cập nhật 13 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 37 item mới; 54 ID chính, 70 placement. Vai trò: {"SGK_CORE":24,"SGK_PRACTICE":23,"SGK_WRITTEN":7,"SGK_FIRST_TRY":5,"SGK_CHAPTER_READINESS":11}. Không suy PASS độc lập hoặc release.

## Khóa nguồn
- THCS_G8_CHVII_B25_CANONICAL.md: `ef9804ba4d99526e94e073d2672b91fc8126323b`
- THCS_G8_CHVII_B26_CANONICAL.md: `402f42289dbdd68a8285d6fee896b5a94f96b8f3`
- THCS_G8_CHVII_B27_CANONICAL.md: `01d8c28d1206b2007d4c4881ceae52a29780574c`
- THCS_G8_CHVII_B28_CANONICAL.md: `23355db94d6be1e5a576fe26b3ffcfad3b3dde9d`
- THCS_G8_CHVII_B29_CANONICAL.md: `933291299378c564e629b8cd50c31b7bd5a3f015`
- THCS_G8_CHVII_ITEMS.json: `9ea248d0aefe0b7f0e8821273cdee7cca35ef748`
- THCS_G8_CHVII_PLACEMENTS.json: `0a12ec611d7494c8c1fa6759e8473a7670547073`
- CĐ08 docs/assets/data/practice/08-phuong-trinh-bat-phuong-trinh-micro-v1.json — `f2800e5f3e5823e29ae903438fcf4917b358dce1`; reuse EQ08MICRO_001–003,013–015.
- CĐ10 docs/assets/data/practice/10-ham-so-do-thi-micro-v1.json — `5ed48b26af58f0104d18b2a1d04210773fb38434`; reuse FUN10MICRO_001–009,011–012.

## Rà soát hình THCS — Issue #1206

- B28/B29: dịch nhãn O,A,Q,A/B,α,P,Q để tránh đồ thị, trục và cung góc; giữ phương trình, tọa độ, nét và cung. FNV ea9c4c7c→ab9b945b, 90e555f6→e8319b55, 431d8a10→7e27efb5, c7fbaf8c→b15d77d6. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 15 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1194 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc d242983f758228758b23607f585a0d9d2114309c. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập 2: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-2.pdf#page=29, trang in 27–58 (mục lục, định nghĩa, quy tắc, ví dụ truy xuất được). Screenshot 28,41,52 lỗi, chưa đọc SBT gốc. Ví dụ và câu mới tự biên soạn. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
OUTCOME_AUDIT: B25 phương trình/nghiệm, ax+b=0, quy tắc, biến đổi và khử mẫu số; B26 lập phương trình với điều kiện, đơn vị và kết luận thực tế; B27 hàm số, bảng, hệ trục, tọa độ và đồ thị; B28 hàm số bậc nhất, vẽ qua hai điểm và mô hình; B29 hệ số góc, góc với Ox, vị trí tương đối, tham số và giao điểm. Không đưa bất phương trình, PT tích/chứa ẩn ở mẫu, parabol, hệ PT vào kiến thức mới.
MATH_VERIFICATION: 5 bản thảo, 20 tab, 25 ví dụ, 5 Vận dụng giấy/Đối chiếu, 6 SVG riêng (14 lần dùng); 103 phép kiểm cấu trúc, giá trị, nghiệm và tọa độ/đường thẳng. 306 phép kiểm lúc tạo câu và placements (toán học/đáp án, khóa nguồn, key/rubric, ID, tham chiếu, self-check); kiểm lại 36 heading sau sửa 9 tham chiếu; kiểm chính xác 17 ID/skill/grade và source hash trong kho cũ; mỗi ID có đúng một placement chính. Đọc lại nghiệm, điều kiện, đơn vị, đồ thị và vị trí tương đối. Các skill vị trí/giao điểm ở B29 chỉ là placement học liệu, không kích hoạt taxonomy/runtime. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. Bao gồm bổ sung SBT #1192; B25 nêu rõ điều kiện xác định khi xét nghiệm, B27 dùng đại lượng liên tục phù hợp với mô hình hàm số. Cập nhật 13 source lock, không thay đề/đáp án/ID/placement.
PED_VERIFICATION: 5 bản thảo, 20 tab, 25 ví dụ, 5 Vận dụng giấy/Đối chiếu, 6 SVG riêng (14 lần dùng); 103 phép kiểm cấu trúc, giá trị, nghiệm và tọa độ/đường thẳng. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
CANONICAL_Q15: Hiện hành: 37 item mới; 54 ID chính, 70 placement. Vai trò: {"SGK_CORE":24,"SGK_PRACTICE":23,"SGK_WRITTEN":7,"SGK_FIRST_TRY":5,"SGK_CHAPTER_READINESS":11}. Không suy PASS độc lập hoặc release. #1194 kiểm 303 item mới, 120 reuse đúng nguồn, 664 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. First Try là Vận dụng không khóa Core. Giữ giới hạn rà trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1194; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
