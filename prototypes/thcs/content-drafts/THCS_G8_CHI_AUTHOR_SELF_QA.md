# Toán 8 · Chương I — Author self-QA / source candidate

- Issue #1184; kế thừa Toán 7 150ea600222d84344fdaf26c7d94e8587c58e0a9. Chỉ AUTHORING; chưa READY V2/RELEASE.
- Căn cứ SGK Toán 8 KNTT tập một, B1–5: trích văn bản NXB GDVN tại https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491608918 (tìm kiếm đọc được mục lục, B1–2, B3–4 các đoạn tóm tắt/quy tắc, B5 điều kiện chia hết), đối chiếu mục lục SGKVN, nguồn bổ trợ https://gioitoan.org/toan-8/kntt/c1-b03. Đã định vị SGK/SBT tập một trong Drive nhưng đọc trả rỗng; mở trực tiếp NXB/PDF công khai và screenshot không thành công. Chưa đọc đủ ảnh trang SGK và SBT. Ví dụ, hình, bài tập tự biên soạn, tự giải. Không nhận đã đọc đủ bản gốc.
- B01 đơn thức, thu gọn, hệ số, phần biến, bậc, đồng dạng/cộng trừ; B02 đa thức, hạng tử, thu gọn, bậc, giá trị; B03 cộng/trừ, đa thức đối, tính chất và triệt tiêu; B04 nhân đơn thức/đa thức, phân phối, khai triển; B05 chia hết cho đơn thức, điều kiện từng biến, thương, kiểm bằng phép nhân, phân biệt số chia khác đa thức 0 và giá trị mẫu khác 0. Không dạy trước hằng đẳng thức hay phân tích nhân tử.

## Tự kiểm

- 5 bản thảo, 20 tab, 21 ví dụ, 5 Vận dụng giấy/Đối chiếu, 2 SVG diện tích; sửa tỉ lệ cạnh cố định B04 trước khóa.
- 30 INTERACTIVE mới, 6 Written mới, 9 ID CĐ04 tái sử dụng: 45 ID chính, 19 Core, 20 Practice, 6 Written; 5 First Try và 25 Self-check tham chiếu ID cũ/mới, không nhân bản nội dung. So 59 stem từ ChVII Toán 7 và kho CĐ04, không trùng stem chuẩn hóa; chưa rà ngữ nghĩa toàn kho.
- 62 phép kiểm số học/hệ số đa thức/điều kiện, 15 kiểm cấu trúc tab/delimiter/Đối chiếu; key/options, rubric, khóa nguồn, placement không orphan, phân bố key A/B/C/D = 7/8/7/8. Phát hiện bộ lọc Core dùng chuỗi -C khớp nhầm CHI trước commit item, sửa bằng hậu tố vai trò chính xác và kiểm mỗi item có đúng một placement chính, không đưa Written vào Core/Tự kiểm tra. Chốt 75 placement. Tự kiểm tra chỉ phản hồi sau nộp toàn lượt, không hint trước nộp.
- Không sửa kho cũ, lớp 6–7, UI/runtime/scoring/Mastery. Chưa browser/MathJax, chưa READY V2, không independent NotebookLM PASS, không merge/deploy.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành; delta #1194. Sửa bản thảo B2; cập nhật 7 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 36 item mới; 45 ID chính, 75 placement. Vai trò: {"SGK_CORE":19,"SGK_PRACTICE":20,"SGK_WRITTEN":6,"SGK_FIRST_TRY":5,"SGK_CHAPTER_READINESS":25}. Không suy PASS độc lập hoặc release.

## Khóa nguồn

