# Toán 6 · Chương IV — bàn giao nguồn biên soạn 1.0.1

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6 Chương IV, Bài 18–20.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md và SLM_TECHNICAL_STANDARD.md trên main; mẫu ChI–III.  
S1_RECEIPT: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; đã đọc trực tiếp ảnh từng trang in 77–97 (B18–20, Luyện tập chung, Bài tập cuối chương) ngày 06/12/2026. Chưa đọc SBT. Ví dụ, sơ đồ và câu mới tự biên soạn, không chép SGK.  
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED (tự kiểm nguồn; không phải independent review hoặc READY V2).  
VERSION: 1.0.1

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical | Git blob |
|---|---|
| THCS_G6_CHIV_B18_CANONICAL.md | 6059b6b157ff2f78d03eb118ecd7785e48524e81 |
| THCS_G6_CHIV_B19_CANONICAL.md | 944c459666f5dabb320e2869de874e8dc5d5c8de |
| THCS_G6_CHIV_B20_CANONICAL.md | 93f6dd716707c7ecfc98276bfadd18310fddb5c8 |
| THCS_G6_CHIV_ITEMS.json | 8fd4d278efcec4b471da74d36a1678d03cb54acd |
| THCS_G6_CHIV_PLACEMENTS.json | e7855e7947a65676eeebf82425783322e2cc18f1 |

18 ID cũ tham chiếu nguyên blob, giữ nội dung, đáp án và metadata:
- docs/assets/data/practice/20-hinh-hoc-tong-hop-micro-v1.json — efaa4bff821023700381edee0168b294c2d3ea05
- docs/assets/data/practice/20-hinh-hoc-tong-hop-v1-05.json — 5b124db0c1f4d6a4c7ff6e08b9f1a6cbf0ba2a5d
- docs/assets/data/practice/16-tu-giac-v1-02.json — 70f6608bdabb5f37ffb5490caa701cdeba057b80
- docs/assets/data/practice/16-tu-giac-v1-03.json — 39ef7869550abeaa40cf150fde7c61622fd760cf
- docs/assets/data/practice/16-tu-giac-v1-01.json — 0b70aa2d697250b9c8810e1713919404119c1ff4

## Bàn giao học liệu

| Bài | Mạch kiến thức | Core / Luyện tập / Written |
|---|---|---|
| 18 | Tam giác đều, hình vuông, lục giác đều; vẽ, đo, ghép | 5 / 3 / 1 |
| 19 | Chữ nhật, thoi, bình hành, thang cân; yếu tố và dựng/cắt hình | 5 / 5 / 1 |
| 20 | Chu vi, diện tích 5 loại tứ giác; cắt ghép, chiều cao, đổi đơn vị, thực tế | 8 / 6 / 1 |

- 3 bài/12 tab, 12 ví dụ giải, 10 SVG nội tuyến phục vụ đúng lời dẫn. Tự kiểm tọa độ: tam giác đều cạnh 120, cao 60√3; hình vuông 120×120; lục giác đều bán kính 62, góc ở tâm 60 độ; hình chữ nhật cạnh 200 và 100; hình thoi đối xứng có chéo 192 và 120; hình bình hành có các vectơ cạnh đối bằng nhau; hình thang cân đối xứng; hình cắt ghép bình hành có đáy 135, cao 80; hình thoi chiếm nửa hình chữ nhật 216×108; chiều cao hình thang vuông góc hai đáy. Không khẳng định SVG đã render trên web.
- 14 INTERACTIVE mới, 3 Written mới (dựng hình, đo kiểm và bài toán lối đi), 18 câu có sẵn kiểm đề/phương án/key/lời giải. Tự giải từng bài, kiểm đơn vị và điều kiện hình; 3 Written tự đối chiếu rubric, không giả chấm. Giữ kho Written WX20-GEO-003 và WX20-GEO-006 nguyên trạng; không sao chép hai bài đã có.
- 35 ID canonical tại 35 placement chính, 3 FIRST_TRY và 14 SELF_CHECK tham chiếu lại ID, tổng 52 placements. Tự kiểm tra đánh giá cả nhận dạng/tính chất và đo lường, chỉ đối chiếu sau nộp toàn lượt. Không đưa câu đối xứng ChV hay hình không gian lớp trên vào ChIV.
- Các câu cũ được chọn từ CĐ20/CĐ16 theo đúng nội dung thực tế trong SGK, giữ skill và ID gốc. Một số câu CĐ16 có metadata theo chương trình lớp sau hoặc không có grade; placement lớp 6 chỉ áp dụng tính chất trực quan đã dạy, không đổi metadata hoặc cấp Mastery.
- Nguồn đã đóng gói ở cấp tác giả; chưa tích hợp. Adapter pilot hiện chỉ nhận hai chương đầu và một số nguồn legacy CĐ02; cần hỗ trợ đúng nguồn CĐ16/CĐ20 khi tích hợp ChIV, không sao chép câu hoặc thay engine để né. Không sửa runtime, V2, test, workflow, main hoặc deploy. Không suy độc lập/PASS website.
AUTHOR_SIGNOFF: ChatGPT tự kiểm nguồn, không mạo danh reviewer độc lập.

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

