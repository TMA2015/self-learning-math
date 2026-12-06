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

- THCS_G7_CHIII_B08_CANONICAL.md: `466c3f85cdaf64e3897e834b8e2794d483fedc62`
- THCS_G7_CHIII_B09_CANONICAL.md: `514a9c8fb57bdbc86923c59a0e12bdccd4b99505`
- THCS_G7_CHIII_B10_CANONICAL.md: `a1ffa00967908d416d5b08d238d8c5ba18705c75`
- THCS_G7_CHIII_B11_CANONICAL.md: `1398030d706a85e49259045e5b741d835f880f74`
- THCS_G7_CHIII_ITEMS.json: `7ad1beb96f10b9d3b5604f31b3e68914b32cb8cd`
- THCS_G7_CHIII_PLACEMENTS.json: `85e0dedfce79ce59c161dbd936362f70538613f2`
- CĐ13 micro: docs/assets/data/practice/13-goc-va-duong-thang-micro-v1.json — `f72d903efc35768cdabdfc65b65fa45129e5d515`; dùng lại GEO13MICRO_005–015, 022, 023.
