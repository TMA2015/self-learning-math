# Toán 8 · Chương VIII — Author self-QA / source candidate

- Issue #1191; kế thừa ChVII 7275c96cc203459a9a0ae4233f0047cbbff61cce. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập 2: văn bản PDF https://media.metaisach.com/2025/09/toan-8-tap-2-ket-noi-tri-thuc-voi-cuoc-song-76cf7013.pdf#page=60 (trang in 59–72, nội dung bài 30–32, định nghĩa, công thức, ví dụ, ứng dụng). Screenshot PDF trang 59/63/67 không truy xuất được; tham khảo chỉ mục SBT https://thuvienthayco.com/giai-sgk/sbt-toan-8-ket-noi-tri-thuc; chưa đọc SBT gốc. Ví dụ, bài mới và dữ liệu minh họa tự biên soạn.
- B30 kết quả có thể theo đối tượng quan sát, kết quả thuận lợi; B31 điều kiện đồng khả năng, bốn bước, kiểm tra tỉ số, tìm số lượng ngược; B32 xác suất thực nghiệm, ước lượng và dự báo có điều kiện. Không dạy quy tắc nhân, sơ đồ cây, xác suất nhiều bước/không hoàn lại, biến cố đối như nội dung mới.
- 3 bản thảo, 12 tab, 15 ví dụ, 3 Vận dụng/Đối chiếu, 3 SVG riêng (5 vị trí). 53 phép kiểm cấu trúc, phép đếm, tỉ số, bảng và dữ liệu hình; sửa nhãn 55% bị sai số số thực JS, tăng tương phản chữ trên bi/vòng quay và làm rõ phủ định B30 trước khi khóa.
- 18 INTERACTIVE + 4 Written mới, 7 ID CĐ23 tái sử dụng: 29 ID chính; 9 Core, 16 Practice, 4 Written; 3 First Try và 14 Self-check tham chiếu lại ID; 46 placements. Key mới A/B/C/D: 5/5/3/5.
- 221 phép kiểm lúc tạo câu và placement: điều kiện, phép tính, đáp án, rubric, heading, khóa nguồn, ID, tham chiếu, grade/skill các item tái dùng, đúng một placement chính, cấu hình self-check. Kiểm từng ID tái dùng theo CĐ23 grade 8; không lấy item lớp 6,7,9 hoặc Readiness. Kỹ năng đề xuất trong map G8 (ket-qua-co-the, ket-qua-thuan-loi) chỉ làm metadata học liệu, không kích hoạt taxonomy/runtime.
- Written tự đối chiếu, không giả chấm; First Try là tham chiếu ứng viên theo cấu trúc hiện hữu, không bắt buộc. Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp; là ứng viên học tập dùng lại câu Core/Practice, không phải bộ đề khảo thí độc lập.
- Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS. Không thay chương trước, kho CĐ, UI/runtime/scoring/Mastery/main, không merge/deploy.

## Khóa nguồn
- THCS_G8_CHVIII_B30_CANONICAL.md: `14dafe041eb9af590cea9539dcfcd8c3a096e132`
- THCS_G8_CHVIII_B31_CANONICAL.md: `b27ed61d8bf08029cee00d08c9c5b420e41e4f8d`
- THCS_G8_CHVIII_B32_CANONICAL.md: `893bcc2cb1056843949b30dd056726d4bdc45282`
- THCS_G8_CHVIII_ITEMS.json: `0c8fa93a0528f4b26a19032a567148d226261b24`
- THCS_G8_CHVIII_PLACEMENTS.json: `e9fc32fd146fc717161dde4444189f71f5412006`
- CĐ23 docs/assets/data/practice/23-xac-suat-micro-v1.json — `d1c0d3dfc71418688811ab54e593707cef716162`; reuse PRO23MICRO_010–015,017.
