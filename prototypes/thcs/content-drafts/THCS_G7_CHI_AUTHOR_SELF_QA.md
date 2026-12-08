# Toán 7 · Chương I — Author self-QA / source candidate

- Issue #1173; 2026-12-06; AUTHORING, chưa READY V2, chưa RELEASE.
- Kế thừa Toán 6 tại 1b2ffaf13bd4f85d8a478b43b77c7ea07c9a7fe5. Không sửa nguồn lớp 6, main, runtime, ID cũ, điểm, Mastery.
- SGK KNTT tập một: đọc ảnh trang in 5–16; trang 17–25 không mở được ảnh; đối chiếu văn bản SGK cùng nội dung tại medialib.qlgd.edu.vn và kiểm chứng quy tắc bằng toán học. SBT chưa đọc. Không tuyên bố bao phủ từng bài tập SGK/SBT hoặc đã nghiệm thu hiển thị.

## Phạm vi

B01: định nghĩa Q, biểu diễn phân số, số đối, trục số, thứ tự; B02: bốn phép tính, tính chất, dấu ngoặc, số chia khác 0; B03: số mũ tự nhiên, mũ 0 với cơ số khác 0, nhân/chia cùng cơ số, lũy thừa của lũy thừa, tích và thương, điều kiện; B04: thứ tự phép tính, đẳng thức, chuyển vế và thử lại. 4 bản thảo × 4 tab; 19 ví dụ có lời giải, 4 Vận dụng trên giấy; hình trục số B01, bảng B03/B04.

## Tự kiểm nội dung và bài tập

- Đã đọc lại phép tính, dấu, điều kiện mẫu/số chia, mũ 0 và cơ số; bỏ ký hiệu giá trị tuyệt đối chưa học; thay ví dụ B02 tránh trùng câu NUM02MICRO_053.
- 20 INTERACTIVE mới và 4 WRITTEN mới; dùng lại 8 câu CĐ02 (053–056, 061–064) qua tham chiếu canonical, không sao chép. Đã đối chiếu kho micro CĐ02; chưa rà toàn bộ kho khác để khẳng định không trùng toàn cục.
- 16 Core, 12 Practice, 4 Written; 4 First Try và 17 Tự kiểm tra dùng lại ID, không tính thêm item; Tự kiểm tra nộp toàn lượt rồi mới mở kết quả, không gợi ý trước nộp. Đây là placement candidate, không thay runtime hay cấp quyền triển khai. WRITTEN tự đối chiếu rubric, không chấm tự động.
- Tự giải đáp án, kiểm lựa chọn sai và rubric, 31 phép đối chiếu số/quan hệ bằng JS; kiểm ID duy nhất, tham chiếu, vị trí, tổng rubric, key có trong options, cân bằng delimiter và 4 tab ở nguồn kiến thức. Không có phản biện độc lập NotebookLM; không suy diễn PASS của bên khác. Chưa kiểm browser, MathJax thực tế hoặc tương thích runtime/READY V2.

## Khóa nguồn Git blob

- THCS_G7_CHI_B01_CANONICAL.md: `81d7bdb1ca0dd07f87bb3113efac35d9b3364e78`
- THCS_G7_CHI_B02_CANONICAL.md: `92acdf9e7651143ad956bfc58c333fbb723e1961`
- THCS_G7_CHI_B03_CANONICAL.md: `148b384c2fa7e14f2c86d050d8b29fc6754c3aab`
- THCS_G7_CHI_B04_CANONICAL.md: `4e92ae4355713223afe8aa2fa6729aa47cc702ab`
- THCS_G7_CHI_ITEMS.json: `085b641eba463723224d2af9ca1e7874fd986107`
- THCS_G7_CHI_PLACEMENTS.json: `379f9dbf8602cdc818dc6920414bfb887394c2e0`
- docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json: `4e1776cf56fc9e8e56b40ce5b4d411f96b2e9685`
