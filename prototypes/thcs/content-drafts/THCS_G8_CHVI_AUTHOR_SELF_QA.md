# Toán 8 · Chương VI — Author self-QA / source candidate

- Issue #1189; kế thừa ChV fbf0680cb5e1604010e213b8c5b5d155aa64c7bd. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập 2: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-2.pdf (mục lục, B21 trang 4–7, B22 8–12, B23 15–19, B24 20–22, luyện tập 13–14 và 23–25); đọc các đoạn định nghĩa, quy tắc, ví dụ và bài tập truy xuất được. Screenshot 4,8,15,20 lỗi; chỉ mục SBT https://toan8.edu.vn/sbt-toan-tap-2-ket-noi-tri-thuc-voi-cuoc-song-22795, chưa đọc đầy đủ ảnh SGK và SBT gốc. Ví dụ và bài tập mới tự biên soạn.
- B21 khái niệm, hai phân thức bằng nhau theo tích chéo, giá trị và ĐKXĐ; B22 tính chất cơ bản, đổi dấu, rút gọn, MTC và nhân tử phụ; B23 cộng/trừ cùng/khác mẫu, phân thức đối, giao hoán/kết hợp và dấu ngoặc; B24 nhân/chia, nghịch đảo, điều kiện số chia khác 0, tính chất và phối hợp, thực tế. Không đưa tìm giá trị nguyên hay giải phương trình chứa ẩn ở mẫu vào Core.

## Tự kiểm

- 4 bản thảo, 16 tab, 21 ví dụ, 4 Vận dụng giấy/Đối chiếu; bảng nhân tử phụ, không dùng hình trang trí.
- 24 INTERACTIVE mới + 6 Written mới; 16 ID CĐ07 tái sử dụng: 46 ID chính, 20 Core, 20 Practice, 6 Written; 4 First Try và 24 Self-check tham chiếu lại ID; 74 placements. Đáp án A/B/C/D mỗi loại 6. Không chọn RAT07MICRO_016 vì gần trùng dạng bảo toàn điều kiện của _018; không chọn _007 do cách diễn đạt MTC nhỏ nhất chưa rõ quy ước hệ số. Không sửa kho cũ.
- 84 phép đối chiếu toán học (đa thức, tích chéo, giá trị, điều kiện mẫu/số chia và số học); 232 kiểm cấu trúc/tham chiếu (tab, delimiter, Đối chiếu, key/rubric, đúng một placement chính, khóa nguồn, vai trò, self-check, ID và phân bố đáp án); không lỗi trong phép kiểm đã thực hiện. Kiểm trực tiếp sự khác nhau giữa bằng nhau theo tích chéo và giá trị tại điểm bị loại; giữ điều kiện gốc qua mọi phép biến đổi; loại điểm làm số chia bằng 0.
- Written tự đối chiếu, không giả chấm; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS; không sửa chương trước, kho CĐ, UI/runtime/scoring/Mastery/main; không merge/deploy.

## Khóa nguồn
- THCS_G8_CHVI_B21_CANONICAL.md: `a70e69c1c6c04168c5021fbb05360772c01beb03`
- THCS_G8_CHVI_B22_CANONICAL.md: `3a2d0b94b48eb3821c6b6aa7bd37f833703f41f3`
- THCS_G8_CHVI_B23_CANONICAL.md: `1e6afd644a5f4f5d8319169123311ff631f24a94`
- THCS_G8_CHVI_B24_CANONICAL.md: `cc774e2f935d1a67f6daa2470650dfbd2a1ad8be`
- THCS_G8_CHVI_ITEMS.json: `e1f46e44a03b505d1866f247097268daac1b68f5`
- THCS_G8_CHVI_PLACEMENTS.json: `5da3eed2cc847b80ccb52ea010b6b7ca9eccf4a7`
- CĐ07 docs/assets/data/practice/07-phan-thuc-dai-so-micro-v1.json — `0bb82b24a8259f1814a596f7672b850702cd70d6`; reuse RAT07MICRO_001–006,008–015,017–018.