Đọc lại bốn tab của ba bài; đối chiếu bổ sung SGK tập một tr.79–80, 82–86; B18 bổ sung đường chéo phụ, B19 diễn đạt đo và góc đối rõ hơn, B20 giải thích công thức diện tích hình thang bằng ghép hai hình. Không đổi đáp án, ID, placement; cập nhật khóa nguồn.

## Rà soát hình THCS — Issue #1206

- B18: render Chromium nguồn SVG ở viewport 390, vùng 350px, nền sáng/tối; chữ O chồng đường chéo hình vuông và các tia lục giác. Dời riêng nhãn O (141,75→151,84; 140,89→140,63), render lại và đối chiếu FNV 5354861c→9e18784f, 7db69139→34dbbc45. Giữ tọa độ hình học, màu, nét, nội dung/đáp án/ID/version/placement. 5 source.blob B18 cập nhật. Đọc trực quan toàn bộ 10 hình ChIV, giữ 8 hình còn lại; đây là render SVG nguồn, chưa phải website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

Chuẩn hóa trường máy đọc từ chính bằng chứng tác giả đã ký ở trên và rà soát hình #1206 (nguồn bàn giao e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 60df9f505cc8730e5e7d654de8ae7e92ab498868). Không sửa bản thảo, item, placement, source lock con, không phải vòng duyệt độc lập hoặc quyền phát hành.

S1 bổ sung / giới hạn: SBT_REFERENCE_GAP_DOCUMENTED — chưa đọc SBT; SGK in 77–97 và bổ sung 79–80,82–86; kiểm hình, dạng dựng/đo/cắt ghép và bài toán diện tích như receipt.
OUTCOME_AUDIT: B18–20: nhận dạng/dựng tam giác đều, hình vuông, lục giác đều và tứ giác; đo, chu vi/diện tích, cắt ghép, đổi đơn vị.
MATH_VERIFICATION: Tự kiểm tọa độ, cạnh/góc, chiều cao, diện tích, 14 INTERACTIVE + 3 Written mới, 18 câu cũ; rà lại B18–20, sửa hình theo #1206 không đổi quan hệ toán.
PED_VERIFICATION: 12 tab/12 ví dụ, 10 SVG, giải thích ghép hình thang, dựng/đo; #1206 10/10 hình nguồn, sửa 2 nhãn B18.
CANONICAL_Q15: 35 ID chính; 3 FIRST_TRY, 14 SELF_CHECK, 52 placements. Giữ ID/kho legacy, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: SELF_CHECK công khai reuse-only, nộp toàn lượt mới phản hồi theo receipt và hợp đồng pilot; Written tự đối chiếu rubric, không giả điểm. Không cấp Readiness chính thức.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — đối chiếu các phát hiện và delta đã chốt trong receipt tác giả; không khẳng định đã kiểm lại toàn bộ toán ngày 08/12, không suy PASS ngoài phạm vi.
