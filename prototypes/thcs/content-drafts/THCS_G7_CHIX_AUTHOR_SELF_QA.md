# Toán 7 · Chương IX — Author self-QA / source candidate

- Issue #1181; kế thừa ChVIII 333ce30e5c0349a0f4eab63b53966fecdb67cc8c. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập hai: B31–35, trang in 59–81, luyện tập 70–71, 82–83, cuối chương 84. Đọc văn bản B34 trang 72–75 tại https://sgkvn.com/lop-7-10/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-ix-quan-he-giua-cac-yeu-to-trong-mot-tam-giac-2709/bai-34-su-dong-quy-cua-ba-duong-trung-tuyen-ba-duong-phan-giac-trong-mot-tam-giac-9545.html ; B31–33,35 đối chiếu trích SGKVN, trích PDF https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf#page=60, #page=67, #page=72, #page=78 và nguồn hỗ trợ math360skill.vn, thuvienthayco.com, luyen.org. PDF trực tiếp và screenshot lỗi; SBT chỉ đọc trích B32,34 từ medialib.qlgd.edu.vn. Không tuyên bố đọc đủ từng trang.
- B31 hai chiều góc–cạnh, chứng minh; B32 đường vuông góc/đường xiên, khoảng cách, phân giác cách đều (liên hệ luyện tập chung); B33 tổng/hiệu, kiểm tồn tại, tối ưu, chứng minh; B34 trung tuyến, trọng tâm 2:1, phân giác cách đều cạnh; B35 trung trực cách đều đỉnh, trực tâm, vị trí tâm, cân/đều. Định lí đồng quy trung tuyến và đường cao dùng theo SGK, không suy từ hình. Tên tâm nội/ngoại tiếp chỉ bổ trợ.

## Tự kiểm

- 5 bản thảo, 20 tab, 23 ví dụ, 5 Vận dụng/Đối chiếu, 8 SVG. Kiểm 26 quan hệ tọa độ nội bộ: trung điểm, tỉ số trọng tâm, khoảng cách vuông góc, cách đều đỉnh, đồng quy đường cao và hình tam giác tù. Sửa escape ký hiệu bất đẳng thức trong hình B33 trước khóa nguồn. Chưa render.
- 33 INTERACTIVE mới, 7 Written mới, 14 ID CĐ14/15 dùng lại: 54 ID chính, 20 Core, 27 Practice, 7 Written; 5 First Try, 32 Self-check tham chiếu ID. Không đổi kho cũ, không sao chép cho placement.
- Tự giải, kiểm 37 phép đối chiếu số, điều kiện cạnh, góc, tỉ số, key/options, rubric, ID/placement. Làm rõ đề hai cạnh 4 cm và 9 cm để không nhầm dấu phẩy thập phân. Kiểm giả thiết không suy biến, bất đẳng thức nghiêm, H khác C khi viết đường thẳng CH, chân đường cao ngoài cạnh, phân biệt bốn điểm đồng quy. Written tự đối chiếu, không giả chấm; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Chưa rà trùng toàn kho, chưa browser/MathJax, chưa READY V2, không independent NotebookLM PASS. Không sửa runtime/scoring/Mastery, không merge/deploy.

## Khóa nguồn

- THCS_G7_CHIX_B31_CANONICAL.md: `85852a4ff3db3918cd4e6595eb0104579a1f61d5`
- THCS_G7_CHIX_B32_CANONICAL.md: `f37f7498bdb2e80ae0e352c0c8adb9925e6487f8`
- THCS_G7_CHIX_B33_CANONICAL.md: `5fa07370e39a3d67b47d33ff00c38b9d0d02bbd8`
- THCS_G7_CHIX_B34_CANONICAL.md: `d587427b57320a42c478b49c3589a7cc201ee539`
- THCS_G7_CHIX_B35_CANONICAL.md: `d5199a6df2523c5f3abb6619609f243ebf00d072`
- THCS_G7_CHIX_ITEMS.json: `0d1cd0ab424b80697d9380cf0ebc00245ba40193`
- THCS_G7_CHIX_PLACEMENTS.json: `8e9dbf0886a45d4ddec1325d581a404b1a7c1dba`
- CĐ14: docs/assets/data/practice/14-tam-giac-micro-v1.json — `08a1e69399443340dddc033c2eadc286c716daa9`; reuse GEO14MICRO_002,003,016.
- CĐ15: docs/assets/data/practice/15-duong-dong-quy-micro-v1.json — `9e36e342ede18aa3317bb3d7e00f365fd1217b87`; reuse GEO15MICRO_001–007,009,010,012,015.


