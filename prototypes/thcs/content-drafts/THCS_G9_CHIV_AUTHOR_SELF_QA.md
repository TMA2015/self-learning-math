# Toán 9 · Chương IV — Author self-QA / source candidate

- Issue #1198; kế thừa ChIII 9c86a3fe2cdf6288d75aa11cc3f06a592f230df6. Phạm vi AUTHORING B11–12.
- Đọc ảnh PDF gốc Drive: SGK Toán 9 KNTT tập 1, trang in 66–82, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT tập 1, trang in 41–52, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view . Đối chiếu mục kiến thức, luyện tập chung và cuối chương. Ví dụ, bài tập mới, hình tự biên soạn.
- B11: cạnh đối/kề/huyền, lý do tỉ số chỉ phụ thuộc góc, bốn tỉ số, góc 30/45/60 độ, góc phụ, MTCT thuận/ngược, độ-phút-giây; sin²+cos²=1 ở cuối chương, hệ thức và dựng góc tham khảo SBT. B12: hệ thức cạnh huyền/cạnh góc vuông và giữa hai cạnh góc vuông; giải tam giác, góc nâng/hạ, đo gián tiếp (kể cả hai điểm quan sát), phân biệt độ cao mắt và chiều cao vật, đưa về tam giác vuông, hình chiếu suy ra từ cos. Không mở chuyên đề hình chiếu/đường cao ngoài SGK.
- 2 bản thảo, 8 tab, 13 ví dụ, 2 Vận dụng/Đối chiếu, 5 SVG riêng (9 vị trí). Tự giải; 36 phép kiểm cấu trúc, công thức, số và làm tròn. Hình minh họa theo cạnh, góc tham chiếu, hai tam giác đồng dạng, phương ngang, hai vị trí quan sát và thang.
- 22 item mới (18 INTERACTIVE, 4 Written), 10 ID CĐ18 tái dùng đúng grade 9 và skill; 32 ID chính (15 Core,13 Practice,4 Written), 2 First Try, 18 Self-check, 52 placements. Key mới A/B/C/D 5/5/4/4. CĐ24 chưa có item tag grade 9, không gán lại tag. Không nhân bản kho CĐ.
- 22 phép kiểm đáp án, 144 kiểm dữ liệu khi tạo, 96 kiểm đọc lại source/heading/key/rubric/placement/grade/skill. Written chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHIV_B11_CANONICAL.md: `7c54f2145e64b644443a7f9f720c39130024aae6`
- THCS_G9_CHIV_B12_CANONICAL.md: `6d1ef7c552f55b67a5ff56d9c9888e7c4eb53796`
- THCS_G9_CHIV_ITEMS.json: `8e15444d39355b989462ce0be21c3acc707d9d05`
- THCS_G9_CHIV_PLACEMENTS.json: `5c14e3bbc9a43b08700a7cf8a07d2d589cdce85f`
- CĐ18 docs/assets/data/practice/18-he-thuc-luong-micro-v1.json: `a4a3335b36b51cb6fbe410aab1e72a7fdb1de36b`; GEO18MICRO_004,005,007,008,010–015.

## Rà soát hình THCS — Issue #1206

- B12: dời nhãn góc 60° ra ngoài cung, vẫn trong góc; FNV f336e93a→e4dff587. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 11 source.blob. Không phải kiểm website tích hợp.
