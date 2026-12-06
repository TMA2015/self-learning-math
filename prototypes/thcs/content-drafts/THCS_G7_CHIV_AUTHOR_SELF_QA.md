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
- THCS_G7_CHIV_B13_CANONICAL.md: `b6f329fd3bcbd732e4a46ed1a6f31b78b1a294b8`
- THCS_G7_CHIV_B14_CANONICAL.md: `8e24060362c55cc190cd4f97013932be6b2f0611`
- THCS_G7_CHIV_B15_CANONICAL.md: `9bc0865cd7456162ffd38b310c0a5bd1f1f95b8f`
- THCS_G7_CHIV_B16_CANONICAL.md: `4bb4d686f907b148de76869da3ca6f6cbe21e157`
- THCS_G7_CHIV_ITEMS.json: `d21e86da859ac340860e22f1ee7a91b6cda82fd1`
- THCS_G7_CHIV_PLACEMENTS.json: `1a3c5a9666939e42ec84c076df8c1720f6ffc99e`
- CĐ14 micro: docs/assets/data/practice/14-tam-giac-micro-v1.json — `08a1e69399443340dddc033c2eadc286c716daa9`; reuse GEO14MICRO_001,004–015,017.
