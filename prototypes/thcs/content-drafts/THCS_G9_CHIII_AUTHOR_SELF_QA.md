# Toán 9 · Chương III — Author self-QA / source candidate

- Issue #1197; kế thừa ChII c4c1dda8a2cc46619bd2b5f3174f6e0c3878e300. Phạm vi AUTHORING B07–10.
- Đọc ảnh PDF gốc Drive: SGK Toán 9 KNTT tập 1, trang in 44–65, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT tập 1, trang in 30–40, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view . Đối chiếu mục kiến thức, luyện tập chung và cuối chương. Ví dụ, bài tập mới, hình tự biên soạn.
- B07: hai căn và căn số học, MTCT và làm tròn, điều kiện biểu thức/mẫu, bình phương và giá trị tuyệt đối, so sánh, ứng dụng. B08: tích/thương với điều kiện, nhiều thừa số, liên hợp ở luyện tập chung, ứng dụng Pythagore. B09: thừa số ra/vào căn (kể cả dấu âm), khử mẫu dưới căn, trục căn đơn/liên hợp và ngoại lệ liên hợp bằng 0, căn đồng dạng, rút gọn giữ miền xác định, nhận dạng bình phương dưới căn. B10: căn bậc ba duy nhất trên tập số thực, MTCT, hai hằng đẳng thức, biểu thức và ứng dụng; so sánh và tìm x tham khảo SBT.
- 4 bản thảo, 16 tab, 24 ví dụ, 4 Vận dụng/Đối chiếu, 2 SVG. Tự giải; 61 phép kiểm công thức, phép tính, cấu trúc. Hình vuông 36 m² cạnh 6 m và lập phương 64 dm³ cạnh 4 dm đúng kích thước/đơn vị.
- 32 item mới (26 INTERACTIVE, 6 Written), 14 ID CĐ11 tái dùng đúng grade 9 và skill; 46 ID chính (20 Core,20 Practice,6 Written), 4 First Try, 25 Self-check, 75 placements. Key mới A/B/C/D 7/7/6/6. Không nhân bản kho CĐ; skill can-bac-ba theo CĐ11 và map G9 proposed, chỉ dùng metadata ứng viên.
- 32 phép kiểm đáp án, 206 kiểm dữ liệu khi tạo, 137 kiểm đọc lại source/heading/key/rubric/placement/grade/skill. Loại đề căn lồng sai hệ số ngay trước khi lưu, thay bằng 14−4√10=(√10−2)². Written chấp nhận lời giải tương đương, không giả chấm; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHIII_B07_CANONICAL.md: `571dc322c47198bff047ec3f88c64b47340b359c`
- THCS_G9_CHIII_B08_CANONICAL.md: `39fddce9df60dc24385cc278bb96104e5be72838`
- THCS_G9_CHIII_B09_CANONICAL.md: `f6f42a0f5e7183c8a0fa194e2bb36f07cfff9748`
- THCS_G9_CHIII_B10_CANONICAL.md: `5bf44e7769e77ee6a3b7e2c6ff8bf749af67d222`
- THCS_G9_CHIII_ITEMS.json: `a2453bd17f978469f36fb18c79857d1ae54af632`
- THCS_G9_CHIII_PLACEMENTS.json: `4548704aab019740244f673dff300903c0c9fe49`
- CĐ11 docs/assets/data/practice/11-can-thuc-micro-v1.json: `501a29aff48374ab399f345a3adba40b302d0f39`; RAD11MICRO_001–005,007–010,012–016.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B07: căn bậc hai số học tại 0.
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.

## Rà soát hình THCS — Issue #1206

- B10: dời hai nhãn 4 dm khỏi cạnh khối, FNV 2190e1f2→e1055d47. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 8 source.blob. Không phải kiểm website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1205 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 33883218e7cf6cbb444d2ac0a58912043a66845f. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích; không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự kiểm đã ghi của tác giả, không phải NotebookLM.
S1_RECEIPT: Đọc ảnh PDF gốc Drive: SGK Toán 9 KNTT tập 1, trang in 44–65, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT tập 1, trang in 30–40, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view . Đối chiếu mục kiến thức, luyện tập chung và cuối chương. Ví dụ, bài tập mới, hình tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
OUTCOME_AUDIT: B07: hai căn và căn số học, MTCT và làm tròn, điều kiện biểu thức/mẫu, bình phương và giá trị tuyệt đối, so sánh, ứng dụng. B08: tích/thương với điều kiện, nhiều thừa số, liên hợp ở luyện tập chung, ứng dụng Pythagore. B09: thừa số ra/vào căn (kể cả dấu âm), khử mẫu dưới căn, trục căn đơn/liên hợp và ngoại lệ liên hợp bằng 0, căn đồng dạng, rút gọn giữ miền xác định, nhận dạng bình phương dưới căn. B10: căn bậc ba duy nhất trên tập số thực, MTCT, hai hằng đẳng thức, biểu thức và ứng dụng; so sánh và tìm x tham khảo SBT.
MATH_VERIFICATION: 4 bản thảo, 16 tab, 24 ví dụ, 4 Vận dụng/Đối chiếu, 2 SVG. Tự giải; 61 phép kiểm công thức, phép tính, cấu trúc. Hình vuông 36 m² cạnh 6 m và lập phương 64 dm³ cạnh 4 dm đúng kích thước/đơn vị. 32 phép kiểm đáp án, 206 kiểm dữ liệu khi tạo, 137 kiểm đọc lại source/heading/key/rubric/placement/grade/skill. Loại đề căn lồng sai hệ số ngay trước khi lưu, thay bằng 14−4√10=(√10−2)². Written chấp nhận lời giải tương đương, không giả chấm; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi. Delta #1205: - B07: căn bậc hai số học tại 0.
PED_VERIFICATION: 4 bản thảo, 16 tab, 24 ví dụ, 4 Vận dụng/Đối chiếu, 2 SVG. Tự giải; 61 phép kiểm công thức, phép tính, cấu trúc. Hình vuông 36 m² cạnh 6 m và lập phương 64 dm³ cạnh 4 dm đúng kích thước/đơn vị. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
CANONICAL_Q15: 32 item mới (26 INTERACTIVE, 6 Written), 14 ID CĐ11 tái dùng đúng grade 9 và skill; 46 ID chính (20 Core,20 Practice,6 Written), 4 First Try, 25 Self-check, 75 placements. Key mới A/B/C/D 7/7/6/6. Không nhân bản kho CĐ; skill can-bac-ba theo CĐ11 và map G9 proposed, chỉ dùng metadata ứng viên. #1205 kiểm 307 item mới, 105 reuse, 662 placements toàn lớp; giữ source lock con, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: Self-check công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; Written tự đối chiếu rubric, không cấp Readiness chính thức. First Try là Vận dụng không khóa Core; giữ phạm vi kiểm trùng stem trong lô.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — receipt tác giả ghi không có blocker AUTHORING và #1205 đã chốt delta; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
