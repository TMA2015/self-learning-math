# Toán 7 · Chương IV — Author self-QA / source candidate

- Issue #1176, 06/12/2026. Kế thừa ChIII 74d23b242e78f63291e4a43aa4903dce6f780583; chỉ AUTHORING, chưa READY V2/RELEASE.
- Nguồn SGK NXB/OLM: https://sgk.olm.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491569926 . Đọc trực tiếp ảnh trang 70,71,72,75,76,80,81,83,84. Trang 77,79,82 không mở được; các trang còn lại chưa kiểm ảnh đầy đủ. B12–13 đối chiếu văn bản SGKVN (bài 8008,8028), B14–16 bổ sung các trang đối chiếu thuvienthayco.com/giai-sgk/toan-7-ket-noi-tri-thuc/ và gioitoan.org/toan-7/kntt/c4-b15,c4-b16. PDF không mở được; SBT gốc chưa đọc. Không tuyên bố đã đối chiếu toàn bộ từng trang. Dùng định nghĩa, định lí và tự giải để kiểm phần còn thiếu.
- B12: tổng góc, chứng minh qua song song, phân loại, góc ngoài. B13: tương ứng, c.c.c, dựng tam giác và phân giác. B14: c.g.c, g.c.g, góc xen giữa/kề, dựng, tính góc thứ ba. B15: bốn trường hợp tam giác vuông, không dùng Pythagore trước chương trình. B16: cân/đều/vuông cân, dấu hiệu và tính chất, trung trực hai chiều gồm trung điểm, dựng thước/compa.

## Kết quả tự kiểm

- 5 bài, 20 tab, 21 ví dụ, 5 Vận dụng giấy/Đối chiếu, 9 SVG khác nhau tại 15 vị trí. Kiểm thứ tự đỉnh, dấu cạnh/góc, hai hình đối xứng, tọa độ dựng compa, điều kiện vuông và cách đều, không dùng hình như GT.
- 25 INTERACTIVE mới, 6 Written mới, 14 ID CĐ14 tái sử dụng: 45 ID chính, 21 Core, 18 Practice, 6 Written. 5 First Try, 23 Self-check dùng lại ID, không nhân bản. Đã đọc CĐ15 nhưng không dùng câu định nghĩa trung trực trùng dạng với CĐ14.
- Tự giải lời giải, kiểm key/options, rubric, ID/placement, 33 phép tính/quan hệ và 10 kiểm tra khoảng cách hình bằng JS. Tự luận tự đối chiếu, chấp nhận cách giải tương đương. Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Không sửa runtime/scoring/Mastery/ID cũ.
- Chưa rà trùng toàn kho, không independent NotebookLM PASS, chưa render/kiểm browser/MathJax thực tế, chưa tích hợp READY V2, chưa merge/deploy.

## Khóa nguồn

- THCS_G7_CHIV_B12_CANONICAL.md: `c87dbef19aa5561c9fbf9fa50fe5c7ee261ca739`
- THCS_G7_CHIV_B13_CANONICAL.md: `2db071f1ab0f5f8973a6e8d990833cf2fe3c2854`
- THCS_G7_CHIV_B14_CANONICAL.md: `f42b929e231848cb89577bcd22febb1d78486ac2`
- THCS_G7_CHIV_B15_CANONICAL.md: `4c97bb23f05326dcbddee99412feb164665dbd42`
- THCS_G7_CHIV_B16_CANONICAL.md: `4bb4d686f907b148de76869da3ca6f6cbe21e157`
- THCS_G7_CHIV_ITEMS.json: `4c9b87b1dd76b9e28b91f80bf3f30257ae059c4f`
- THCS_G7_CHIV_PLACEMENTS.json: `1a3c5a9666939e42ec84c076df8c1720f6ffc99e`
- CĐ14 micro: docs/assets/data/practice/14-tam-giac-micro-v1.json — `08a1e69399443340dddc033c2eadc286c716daa9`; reuse GEO14MICRO_001,004–015,017.


## Rà soát cuối lớp 7 — #1183 (07/12/2026)
B13/B14 bổ sung điều kiện hình không suy biến; B15 bỏ yêu cầu HK=KH hiển nhiên, giữ chứng minh bằng nhau và suy góc. Giữ nguyên ID, đáp án, rubric, placement. Cập nhật khóa nguồn item; item đổi nội dung: THCS-G7-CHIV-B13-P02, THCS-G7-CHIV-B13-P03.

B14-P03 bổ sung điều kiện CD khác đường thẳng AB. Item THCS-G7-CHIV-B14-P03 nâng 1.0.1; giữ ID, đáp án, rubric và placement.

## Đối chiếu metadata V2 — 08/12/2026