## Rà soát cuối lớp 7 — #1183 (07/12/2026)
B31 nêu rõ tam giác và đúng phương pháp so sánh cạnh; B32 bổ sung thuật ngữ hình chiếu và yêu cầu tính BD trong ví dụ khoảng cách.
Giữ nguyên nội dung item, ID, đáp án, rubric, placement; cập nhật khóa nguồn.

## Rà soát hình THCS — Issue #1206

- B31–35: kiểm trực quan 8 SVG nguồn trong Chromium trên nền sáng/tối, vùng 350px, viewport 390. B31–33 giữ nguyên. B34: dời G, I khỏi đường đồng quy, tách nhãn F và L; B35: dời O, H, B khỏi nét dựng. Giữ nguyên tọa độ các điểm và đường hình học, màu, dữ kiện, nội dung, đáp án/ID/version/placement. Render lại 5 hình: FNV ecd7ae8e→b61be08c, 4dba3e3e→facd9dc7, 86102a0e→5521ded7, d72a6488→766ad0cf, 3e7f54bf→7b8efaad. Cập nhật 18 source.blob B34/B35; không phải kiểm site tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 4bedd24ea61ffa86d8ded01eca3f0d08b39196f6. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: SGK KNTT tập hai: B31–35, trang in 59–81, luyện tập 70–71, 82–83, cuối chương 84. Đọc văn bản B34 trang 72–75 tại https://sgkvn.com/lop-7-10/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-ix-quan-he-giua-cac-yeu-to-trong-mot-tam-giac-2709/bai-34-su-dong-quy-cua-ba-duong-trung-tuyen-ba-duong-phan-giac-trong-mot-tam-giac-9545.html ; B31–33,35 đối chiếu trích SGKVN, trích PDF https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf#page=60, #page=67, #page=72, #page=78 và nguồn hỗ trợ math360skill.vn, thuvienthayco.com, luyen.org. PDF trực tiếp và screenshot lỗi; SBT chỉ đọc trích B32,34 từ medialib.qlgd.edu.vn. Không tuyên bố đọc đủ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B31 hai chiều góc–cạnh, chứng minh; B32 đường vuông góc/đường xiên, khoảng cách, phân giác cách đều (liên hệ luyện tập chung); B33 tổng/hiệu, kiểm tồn tại, tối ưu, chứng minh; B34 trung tuyến, trọng tâm 2:1, phân giác cách đều cạnh; B35 trung trực cách đều đỉnh, trực tâm, vị trí tâm, cân/đều. Định lí đồng quy trung tuyến và đường cao dùng theo SGK, không suy từ hình. Tên tâm nội/ngoại tiếp chỉ bổ trợ.
MATH_VERIFICATION: Tự giải, kiểm 37 phép đối chiếu số, điều kiện cạnh, góc, tỉ số, key/options, rubric, ID/placement. Làm rõ đề hai cạnh 4 cm và 9 cm để không nhầm dấu phẩy thập phân. Kiểm giả thiết không suy biến, bất đẳng thức nghiêm, H khác C khi viết đường thẳng CH, chân đường cao ngoài cạnh, phân biệt bốn điểm đồng quy. Written tự đối chiếu, không giả chấm; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Delta #1183: B31 nêu rõ tam giác và đúng phương pháp so sánh cạnh; B32 bổ sung thuật ngữ hình chiếu và yêu cầu tính BD trong ví dụ khoảng cách. Giữ nguyên nội dung item, ID, đáp án, rubric, placement; cập nhật khóa nguồn.
PED_VERIFICATION: 5 bản thảo, 20 tab, 23 ví dụ, 5 Vận dụng/Đối chiếu, 8 SVG. Kiểm 26 quan hệ tọa độ nội bộ: trung điểm, tỉ số trọng tâm, khoảng cách vuông góc, cách đều đỉnh, đồng quy đường cao và hình tam giác tù. Sửa escape ký hiệu bất đẳng thức trong hình B33 trước khóa nguồn. Chưa render. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 33 INTERACTIVE mới, 7 Written mới, 14 ID CĐ14/15 dùng lại: 54 ID chính, 20 Core, 27 Practice, 7 Written; 5 First Try, 32 Self-check tham chiếu ID. Không đổi kho cũ, không sao chép cho placement. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
