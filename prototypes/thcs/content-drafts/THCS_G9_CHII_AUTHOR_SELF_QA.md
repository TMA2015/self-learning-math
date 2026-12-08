# Toán 9 · Chương II — Author self-QA / source candidate

- Issue #1196; kế thừa ChI 951b10551509c9e4ad80c63dcd322924afe7c0f8. Phạm vi AUTHORING B04–06.
- Đọc ảnh PDF gốc Drive: SGK Toán 9 KNTT tập 1, trang in 26–43, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT tập 1, trang in 20–29, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view . Đối chiếu mục kiến thức, luyện tập chung và cuối chương. Ví dụ, câu hỏi và hình tự biên soạn.
- B04: phương trình tích, đưa về tích bằng nhóm/hằng đẳng thức, điều kiện xác định, quy đồng/khử mẫu, lọc nghiệm, mẫu bậc ba, trường hợp đẳng thức sau khử mẫu, kích thước và chuyển động. B05: thứ tự số thực, bất đẳng thức cùng/ngược chiều, bắc cầu, cộng, nhân dương/âm, c=0, chứng minh bằng bắc cầu và bình phương không âm. AM–GM là phần đọc thêm cuối chương, gợi đọc lại sau căn bậc hai, không đưa vào Core. B06: nhận diện, nghiệm, bốn dấu, quy về bậc nhất, biểu diễn nghiệm trên trục số, giới hạn nguyên và thực tế. Không mở rộng sang biện luận tham số tổng quát hay giao tập nghiệm.
- 3 bản thảo, 12 tab, 19 ví dụ, 3 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và kiểm hình (kích thước phần đất, thứ tự trục số, đảo chiều khi nhân số âm và đầu mút miền nghiệm); 33 kiểm tra cấu trúc/phép tính khi tạo.
- 30 item mới (24 INTERACTIVE, 6 Written), 10 ID CĐ08 tái dùng đúng grade 9 và skill; 40 ID chính (17 Core,17 Practice,6 Written), 3 First Try, 20 Self-check, 63 placements. Phân bố key mới A/B/C/D 6/6/6/6. Không sao chép nội dung kho; loại khỏi lô các câu ôn phương trình lớp 8 không thuộc trọng tâm.
- 30 phép kiểm đáp án/quan hệ toán học, 179 kiểm dữ liệu khi tạo, 123 kiểm đọc lại source/heading/key/rubric/placement/grade/skill. Skill bất đẳng thức đã có trong CĐ08, map G9 vẫn ghi proposed; chỉ sử dụng làm metadata học liệu, không thay taxonomy. Written chấp nhận lời giải tương đương, không giả chấm; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp.
- Đầu ra: nguồn canonical và bài tập đã tự kiểm. Không có blocker AUTHORING.

## Khóa nguồn
- THCS_G9_CHII_B04_CANONICAL.md: `09f708e3e6dc02cae1da67d4f792410aaef89a02`
- THCS_G9_CHII_B05_CANONICAL.md: `a10bc4cc048e04644d66232e3bc985d5e98cf2c3`
- THCS_G9_CHII_B06_CANONICAL.md: `ada39e04fb60c324b8039bed311c5816e0c92909`
- THCS_G9_CHII_ITEMS.json: `ef73b4388333ed19db2150bc1586e02608a8cb66`
- THCS_G9_CHII_PLACEMENTS.json: `f44f549a26409a6bfec1c746d0de03861155b542`
- CĐ08 docs/assets/data/practice/08-phuong-trinh-bat-phuong-trinh-micro-v1.json: `f2800e5f3e5823e29ae903438fcf4917b358dce1`; EQ08MICRO_004–012,016.

## Rà soát hình THCS — Issue #1206

- B05: tách nhãn × (−1) khỏi hai đường nối, FNV bddc6d20→11249f7e. Đã render trực quan SVG nguồn trước/sau trong Chromium, viewport 390/vùng 350px, light/slate; giữ nội dung, dữ kiện, đáp án, ID/version/placement. Cập nhật 9 source.blob. Không phải kiểm website tích hợp.
