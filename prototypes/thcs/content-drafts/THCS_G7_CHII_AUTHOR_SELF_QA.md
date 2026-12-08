# Toán 7 · Chương II — Author self-QA / source candidate

- Issue #1174, 06/12/2026. Kế thừa ChI 5a77189a454cee64098710b56adcfec406665706. Chỉ AUTHORING; chưa READY V2/RELEASE.
- Căn cứ SGK KNTT tập một, NXB GDVN: https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491569926 . Đã đối chiếu trích văn bản NXB B5–7 (trang in 26–36), gồm các ý chính và một phần bài cuối chương. Không mở được PDF/ảnh toàn trang; không tuyên bố đối chiếu đủ từng trang. SBT bản gốc chưa đọc. Ví dụ, hình và bài tập mới tự biên soạn, kiểm bằng toán học.
- B5: chu kì, số dư, dạng thập phân của số hữu tỉ, độ chính xác và ước lượng. B6: ghép hình vuông, số vô tỉ, căn bậc hai số học (điều kiện không âm), máy tính và làm tròn. B7: tập R, số đối, trục số thực, thứ tự, so sánh căn dương, giá trị tuyệt đối.

## Kết quả tự kiểm

- 3 bản thảo, 12 tab, 14 ví dụ giải, 3 Vận dụng giấy có Đối chiếu, 3 SVG. Kiểm số dư, chu kì, quy tắc làm tròn, căn không âm, thứ tự số âm, khoảng cách và hình trục số; kiểm delimiter và cấu trúc 4 tab. Chưa render website.
- 17 câu tương tác mới và 3 Written mới; 8 ID CĐ02 dùng lại nguyên nguồn. Tổng 28 ID chính: 12 Core, 13 Luyện tập, 3 Written; 3 First Try, 14 Self-check chỉ tham chiếu ID. Không nhân bản đề cũ. Không khẳng định đã rà trùng toàn bộ kho.
- Kiểm đáp án/điều kiện/lời giải, rubric tổng đúng, ID/placement duy nhất, key trong options, 31 phép đối chiếu số/quan hệ bằng JS. Written chỉ tự đối chiếu. SELF_CHECK chỉ phản hồi sau nộp toàn lượt, không hint/Tutor trước nộp; candidate không thay runtime, scoring, Mastery hoặc RD1.
- Không independent NotebookLM PASS; chưa tích hợp, chưa kiểm READY V2, MathJax/browser thực tế, chưa merge/deploy.

## Khóa nguồn

- THCS_G7_CHII_B05_CANONICAL.md: `eab6cd895dd9b1a1819a59063b7a7250cb39e108`
- THCS_G7_CHII_B06_CANONICAL.md: `90a5e2d34aa8d00a36ab490245f250880af7841b`
- THCS_G7_CHII_B07_CANONICAL.md: `1d279907ce898ab3de4b75abf5b1b796378cc3a9`
- THCS_G7_CHII_ITEMS.json: `caf4b1d216eafae16c5f96324d7ddc19f02e108c`
- THCS_G7_CHII_PLACEMENTS.json: `11e9657c3790cf93c798ec9630c6e0fe4ef092a4`
- CĐ02 micro: docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json — `4e1776cf56fc9e8e56b40ce5b4d411f96b2e9685`; reuse 021, 022, 057–060, 065, 067.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 7e8b97428220a0cd1a37a33a70ea54448766e713. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: Căn cứ SGK KNTT tập một, NXB GDVN: https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491569926 . Đã đối chiếu trích văn bản NXB B5–7 (trang in 26–36), gồm các ý chính và một phần bài cuối chương. Không mở được PDF/ảnh toàn trang; không tuyên bố đối chiếu đủ từng trang. SBT bản gốc chưa đọc. Ví dụ, hình và bài tập mới tự biên soạn, kiểm bằng toán học. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B5: chu kì, số dư, dạng thập phân của số hữu tỉ, độ chính xác và ước lượng. B6: ghép hình vuông, số vô tỉ, căn bậc hai số học (điều kiện không âm), máy tính và làm tròn. B7: tập R, số đối, trục số thực, thứ tự, so sánh căn dương, giá trị tuyệt đối.
MATH_VERIFICATION: Kiểm đáp án/điều kiện/lời giải, rubric tổng đúng, ID/placement duy nhất, key trong options, 31 phép đối chiếu số/quan hệ bằng JS. Written chỉ tự đối chiếu. SELF_CHECK chỉ phản hồi sau nộp toàn lượt, không hint/Tutor trước nộp; candidate không thay runtime, scoring, Mastery hoặc RD1. Giữ chứng cứ bản không đổi theo #1183.
PED_VERIFICATION: 3 bản thảo, 12 tab, 14 ví dụ giải, 3 Vận dụng giấy có Đối chiếu, 3 SVG. Kiểm số dư, chu kì, quy tắc làm tròn, căn không âm, thứ tự số âm, khoảng cách và hình trục số; kiểm delimiter và cấu trúc 4 tab. Chưa render website. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 17 câu tương tác mới và 3 Written mới; 8 ID CĐ02 dùng lại nguyên nguồn. Tổng 28 ID chính: 12 Core, 13 Luyện tập, 3 Written; 3 First Try, 14 Self-check chỉ tham chiếu ID. Không nhân bản đề cũ. Không khẳng định đã rà trùng toàn bộ kho. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
