# Toán 9 · Chương V — Author self-QA / source candidate

- Issue #1199; kế thừa ChIV 34865a108e163717418cf8f3675e7e9fecda5bca. Phạm vi AUTHORING B13–17.
- Đọc ảnh PDF gốc trong kho App Toán của Owner: SGK Toán 9 KNTT tập 1 trang in 83–113; SBT Toán 9 KNTT tập 1 trang in 54–72. Đối chiếu nội dung từng bài, luyện tập chung và cuối chương. Nguồn riêng tư giữ trong Drive; ví dụ, bài mới và hình tự biên soạn.
- B13: đường tròn/hình tròn, vị trí điểm, đối xứng tâm/trục, trung tuyến cạnh huyền và tìm tâm; B14: dây, đường kính lớn nhất, trung trực dây, góc ở tâm, cung nhỏ/lớn, cộng số đo và cung bằng nhau; B15: độ dài cung, quạt, vành khuyên, viên phân, quãng đường lăn, tỉ lệ diện tích; B16: ba vị trí theo khoảng cách, dấu hiệu tiếp tuyến, tính chất và cách dựng hai tiếp tuyến; B17: năm vị trí hai đường tròn, trường hợp đồng tâm/trùng nhau, tiếp điểm thẳng hàng, dây chung và tiếp tuyến chung. Phần đọc thêm chắp nối trơn giới thiệu ở B17, không Core. Không đưa kiến thức góc nội tiếp/tứ giác/đa giác đều của chương sau vào chương V.
- 5 bản thảo, 20 tab, 27 ví dụ, 5 Vận dụng/Đối chiếu, 9 SVG riêng (20 vị trí). Tự giải và kiểm 54 quan hệ toán/cấu trúc; hình đúng vị trí tâm, bán kính, dây, cung, tiếp điểm và khoảng cách.
- 40 item mới (32 INTERACTIVE, 8 Written), 9 ID CĐ19 tái dùng; 49 ID chính (21 Core, 20 Practice, 8 Written), 5 First Try, 29 Self-check, 83 placements. Key mới A/B/C/D 8/7/9/8. Không nhân bản kho. Dùng day-va-tam cho các mục tâm/đường tròn/đối xứng B13 vì map hiện có gộp kiến thức nền này; các skill còn lại dùng đúng CĐ19/map G9, không sửa taxonomy.
- 40 phép kiểm đáp án, 236 kiểm dữ liệu khi tạo, 245 kiểm đọc lại nguồn/heading, key/rubric, placement, grade/skill, số hình và trùng stem chuẩn hóa trong lô. Đã thay phương án nhiễu tương đương ở B15-P03 trước khi lưu. Written tự đối chiếu, chấp nhận phương pháp tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHV_B13_CANONICAL.md: `ee247899118c76c501b0b10787620ce465219469`
- THCS_G9_CHV_B14_CANONICAL.md: `fd638e22142f85510ab95be035f42d7e5d67d323`
- THCS_G9_CHV_B15_CANONICAL.md: `719163da762d5cff3a8288dacfcf700dea728ec5`
- THCS_G9_CHV_B16_CANONICAL.md: `ac82132b211605712bae358d25a4cd8775002d68`
- THCS_G9_CHV_B17_CANONICAL.md: `d3c1b0b44eb7729cf0cfac143be143acb8b0677a`
- THCS_G9_CHV_ITEMS.json: `8911ca9ff42acce792337c6620bbf2574d8e70a9`
- THCS_G9_CHV_PLACEMENTS.json: `5e8ecbe952379fd8ba0d72eb23723dd75d4bcaac`
- CĐ19 docs/assets/data/practice/19-duong-tron-micro-v1.json: `fdd2e555bcb0af4befb0a50c395750aeb891d0b1`; GEO19MICRO_001–006,014–016.
