# Toán 8 · Chương IV — Author self-QA / source candidate

- Issue #1187; kế thừa ChIII 843b2304567b6ca2368656d17353be9c430406a5. Chỉ AUTHORING; chưa READY V2/RELEASE.
- SGK KNTT tập 1: đọc văn bản B15–17 trong PDF https://tailieuhoctap.tusach.vn/sach-giao-khoa-toan-8-ket-noi-tri-thuc-tap-1.pdf#page=78 (dòng 2950–3321 và phần liên quan), đối chiếu trích NXB https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491608918, mục lục SGKVN và trích SGV. Screenshot trang PDF 78,81,84,86 lỗi; chưa đọc đầy đủ ảnh SGK và SBT gốc. Lời giảng, hình và bài mới tự biên soạn.
- B15 tỉ số cùng đơn vị, đoạn thẳng tỉ lệ, Thalès thuận/đảo, đo gián tiếp, phối hợp hình bình hành; B16 định nghĩa, tính chất, chứng minh qua Thalès đảo/hình bình hành, chú ý nhận biết trung điểm qua song song; B17 phân giác trong, chứng minh bằng Thalès và tam giác cân, chú ý đảo, tính độ dài, phối hợp Thalès. Không đưa tam giác đồng dạng hoặc phân giác ngoài vào chương.

## Tự kiểm
- 3 bản thảo, 12 tab, 14 ví dụ, 3 Vận dụng giấy/Đối chiếu, 5 SVG riêng ở 8 vị trí. Kiểm 10 quan hệ tọa độ hình và 9 kiểm cấu trúc; điều chỉnh vùng sông để các điểm đo ở phía bờ an toàn, B ở bờ đối diện. Ví dụ phối hợp chuyển sang bài tự biên soạn, không dùng nguyên đề SGK.
- 21 INTERACTIVE mới + 6 Written mới, 4 ID CĐ17 dùng lại: 31 ID chính, 10 Core, 15 Practice, 6 Written; 3 First Try và 21 Self-check tham chiếu lại ID; 55 placements. Phân bố key A/B/C/D 5/5/5/6; kiểm đáp án, rubric, đúng một placement chính mỗi item mới, không trùng ID/placement.
- 69 đối chiếu số học/điều kiện tam giác, tỉ số, độ dài cho kiến thức và bài tập. Chứng minh bằng định lí phù hợp, không suy từ hình. Phân giác đảo đòi điểm trong cạnh; kiểm cùng đơn vị, đúng đoạn tương ứng, không lấy phần/cả cạnh lẫn nhau. Tự kiểm tra phản hồi sau nộp toàn lượt, không hint trước nộp. Written tự đối chiếu, không giả chấm.
- CĐ17 GEO17MICRO_002/_003 không tái sử dụng do điều kiện vị trí/giả thiết đề chưa đủ rõ; _007–015 không đưa vào chương này. Không sửa kho cũ, chương trước, UI/runtime/scoring/Mastery. Chưa rà trùng ngữ nghĩa toàn kho, chưa browser/MathJax/READY V2, không independent NotebookLM PASS, không merge/deploy.

## Rà soát cuối lớp (#1194)

- Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. B15 thêm hình cho ví dụ 3.5, kiểm tra vị trí các điểm và các cặp đường song song. Cập nhật 10 source lock, không thay đề/đáp án/ID/placement.
- Hiện hành: 27 item mới; 31 ID chính, 55 placement. Vai trò: {"SGK_CORE":10,"SGK_PRACTICE":15,"SGK_WRITTEN":6,"SGK_FIRST_TRY":3,"SGK_CHAPTER_READINESS":21}. Không suy PASS độc lập hoặc release.

