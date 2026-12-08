# Toán 6 · Chương V — bàn giao nguồn biên soạn 1.0.1

AUTHOR_SELF_QA_RECEIPT — 06/12/2026  
PHẠM VI: SGK KNTT lớp 6 Chương V, Bài 21–22.  
CHUẨN: governance/SLM_CONTENT_STANDARD.md trên main; mẫu ChIV và yêu cầu Owner về đồng bộ hình.  
S1_RECEIPT: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; đọc trực tiếp ảnh trang in 98–109 (B21, B22 và Luyện tập chung) ngày 06/12/2026. Chưa đọc SBT. Ví dụ, sơ đồ, bài tập mới tự biên soạn.  
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED (tự kiểm nguồn; không phải independent review hoặc READY V2).  
VERSION: 1.0.1

## Nguồn duy nhất và khóa phiên bản

| Tệp canonical | Git blob |
|---|---|
| THCS_G6_CHV_B21_CANONICAL.md | ed9cc78ac843f3527da0eb90c2816e53fe256e68 |
| THCS_G6_CHV_B22_CANONICAL.md | 3ba581a2dfeb337e3a10c01eecbd3cae727ecf58 |
| THCS_G6_CHV_ITEMS.json | dcdd6cccd6e89b02eefa5aada052ea90bbb457b8 |
| THCS_G6_CHV_PLACEMENTS.json | 0eabce87369e7b8ea80ad4ad187ce0bedafe7fa5 |

6 ID cũ tham chiếu nguyên blob, giữ nội dung và metadata:
- docs/assets/data/practice/20-hinh-hoc-tong-hop-micro-v1.json — efaa4bff821023700381edee0168b294c2d3ea05
- docs/assets/data/practice/20-hinh-hoc-tong-hop-v1-05.json — 5b124db0c1f4d6a4c7ff6e08b9f1a6cbf0ba2a5d

## Bàn giao học liệu

| Bài | Mạch kiến thức | Core / Luyện tập / Written |
|---|---|---|
| 21 | Gấp chồng khít; nhận biết, tìm và đếm trục; cắt chữ, vẽ phần đối xứng | 6 / 4 / 2 |
| 22 | Quay nửa vòng, tâm của hình phẳng, vẽ thêm trên lưới, cắt họa tiết, phân biệt trục và tâm | 5 / 4 / 2 |

- 2 bài/8 tab, 7 ví dụ giải, 10 SVG. Bám hình học trực quan, không áp định lý lớp trên làm yêu cầu chứng minh.
- Thực hiện yêu cầu Owner về hình đồng bộ: dùng hình SVG nền trong, nét chính 1.6, nét phụ và trục 1.2, lưới 0.7 mờ, nhãn 13, màu xanh nhạt #3b82f6 opacity .13, chữ/nét currentColor, giới hạn hình 300–330px theo viewBox. Hình cùng phong cách ChIV, không sửa ngược ChI–IV. Không tạo chuẩn hình mới song song; chọn thông số triển khai cho lô này.
- Tự kiểm hình theo phép phản xạ qua d và quay 180 độ qua O: điểm lưới phản xạ giữ hàng/đổi bên; điểm đối xứng tâm đổi dấu cả hai độ dịch chuyển; cánh quạt hai cánh đổi chỗ, hình tam giác không trùng sau nửa vòng, lục giác đều trùng; bốn phần họa tiết được sinh từ cùng đường biên qua hai phép lật. Chưa kiểm browser/render website.
- 13 INTERACTIVE mới, 4 Written mới (vẽ, cắt chữ, vẽ đối xứng tâm, gấp hai lần và so sánh), 6 item cũ đã đọc và đối chiếu đáp án. Không dùng hai câu trùng nghĩa về số trục hình vuông cùng một lô.
- 23 ID chính, 2 FIRST_TRY và 10 SELF_CHECK reuse-only; tổng 35 placements. Tự kiểm toán, lời giải, phương án, rubric; không giả chấm Written. Tự kiểm tra chỉ phản hồi sau nộp toàn lượt.
- Nguồn cấp tác giả đã đóng gói, chưa tích hợp/phát hành. Giữ nguyên ChI–IV, main, runtime, test và workflow. Khi tích hợp dùng nguồn canonical, cần consumer nhận nguồn CĐ20, không nhân bản.
AUTHOR_SIGNOFF: ChatGPT tự kiểm nguồn, không mạo danh reviewer độc lập.

## Rà soát cuối lớp 6 theo Owner — 06/12/2026

B21–22 bổ sung giải thích thao tác vẽ phần đối xứng trên lưới ngay trong Khám phá; chuẩn hóa thuật ngữ đoạn thẳng có hai đầu mút phân biệt. Giữ kiến thức, hình, đáp án, ID và placement còn lại; cập nhật khóa nguồn.

## Rà soát hình THCS — Issue #1206

- B21: render Chromium nguồn SVG ở viewport 390, vùng 350px, nền sáng/tối; hai nhãn A/B đè viền lá, dời x91→111 và x209→189; hai trục ngang minh họa hình vuông/lục giác nối nhau, tách đoạn ở khoảng giữa x204→198 và x200→202. Không đổi quan hệ phản xạ, vị trí điểm, nội dung, đáp án, ID/version/placement. Render lại và đối chiếu FNV 5b59e385→2a05e1eb, 4c0f067→cbf4e2f1; 9 source.blob B21 cập nhật. Đọc trực quan 10 hình ChV, giữ 8 hình còn lại; chưa phải render website tích hợp.

## Đối chiếu metadata V2 — 08/12/2026

Chuẩn hóa trường máy đọc từ chính bằng chứng tác giả đã ký ở trên và rà soát hình #1206 (nguồn bàn giao e891354f270f04a679815abc38f0d9a156b9e794, receipt gốc 56acac05836e6e9106b3cf5ecf1cc146092d3bf6). Không sửa bản thảo, item, placement, source lock con, không phải vòng duyệt độc lập hoặc quyền phát hành.

S1 bổ sung / giới hạn: SBT_REFERENCE_GAP_DOCUMENTED — chưa đọc SBT; SGK in 98–109; dạng gấp/cắt/vẽ/nhận biết và tự kiểm phản xạ/quay được ghi ở receipt.
OUTCOME_AUDIT: B21–22: trục đối xứng qua gấp, tâm đối xứng qua nửa vòng, vẽ trên lưới, phân biệt trục và tâm.
MATH_VERIFICATION: Tự kiểm phản xạ/quay 180 độ, 13 INTERACTIVE + 4 Written mới, 6 item cũ, đáp án/rubric; bỏ trùng nghĩa số trục hình vuông.
PED_VERIFICATION: 8 tab/7 ví dụ/10 SVG, thêm hướng dẫn vẽ trên lưới ở Khám phá; #1206 kiểm 10 hình và sửa 2 hình B21.
CANONICAL_Q15: 23 ID chính; 2 FIRST_TRY, 10 SELF_CHECK, 35 placements. Giữ ID/kho legacy, không nhân bản hoặc cấp Mastery mới.
ASSESSMENT_Q16: SELF_CHECK công khai reuse-only, nộp toàn lượt mới phản hồi theo receipt và hợp đồng pilot; Written tự đối chiếu rubric, không giả điểm. Không cấp Readiness chính thức.
P0/P1 toán phát hiện còn mở trong phạm vi tự kiểm: 0 — đối chiếu các phát hiện và delta đã chốt trong receipt tác giả; không khẳng định đã kiểm lại toàn bộ toán ngày 08/12, không suy PASS ngoài phạm vi.
