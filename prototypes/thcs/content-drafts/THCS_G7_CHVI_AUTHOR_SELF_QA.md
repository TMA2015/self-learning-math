# Toán 7 · Chương VI — Author self-QA / source candidate

- Issue #1178; kế thừa ChV c7dc841ef56f4010c1fd567e962c3df9b7c662d7. Chỉ AUTHORING; chưa READY V2/RELEASE.
- SGK KNTT tập hai: https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf . Đối chiếu văn bản trích trang in 4–21, B20–23 và dạng luyện tập/cuối chương; screenshot PDF các trang 5,8,11,15 lỗi truy cập. Chưa đọc SBT gốc, không tuyên bố kiểm đầy đủ ảnh từng trang.
- B20: tỉ số, tích chéo, bốn dạng, tìm thành phần và điều kiện mẫu. B21: dãy tỉ số, tổng/hiệu, mẫu khác 0, chia theo tỉ lệ. B22: hệ số thuận khác 0, đổi chiều, bảng, tổng/hiệu, kết hợp quan hệ. B23: hệ số nghịch, tích khác 0, tỉ số đảo, chia nghịch bằng nghịch đảo/BCNN, kết hợp thuận-nghịch. Tình huống và số liệu tự biên soạn.

## Tự kiểm

- 4 bản thảo, 16 tab, 18 ví dụ, 4 Vận dụng giấy/Đối chiếu, 4 SVG. Hình khung 4:6 và 6:9 cùng tỉ lệ, tích chéo 24, thanh 9 phần mỗi phần 10, công việc 3×8=6×4=24. B22 dùng bảng giá trị phù hợp thay hình trang trí. Chưa render.
- 22 INTERACTIVE mới, 5 Written mới, 16 ID CĐ03 dùng lại: 43 ID chính, 16 Core, 22 Practice, 5 Written; 4 First Try và 23 Self-check tham chiếu ID. Không đổi kho cũ hoặc tạo bản sao cho các placement.
- Tự giải, kiểm options/key, rubric, ID/placement, 62 phép tính bằng JS. Giữ mẫu khác 0, điều kiện hệ số, chiều tỉ số, đơn vị, số lượng nguyên dương và giả thiết năng suất/đơn giá. Written tự đối chiếu, chấp nhận cách giải tương đương; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp.
- Chưa rà trùng toàn kho, chưa browser/MathJax, chưa READY V2, không independent NotebookLM PASS. Không sửa runtime/scoring/Mastery, không merge/deploy.

## Khóa nguồn

- THCS_G7_CHVI_B20_CANONICAL.md: `8b8838ea2212d7eb87189c315acc8eaad9fe884e`
- THCS_G7_CHVI_B21_CANONICAL.md: `f25ad74c01c2b1f3396f867e87720564e7ce04bd`
- THCS_G7_CHVI_B22_CANONICAL.md: `0e0a3f68535485aecabb1d70a0e34dbf9920b207`
- THCS_G7_CHVI_B23_CANONICAL.md: `99bd8a77236f3721f3f6bdaa0ef093b2724b362a`
- THCS_G7_CHVI_ITEMS.json: `99e68903f9d516be1cd0cacec9a0f6d401187456`
- THCS_G7_CHVI_PLACEMENTS.json: `daa3d6a77cb8bcf4ad98c635070616a9e1cbb850`
- CĐ03 micro: docs/assets/data/practice/03-ti-le-ti-le-thuc-micro-v1.json — `303dc424e94db8de6271aaef279d8f8d07fa088a`; reuse RAT03MICRO_004–019.

## Rà soát cuối lớp 7 — #1183 (07/12/2026)
B22-W01 nêu rõ giả thiết lưu lượng như nhau và nước không tràn/thoát; kết quả giữ nguyên. Item THCS-G7-CHVI-B22-W01 nâng 1.0.1; giữ ID, đáp án, rubric và placement.

## Rà soát hình THCS — Issue #1206

- B20: hai đường nét đứt chỉ tích chéo đè dấu bằng; chia mỗi đường tại khoảng giữa x146–174, giữ phương nối chéo, phân số và đẳng thức. Render Chromium trước/sau trên nền sáng/tối, vùng 350px trong viewport 390, FNV 29a2b2c7→6477647d. B20 hình khung ảnh, B21, B23 giữ nguyên sau kiểm trực quan; không đổi toán, nội dung, ID/version/placement/đáp án. Cập nhật 6 source.blob B20. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 13aaa88066b69f1a04cb27430b761814bfb10436. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập hai: https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf . Đối chiếu văn bản trích trang in 4–21, B20–23 và dạng luyện tập/cuối chương; screenshot PDF các trang 5,8,11,15 lỗi truy cập. Chưa đọc SBT gốc, không tuyên bố kiểm đầy đủ ảnh từng trang. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B20: tỉ số, tích chéo, bốn dạng, tìm thành phần và điều kiện mẫu. B21: dãy tỉ số, tổng/hiệu, mẫu khác 0, chia theo tỉ lệ. B22: hệ số thuận khác 0, đổi chiều, bảng, tổng/hiệu, kết hợp quan hệ. B23: hệ số nghịch, tích khác 0, tỉ số đảo, chia nghịch bằng nghịch đảo/BCNN, kết hợp thuận-nghịch. Tình huống và số liệu tự biên soạn.
MATH_VERIFICATION: Tự giải, kiểm options/key, rubric, ID/placement, 62 phép tính bằng JS. Giữ mẫu khác 0, điều kiện hệ số, chiều tỉ số, đơn vị, số lượng nguyên dương và giả thiết năng suất/đơn giá. Written tự đối chiếu, chấp nhận cách giải tương đương; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Delta #1183: B22-W01 nêu rõ giả thiết lưu lượng như nhau và nước không tràn/thoát; kết quả giữ nguyên. Item THCS-G7-CHVI-B22-W01 nâng 1.0.1; giữ ID, đáp án, rubric và placement.
PED_VERIFICATION: 4 bản thảo, 16 tab, 18 ví dụ, 4 Vận dụng giấy/Đối chiếu, 4 SVG. Hình khung 4:6 và 6:9 cùng tỉ lệ, tích chéo 24, thanh 9 phần mỗi phần 10, công việc 3×8=6×4=24. B22 dùng bảng giá trị phù hợp thay hình trang trí. Chưa render. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 22 INTERACTIVE mới, 5 Written mới, 16 ID CĐ03 dùng lại: 43 ID chính, 16 Core, 22 Practice, 5 Written; 4 First Try và 23 Self-check tham chiếu ID. Không đổi kho cũ hoặc tạo bản sao cho các placement. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
