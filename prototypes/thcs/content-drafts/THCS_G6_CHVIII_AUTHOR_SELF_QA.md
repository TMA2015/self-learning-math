# Toán 6 · Chương VIII — gói nguồn biên soạn 1.0.0 (HOLD đối chiếu toàn văn SGK)

AUTHOR_SELF_QA_RECEIPT — 06/12/2026
PHẠM VI: SGK KNTT lớp 6 Chương VIII, Bài 32–37.
CHUẨN: governance/SLM_CONTENT_STANDARD.md trên main; kế thừa ChV–VII, yêu cầu Owner về hình.
S1_RECEIPT: phần văn bản NXB GDVN được lập chỉ mục https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-2.4491552782 (đã đọc trích đoạn B32–37, trang toàn văn không truy cập được); chưa đọc toàn bộ SGK trực tiếp hoặc SBT ChVIII.
S2: Đối chiếu phạm vi từng bài qua các kết quả tìm kiếm theo SGK:
- https://www.thaytro.vn/sgk/toan-6/bai-32-diem-va-duong-thang
- https://www.thaytro.vn/sgk/toan-6/bai-33-diem-nam-giua-hai-diem-tia
- https://www.thaytro.vn/sgk/toan-6/bai-34-doan-thang-do-dai-doan-thang
- https://www.thaytro.vn/sgk/toan-6/bai-35-trung-diem-cua-doan-thang
- https://sgkvn.com/lop-6-3/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-viii-nhung-hinh-hinh-hoc-co-ban-2108/bai-36-goc-7182.html
- https://sachgiaokhoa.online/lop-6-3/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-viii-nhung-hinh-hinh-hoc-co-ban-2108/bai-37-so-do-goc-7183.html
Q18_VERIFICATION_MODE: tự kiểm toán cấp tác giả, chưa chốt S1, không phải independent review hoặc READY V2.
VERSION: 1.0.0

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical candidate | Git blob |
|---|---|
| THCS_G6_CHVIII_B32_CANONICAL.md | 80d7cb8833a80c8af52c8d6cdb93f9212fc3abf6 |
| THCS_G6_CHVIII_B33_CANONICAL.md | e55a0f5d4827538aa4a15d3445083537088fd845 |
| THCS_G6_CHVIII_B34_CANONICAL.md | b0467e762c7fb203bb817aaa6ef22a9a5e5f2528 |
| THCS_G6_CHVIII_B35_CANONICAL.md | 80af5bfaf9819a4841acb93433c564f1d1cbbc19 |
| THCS_G6_CHVIII_B36_CANONICAL.md | 61a5177d11072dab921743c5cba15734946ea846 |
| THCS_G6_CHVIII_B37_CANONICAL.md | 0aba6cd1deef8e2c9f09f4362a3179e370acd427 |
| THCS_G6_CHVIII_ITEMS.json | 6f12161003f681e7538adaa86825c885ee50ab81 |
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
- Chưa tích hợp/phát hành. ChI–VII giữ nguyên, gồm cập nhật SBT ChVI và HOLD S1 ChVI–VII. Không sửa test/workflow/runtime, không chủ động chạy CI, không tự merge/deploy. Khi tích hợp cần consumer nhận nguồn CĐ13.
AUTHOR_SIGNOFF: tự kiểm bản thảo; HOLD toàn văn S1.
