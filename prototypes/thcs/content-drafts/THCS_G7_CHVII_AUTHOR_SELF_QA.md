# Toán 7 · Chương VII — Author self-QA / source candidate

- Issue #1179; kế thừa ChVI db920180038f6754f6096ebe960fe69a84b0bb04. Chỉ AUTHORING, chưa READY V2/RELEASE.
- SGK KNTT tập hai: https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf . Đối chiếu mục lục và văn bản trích các trang in 22,25,29,30,31,36,39,42,46; nguồn bổ trợ thaytro.vn/sgk/toan-7/bai-24-bieu-thuc-dai-so, bai-25-da-thuc-mot-bien, bai-28-phep-chia-da-thuc-mot-bien. PDF trực tiếp/screenshot không truy cập được; chưa đọc đầy đủ ảnh/từng trang, SBT gốc. Tự biên soạn và tự chứng minh/kiểm toán các nội dung còn thiếu.
- B24 biểu thức số/đại số, quy ước, giá trị và điều kiện; B25 đơn thức, nhân, cộng/trừ cùng bậc, đa thức, thu gọn, bậc/hệ số, nghiệm và đa thức 0; B26 cộng/trừ ngang/dọc, tính chất; B27 nhân và phân phối, bậc tích; B28 chia hết/có dư, đơn thức, đa thức, hạng tử khuyết, dừng đúng bậc, A=BQ+R và liên hệ nghiệm.

## Tự kiểm

- 5 bản thảo, 20 tab, 24 ví dụ, 5 Vận dụng giấy/Đối chiếu, 2 SVG, bảng hệ số, đặt tính cột và bảng chia từng bước. Hình diện tích minh họa với x dương; quy tắc đại số áp dụng với mọi x thích hợp. Chưa render website.
- 34 INTERACTIVE mới, 6 Written mới, 10 ID CĐ04 dùng lại: 50 ID chính; 16 Core, 28 Practice, 6 Written; 5 First Try và 30 Self-check tham chiếu ID. Không dùng câu nhiều biến CĐ04 trong phần đa thức một biến; không tạo bản sao cho placement.
- Tự giải, kiểm key/options, rubric, ID/placement; 69 đối chiếu tính số, hệ số đa thức, giá trị/nghiệm, nhân, thương/dư bằng JS. Kiểm B khác đa thức 0, R=0 hoặc bậc R nhỏ hơn bậc B; phân biệt phép chia đa thức và giá trị phân thức. Written tự đối chiếu; Self-check chỉ phản hồi sau nộp toàn lượt, không hint trước nộp. 
- Chưa rà trùng toàn kho, chưa browser/MathJax, chưa READY V2, không independent NotebookLM PASS. Không sửa runtime/scoring/Mastery, không merge/deploy.

## Khóa nguồn

- THCS_G7_CHVII_B24_CANONICAL.md: `2d51581b63872fd345aee6c978128449318b53c4`
- THCS_G7_CHVII_B25_CANONICAL.md: `6867cf406a760d3e11837c059f1519d882a2119c`
- THCS_G7_CHVII_B26_CANONICAL.md: `4913777f733d4fbc55e557bf8ed4b40f13936fb6`
- THCS_G7_CHVII_B27_CANONICAL.md: `52bea07dd6d9450f4a1ca70898dace4fb9745a91`
- THCS_G7_CHVII_B28_CANONICAL.md: `b93b7e216efb24b83330cf5dd1cedd1d1175feb4`
- THCS_G7_CHVII_ITEMS.json: `5d29d33975723b33962a3699e8ae103afe78337d`
- THCS_G7_CHVII_PLACEMENTS.json: `317b54b6e1f9c8012c6a44b542044c2e38e17a95`
- CĐ04 micro: docs/assets/data/practice/04-bieu-thuc-dai-so-micro-v1.json — `16cb0c2befdbd9a85be7e1239d81e054de6d2039`; reuse ALG04MICRO_002,003,007,011,012,013,016–019.


## Rà soát cuối lớp 7 — #1183 (07/12/2026)
B24 ghi rõ thứ tự trái sang phải ở cùng mức; B28 xử lý riêng đa thức bị chia bằng 0, không gán bậc cho đa thức 0.
Giữ nguyên nội dung item, ID, đáp án, rubric, placement; cập nhật khóa nguồn.
