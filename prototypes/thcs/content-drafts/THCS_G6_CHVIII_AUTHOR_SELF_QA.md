# Toán 6 · Chương VIII — gói nguồn biên soạn 1.0.1 — đã đối chiếu SGK/SBT gốc

AUTHOR_SELF_QA_RECEIPT — 06/12/2026
PHẠM VI: SGK KNTT lớp 6 Chương VIII, Bài 32–37.
CHUẨN: governance/SLM_CONTENT_STANDARD.md trên main; kế thừa ChV–VII, yêu cầu Owner về hình.
S1_RECEIPT: SGK PDF https://drive.google.com/file/d/1HPCcNG-6hittNt-YJqYAt-0CMR9K2ZE3/view ; SBT PDF https://drive.google.com/file/d/13rHA06d3Lr5a7Gawc7Ex5gT5h-JBjfy2/view. Đối chiếu ảnh PDF gốc NXB GDVN, SGK trang in 43–67 (PDF 44–68), SBT trang in 40–60 (PDF 41–61), ngày 06/12/2026. B32: điểm thuộc/không thuộc, qua hai điểm, ba điểm thẳng hàng, cắt/song song/trùng; B33: nằm giữa, cùng/khác phía, tia; B34: đoạn, đo, độ dài, cộng đoạn; bổ sung trường hợp hai điểm cùng tia và hai tia đối; B35: trung điểm; B36: góc, đỉnh/cạnh, góc bẹt, điểm trong; B37: đo, so sánh, phân loại, bổ sung góc không theo lưu ý SGK trang 63. Giữ 38 ID và 13 hình, không sao chép bài tập sách.
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED, đã đối chiếu nguồn gốc, không phải independent review hoặc READY V2.
VERSION: 1.0.1

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical candidate | Git blob |
|---|---|
| THCS_G6_CHVIII_B32_CANONICAL.md | 87d9a4a3d7046aef53ce4c6074cf69dccd35b703 |
| THCS_G6_CHVIII_B33_CANONICAL.md | 8f2e44452a57a380bf40b58d32d38cf217c6deab |
| THCS_G6_CHVIII_B34_CANONICAL.md | 38b6d644bb56c3435bced3b9bd1a92001bc89576 |
| THCS_G6_CHVIII_B35_CANONICAL.md | 50b07d07f22364aad29b6a6813d61e1f08c65965 |
| THCS_G6_CHVIII_B36_CANONICAL.md | b7e28031bebf0fb05e715efecfed7e9a9566f38c |
| THCS_G6_CHVIII_B37_CANONICAL.md | 238dd237847e78b3db9653e3c52ba13379eb6649 |
| THCS_G6_CHVIII_ITEMS.json | 0124e2526ecd288620bf3f7f0ac8ab1c104e27a1 |
| THCS_G6_CHVIII_PLACEMENTS.json | 0aa6773da006853b622a0f974db4b3d0aa76e592 |

8 ID tái dùng, tham chiếu nguồn docs/assets/data/practice/13-goc-va-duong-thang-micro-v1.json — f72d903efc35768cdabdfc65b65fa45129e5d515, giữ nội dung và metadata.

## Bàn giao học liệu

| Bài | Nội dung | Core / Luyện tập / Written |
|---|---|---|
| 32 | Điểm, đường thẳng, thẳng hàng, cắt nhau/song song/trùng | 3 / 2 / 1 |
| 33 | Nằm giữa, cùng/khác phía, tia và tia đối/trùng | 3 / 3 / 0 |
| 34 | Đoạn thẳng, độ dài, đo/so sánh, cộng đoạn | 3 / 3 / 1 |
| 35 | Trung điểm, điều kiện, đo/gấp | 3 / 2 / 1 |
| 36 | Góc, đỉnh/cạnh/tên, góc bẹt, điểm trong | 3 / 2 / 1 |
| 37 | Đo, so sánh và phân loại góc | 3 / 3 / 1 |