AUTHOR_SELF_QA_RECEIPT — Chuẩn hóa bằng chứng tự kiểm đã ghi ở trên, rà soát cuối lớp #1183 và hình #1206; nguồn e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 1f88fa30be4f0b307be22b69bbd63e3d1bd977fa. Chuẩn governance/SLM_CONTENT_STANDARD.md và Q01–Q18 tương thích, không tạo vòng review hoặc verdict độc lập.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED — dựa trên tự giải và kiểm toán của tác giả ở receipt; không phải NotebookLM.
S1_RECEIPT: Nguồn SGK NXB/OLM: https://sgk.olm.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491569926 . Đọc trực tiếp ảnh trang 70,71,72,75,76,80,81,83,84. Trang 77,79,82 không mở được; các trang còn lại chưa kiểm ảnh đầy đủ. B12–13 đối chiếu văn bản SGKVN (bài 8008,8028), B14–16 bổ sung các trang đối chiếu thuvienthayco.com/giai-sgk/toan-7-ket-noi-tri-thuc/ và gioitoan.org/toan-7/kntt/c4-b15,c4-b16. PDF không mở được; SBT gốc chưa đọc. Không tuyên bố đã đối chiếu toàn bộ từng trang. Dùng định nghĩa, định lí và tự giải để kiểm phần còn thiếu. SBT_REFERENCE_GAP_DOCUMENTED — giữ đúng giới hạn SBT/ảnh SGK ở receipt; không suy đã đọc trang chưa truy xuất. #1183 rà lại mạch theo chương; hình tự dựng đã có #1206, không thay bằng chứng hình gốc SGK.
OUTCOME_AUDIT: B12: tổng góc, chứng minh qua song song, phân loại, góc ngoài. B13: tương ứng, c.c.c, dựng tam giác và phân giác. B14: c.g.c, g.c.g, góc xen giữa/kề, dựng, tính góc thứ ba. B15: bốn trường hợp tam giác vuông, không dùng Pythagore trước chương trình. B16: cân/đều/vuông cân, dấu hiệu và tính chất, trung trực hai chiều gồm trung điểm, dựng thước/compa.
MATH_VERIFICATION: Tự giải lời giải, kiểm key/options, rubric, ID/placement, 33 phép tính/quan hệ và 10 kiểm tra khoảng cách hình bằng JS. Tự luận tự đối chiếu, chấp nhận cách giải tương đương. Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. Không sửa runtime/scoring/Mastery/ID cũ. Delta #1183: B13/B14 bổ sung điều kiện hình không suy biến; B15 bỏ yêu cầu HK=KH hiển nhiên, giữ chứng minh bằng nhau và suy góc. Giữ nguyên ID, đáp án, rubric, placement. Cập nhật khóa nguồn item; item đổi nội dung: THCS-G7-CHIV-B13-P02, THCS-G7-CHIV-B13-P03. B14-P03 bổ sung điều kiện CD khác đường thẳng AB. Item THCS-G7-CHIV-B14-P03 nâng 1.0.1; giữ ID, đáp án, rubric và placement.
PED_VERIFICATION: 5 bài, 20 tab, 21 ví dụ, 5 Vận dụng giấy/Đối chiếu, 9 SVG khác nhau tại 15 vị trí. Kiểm thứ tự đỉnh, dấu cạnh/góc, hai hình đối xứng, tọa độ dựng compa, điều kiện vuông và cách đều, không dùng hình như GT. Đọc lại mạch theo chương #1183; kiểm hình nguồn #1206 (59/59 hình lớp 7 theo bài, không suy render site).
CANONICAL_Q15: 25 INTERACTIVE mới, 6 Written mới, 14 ID CĐ14 tái sử dụng: 45 ID chính, 21 Core, 18 Practice, 6 Written. 5 First Try, 23 Self-check dùng lại ID, không nhân bản. Đã đọc CĐ15 nhưng không dùng câu định nghĩa trung trực trùng dạng với CĐ14. #1183 kiểm 263 item mới, 106 reuse đúng SHA, 613 placements toàn lớp, giữ source lock con.
ASSESSMENT_Q16: Tự kiểm tra công khai dùng lại ID, chỉ phản hồi sau nộp toàn lượt, không gợi ý trước nộp; Written tự đối chiếu rubric; không cấp Readiness chính thức. Giữ giới hạn trùng ngữ nghĩa toàn kho theo receipt.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — tổng hợp các phát hiện/delta đã chốt của tác giả và #1183; không phải kiểm lại toàn bộ toán hay kết luận độc lập ngày 08/12.
AUTHOR_SIGNOFF: Chuẩn hóa bằng chứng tự kiểm đã có, không nhận độc lập hoặc quyền merge/deploy. Giữ nguyên toàn bộ nội dung và khóa tệp con.
