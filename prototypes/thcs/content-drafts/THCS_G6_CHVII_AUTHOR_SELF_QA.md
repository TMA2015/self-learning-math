# Toán 6 · Chương VII — gói nguồn biên soạn 1.0.0 (chờ đối chiếu toàn văn SGK)

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6 Chương VII, Bài 28–31.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md trên main; kế thừa mẫu ChV–VI.  
S1_RECEIPT: Đã đọc phần văn bản SGK NXB GDVN được lập chỉ mục tại https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-toan-tap-2.4491552782 (nội dung B28–31, một phần bài cuối chương). Trang ảnh tại https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-hai.4699864675 không mở được CDN; chưa đọc toàn bộ ảnh trang 28–40 và luyện tập cuối chương. Chưa đọc SBT.  
S2: Đối chiếu bản văn SGKVN B28–31, các mục kiến thức và dạng toán:
- https://sgkvn.com/lop-6-3/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-vii-so-thap-phan-1846/bai-28-so-thap-phan-6372.html
- https://sgkvn.com/lop-6-3/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-vii-so-thap-phan-1846/bai-29-tinh-toan-voi-so-thap-phan-6374.html
- https://sgkvn.com/lop-6-3/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-vii-so-thap-phan-1846/bai-30-lam-tron-va-uoc-luong-7077.html
- https://sgkvn.com/lop-6-3/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-vii-so-thap-phan-1846/bai-31-mot-so-bai-toan-ve-ti-so-va-ti-so-phan-tram-7082.html
Q18_VERIFICATION_MODE: tác giả tự kiểm toán của bản thảo, chưa chốt đối chiếu toàn văn SGK, không phải independent review hoặc READY V2.  
VERSION: 1.0.0

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical candidate | Git blob |
|---|---|
| THCS_G6_CHVII_B28_CANONICAL.md | e78fbbbcfaf7e70adf34ecf29da52507d8431302 |
| THCS_G6_CHVII_B29_CANONICAL.md | 442bd6eed795437351d7e40b544733ebeefd85be |
| THCS_G6_CHVII_B30_CANONICAL.md | 1fa6d75a43b047d0fbd14836d9d47568e038f1af |
| THCS_G6_CHVII_B31_CANONICAL.md | 6618cc81effd45e2608191a0c0415f5d9dae2d7f |
| THCS_G6_CHVII_ITEMS.json | da41ba82353778de3ff6c5dd221dde721a73fb5e |
| THCS_G6_CHVII_PLACEMENTS.json | 794f77c73e507abf90537cd9d55dbd35d22c779a |

17 ID cũ tham chiếu nguyên blob, giữ nội dung và metadata:
- docs/assets/data/practice/02-so-va-phep-tinh-v1-03.json — 7ec0f1ef494acb96be3863101d86721a87ef09cf
- docs/assets/data/practice/02-so-va-phep-tinh-micro-v1.json — 4e1776cf56fc9e8e56b40ce5b4d411f96b2e9685
- docs/assets/data/practice/03-ti-le-ti-le-thuc-micro-v1.json — 303dc424e94db8de6271aaef279d8f8d07fa088a
- docs/assets/data/practice/03-ti-le-ti-le-thuc-v1-01.json — 8146877169c2c4d4d37f2512d768e293271e1ccb
- docs/assets/data/practice/02-so-va-phep-tinh-v1-04.json — 556fca88c5aef7b207e57153330c1dc284ac3955

## Bàn giao học liệu

| Bài | Mạch kiến thức | Core / Luyện tập / Written |
|---|---|---|
| 28 | Phân số thập phân, số âm, số đối, thứ tự | 4 / 3 / 0 |
| 29 | Bốn phép tính có dấu, thứ tự, tính hợp lí, dịch dấu phẩy | 5 / 4 / 1 |
| 30 | Làm tròn dương/âm, ước lượng, giới hạn thực tế | 3 / 4 / 1 |
| 31 | Tỉ số, đổi đơn vị, phần trăm, hai bài toán và ứng dụng | 5 / 6 / 2 |

- 4 bài/16 tab, 17 ví dụ có lời giải, 3 SVG nét chính 1.6, phụ 1.2, nhãn 13, rộng tối đa 320px, nền trong, xanh nhạt; trục số có khoảng chia đều, điểm 6,27 đúng vị trí 70% khoảng 6,2–6,3, thanh phần trăm 2/5 = 40%. Không ép hình vào B29.
- 17 INTERACTIVE mới, 4 Written mới, 17 item cũ; tự giải đáp án, kiểm dấu, thứ tự, đơn vị, các trường hợp làm tròn và đại lượng gốc. Bài tiền gửi chỉ là tình huống toán giả định. Không đưa số vô hạn tuần hoàn hoặc tỉ lệ thức lớp sau vào bài.
- 38 ID chính, 4 FIRST_TRY, 18 SELF_CHECK reuse-only; tổng 60 placements. SELF_CHECK chỉ phản hồi sau nộp toàn lượt; Written tự đối chiếu, không giả điểm. Không nhân bản câu cũ, không cấp Mastery mới.
- Chưa tích hợp/phát hành; chưa đối chiếu toàn văn trực tiếp SGK. ChI–VI giữ nguyên, bao gồm HOLD ChVI. Không sửa runtime/test/workflow, không chủ động chạy CI, không tự merge/deploy. Khi tích hợp cần dùng đúng kho CĐ02/CĐ03.
AUTHOR_SIGNOFF: tự kiểm toán bản thảo; chưa chốt toàn văn nguồn.
