# Toán 9 · Chương X — Author self-QA / source candidate

- Issue #1204; kế thừa ChIX 4271909c3cb23bc9b7b388ece6121ce9be8ecca1. Phạm vi AUTHORING B31–32.
- Đọc ảnh PDF gốc SGK Toán 9 KNTT tập 2 trang in 93–110, SBT tập 2 trang in 63–71. Đối chiếu kiến thức, luyện tập chung và cuối chương; ví dụ, item mới, hình tự biên soạn.
- B31: hình trụ/nón tạo bởi phép quay, yếu tố, hình khai triển, diện tích xung quanh/toàn phần, thể tích, đường sinh qua Pythagore, đổi đơn vị, vật ghép/rỗng, trục lăn, cuộn giấy. B32: mặt cầu/hình cầu, phép quay, mặt cắt và đường tròn lớn, công thức S/V, bán cầu, hộp vừa khít, bồn ghép, nước dâng/tràn, giới hạn của tỉ lệ dung tích.
- 2 bản thảo, 8 tab, 17 ví dụ, 2 Vận dụng/Đối chiếu; 8 SVG riêng (18 vị trí). 57 kiểm tra toán/cấu trúc và quan hệ hình; tự giải lại ví dụ và vận dụng. Hình giữ nét 1,25, nhãn 12, màu tiết chế, nét khuất đứt; dựng từ hình học, CairoSVG render và đọc trực tiếp contact sheet, chỉnh nhãn chu vi khai triển trụ, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render: 1676777113, 1499197358, 713567273, 4221484193, 1640091370, 553445629, 3321983577, 1809360645; đối chiếu 18 vị trí đúng 8 hình đó.
- 25 item mới (19 INTERACTIVE,6 Written), 9 ID CĐ20 lớp 9 tái dùng; 34 ID chính (14 Core,14 Practice,6 Written), 2 First Try,19 Self-check,55 placements. Key mới A/B/C/D 4/5/6/4. CĐ24 không có item lớp 9. Dùng skill map hiện có/proposed, không đổi taxonomy hay kho CĐ. Đã thay dữ kiện B31-P08 để không lặp Vận dụng, làm rõ hình tròn lớn ở B32-P02 và gắn skill nhận biết hình cầu cho B32-W01 trước khi chốt.
- 25 kiểm đáp án và kiểm lại phần đổi, 154 kiểm dữ liệu ban đầu, 172 kiểm đọc lại source/heading, key/rubric, skill/placement, hình, thứ tự và trùng stem. Written tự đối chiếu, chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING. Dừng sau ChX.

## Khóa nguồn
- THCS_G9_CHX_B31_CANONICAL.md: `0fee7dd275fa422b3dba373f938ff19544c3c129`
- THCS_G9_CHX_B32_CANONICAL.md: `8a946d9773b80bc0947a8fe355ceeaf42f321a4a`
- THCS_G9_CHX_ITEMS.json: `33b353764c052e0b9f7314c557d0657ad7b79b8b`
- THCS_G9_CHX_PLACEMENTS.json: `8b52fd321be8c34cfdde089446a97df8de9e26ed`
- CĐ20 docs/assets/data/practice/20-hinh-hoc-tong-hop-micro-v1.json: `efaa4bff821023700381edee0168b294c2d3ea05`; GEO20MICRO_010–015,027–029.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B31: ví dụ 3.4 quạt đúng góc 120°/bán kính 15 cm, không có hình đáy; hình mới render CairoSVG và kiểm trực tiếp, 9 SVG riêng/18 vị trí sau rà soát. Ví dụ 3.6 ghi rõ sơ đồ ghép tổng quát. B32: thí nghiệm nước và tách d=0 khỏi tam giác vuông suy biến. Fingerprint cũ là chứng cứ bản trước rà soát.
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.
