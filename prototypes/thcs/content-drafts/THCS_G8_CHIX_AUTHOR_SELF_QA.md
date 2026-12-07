# Toán 8 · Chương IX — Author self-QA / source candidate

- Issue #1192; kế thừa ChVIII 2e3e866af57327bf4ebb9c324024e1afddeffd9d và đối chiếu bổ sung B01–32 tại 7e159c61ffd60b29cb780b7b6aa313a4380d6b9b. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập 2: PDF gốc Drive https://drive.google.com/file/d/1tBOXapJdrcRgjokxzur8gCNII6MU-z48/view (đọc ảnh trang in 78–111); SBT tập 2 https://drive.google.com/file/d/1zu0mXBiBeQ_bXSCY7_wcHl2XJZBfxZfz/view (đọc ảnh trang in 50–69). PDF không lớp text; đọc ảnh trực tiếp. Nội dung, hình và bài tập mới tự biên soạn. Đối chiếu kiến thức/kỹ năng, ví dụ, dạng luyện tập và bài tập chương, không tuyên bố kiểm độc lập từng lời giải SBT.
- B33 định nghĩa, thứ tự, tỉ số, định lí song song và chu vi; B34 ba trường hợp đồng dạng, trung tuyến/phân giác tương ứng; B35 Pythagore thuận/đảo, chứng minh và ứng dụng; B36 ba trường hợp tam giác vuông, đường cao tương ứng/diện tích, hệ thức hình chiếu suy từ đồng dạng; B37 đồng dạng phối cảnh và đồng dạng hình, dựng ảnh, bản vẽ tỉ lệ. Hệ thức trong bài tập SGK trang 108–111 được giải bằng đồng dạng, không nâng thành chuyên đề lớp 9. Không dạy lượng giác.
- SBT trang in 53, ví dụ bộ cạnh 4,8,12 và 2,4,6 không thỏa bất đẳng thức tam giác nghiêm. Không sao chép; dùng bộ cạnh không suy biến. Không tái dùng GEO17MICRO_013 vì thiếu giả thiết tương ứng rõ ràng. Giữ nguyên kho CĐ.
- 5 bản thảo, 20 tab, 23 ví dụ, 5 Vận dụng/Đối chiếu, 6 SVG khác nhau (14 vị trí), 45 kiểm tra cấu trúc/độ dài/tỉ số và số học khi tạo kiến thức; đọc lại thứ tự góc/cạnh, lập luận và hình. B34-P03 bỏ số đo góc cố định không tương thích với các độ dài đã cho, giữ điều kiện góc xen giữa bằng nhau. Sửa distractor B34-P02 và làm rõ chiều tỉ số B36-C03. Chuẩn hóa rubric_total theo cấu trúc chương trước.
- 30 INTERACTIVE + 5 Written mới, 11 ID CĐ17–18 tái dùng: 46 ID chính; 19 Core, 22 Practice, 5 Written, 5 First Try, 19 Self-check tham chiếu lại ID; 70 placements. Key mới A/B/C/D: 7/8/8/7.
- 28 phép kiểm số học, 230 phép kiểm cấu trúc khi tạo kho; 140 kiểm tra đọc lại lock/heading/rubric/placement/self-check; 33 kiểm tra grade 8, skill, đáp án tồn tại của 11 câu tái dùng. Không dùng item lớp 9/Readiness.
- Written tự đối chiếu, chấp nhận cách giải đúng tương đương, không giả chấm. First Try là tham chiếu ứng viên. Self-check phản hồi sau nộp toàn lượt, không hint trước nộp; dùng lại ID Core/Practice, không phải đề khảo thí độc lập.
- Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, chưa có phản biện độc lập. Chỉ sửa 4 bài trước theo Issue #1192; không thay kho CĐ, runtime/UI/scoring/Mastery/main, không merge/deploy.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. B33–37 thống nhất nhãn Lời giải, B35 chỉnh tiêu đề ví dụ, B36 nêu mặt đất nằm ngang. Cập nhật 35 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 35 item mới; 46 ID chính, 70 placement. Vai trò: {"SGK_CORE":19,"SGK_PRACTICE":22,"SGK_FIRST_TRY":5,"SGK_CHAPTER_READINESS":19,"SGK_WRITTEN":5}. Không suy PASS độc lập hoặc release.

## Khóa nguồn
- THCS_G8_CHIX_B33_CANONICAL.md: `cdf95830b49d27f3456baac2f90eadb0e8ec6629`
- THCS_G8_CHIX_B34_CANONICAL.md: `ff202d21c7562b28b0173cbaa9d1d0c69ebd7280`
- THCS_G8_CHIX_B35_CANONICAL.md: `2230a4a14a6f22c15a68b3354306320f47119c35`
- THCS_G8_CHIX_B36_CANONICAL.md: `684cb92b81b6d8df9f0a65fa05cf94ae48392abd`
- THCS_G8_CHIX_B37_CANONICAL.md: `3fd69a5624c7a992acef6f1bc4b3e06c8ca722de`
- THCS_G8_CHIX_ITEMS.json: `7aabb23d2c1370fb1192d551a969668e2c6197c4`
- THCS_G8_CHIX_PLACEMENTS.json: `53b6844e073159e5ef77b08f727b26bdea035870`
- CĐ17 docs/assets/data/practice/17-thales-dong-dang-micro-v1.json — `01c8326343d050959aca0d98d7042e463c993612`; reuse GEO17MICRO_007–012,014,015.
- CĐ18 docs/assets/data/practice/18-he-thuc-luong-micro-v1.json — `a4a3335b36b51cb6fbe410aab1e72a7fdb1de36b`; reuse GEO18MICRO_001–003.

## Rà soát hình THCS — Issue #1206

- B34–37: bỏ nền trắng cố định, chữ currentColor, nét xanh/xám đủ tương phản; tách nhãn 60° và độ dài cạnh B34; giữ hình học. FNV 2d589e51→b4c08a8d, f0f46425→c8f0038e (B35 và B36), 6f3a25b3→31f06ebe, 12398b31→f3e0aceb, 96f782c8→5bdaa930. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 29 source.blob. Không phải kiểm website tích hợp.
