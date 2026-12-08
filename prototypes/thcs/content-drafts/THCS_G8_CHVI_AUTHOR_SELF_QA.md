# Toán 8 · Chương VI — Author self-QA / source candidate

- Issue #1189; kế thừa ChV fbf0680cb5e1604010e213b8c5b5d155aa64c7bd. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập 2: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-2.pdf (mục lục, B21 trang 4–7, B22 8–12, B23 15–19, B24 20–22, luyện tập 13–14 và 23–25); đọc các đoạn định nghĩa, quy tắc, ví dụ và bài tập truy xuất được. Screenshot 4,8,15,20 lỗi; chỉ mục SBT https://toan8.edu.vn/sbt-toan-tap-2-ket-noi-tri-thuc-voi-cuoc-song-22795, chưa đọc đầy đủ ảnh SGK và SBT gốc. Ví dụ và bài tập mới tự biên soạn.
- B21 khái niệm, hai phân thức bằng nhau theo tích chéo, giá trị và ĐKXĐ; B22 tính chất cơ bản, đổi dấu, rút gọn, MTC và nhân tử phụ; B23 cộng/trừ cùng/khác mẫu, phân thức đối, giao hoán/kết hợp và dấu ngoặc; B24 nhân/chia, nghịch đảo, điều kiện số chia khác 0, tính chất và phối hợp, thực tế. Không đưa tìm giá trị nguyên hay giải phương trình chứa ẩn ở mẫu vào Core.

## Tự kiểm

- 4 bản thảo, 16 tab, 21 ví dụ, 4 Vận dụng giấy/Đối chiếu; bảng nhân tử phụ, không dùng hình trang trí.
- 24 INTERACTIVE mới + 6 Written mới; 16 ID CĐ07 tái sử dụng: 46 ID chính, 20 Core, 20 Practice, 6 Written; 4 First Try và 24 Self-check tham chiếu lại ID; 74 placements. Đáp án A/B/C/D mỗi loại 6. Không chọn RAT07MICRO_016 vì gần trùng dạng bảo toàn điều kiện của _018; không chọn _007 do cách diễn đạt MTC nhỏ nhất chưa rõ quy ước hệ số. Không sửa kho cũ.
- 84 phép đối chiếu toán học (đa thức, tích chéo, giá trị, điều kiện mẫu/số chia và số học); 232 kiểm cấu trúc/tham chiếu (tab, delimiter, Đối chiếu, key/rubric, đúng một placement chính, khóa nguồn, vai trò, self-check, ID và phân bố đáp án); không lỗi trong phép kiểm đã thực hiện. Kiểm trực tiếp sự khác nhau giữa bằng nhau theo tích chéo và giá trị tại điểm bị loại; giữ điều kiện gốc qua mọi phép biến đổi; loại điểm làm số chia bằng 0.
- Written tự đối chiếu, không giả chấm; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS; không sửa chương trước, kho CĐ, UI/runtime/scoring/Mastery/main; không merge/deploy.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành, bao gồm bổ sung SBT tại #1192 và delta #1194. B21 sửa diễn đạt phần bài tập mở rộng. Cập nhật 7 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 31 item mới; 47 ID chính, 75 placement. Vai trò: {"SGK_CORE":20,"SGK_PRACTICE":21,"SGK_WRITTEN":6,"SGK_FIRST_TRY":4,"SGK_CHAPTER_READINESS":24}. Không suy PASS độc lập hoặc release.

## Khóa nguồn
- THCS_G8_CHVI_B21_CANONICAL.md: `91444b616cae19b95e86a8900b3f3a8b97322d2f`
- THCS_G8_CHVI_B22_CANONICAL.md: `3a2d0b94b48eb3821c6b6aa7bd37f833703f41f3`
- THCS_G8_CHVI_B23_CANONICAL.md: `1e6afd644a5f4f5d8319169123311ff631f24a94`
- THCS_G8_CHVI_B24_CANONICAL.md: `cc774e2f935d1a67f6daa2470650dfbd2a1ad8be`
- THCS_G8_CHVI_ITEMS.json: `6818594dad85125bee5c0a1919b6d629b896894d`
- THCS_G8_CHVI_PLACEMENTS.json: `86c195cef44103cb3674ad79929c9dfeeb8de6d5`
- CĐ07 docs/assets/data/practice/07-phan-thuc-dai-so-micro-v1.json — `0bb82b24a8259f1814a596f7672b850702cd70d6`; reuse RAT07MICRO_001–006,008–015,017–018.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1194 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 0f768c688050a48ef68592372109387bfc89c414. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập 2: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-2.pdf (mục lục, B21 trang 4–7, B22 8–12, B23 15–19, B24 20–22, luyện tập 13–14 và 23–25); đọc các đoạn định nghĩa, quy tắc, ví dụ và bài tập truy xuất được. Screenshot 4,8,15,20 lỗi; chỉ mục SBT https://toan8.edu.vn/sbt-toan-tap-2-ket-noi-tri-thuc-voi-cuoc-song-22795, chưa đọc đầy đủ ảnh SGK và SBT gốc. Ví dụ và bài tập mới tự biên soạn. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
OUTCOME_AUDIT: B21 khái niệm, hai phân thức bằng nhau theo tích chéo, giá trị và ĐKXĐ; B22 tính chất cơ bản, đổi dấu, rút gọn, MTC và nhân tử phụ; B23 cộng/trừ cùng/khác mẫu, phân thức đối, giao hoán/kết hợp và dấu ngoặc; B24 nhân/chia, nghịch đảo, điều kiện số chia khác 0, tính chất và phối hợp, thực tế. Không đưa tìm giá trị nguyên hay giải phương trình chứa ẩn ở mẫu vào Core.
MATH_VERIFICATION: 84 phép đối chiếu toán học (đa thức, tích chéo, giá trị, điều kiện mẫu/số chia và số học); 232 kiểm cấu trúc/tham chiếu (tab, delimiter, Đối chiếu, key/rubric, đúng một placement chính, khóa nguồn, vai trò, self-check, ID và phân bố đáp án); không lỗi trong phép kiểm đã thực hiện. Kiểm trực tiếp sự khác nhau giữa bằng nhau theo tích chéo và giá trị tại điểm bị loại; giữ điều kiện gốc qua mọi phép biến đổi; loại điểm làm số chia bằng 0. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành, bao gồm bổ sung SBT tại #1192 và delta #1194. B21 sửa diễn đạt phần bài tập mở rộng. Cập nhật 7 source lock, không thay đề/đáp án/ID/placement.
PED_VERIFICATION: 4 bản thảo, 16 tab, 21 ví dụ, 4 Vận dụng giấy/Đối chiếu; bảng nhân tử phụ, không dùng hình trang trí. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
CANONICAL_Q15: Hiện hành: 31 item mới; 47 ID chính, 75 placement. Vai trò: {"SGK_CORE":20,"SGK_PRACTICE":21,"SGK_WRITTEN":6,"SGK_FIRST_TRY":4,"SGK_CHAPTER_READINESS":24}. Không suy PASS độc lập hoặc release. #1194 kiểm 303 item mới, 120 reuse đúng nguồn, 664 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. First Try là Vận dụng không khóa Core. Giữ giới hạn rà trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1194; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
