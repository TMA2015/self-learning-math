# BÀN GIAO — SLM bổ sung dạng bài tự luận THCS R2
Ngày 22/12/2026. Phạm vi yêu cầu Owner: khôi phục các dạng bài đã lưu ở CĐ THCS cũ, đối chiếu và bổ sung khoảng thiếu tự luận. Gói này chỉ bổ sung 14 bài đã lựa chọn, không mở lại toàn bộ học liệu.

## Phán quyết và khóa nguồn
- Packet: SLM-THCS-WRITTEN-SUPPLEMENT-R2; snapshot kiểm kê 730bc69f6b14f9eb182641765a60ee90d4bc2f0b.
- Candidate: `SLM-THCS-Bien-soan-tu-luan-R2.md`; SHA256 `a3c0113ced59553e239dd350cdf0f3734c113426d1a6221ede8e7a5f30150b93` (nguyên vẹn bản đã gửi phản biện).
- Báo cáo phản biện: `NotebookLM-R2-PHAN-BIEN.txt`; SHA256 `76f9ce0ba68c6d1b6c066e838ce4bf54813f3eb1d44a261ad2e6abc805db0c0f` (nguyên văn người dùng chuyển).
- Reviewer: PASS B01–B14, P0=0, P1=0, P2=0, không yêu cầu sửa; B15/B16 HOLD. Báo cáo ghi mã gói và SHA256 bản nền 5054bcf39d0d3af9ffed9cdedb1a10269fdb8065fe0f5abe80bbd111ae037e43 (khớp tệp bản 1), không ghi SHA candidate R2. ChatGPT đối chiếu nội dung từng bài và các dấu hiệu delta (đặc biệt B03 kẹp 6 trường hợp, B05 hình học, B13 tỉ lệ gốc, B14 rubric) với R2 rồi khóa tệp bằng SHA trên. Không gán SHA candidate do ChatGPT tính thành dữ liệu do reviewer cung cấp. Không có thay đổi đề, đáp án, lời giải, rubric sau review. Hình mới là hiện thực hóa đặc tả đã duyệt, kiểm tọa độ và kiểm hình riêng, không tuyên bố reviewer đã xem SVG.
- Nguồn học thuật: reviewer chưa đọc được trực tiếp 8 PDF bổ sung hoặc trang SGK/SBT nguyên bản. Không tuyên bố đã xác minh tần suất thi hoặc dẫn chiếu cấp trang. B15/B16 HOLD; B03 và bài hình tổng hợp là vận dụng/ôn thi tự biên soạn, không đặt thành yêu cầu Core. Kiểm tra vị trí chương theo ma trận KNTT hiện có trên main blob 2935f58925918674b5bacd2d8743d5526283adba; ma trận là chứng cứ mapping dự án, không thay SGK gốc.
- ACADEMIC_VERDICT: PASS (phạm vi B01–B14, đối chiếu receipt có giới hạn nêu trên). CONTENT_READY_FOR_INTEGRATION: YES trong phạm vi này. RELEASE_AUTHORIZATION: NO. MASTERY_ACTIVATION: NO. Không coi học liệu cả THCS hoặc phạm vi HOLD đã đạt. Nếu gate hiện hành cần receipt đúng một trường metadata cụ thể, xử lý đúng bằng chứng còn thiếu; không bịa verdict, không hạ gate, không phản biện lại toàn bộ học liệu vì metadata.

## Gói sử dụng
1. Markdown R2 nguyên vẹn là nguồn nội dung đã phản biện.
2. `R2-import-payload.json` là dữ liệu trích xuất bằng chương trình từ R2, gồm 14 đề/đáp án/lời giải/rubric/gợi ý/lỗi và ánh xạ dự kiến dưới đây. Dùng để nhập vào schema hiện hữu, không đưa file transfer này thành kho thứ hai hay tạo schema/runtime mới. Đối chiếu nội dung với Markdown; nếu cần chuyển delimiter MathJax thì chuyển không đổi nghĩa. Không copy metadata vào đề học sinh. Hai loại hình minh họa thực hiện đúng field và vị trí; figure URI theo chuẩn hiện có, alt đầy đủ.
3. Hình SVG dùng style bài tự luận hiện hành (tham khảo wx14-tri-001). B04: hình đề chỉ đánh dấu giả thiết. B05: hình đề không vẽ đường tròn BHKE, không có tâm I/bán kính cần suy ra. B10: hình chỉ được hiển thị **sau khi mở Đáp án/Lời giải/Đối chiếu**, không ở đề; nếu renderer không có slot hình lời giải, có thể bỏ hình B10 (tùy chọn), không đưa vào đề. Giữ tỷ lệ, nhãn và nền dễ đọc cả giao diện sáng/tối; dùng component/asset path hiện hành. Không thay bằng hình tự sinh hay sửa giả thiết.

## Ánh xạ tích hợp
Một bài Written thường = một nguồn canonical; cùng item có placement SGK/CĐ phù hợp, ngoài Tự kiểm tra và ngoài Bài mỏ neo. Danh sách SGK ở đây ghi bài tham chiếu; chỉ đặt một lần trên trang Tự luận chương, không nhân bản theo số bài tham chiếu. CĐ đầu tiên là CĐ chính; nếu có CĐ thứ hai thì dùng thêm placement cùng ID, không tạo bài trùng. Các skill trong payload là mã tham chiếu có thật ở ma trận đã đọc, Cá đối chiếu với registry/các consumer hiện hành để chọn mapping hợp lệ, không kích hoạt taxonomy và không thêm skill mới chỉ vì tên dạng R0 khác. Giữ Core/Vận dụng theo chuẩn hiện hành, không coi tất cả Written là Core bắt buộc.

