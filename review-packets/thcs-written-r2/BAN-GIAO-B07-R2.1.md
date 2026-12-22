# Bàn giao delta B07 — R2.1 · 22/12/2026

## Phạm vi và nguồn khóa
- Nhiệm vụ đang do Cá tích hợp: gói bổ sung 14 bài tự luận THCS R2, một PR duy nhất; Owner đã chọn chờ B07 thay thế để đủ 14.
- Packet độc lập: SLM-THCS-WRITTEN-SUPPLEMENT-R2-B07-DELTA-R2.1.
- Candidate nguyên vẹn: SLM-THCS-B07-R2.1-Delta.md, SHA256 d23c24b9d646ff4622a446811482d5fd0a2ba3dc146ea6222a7f480ec9ec1a84.
- Nguồn R2 gốc: SHA256 a3c0113ced59553e239dd350cdf0f3734c113426d1a6221ede8e7a5f30150b93. Payload R2 đã bàn giao: SHA256 1001df5845dad713c752db4372dd56ba859cac2cf23b7073d44a64209daaaa3c.
- Delta payload R2.1-B07-import-payload.json: SHA256 0bc38c5858074b48870d3cf02f00cd3298cdc45fe23cc7aa66fa9ccf3103c894.
- AGENTS.md main đã đọc: SLM-AGENT-001 v2.0.0, blob 1a88372cc54a63c300fc6e787598a0417818a94c.
- Academic verdict: PASS B07 R2.1, 0 P0 / 0 P1 / 0 P2. Bảo lưu 13 PASS và 2 HOLD từ R2; không giữ PASS cũ làm căn cứ tích hợp B07 cũ. CONTENT_READY_FOR_INTEGRATION: YES (14 bài B01–B14). RELEASE_AUTHORIZATION: NO. MASTERY_ACTIVATION: NO.

## Biên nhận phản biện độc lập (trích báo cáo Owner chuyển trực tiếp ngày 22/12/2026)
Không phải bản chép toàn văn báo cáo. Các đoạn trích dưới đây là căn cứ verdict, không giả lập metadata của NotebookLM.

**Hồ sơ đánh giá:** SLM-THCS-B07-R2.1-Delta.md; packet SLM-THCS-WRITTEN-SUPPLEMENT-R2-B07-DELTA-R2.1.
Nguồn reviewer ghi: Master Plan v2.0.0; Content Standard v1.0; NotebookLM Math Review Rules v1.2; Academic Source and Depth Audit Rules; Written Exercise Library Contract v1; SGK Toán 9 KNTT Tập 1, Chương I, Bài 2.

> **Kết luận:** Bài B07 thay thế thuộc cùng nhóm kỹ năng SYS-TRANS nhưng tạo ra giá trị sư phạm mới, nâng cao độ phức tạp biến đổi phù hợp với học sinh Lớp 9 mà không trùng lặp với đề mỏ neo.

> **Số lỗi P0 (Sai toán nghiêm trọng / Ngộ nhận toán học):** **0**
>
> **Số lỗi P1 (Thiếu điều kiện / Thiếu trường hợp biên / Sai vị trí):** **0**
>
> **Số lỗi P2 (Khiếm khuyết nhỏ về diễn đạt / Thang điểm):** **0**
>
> **Số lượng yêu cầu điều chỉnh (Revisions Required):** **0**

> **Kết luận chung:** Bài B07 thay thế trong hồ sơ SLM-THCS-B07-R2.1-Delta.md đạt phán quyết **PASS** (0 lỗi). Bài toán đảm bảo tính chính xác tuyệt đối về toán học, nâng cao chất lượng sư phạm và giải quyết triệt để sự trùng lặp với bài mỏ neo WX09-SYS-009. Toàn bộ 14 bài ứng viên tự luận (B01–B14) thuộc gói R2/R2.1 đã chính thức đạt phán quyết **PASS** về mặt nội dung học thuật.

