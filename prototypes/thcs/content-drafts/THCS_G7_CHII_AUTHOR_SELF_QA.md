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
