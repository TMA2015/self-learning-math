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

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 2f65876507b1e77ad9833dcdbfb38539948c892a. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập một: đọc ảnh trang in 5–16; trang 17–25 không mở được ảnh; đối chiếu văn bản SGK cùng nội dung tại medialib.qlgd.edu.vn và kiểm chứng quy tắc bằng toán học. SBT chưa đọc. Không tuyên bố bao phủ từng bài tập SGK/SBT hoặc đã nghiệm thu hiển thị. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B01: định nghĩa Q, biểu diễn phân số, số đối, trục số, thứ tự; B02: bốn phép tính, tính chất, dấu ngoặc, số chia khác 0; B03: số mũ tự nhiên, mũ 0 với cơ số khác 0, nhân/chia cùng cơ số, lũy thừa của lũy thừa, tích và thương, điều kiện; B04: thứ tự phép tính, đẳng thức, chuyển vế và thử lại. 4 bản thảo × 4 tab; 19 ví dụ có lời giải, 4 Vận dụng trên giấy; hình trục số B01, bảng B03/B04.
MATH_VERIFICATION: Đã đọc lại phép tính, dấu, điều kiện mẫu/số chia, mũ 0 và cơ số; bỏ ký hiệu giá trị tuyệt đối chưa học; thay ví dụ B02 tránh trùng câu NUM02MICRO_053. 16 Core, 12 Practice, 4 Written; 4 First Try và 17 Tự kiểm tra dùng lại ID, không tính thêm item; Tự kiểm tra nộp toàn lượt rồi mới mở kết quả, không gợi ý trước nộp. Đây là placement candidate, không thay runtime hay cấp quyền triển khai. WRITTEN tự đối chiếu rubric, không chấm tự động. Tự giải đáp án, kiểm lựa chọn sai và rubric, 31 phép đối chiếu số/quan hệ bằng JS; kiểm ID duy nhất, tham chiếu, vị trí, tổng rubric, key có trong options, cân bằng delimiter và 4 tab ở nguồn kiến thức. Không có phản biện độc lập NotebookLM; không suy diễn PASS của bên khác. Chưa kiểm browser, MathJax thực tế hoặc tương thích runtime/READY V2. Giữ chứng cứ bản không đổi theo #1183.
PED_VERIFICATION: B01: định nghĩa Q, biểu diễn phân số, số đối, trục số, thứ tự; B02: bốn phép tính, tính chất, dấu ngoặc, số chia khác 0; B03: số mũ tự nhiên, mũ 0 với cơ số khác 0, nhân/chia cùng cơ số, lũy thừa của lũy thừa, tích và thương, điều kiện; B04: thứ tự phép tính, đẳng thức, chuyển vế và thử lại. 4 bản thảo × 4 tab; 19 ví dụ có lời giải, 4 Vận dụng trên giấy; hình trục số B01, bảng B03/B04. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 20 INTERACTIVE mới và 4 WRITTEN mới; dùng lại 8 câu CĐ02 (053–056, 061–064) qua tham chiếu canonical, không sao chép. Đã đối chiếu kho micro CĐ02; chưa rà toàn bộ kho khác để khẳng định không trùng toàn cục. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