Đối chiếu receipt: reviewer ghi đúng hai phương trình (x+1)/2 - (y-1)/3 = 3 và (x+1)/4 + (y+5)/3 = 2; đúng hệ 3x-2y=13, 3x+4y=1, nghiệm (3;-2), hai phép kiểm nghiệm và rubric 0,40+0,40+0,30+0,30+0,30+0,30=2,00. Phán quyết chỉ áp dụng cho B07 thay thế, các bài còn lại giữ nguyên. Reviewer không cung cấp SHA; SHA candidate và payload trên do ChatGPT tính, đối chiếu với receipt và khóa đúng byte. Không tuyên bố reviewer đã xác minh nguồn cấp trang hoặc đề thi thật. Không dùng phép định thức trong báo cáo như yêu cầu bổ sung cho học sinh; giữ lời giải đã PASS trong candidate.

## Chỉ dẫn tích hợp
1. Dùng delta thay đúng item ref B07 trong payload R2 (không nối thêm thành 15 item). Payload delta chứa 1 item và giữ danh sách HOLD để đối chiếu. Các ref Bxx là mã bàn giao, không phải ID runtime. Giữ 13 item còn lại, các SVG, quyết định mapping và receipt R2 nguyên vẹn. Kiểm SHA trước nhập. Không tích hợp B07 cũ/09-WR-05.
2. B07 mới là NEW_CONTENT, historical_ref null. Toán 9 · Chương I · Bài 2, CT09 Hệ phương trình, mức Củng cố và vận dụng, Written thường (không mỏ neo, không Tự kiểm tra). Dùng skill hiện có trong registry, đúng contract; không cấp mã kỹ năng mới chỉ vì nhóm SYS-TRANS. Cấp ID mới theo cơ chế registry hiện hành, không ghi đè ID cũ. Giữ nguyên WX09-SYS-009 và rubric/nội dung/dữ liệu của bài mỏ neo. Một canonical item, các placement SGK/CĐ phù hợp; không tạo hai bản sao. Không có hình minh họa mới.
3. Nhập đề, đáp án, lời giải, sáu tiêu chí rubric 2,00 điểm, ghi chú chấp nhận cách khác đúng, gợi ý và lỗi từ payload, đối chiếu candidate; không biên soạn lại. Giữ MathJax, giao diện Golden, ID/URL hiện hành, lịch sử, cơ chế chấm điểm và Mastery. B07 không tự chấm và không thay chính sách Written.
4. Tổng phạm vi lô: 14 nội dung, 12 NEW_CONTENT (B07 là bài mới), 2 REUSE_HISTORICAL (B06/B08), B15/B16 HOLD. Số ID runtime thực tế theo registry. Không tạo thêm PR hoặc vòng phản biện.
5. Kết hợp phần B07 vào công việc Cá đang làm; tự kiểm không trùng và đủ 14, các placement/ID, rubric và hiển thị công thức. Hoàn thành preflight/build/browser Chromium/WebKit và QA gate hiện hành cho cùng một candidate, tái sử dụng bằng chứng còn hiệu lực, chạy CI chính thức sau khi gom đủ. Báo PR, commit, bảng ánh xạ ref→canonical ID và kết quả gate. Chưa merge/deploy khi Owner chưa cho phép.

## Tự kiểm gói delta
- Candidate trùng SHA bản đã gửi reviewer; chương trình tách trường Markdown, rubric và tạo JSON, giữ nguyên nội dung toán.
- Thay thử duy nhất B07 vào bản payload R2: đủ 14, 12 mới + 2 tái sử dụng; 13 item khác và 2 HOLD bằng dữ liệu gốc.
- SymPy trước phản biện xác nhận phép biến đổi và nghiệm (3;-2); tổng rubric 2,00; MathJax delimiter/environment cân bằng. Không thay thế QA runtime của Cá.