## Khóa nguồn
- THCS_G8_CHIV_B15_CANONICAL.md: `78e3d9e8e0c27f213d0986eb56c193801bc6690e`
- THCS_G8_CHIV_B16_CANONICAL.md: `6e7bd6d535b3bbc56edefb200b5fc503fb7b0abf`
- THCS_G8_CHIV_B17_CANONICAL.md: `9ce8e4b2deaef4e769b84b60e0c558b8bf1dc322`
- THCS_G8_CHIV_ITEMS.json: `d90fcd193b0999e25275396f9b8198ffa41940fc`
- THCS_G8_CHIV_PLACEMENTS.json: `755a47f79a05f5945156b15ef2ad26ed06f05331`
- CĐ17 docs/assets/data/practice/17-thales-dong-dang-micro-v1.json — `01c8326343d050959aca0d98d7042e463c993612`; reuse GEO17MICRO_001,004–006.

## Rà soát hình THCS — Issue #1206

- B15: dời nhãn E khỏi cạnh tam giác, FNV e7d1fbd8→55ab200b. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 10 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1194 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 6733a39423ebe09132d28672d180c2cf42ae4231. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập 1: đọc văn bản B15–17 trong PDF https://tailieuhoctap.tusach.vn/sach-giao-khoa-toan-8-ket-noi-tri-thuc-tap-1.pdf#page=78 (dòng 2950–3321 và phần liên quan), đối chiếu trích NXB https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491608918, mục lục SGKVN và trích SGV. Screenshot trang PDF 78,81,84,86 lỗi; chưa đọc đầy đủ ảnh SGK và SBT gốc. Lời giảng, hình và bài mới tự biên soạn. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
OUTCOME_AUDIT: B15 tỉ số cùng đơn vị, đoạn thẳng tỉ lệ, Thalès thuận/đảo, đo gián tiếp, phối hợp hình bình hành; B16 định nghĩa, tính chất, chứng minh qua Thalès đảo/hình bình hành, chú ý nhận biết trung điểm qua song song; B17 phân giác trong, chứng minh bằng Thalès và tam giác cân, chú ý đảo, tính độ dài, phối hợp Thalès. Không đưa tam giác đồng dạng hoặc phân giác ngoài vào chương.
MATH_VERIFICATION: 3 bản thảo, 12 tab, 14 ví dụ, 3 Vận dụng giấy/Đối chiếu, 5 SVG riêng ở 8 vị trí. Kiểm 10 quan hệ tọa độ hình và 9 kiểm cấu trúc; điều chỉnh vùng sông để các điểm đo ở phía bờ an toàn, B ở bờ đối diện. Ví dụ phối hợp chuyển sang bài tự biên soạn, không dùng nguyên đề SGK. 69 đối chiếu số học/điều kiện tam giác, tỉ số, độ dài cho kiến thức và bài tập. Chứng minh bằng định lí phù hợp, không suy từ hình. Phân giác đảo đòi điểm trong cạnh; kiểm cùng đơn vị, đúng đoạn tương ứng, không lấy phần/cả cạnh lẫn nhau. Tự kiểm tra phản hồi sau nộp toàn lượt, không hint trước nộp. Written tự đối chiếu, không giả chấm. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. B15 thêm hình cho ví dụ 3.5, kiểm tra vị trí các điểm và các cặp đường song song. Cập nhật 10 source lock, không thay đề/đáp án/ID/placement.
PED_VERIFICATION: 3 bản thảo, 12 tab, 14 ví dụ, 3 Vận dụng giấy/Đối chiếu, 5 SVG riêng ở 8 vị trí. Kiểm 10 quan hệ tọa độ hình và 9 kiểm cấu trúc; điều chỉnh vùng sông để các điểm đo ở phía bờ an toàn, B ở bờ đối diện. Ví dụ phối hợp chuyển sang bài tự biên soạn, không dùng nguyên đề SGK. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
CANONICAL_Q15: Hiện hành: 27 item mới; 31 ID chính, 55 placement. Vai trò: {"SGK_CORE":10,"SGK_PRACTICE":15,"SGK_WRITTEN":6,"SGK_FIRST_TRY":3,"SGK_CHAPTER_READINESS":21}. Không suy PASS độc lập hoặc release. #1194 kiểm 303 item mới, 120 reuse đúng nguồn, 664 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. First Try là Vận dụng không khóa Core. Giữ giới hạn rà trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1194; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
