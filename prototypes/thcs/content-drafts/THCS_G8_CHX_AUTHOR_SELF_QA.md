# Toán 8 · Chương X — Author self-QA / source candidate

- Issue #1193; kế thừa ChIX 7d65400e5eff9a600f6ce5de7346ffc1e64a6127. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập 2 PDF gốc Drive https://drive.google.com/file/d/1tBOXapJdrcRgjokxzur8gCNII6MU-z48/view (ảnh trang in 112–124); SBT tập 2 https://drive.google.com/file/d/1zu0mXBiBeQ_bXSCY7_wcHl2XJZBfxZfz/view (ảnh trang in 70–80). Đọc ảnh, không lấy trích text rỗng làm căn cứ. Đối chiếu bài 38–39, phần luyện tập chung/cuối chương và dạng bài SBT; ví dụ, bài tập và hình tự biên soạn, không sao chép đề.
- B38: đáy tam giác đều, trọng tâm, mặt bên, trung đoạn, chiều cao, cắt gấp, diện tích xung quanh/toàn phần, thể tích, tìm ngược kích thước. B39: đáy vuông, giao hai đường chéo, tạo lập hình, Pythagore tính trung đoạn, diện tích/toàn phần, thể tích, khối ghép/cắt, đổi đơn vị. Diện tích toàn phần và một số dạng ứng dụng tham khảo SBT. Kiểm chiều cao dương, không đồng nhất d/h/cạnh bên.
- 2 bản thảo, 8 tab, 11 ví dụ, 2 Vận dụng/Đối chiếu, 5 SVG riêng (9 vị trí). 27 phép kiểm cấu trúc, phép tính, tọa độ và dữ kiện; đọc lại 2/2 blob. Chưa render trên website.
- 23 item mới (19 INTERACTIVE + 4 Written), 3 ID CĐ20 tái dùng đúng grade 8; 26 ID chính (11 Core, 11 Practice, 4 Written), 2 First Try và 15 Self-check tham chiếu lại ID; 43 placements. Key mới A/B/C/D = 5/5/5/4.
- 217 phép kiểm khi tạo item/placement, 91 kiểm đọc lại nguồn, heading, rubric, key, vai trò, ID, grade/skill, self-check và số hình. CĐ24 không có item grade 8 phù hợp; không dùng. Skill đề xuất theo map G8 chỉ là metadata ứng viên, không kích hoạt taxonomy/runtime.
- Written tự đối chiếu, chấp nhận cách giải đúng tương đương, không giả chấm. First Try không bắt buộc. Self-check phản hồi sau nộp toàn lượt, không hint trước nộp; dùng lại ID Core/Practice, không phải đề khảo thí độc lập.
- Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, chưa có phản biện độc lập. Giữ nguyên lớp 6–7, chương I–IX, kho CĐ, UI/runtime/scoring/Mastery/main, không merge/deploy. Dừng sau ChX.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. B38–39 nêu rõ các mặt bên cân tại đỉnh chóp; B39 sửa hình hai tam giác vuông cùng tỉ lệ, đồng bộ tên điểm với hình chóp và nêu điều kiện khối ghép. Cập nhật 23 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 23 item mới; 26 ID chính, 43 placement. Vai trò: {"SGK_CORE":11,"SGK_PRACTICE":11,"SGK_WRITTEN":4,"SGK_FIRST_TRY":2,"SGK_CHAPTER_READINESS":15}. Không suy PASS độc lập hoặc release.

## Khóa nguồn
- THCS_G8_CHX_B38_CANONICAL.md: `f7d887d2aa47f54b21feb8bea9371ee88718558b`
- THCS_G8_CHX_B39_CANONICAL.md: `fee5fdb849bf46fde8df52842c6ca8b855b3cadc`
- THCS_G8_CHX_ITEMS.json: `4fae8536c7959294251b2b5fe5cb3bce4357cf6a`
- THCS_G8_CHX_PLACEMENTS.json: `480b8ffe0e45eefd039b3ebc241f049aefd1f02f`
- CĐ20 docs/assets/data/practice/20-hinh-hoc-tong-hop-micro-v1.json — `efaa4bff821023700381edee0168b294c2d3ea05`; reuse GEO20MICRO_007–009.
