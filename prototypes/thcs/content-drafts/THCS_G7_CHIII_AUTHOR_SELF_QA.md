# Toán 7 · Chương III — Author self-QA / source candidate

- Issue #1175, 06/12/2026. Kế thừa ChII 59cd458dcfb4559ca21acf6f166a142b17a6694d. Chỉ AUTHORING; chưa READY V2/RELEASE.
- SGK KNTT Toán 7 tập một: https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-1-Ket-noi.pdf ; đọc trích văn bản trang 40–59, gồm B8–11, Luyện tập chung và phần cuối chương. Screenshot không truy cập được; không tuyên bố đã kiểm hình gốc, SBT gốc chưa đọc. Hình/ví dụ/lời giảng tự biên soạn, kiểm bằng định nghĩa và lập luận toán.
- B8 kề/bù/kề bù, tia nằm giữa, đối đỉnh, vuông góc, phân giác và dựng bằng thước; B9 các cặp góc, quan hệ góc, dấu hiệu song song, cùng vuông góc, vẽ êke; B10 tiên đề Euclid, tính chất và các hệ quả; B11 định lí, GT/KL, chứng minh tính chất đồng vị không vòng tròn, phản ví dụ. Bài tổng hợp phân giác kề bù và quan hệ năm đường.

## Kết quả tự kiểm

- 4 bài, 16 tab, 16 ví dụ, 4 Vận dụng giấy có Đối chiếu, 6 SVG khác nhau tại 12 vị trí. Kiểm cặp tia đối, vị trí trong/ngoài và phía cát tuyến; xác minh giao điểm A(184,48), B(106,126), M(130,42), hai tia phân giác 30°/60° bằng tính toán. Cùng hệ đánh số trong B9–11; không dựa hình để kết luận song song. Chưa nghiệm thu hiển thị thực tế.
- 18 câu tương tác và 5 Written mới; 13 ID CĐ13 dùng lại nguyên nguồn. 36 ID chính: 16 Core, 15 Luyện tập, 5 Written. 4 First Try, 18 Self-check tham chiếu ID có sẵn trong lô; không nhân bản kho.
- Đã tự kiểm căn cứ suy luận, key, rubric, ID/placement; 31 phép tính và 6 kiểm tra tọa độ/góc JS. Written chỉ tự đối chiếu, chấp nhận cách giải đúng tương đương. SELF_CHECK phản hồi sau nộp toàn lượt, không hint trước nộp. Không thay runtime/scoring/Mastery. Chưa rà trùng toàn kho.
- Không independent NotebookLM PASS; chưa tích hợp, READY V2, browser/MathJax thực tế, chưa merge/deploy.

## Khóa nguồn

- THCS_G7_CHIII_B08_CANONICAL.md: `35da871f8d2f2b9aac3d278c56ecdcbf0dba7387`
- THCS_G7_CHIII_B09_CANONICAL.md: `72a13cc8be8bb6f45fc8b6e028490364f2cd9400`
- THCS_G7_CHIII_B10_CANONICAL.md: `9fc7ae7138f6a69dcc39e0ff19a95d5839dd8ea4`
- THCS_G7_CHIII_B11_CANONICAL.md: `4953d015b32509c24a5b86a0d6aea62a979872f0`
- THCS_G7_CHIII_ITEMS.json: `e7327793734882072e1bb6196a16dee019bf4160`
- THCS_G7_CHIII_PLACEMENTS.json: `85e0dedfce79ce59c161dbd936362f70538613f2`
- CĐ13 micro: docs/assets/data/practice/13-goc-va-duong-thang-micro-v1.json — `f72d903efc35768cdabdfc65b65fa45129e5d515`; dùng lại GEO13MICRO_005–015, 022, 023.


## Rà soát cuối lớp 7 — #1183 (07/12/2026)
B08 chuẩn hóa tên bài; B09/B10 dùng lại SVG tại ví dụ 3.1 để đọc độc lập; B09 chỉ rõ góc trong còn lại kề bù; B11 sửa tên ví dụ phản bác bằng phản ví dụ. Giữ nguyên ID, đáp án, rubric và placement. Cập nhật khóa nguồn item; item đổi nội dung: THCS-G7-CHIII-B09-P02.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 8059c10b52e017f40674ac82ae07c95d7a848041. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: SGK KNTT Toán 7 tập một: https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-1-Ket-noi.pdf ; đọc trích văn bản trang 40–59, gồm B8–11, Luyện tập chung và phần cuối chương. Screenshot không truy cập được; không tuyên bố đã kiểm hình gốc, SBT gốc chưa đọc. Hình/ví dụ/lời giảng tự biên soạn, kiểm bằng định nghĩa và lập luận toán. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B8 kề/bù/kề bù, tia nằm giữa, đối đỉnh, vuông góc, phân giác và dựng bằng thước; B9 các cặp góc, quan hệ góc, dấu hiệu song song, cùng vuông góc, vẽ êke; B10 tiên đề Euclid, tính chất và các hệ quả; B11 định lí, GT/KL, chứng minh tính chất đồng vị không vòng tròn, phản ví dụ. Bài tổng hợp phân giác kề bù và quan hệ năm đường.
MATH_VERIFICATION: Đã tự kiểm căn cứ suy luận, key, rubric, ID/placement; 31 phép tính và 6 kiểm tra tọa độ/góc JS. Written chỉ tự đối chiếu, chấp nhận cách giải đúng tương đương. SELF_CHECK phản hồi sau nộp toàn lượt, không hint trước nộp. Không thay runtime/scoring/Mastery. Chưa rà trùng toàn kho. Delta #1183: B08 chuẩn hóa tên bài; B09/B10 dùng lại SVG tại ví dụ 3.1 để đọc độc lập; B09 chỉ rõ góc trong còn lại kề bù; B11 sửa tên ví dụ phản bác bằng phản ví dụ. Giữ nguyên ID, đáp án, rubric và placement. Cập nhật khóa nguồn item; item đổi nội dung: THCS-G7-CHIII-B09-P02.
PED_VERIFICATION: 4 bài, 16 tab, 16 ví dụ, 4 Vận dụng giấy có Đối chiếu, 6 SVG khác nhau tại 12 vị trí. Kiểm cặp tia đối, vị trí trong/ngoài và phía cát tuyến; xác minh giao điểm A(184,48), B(106,126), M(130,42), hai tia phân giác 30°/60° bằng tính toán. Cùng hệ đánh số trong B9–11; không dựa hình để kết luận song song. Chưa nghiệm thu hiển thị thực tế. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 18 câu tương tác và 5 Written mới; 13 ID CĐ13 dùng lại nguyên nguồn. 36 ID chính: 16 Core, 15 Luyện tập, 5 Written. 4 First Try, 18 Self-check tham chiếu ID có sẵn trong lô; không nhân bản kho. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
