# Toán 9 · Chương IX — Author self-QA / source candidate

- Issue #1203; kế thừa ChVIII 42e7aaa088146449a422fd95ecbe1c2394f1ac7a. Phạm vi AUTHORING B27–30.
- Đọc ảnh PDF gốc: SGK Toán 9 KNTT tập 2 trang in 67–91, SBT tập 2 trang in 49–62. Đối chiếu kiến thức, luyện tập chung và cuối chương; ví dụ, item mới, hình tự biên soạn.
- B27: nhận dạng góc nội tiếp/cung bị chắn, định lí ba trường hợp, cùng chắn cung, nửa đường tròn, góc từ dây/cung và đồng dạng. B28: dựng tâm ngoại tiếp/nội tiếp, trường hợp vuông/đều, phân giác, trung trực, tiếp điểm, S=pr, tính bán kính và ứng dụng; bàng tiếp chỉ đọc thêm. B29: tứ giác nội tiếp, hai góc đối bù, hai góc vuông cùng đường kính, chữ nhật/vuông và ứng dụng, dấu hiệu tứ giác lồi theo CĐ19. B30: đa giác lồi/đều, góc tâm/góc trong, cạnh từ bán kính, phép quay thuận/ngược, ảnh điểm, phép quay giữ nguyên hình. Không mở rộng định lí hai dây cắt nhau/tiếp tuyến–cát tuyến ngoài map.
- 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu; 13 SVG riêng (31 vị trí). 44 phép kiểm cấu trúc, công thức, phép tính, tính toàn vẹn hình; tự giải lại các chứng minh. Hình theo yêu cầu Owner ngày 06/12 và nhắc lại trong ChIX: nét thanh 1,25, nhãn 12, màu tiết chế, đường phụ nét đứt, dấu vuông/góc đúng vị trí, không lấy hình làm chứng minh. Dựng điểm theo góc trên đường tròn, tâm ngoại tiếp/nội tiếp và chân đường vuông góc bằng tọa độ; dùng CairoSVG render 13 hình và đọc contact sheet, chỉnh vị trí nhãn a/b/k, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render (a–m): 2087071153, 549391775, 3333500629, 4153621633, 847510336, 1742546539, 2185558403, 104191874, 2313175666, 1507680501, 584557248, 3015865219, 2309731584. Đã đối chiếu tất cả 31 vị trí trong 4 bản thảo đúng một trong 13 SVG đó; bước chuyển mã có sai thứ tự thuộc tính SVG m, đã sửa về mã đã render trước khi commit. Hình ở mạch giải thích, không thêm hình làm lộ key.
- 36 item mới (28 INTERACTIVE, 8 Written), 8 ID CĐ19 lớp 9 tái dùng; 44 ID chính (15 Core,21 Practice,8 Written), 4 First Try,24 Self-check,72 placements. Key mới A/B/C/D 8/7/6/7. Dùng các skill proposed trong map G9 và tag đã có của CĐ19 cho ngoại tiếp/nội tiếp/đa giác đều; không sửa taxonomy. Không nhân bản kho CĐ.
- 36 phép kiểm đáp án, 206 kiểm dữ liệu khi tạo, 234 kiểm đọc lại source/heading, key/rubric, placement, grade/skill, hình chính xác theo fingerprint, thứ tự và trùng stem chuẩn hóa. Written tự đối chiếu, chấp nhận cách giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHIX_B27_CANONICAL.md: `68108018e3f362289d54b02f7cdf7869c0c7bfe2`
- THCS_G9_CHIX_B28_CANONICAL.md: `5a577a327c43039ca1c7871ba8d54310746f74d4`
- THCS_G9_CHIX_B29_CANONICAL.md: `652517d87bfd86394138c559198d7696357e808a`
- THCS_G9_CHIX_B30_CANONICAL.md: `0ac9b75d0e49b6e853baee8313334a7859bc12ff`
- THCS_G9_CHIX_ITEMS.json: `dba2dd9c48169a4c151c93c202543695dfba2415`
- THCS_G9_CHIX_PLACEMENTS.json: `c987b3eac3439e946d7094e5035bf8b4a5f62e8d`
- CĐ19 docs/assets/data/practice/19-duong-tron-micro-v1.json: `fdd2e555bcb0af4befb0a50c395750aeb891d0b1`; GEO19MICRO_007–013,017.

## Rà soát cuối lớp Toán 9 — Issue #1205

- Mốc trước rà soát: `c9b7a7b711a8c229ad71f065c43001ea04111833`. Số liệu kiểm chứng và fingerprint phía trên ghi nhận lượt biên soạn ban đầu; khóa nguồn đã cập nhật theo bản chốt sau rà soát.
- B27: hai cung tổng 360°; B28: tên ví dụ đúng yêu cầu; B29: sửa nhãn/aria-label đáy hình chữ nhật nằm trên đường kính (không trùng đường kính), không đổi hình học. Fingerprint cũ là chứng cứ bản trước rà soát.
- Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi.

## Rà soát hình THCS — Issue #1206 (delta B29)

- Base `93820b6005765fcd3f8fe681342121c73f858b25`; B29 hình khung cổng: giữ nguyên hình học, dữ kiện, đường, kích thước, màu, alt/title và lời giải; tách nhãn R khỏi đường bán kính nét đứt (x195→205), nhãn 3 m xa cạnh (x89→84). CairoSVG và Chromium render nguồn nguyên bản, bản sửa; quan sát trực tiếp light/slate ở khung 320 px; fingerprint FNV-1a 0x80f154d8 → 0x8113ef73 khớp mã đã nhìn. Chỉ thay hai tọa độ nhãn; giữ các hình khác và PASS lịch sử. Cập nhật đúng 9 source.blob của item B29, không đổi dữ liệu item/placement. Không phải kết luận PASS toàn bộ hình THCS hoặc kiểm site tích hợp; #1206 còn đang mở.