- 6 bài/24 tab, 19 ví dụ, 13 SVG. Nét chính 1.6, nét phụ 1.2, vạch chia 0.7–0.8, nhãn 13, tối đa 320–330px, nền trong và xanh nhạt; dùng currentColor, không thay ChV. Các hình dựng theo tọa độ, điểm trên đường đúng vị trí, vạch thước cách đều; góc dùng sin/cos đúng số đo, trung điểm ở giữa. Không tuyên bố đã render trên website. Hình thước đo góc chỉ minh họa một dãy số, lời giảng giải thích hai dãy trên thước thật.
- 25 INTERACTIVE mới và 5 Written mới; 8 câu cũ đã đọc và chọn đúng phạm vi. Tự giải và kiểm quan hệ hình, dấu, độ dài, số đo, đơn vị, điều kiện. Written gồm dựng/đo và lập luận tự đối chiếu rubric; không giả điểm.
- 38 ID chính, 6 FIRST_TRY, 19 SELF_CHECK reuse-only, tổng 63 placement. Không đưa góc phụ/bù hoặc cộng số đo góc làm yêu cầu bắt buộc khi chưa xác nhận đúng phạm vi SGK. Không nhân bản kho cũ, không cấp Mastery mới.
- Đã chốt đối chiếu nguồn cấp tác giả. Chưa tích hợp/phát hành. ChI–VII giữ nguyên tại mốc đã cập nhật ChVI–VII. Không sửa test/workflow/runtime, không chủ động chạy CI, không tự merge/deploy. Khi tích hợp cần consumer nhận nguồn CĐ13.
AUTHOR_SIGNOFF: tự kiểm cấp tác giả, đã đối chiếu SGK/SBT gốc; không mạo danh reviewer độc lập.

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

Kế thừa đối chiếu SGK/SBT tập hai; đọc lại B32–37. B34 làm rõ điều kiện cùng tia/đối tia và giải thích phép cộng, trừ độ dài trong Khám phá; B35 chuẩn hóa biểu thức độ dài; B37 giới thiệu góc không ngay ở Khám phá, loại 0 độ khỏi góc nhọn, sửa ký hiệu đơn vị độ. B32–33, B36 giữ nguyên. Không đổi ID, đáp án, placement; cập nhật khóa nguồn.

## Rà soát hình THCS — Issue #1206

- B34: nhãn 0 và 10 cm đè/sát hai viền đứng của thước. Mở rộng khung thước x16→8, rộng 288→304, giữ nguyên vạch chia, đầu A/B, số liệu, vị trí chữ và đơn vị. Chromium render nguồn và bản sửa trên nền sáng/tối, FNV b347a69→3c42303f. Cập nhật 5 source.blob B34; không đổi nội dung/đáp án/ID/version/placement. Đã đọc trực quan 11 hình B33–37, 2 hình B32 kế thừa #1206; giữ 12 hình ChVIII không đổi. Không phải kiểm site tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

Chuẩn hóa trường máy đọc từ chính bằng chứng tác giả đã ký ở trên và rà soát hình #1206 (nguồn bàn giao e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 47167151da9c79e9703ad0e3875210a4f5d04f35). Không sửa bản thảo, item, placement, source lock con, không phải vòng duyệt độc lập hoặc quyền phát hành.

S1 bổ sung / giới hạn: SGK in 43–67, SBT in 40–60 đã đối chiếu ảnh gốc theo receipt.
OUTCOME_AUDIT: B32–37: điểm/đường, nằm giữa/tia, đoạn và độ dài, trung điểm, góc và số đo/phân loại.
MATH_VERIFICATION: Tự giải 25 INTERACTIVE + 5 Written mới, 8 câu cũ; kiểm tọa độ, dấu, độ dài, số đo, điều kiện; bổ sung góc không, loại 0° khỏi góc nhọn; B34–35 điều kiện cùng tia/đối tia và trung điểm.
PED_VERIFICATION: 24 tab/19 ví dụ/13 SVG, vạch thước đều, hình góc theo sin/cos, giải thích hai dãy thước đo góc; #1206 kiểm đủ 13 hình, sửa B34.
CANONICAL_Q15: 38 ID chính; 6 FIRST_TRY, 19 SELF_CHECK, 63 placements. Giữ ID/kho legacy, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: SELF_CHECK công khai reuse-only, nộp toàn lượt mới phản hồi theo receipt và hợp đồng pilot; Written tự đối chiếu rubric, không giả điểm. Không cấp Readiness chính thức.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — đối chiếu các phát hiện và delta đã chốt trong receipt tác giả; không khẳng định đã kiểm lại toàn bộ toán ngày 08/12, không suy PASS ngoài phạm vi.