- THCS_G8_CHI_B01_CANONICAL.md: `17ff29ef26a24b64dd98cfb1778123fffffd195a`
- THCS_G8_CHI_B02_CANONICAL.md: `0aed07eb7460794ac3e75d38c72cb18dc58305e8`
- THCS_G8_CHI_B03_CANONICAL.md: `147ef94ffc47b74a283c0eb7e695a88f46a0fd45`
- THCS_G8_CHI_B04_CANONICAL.md: `0259c8ba6b613bed258d930bffa79a50bbdde80b`
- THCS_G8_CHI_B05_CANONICAL.md: `dd217630b07ae26c5ce499d84cad008e6f34e216`
- THCS_G8_CHI_ITEMS.json: `f7fa579d76a4428667cdef6e942ad2af64ec85db`
- THCS_G8_CHI_PLACEMENTS.json: `55a8de7cd34964fa703b569cb578589ab0974bf6`
- CĐ04 micro: docs/assets/data/practice/04-bieu-thuc-dai-so-micro-v1.json — `16cb0c2befdbd9a85be7e1239d81e054de6d2039`; reuse ALG04MICRO_001,004–006,008–010,013–014.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1194 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc f60f836665da51d6c9ee9f3d2aa48621039c8699. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: Căn cứ SGK Toán 8 KNTT tập một, B1–5: trích văn bản NXB GDVN tại https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491608918 (tìm kiếm đọc được mục lục, B1–2, B3–4 các đoạn tóm tắt/quy tắc, B5 điều kiện chia hết), đối chiếu mục lục SGKVN, nguồn bổ trợ https://gioitoan.org/toan-8/kntt/c1-b03. Đã định vị SGK/SBT tập một trong Drive nhưng đọc trả rỗng; mở trực tiếp NXB/PDF công khai và screenshot không thành công. Chưa đọc đủ ảnh trang SGK và SBT. Ví dụ, hình, bài tập tự biên soạn, tự giải. Không nhận đã đọc đủ bản gốc. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
OUTCOME_AUDIT: B01 đơn thức, thu gọn, hệ số, phần biến, bậc, đồng dạng/cộng trừ; B02 đa thức, hạng tử, thu gọn, bậc, giá trị; B03 cộng/trừ, đa thức đối, tính chất và triệt tiêu; B04 nhân đơn thức/đa thức, phân phối, khai triển; B05 chia hết cho đơn thức, điều kiện từng biến, thương, kiểm bằng phép nhân, phân biệt số chia khác đa thức 0 và giá trị mẫu khác 0. Không dạy trước hằng đẳng thức hay phân tích nhân tử.
MATH_VERIFICATION: Căn cứ SGK Toán 8 KNTT tập một, B1–5: trích văn bản NXB GDVN tại https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491608918 (tìm kiếm đọc được mục lục, B1–2, B3–4 các đoạn tóm tắt/quy tắc, B5 điều kiện chia hết), đối chiếu mục lục SGKVN, nguồn bổ trợ https://gioitoan.org/toan-8/kntt/c1-b03. Đã định vị SGK/SBT tập một trong Drive nhưng đọc trả rỗng; mở trực tiếp NXB/PDF công khai và screenshot không thành công. Chưa đọc đủ ảnh trang SGK và SBT. Ví dụ, hình, bài tập tự biên soạn, tự giải. Không nhận đã đọc đủ bản gốc. 62 phép kiểm số học/hệ số đa thức/điều kiện, 15 kiểm cấu trúc tab/delimiter/Đối chiếu; key/options, rubric, khóa nguồn, placement không orphan, phân bố key A/B/C/D = 7/8/7/8. Phát hiện bộ lọc Core dùng chuỗi -C khớp nhầm CHI trước commit item, sửa bằng hậu tố vai trò chính xác và kiểm mỗi item có đúng một placement chính, không đưa Written vào Core/Tự kiểm tra. Chốt 75 placement. Tự kiểm tra chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành; delta #1194. Sửa bản thảo B2; cập nhật 7 source lock, không thay đề/đáp án/ID/placement.
PED_VERIFICATION: 5 bản thảo, 20 tab, 21 ví dụ, 5 Vận dụng giấy/Đối chiếu, 2 SVG diện tích; sửa tỉ lệ cạnh cố định B04 trước khóa. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
CANONICAL_Q15: Hiện hành: 36 item mới; 45 ID chính, 75 placement. Vai trò: {"SGK_CORE":19,"SGK_PRACTICE":20,"SGK_WRITTEN":6,"SGK_FIRST_TRY":5,"SGK_CHAPTER_READINESS":25}. Không suy PASS độc lập hoặc release. #1194 kiểm 303 item mới, 120 reuse đúng nguồn, 664 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. First Try là Vận dụng không khóa Core. Giữ giới hạn rà trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1194; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
