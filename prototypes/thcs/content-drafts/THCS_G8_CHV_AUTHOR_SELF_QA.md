# Toán 8 · Chương V — Author self-QA / source candidate

- Issue #1188; kế thừa ChIV e990bbcb2203419506b912a445eeb531897154ee. Chỉ AUTHORING; chưa READY V2/RELEASE.
- SGK KNTT tập 1: văn bản B18–20, mục lục trang 90–105, PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-1.pdf#page=92 (đoạn 6372–6535, 6540–6799, 6949–7384 và đoạn liên quan). Screenshot 90,94,99 lỗi, chưa đọc đầy đủ ảnh SGK và SBT gốc. Dữ liệu, hình, lời giảng và bài mới tự biên soạn.
- B18 thu thập trực tiếp/gián tiếp, tính đại diện, số liệu rời rạc/liên tục, dữ liệu không là số có/không thứ tự, hợp lí; B19 lựa chọn/chuyển đổi tranh, cột, đoạn thẳng, cột kép, quạt tròn; B20 thang trục, thời gian không đều, phân tích và phối hợp số liệu, phần trăm/điểm phần trăm, giới hạn kết luận và liên môn. Không đưa tần số/tần số tương đối/ghép nhóm thành nội dung mới.

## Tự kiểm
- 3 bản thảo, 12 tab, 14 ví dụ, 3 Vận dụng giấy/Đối chiếu, 13 SVG. 86 kiểm dữ liệu/hình biểu đồ và 9 kiểm cấu trúc trong quá trình sinh bản thảo. Đã nêu rõ dữ liệu giả định, thang thời gian, tổng tỉ lệ làm tròn 99,99%; không đánh đồng số lượt và số người.
- 20 INTERACTIVE mới + 5 Written mới; 16 ID CĐ21 tái sử dụng: 41 ID chính, 17 Core, 19 Practice, 5 Written; 3 First Try và 20 Self-check tham chiếu lại ID; 64 placements. Đáp án mới A/B/C/D mỗi loại 5. Kiểm đúng một placement chính/item mới, không trùng ID/placement; đối chiếu ID và SHA CĐ21; không tạo bản sao nội dung CĐ. Written vẽ biểu đồ trên giấy và tự đối chiếu theo rubric, không giả chấm. Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- 59 phép đối chiếu số học cho lời giảng và bài tập. Kiểm lựa chọn duy nhất, key, rubric, nguồn và vai trò placement; đọc lại 5 blob bản thảo/item/placement không lỗi trong kiểm cấu trúc và tham chiếu. Không suy từ biểu đồ về nguyên nhân không được dữ liệu hỗ trợ. Chưa rà trùng ngữ nghĩa toàn kho, chưa render/browser/MathJax, chưa READY V2, không independent NotebookLM PASS; không sửa kho cũ, chương trước, UI/runtime/scoring/Mastery; không merge/deploy.

## Khóa nguồn
- THCS_G8_CHV_B18_CANONICAL.md: `6a97eceae4298f2ab75f60d3f2fb51771a5689f6`
- THCS_G8_CHV_B19_CANONICAL.md: `fbf275a2846550c0c22d17f4a218751618837fbc`
- THCS_G8_CHV_B20_CANONICAL.md: `4a05acfd985839f94b409f2a793807dbd6b33d71`
- THCS_G8_CHV_ITEMS.json: `98e64cc03df744473711bd591ec90d38f753fe81`
- THCS_G8_CHV_PLACEMENTS.json: `3882bb663b61caf6d0eb69c99e73ca9b2b0cff19`
- CĐ21 docs/assets/data/practice/21-thong-ke-micro-v1.json — `96b5bb27b4aec62ed69a1f591681032d5b74e507`; reuse STA21MICRO_001–003,005–007,010–016,021,023,024.