| Mã bản thảo | Lớp · Chương · Bài tham chiếu | Chuyên đề | Mức sử dụng | Nguồn |
|---|---|---|---|---|
| B01 | 9 · III · Bài 9 | CT11 | Vận dụng; ôn thi tự biên soạn | Nội dung mới |
| B02 | 9 · III · Bài 9 | CT11 | Vận dụng; ôn thi tự biên soạn | Nội dung mới |
| B03 | 9 · III · Bài 9 | CT11 | Vận dụng mở rộng; không Core | Nội dung mới |
| B04 | 8 · IX · Bài 34 | CT17 | Vận dụng đồng dạng | Nội dung mới |
| B05 | 9 · IX · Bài 29 | CT19, CT20 | Vận dụng tổng hợp; ôn thi tự biên soạn | Nội dung mới |
| B06 | 9 · I · Bài 2 | CT09 | Củng cố cơ bản | 09-WR-06 |
| B07 | 9 · I · Bài 2 | CT09 | Củng cố và vận dụng | 09-WR-05 |
| B08 | 9 · I · Bài 3 | CT09 | Vận dụng lập hệ | 09-ENT-02 |
| B09 | 8 · VII · Bài 28, 29 | CT10 | Vận dụng hàm số bậc nhất | Nội dung mới |
| B10 | 9 · VI · Bài 18, 19 | CT10, CT12 | Vận dụng phối hợp | Nội dung mới |
| B11 | 9 · VI · Bài 19 | CT12 | Củng cố cơ bản | Nội dung mới |
| B12 | 6 · VII · Bài 31 | CT03 | Vận dụng thực tế, không tuyên bố Core bắt buộc | Nội dung mới |
| B13 | 6 · VII · Bài 31 | CT03, CT24 | Vận dụng phần trăm liên tiếp | Nội dung mới |
| B14 | 8 · II · Bài 6 | CT05 | Vận dụng hằng đẳng thức | Nội dung mới |

B06/B07/B08 lấy nguồn lịch sử `docs/kien-thuc/09-he-phuong-trinh/bai-tap.md#09-WR-06`, `#09-WR-05`, `#09-ENT-02`. Đã đối chiếu snapshot: đúng dữ kiện và đáp án; R2 bổ sung cách giải thích, kiểm nghiệm, rubric. Kiểm registry/placement hiện tại xem có canonical cùng bài không, tái dùng theo contract, bảo toàn ID/version/history. Nếu ID lịch sử không phải ID runtime thì giữ liên kết/provenance tới ID cũ, dùng quy tắc đăng ký hiện hành, không ghi đè ID đang tồn tại hay cấp ID trùng. 11 nội dung mới + 3 nội dung tái sử dụng không đồng nghĩa số ID mới chắc chắn là 11 hay 14. Báo số thực tế. B15/B16 không đăng ký/cấp ID/hiện thẻ/ghi Mastery.

## Tích hợp và QA (Cá phụ trách)
- Đọc AGENTS.md main và contract Written/QA đang hiệu lực; xác minh HEAD, một nguồn runtime của từng bài, route SGK/CĐ, mapping và ID phù hợp. Kiểm trùng thực chất với nguồn mới hơn snapshot R0 nếu có. Dùng cơ chế projection, component Golden, trang Tự luận, renderer, MathJax hiện có. Không đổi UI/cách chấm chung, ID/URL đang dùng, lịch sử, Mastery, dữ liệu học sinh, gate QA, bài mỏ neo. Không bổ sung dạng ngoài gói. Không biến Written thành MCQ hay tự chấm.
- Tích hợp đủ 14 nội dung theo mapping. Đề, đáp án, lời giải, gợi ý, lỗi, rubric từng bước đều phải có, chấp nhận phương pháp khác đúng; giữ nguyên ý toán và điểm trong R2, không tạo đáp án trên hình đề. Đối chiếu bằng chương trình với payload. Đảm bảo các thao tác tự luận tự đối chiếu theo giao diện chuẩn, không ghi điểm thành thạo. Các route SGK/CĐ cùng bài không làm phát sinh bài trùng hoặc ghi nhận kép.
- Dùng hồ sơ phản biện còn hiệu lực; không viết lại, không chạy phản biện lại 14 bài. Nếu phát hiện sai lệch thực chất hoặc trùng trong main mới, báo đúng item về ChatGPT và tiếp tục phần độc lập; không quyết định thay bài. Nếu cần đăng ký scope QA, thêm đúng phạm vi theo gate hiện hành, không hạ cổng.
- Tự kiểm dữ liệu, khóa đủ ID/placements, số lượng 14 và rubric; build, kiểm các route/luồng bị ảnh hưởng bằng Chromium và WebKit, kiểm hẹp/rộng, công thức và hình rõ, không lộ lời giải; kiểm regression/phần bảo vệ theo gate. Gom 1 PR; CI chính thức một lô sau preflight. Chưa merge/deploy tới khi Owner cho phép.
- Báo một lần: PR, commit, bảng 14 mã Bxx → ID thực, tất cả placement thực, số mới/tái dùng, PASS còn hiệu lực, biên nhận gate/build/browser, các điểm chưa đạt/HOLD. Sau phát hành theo quyền Owner, kiểm LIVE đúng bản và cập nhật đối chiếu độ phủ R0 theo bằng chứng ID thực tế; không tuyên bố tất cả dạng đã phủ khi chưa đối chiếu.

Không tự mở nhiệm vụ QA mới hoặc viết lại quy định/học liệu ngoài phạm vi.
