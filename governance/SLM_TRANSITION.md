# SLM — Hồ sơ chuyển tiếp THPT 1.0 và nâng cấp THCS

**Trạng thái:** Owner 06/12/2026 — có hiệu lực khi PR kích hoạt được merge vào main và các kiểm tra phạm vi quản trị đạt; không cấp quyền sửa học liệu, runtime, dữ liệu hoặc tự phát hành. Một chat ChatGPT nhận từng nhiệm vụ và làm tuần tự. SGK và Chuyên đề là hai hành trình cho học sinh, không phải hai luồng thực thi. Bảo toàn THPT 1.0; không sửa giao diện, học liệu, runtime hoặc dữ liệu học sinh trong lô quản trị.

## THPT 1.0: mốc đầu tiên cần giữ

Mốc 1.0 là tên quản trị của **bản THPT hiện tại đã phát hành**. Không đổi số phiên bản runtime, item IDs, URL hoặc gắn lại nhãn PASS. Nguồn `b331317064c84c405c5de8d0a6da9d41e43cc7eb`, bản xuất bản `0c299cc69733d5bd23d0672d886361789f57267a`, [release #1164](https://github.com/TMA2015/self-learning-math/pull/1164), [publish](https://github.com/TMA2015/self-learning-math/actions/runs/47529652740), [điều phối/phê duyệt Visual R3](https://github.com/TMA2015/self-learning-math/pull/1091).

| Giữ gần điểm vào | Cách dùng |
|---|---|
| [Bản thảo Kiến thức SGK](https://github.com/TMA2015/self-learning-math/tree/b331317064c84c405c5de8d0a6da9d41e43cc7eb/docs/thpt-preview/sgk), [bản thảo Kiến thức CĐ](https://github.com/TMA2015/self-learning-math/tree/b331317064c84c405c5de8d0a6da9d41e43cc7eb/docs/thpt-preview/chuyen-de) và tài sản hình đã phát hành | Giữ bản đang dùng và nguồn gốc cần để sửa/kiểm toán đúng phiên bản. Không đọc mọi bản vòng đầu khi nhận nhiệm vụ mới. |
| [Kho bài tập canonical](https://github.com/TMA2015/self-learning-math/tree/b331317064c84c405c5de8d0a6da9d41e43cc7eb/prototypes/thpt/shared-items/exercise-bank), tài liệu/nguồn tự luận được tham chiếu | Giữ ID, version, placement, blob và tham chiếu lịch sử cần để đọc lại hoặc quay lui. Không biến bản Markdown sinh từ kho thành nguồn thứ hai. |
| Visual R3 và R3 bổ sung đã duyệt tại #1091, các thành phần thật của bản 1.0 | HTML mẫu là chuẩn hiển thị và bản dựng thật là chứng cứ. Không dùng các mẫu/preview cũ như chỉ dẫn mới. |
| [AGENTS](../AGENTS.md), [Master Plan](TOAN_THCS_MASTER_PLAN.md), [Chuẩn học liệu](SLM_CONTENT_STANDARD.md), [Chuẩn kỹ thuật và QA](SLM_TECHNICAL_STANDARD.md), [Project Instructions](SLM_PROJECT_INSTRUCTIONS.md) | Bộ quy tắc mới đưa cách xây và triển khai SGK/CĐ vào hai checklist trong một chuẩn. Chưa thay các gate kỹ thuật đang áp dụng. |
| [Q01–Q18](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/prototypes/thpt/THPT_UNIFIED_LEARNING_CONTENT_STANDARD_v1.0_20261102.md), [checklist SGK](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/prototypes/thpt/SGK_11_12_AUTHORING_CHECKLIST_OWNER_RESET_20261122.md), [checklist CĐ](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/prototypes/thpt/THPT_TOPIC_AUTHORING_CHECKLIST.md), [source-lock V2](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/prototypes/thpt/THPT_TWO_LANE_SOURCE_LOCKED_HANDOFF_CONTRACT_v2_20261102.md), [REGISTER](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/prototypes/thpt/release-queue/REGISTER.md) | Giữ yêu cầu chất lượng/tham chiếu còn giá trị hoặc có test, build, receipt, manifest, provenance phụ thuộc. Đọc đúng điều khoản cần dùng; không khôi phục hai luồng giao việc hay lặp duyệt học thuật. |
| [AGENTS cũ](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/AGENTS.md), [handoff cũ](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/docs/collaboration/current-handoff.md), [quy trình điều phối hai nhánh](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/prototypes/thpt/release-queue/README.md), bản nháp/nhật ký vòng trước | Lịch sử để truy nguyên trong Git, không là tài liệu vào việc hay nguồn backlog. Không làm thư mục lưu trữ mới bằng cách chép file. Chỉ gỡ file khỏi working tree sau khi xác minh không có consumer, tài sản duy nhất hoặc nghĩa vụ giữ; không xóa lịch sử Git. |

## Phân loại hồ sơ tại bước 1 — 06/12/2026

**Điểm vào duy nhất:** README → AGENTS/main → Master Plan, Chuẩn học liệu, Chuẩn kỹ thuật, Project Instructions và hồ sơ này → [Issue #1166](https://github.com/TMA2015/self-learning-math/issues/1166). Không sử dụng các checkpoint/task board, nguồn Project Context hoặc quy trình phân vai cũ để giao việc hoặc khôi phục PAUSE/backlog.

| Nhóm | Quyết định |
|---|---|
| Bộ 5 nguồn điều hành và hồ sơ chuyển tiếp | Giữ và cập nhật đúng nguồn; không sinh bộ chuẩn THCS riêng. |
| `CURRENT_PROJECT_CHECKPOINT_20261021_W8_W9.md`, `PROJECT_OWNER_DIRECTION_20261021.md` | Hồ sơ lịch sử ngày 21/10; không còn checkpoint hiện tại hay thẩm quyền mới. Nội dung W8/W9, 74 Written và lệnh defer cũ không là trạng thái hiện hành. |
| `docs/collaboration/current-handoff.md`, `docs/collaboration/task-board.md`, `docs/collaboration/index.md`, các protocol/relay và `docs/assets/data/collaboration/project-context.json` | Lịch sử/phối hợp cũ; không dùng để điều hành. Project Context v1.0.169 vẫn trỏ handoff/chuẩn cũ và là asset dưới docs; không xóa hoặc chỉnh asset/route công khai trong nhiệm vụ hồ sơ. Xử lý link/consumer tại lô UI hoặc nhiệm vụ kỹ thuật được cấp quyền. |
| `governance/NOTEBOOKLM_REVIEW_WORKFLOW.md` và bản review rules v1.2 thời 04–18/10 | Giữ quy tắc chuyên môn/handoff còn phù hợp; tham chiếu Master Plan v1.2.1 và mô hình review cũ không có hiệu lực điều hành. Khi dùng NotebookLM, chọn đúng bản Master Plan hiện hành và phạm vi theo chuẩn mới; không tự tuyên bố NotebookLM đã đồng bộ. |
| Q01–Q18, V2, REGISTER, Golden, nguồn source-lock/receipt/test | Giữ phần hợp đồng và chứng cứ còn consumer; phân vai hai luồng không còn hiệu lực. Không gỡ vì đổi tên chuẩn. |
| `docs/roadmap/`, `docs/collaboration/`, `review-packets/`, `prototypes/`, `content-staging/` | Phân biệt dữ liệu/nguồn duy nhất, test/receipt/provenance, nội dung người học với hồ sơ lịch sử. Không đọc toàn bộ làm lệnh mới, không nhân bản thư mục archive. Chỉ gỡ file có chứng minh không còn consumer và không chứa nguồn duy nhất. |

Snapshot cây main `8f6a5b1c575cb5b673c5fec098cfeae61e32e3cd`: 3.548 blob, gồm 302 trong review-packets, 650 prototypes, 48 content-staging, 593 scripts, 1.897 docs. Các số này là kiểm kê đường dẫn, không là số hồ sơ lỗi thời. Chưa có checkout đầy đủ để quét phụ thuộc nội dung toàn repo; tìm kiếm connector không đủ chứng minh không có tham chiếu (ví dụ current-handoff đã có liên kết từ nguồn khác). HOLD xóa vật lý các file chưa xác minh; ưu tiên chặn việc dùng sai nguồn bằng điểm vào canonical, không sao chép lịch sử. Chi tiết checkpoint tại Issue #1166.

## Kiểm kê sơ bộ — đầu vào để đánh giá kế hoạch THCS

**Học theo lớp:** [điểm vào lớp 6–9](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/docs/hoc-theo-lop/index.md) tổ chức theo KNTT nhưng hiện dẫn tới Core theo chặng của CĐ, chưa phải chuỗi trang Kiến thức SGK bốn tab cho từng bài. Đọc [coverage matrix](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/docs/assets/data/curriculum/kntt-coverage-matrix-6-9-v1.json) và [kiểm kê nguồn bài](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/review-packets/math-post87-curriculum-ux/01_LIVE_78_ROW_SOURCE_EVIDENCE_MATRIX_R1.json) cùng nhau. Không lấy “có Core theo lớp” làm “đã biên soạn Kiến thức từng bài”.

**Mốc kiểm kê source/live:** 25/25 CĐ có tệp Kiến thức, Luyện tập và Tự kiểm tra riêng; 23 CĐ có route Core. Có tệp riêng chưa có nghĩa học sinh thấy ba luồng rõ ràng hoặc bố cục đã thống nhất. Đối chiếu Git: 364/364 asset trong bốn thư mục curriculum/practice/assessment/written-exercises trùng blob giữa main và gh-pages. Thư viện tự luận giữ đúng blob của mốc 87 bài. Kiểm kê 23/10 có 39 chương/78 nhóm bài: 40 nhóm có thẻ giao với dải bài, 27 có thẻ theo ngữ cảnh lớp/bài, 11 chỉ có giảng dùng chung của CĐ; đủ 78 hàng có manifest luyện tập theo CĐ nhưng chưa chứng minh câu phù hợp từng bài. Ba mươi ba hàng có giao vị trí tự luận. Đây là bằng chứng nguồn, không phải kiểm sư phạm, browser hay đầy đủ học liệu SGK; đặc biệt hàng lớp 9 được gộp ở cấp chương. Không suy rằng toàn bộ bài tập đã nối đúng.

**Học theo CĐ:** Các trang hiện hành là nguồn bản thảo để rà và gom, không phải mẫu bố cục mới. Giữ nội dung đúng hữu ích, đối chiếu SGK và bỏ phần lặp/không còn chức năng khi có căn cứ. Core, Luyện tập, Tự kiểm tra có phạm vi khác nhau; chỉ nối đúng phần, không nhân bản câu, không đổi dữ liệu hoặc đánh đồng Readiness với Tự kiểm tra học tập.

| Hồ sơ quá cũ | Kết luận sau đối chiếu hiện trạng |
|---|---|
| [#153](https://github.com/TMA2015/self-learning-math/pull/153) · CĐ24 | `MOD24V1__058` đã không còn hai phương án tương đương ở source xuất bản; không nhập bản cũ. `MOD24V1__069` vẫn ghi tổng 300.000đ cho 40 món với đơn giá 5.000đ/12.000đ, không có nghiệm nguyên. Đưa đúng ID vào phần kiểm kê lỗi nguồn CĐ24, không sửa điểm hoặc nhập PR cũ. |
| [#155](https://github.com/TMA2015/self-learning-math/pull/155) · CĐ24 | `MOD24V1__024` vẫn mơ hồ tổng quãng đường, `MOD24V1__040` vẫn dùng `x>0` dù `x<2` làm phần “đã làm” vượt một công việc. Giữ hai ID là lỗi nguồn cần xử lý khi được giao, không nhập nguyên bản cũ. |
| [#565](https://github.com/TMA2015/self-learning-math/pull/565) · Readiness riêng lớp 9 CĐ23 | Bản nháp thử chế độ Readiness với gate riêng, không phải Kiến thức, không phải Tự kiểm tra học tập, chưa có quyền phát hành; các nguồn route/assessment chính của candidate không có trên baseline main. Lưu liên kết và bằng chứng, không mang qua như hạng mục nâng cấp bắt buộc. |

Ba tệp JSON của các ca CĐ24 có blob trùng giữa baseline main và gh-pages; không suy ca nào đã được gắn đúng vào mọi luồng thực hành. Không đóng nhầm lỗi nguồn còn tồn tại khi đóng PR lịch sử. Không đánh giá lại bản THPT 1.0 đã nghiệm thu. Chốt danh sách hiện trạng, phạm vi và thứ tự trước khi làm giao diện.

## Nguồn SGK xác minh tại bước 1

Mục lục bản KNTT do NXB Giáo dục Việt Nam cung cấp (kiểm trực tiếp ảnh trang in; không lấy bộ sách khác có cùng tên). 39 chương, 151 bài đánh số; không tính các mục Luyện tập chung, Bài tập cuối chương và Hoạt động thực hành trải nghiệm là bài Kiến thức mới mặc định. Dải bài theo thứ tự chương, dùng làm danh mục đầu vào; tên bài và nội dung lấy trực tiếp từ SGK khi biên soạn.

| Lớp | SGK tập 1 / tập 2 | Dải bài theo chương | Số bài |
|---|---|---|---:|
| 6 | [T1](https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777) p.4 / [T2](https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-hai.4699864675) p.3 | 1–7; 8–12; 13–17; 18–20; 21–22; 23–27; 28–31; 32–37; 38–43 | 43 |
| 7 | [T1](https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-7-tap-mot.4714106181) p.4 / [T2](https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-7-tap-hai.4700015846) p.3 | 1–4; 5–7; 8–11; 12–16; 17–19; 20–23; 24–28; 29–30; 31–35; 36–37 | 37 |
| 8 | [T1](https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-8-tap-mot.4700097446) p.4 / [T2](https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-8-tap-hai.4700102182) p.3 | 1–5; 6–9; 10–14; 15–17; 18–20; 21–24; 25–29; 30–32; 33–37; 38–39 | 39 |
| 9 | [T1](https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-9-tap-mot.4714692201) p.4 / [T2](https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-9-tap-hai.4714699696) p.3 | 1–3; 4–6; 7–10; 11–12; 13–17; 18–21; 22–24; 25–26; 27–30; 31–32 | 32 |

Đối chiếu máy với `docs/assets/data/curriculum/kntt-grade{6,7,8,9}-map.json` tại main 8f6a5b1: lớp 6/7/8 có 31/21/16 nhóm, mở rộng các dải số bài (kể cả nhóm không liên tục) khớp từng chương, không thiếu/trùng số bài; lớp 9 có 10 chương nhưng chưa tách mapping từng bài, cần tách khi làm SGK 9. Không chỉnh mapping runtime trong bước 1. Chưa có chuỗi 151 bản thảo Kiến thức bốn tab riêng tại đường dẫn học theo lớp; nguồn Core/CĐ hiện hữu phải rà và tái dùng, không xem là đã đủ 151 bài. Chuẩn hóa tên chương/bài theo SGK khi viết.

SBT: các trang chi tiết sách của NXB có mục Bài mẫu SBT; chưa xác minh bộ SBT đầy đủ 8 tập. Nguồn SBT toàn văn phải được chốt theo đúng lớp/tập trước lô bài cần dùng; không suy Bài mẫu là toàn văn. Chưa đọc kiểm toàn bộ kiến thức 151 bài hoặc cấp PASS học thuật. Không đăng nguồn riêng tư lên repository.

## Kiểm kê định lượng nguồn THCS hiện hành — bước 1

Snapshot main 8f6a5b1, gh-pages 0c299cc6: cây đầy đủ, 364/364 blob curriculum/practice/assessment/written-exercises khớp. Đọc 25 trang bai-tap, 25 tu-kiem-tra, loader và tất cả 24 manifest được route tham chiếu; đọc 124 chunk nguồn, kiểm số lượng, ID và version (không suy PASS học thuật). CĐ01 là bản đồ, không có Practice bank; CĐ22 giữ THPT-Bridge.

| Nguồn | Số lượng | Kết quả kiểm kê |
|---|---:|---|
| Kiến thức/Luyện tập/Tự kiểm tra CĐ | 25/25 mỗi loại | Giữ nguồn, chuẩn hóa UI sau |
| Core | 23 workspace, 130 thẻ hiển thị | 473/473 micro ID được tham chiếu đúng; CĐ20 có overlay v2 10 thẻ/29 câu, giữ 5 thẻ legacy read-only |
| Practice | 24 manifest, 124 chunk, 3.174 item | Tất cả count khớp; ID không thiếu/trùng, namespace tách biệt; phiên bản manifest không đồng nghĩa version chunk (1–6) |
| Readiness công khai | 21 assessment v1, 237 item | ID không thiếu/trùng; 4 trang không dùng engine Readiness: CĐ01/22/24/25 |
| Written | 87 item, 22 CĐ | 87 ID duy nhất, trạng thái APPROVED đã lưu; 38 item có 39 KNTT placements; 5 item có figure_uri; schema catalog 1.0.0, không có version riêng từng item |
| Anchor | 11 entry, 10 đại diện | Catalog tham chiếu nội dung/đề thi, không cộng như 11 câu mới |
| Luyện tập hỗn hợp lớp 6 | 10 ID qua 6 nguồn/8 nhóm | Hai danh sách nội bộ khớp; không cộng như ngân hàng mới |
| Đề CĐ25 | 3 đề, 35 vị trí câu | Giữ exam engine/đề/đáp án; chưa xác định trùng nội dung với kho |

Practice CĐ02–25 theo thứ tự: 149, 126, 142, 120, 120, 121, 132, 129, 120, 132, 123, 156, 140, 124, 120, 132, 132, 147, 195, 134, 120, 120, 120, 120. Manifest trực tiếp CĐ02–03 v4; auto-loader CĐ04 v6, CĐ21 v2, các CĐ05–20 và 22–25 v1. 31 manifest trên cây, 24 hiện hành, 7 không được tuyến Luyện tập hiện tại chọn; không xóa nếu consumer khác/lịch sử chưa kiểm. 232/3.174 item có kntt_placements hoặc curriculum.grades ngay trong record, không đồng nghĩa 232 có placement bài học chính xác; phần còn lại có thể có mapping ngoài record. Không dùng số lượng để suy thiếu bài hay yêu cầu viết thêm.

Nguồn: `docs/assets/data/practice/`, `curriculum/topic*-learning-workspace.json`, `curriculum/topic20-core-display-v2.json`, `assessment/*-core-v1.json`, `written-exercises/written-exercise-library-v1.json`, `anchors/anchor-catalog-v1.json`, `class-mixed/g6-pilot-v1.json`, `exams/topic25-exams-v1.json` dưới docs/assets/data; route `docs/kien-thuc/`, `practice-auto-loader.js`, `topic-workspace-v1.js`. Các bản assessment candidate, nội dung giấy legacy và đối chiếu trùng đề khác ID không được cộng vào 3.174+473+237+87=3.971 record có ID của bốn nguồn trên. Chưa lập crosswalk đầy đủ ở mức từng item ↔ từng bài SGK; thực hiện placement theo lô bài khi soạn và rà trùng nội dung khi gom kho chung. Không copy câu, đổi ID, scoring, version hoặc truy cập dữ liệu học sinh. Giữ ranh giới các nguồn Readiness, không chuyển câu private/candidate sang Tự kiểm tra.

## Tài sản và chức năng phải bảo toàn khi chuyển Golden

Nguồn visual chính xác: [Owner PASS #1091, 03/12](https://github.com/TMA2015/self-learning-math/pull/1091). Đã lấy lại cả hai tệp Library và tính SHA256 trên bytes thật: `SLM_THPT_Visual_Prototype_R3.html` = `601e85a97e23c8c228152d637b1e496285a99a2ca9b6e3cda47e731a07534400`; `SLM_THPT_Visual_Prototype_R3_bosung_R2.html` = `e2ecf1a057abb65733e5d2c60c328807af4d56f906080df89800b42e0971af39`, đều khớp Owner PASS. Giữ nguyên hai bản tham chiếu; không tạo visual standard mới, không nhập HTML demo vào runtime. Mở lại đúng hai Library reference tại #1091 khi thực hiện bước 2. Baseline production lấy đúng THPT 1.0 đã phát hành.

| Nhóm nguồn | Phải giữ khi áp dụng UI |
|---|---|
| `docs/hoc-theo-lop/`, `docs/kien-thuc/`, mapping KNTT, Core workspace, skill taxonomy | ID, dải bài, liên kết sâu, anchor và ngữ nghĩa lớp/chuyên đề. CĐ20 overlay v2 và lịch sử Core không được mất. |
| `site-design-system.css`, `thpt-golden-runtime-v1.js`, renderer THPT theo wave, shell/menu hiện hành | Lấy đúng component/thành phần THPT 1.0, không sao chép demo làm engine. Kiểm phụ thuộc selector/route khi tích hợp; chưa sửa shared CSS/JS. |
| `practice-auto-loader.js`, `practice-engine-v2.js`, `topic-workspace-v1.js`, `assessment-engine-v1.js`, Written renderer | Đủ luồng chọn câu, luyện theo skill, input/chấm/feedback, gợi ý, tự đối chiếu, submit và history. Giữ mode riêng, không biến Readiness thành Practice. |
| `learner-evidence-v1.js`, `local-progress-backup-v1.js`/UI, `math-progress-dashboard-v1.js` | Giữ ID, version, hợp đồng ghi nhận, dữ liệu localStorage hiện hành và backup/restore; không regrade hoặc tự thay Mastery. Kiểm trên dữ liệu thử cô lập, không đọc dữ liệu học sinh. |
| `floating-ai-tutor-v1.js`, policy/context schema | Giữ Tutor theo ngữ cảnh, không lộ đáp án trong bài kiểm tra được bảo vệ; không sửa provider/config. |
| Hình, biểu đồ, mô hình | Tài sản chung toàn repo: diagrams 129, geometry 76, images 238, infographics 102, visuals 39, modeling 3, probability 4, statistics 11; 25 file Math Lab (không suy là 25 mô hình THCS). 5/5 figure_uri của Written có file đích. Giữ nguồn hình và URI, chỉ rà tính đúng/hiển thị theo bài được giao, không xóa vì đếm asset. |

Điều kiện bàn giao bước 2: giữ Golden R3 + bổ sung đúng hash và snapshot, áp dụng giao diện với dữ liệu THCS đại diện; kiểm shell, catalog/lớp/chương, SGK 4 tab, CĐ tối đa 2 cấp, Practice/END/Written, điều hướng và hành vi hiện hữu. Trạng thái đặc thù chưa có mẫu thì HOLD phần đó, Owner chốt mẫu. Không mở lại QA toàn THPT vì hồ sơ. Bước 1 chỉ kiểm nguồn/ID/đường dẫn và phân loại phụ thuộc; chưa chạy browser/CI sản phẩm, chưa kiểm toàn bộ nội dung toán, chưa chứng minh đầy đủ placement hoặc dedup nội dung. Không yêu cầu hoàn tất di trú kho trước UI/SGK. SBT toàn văn và kiểm phụ thuộc trước xóa vật lý là phần còn thiếu; không chặn các phần UI độc lập, không tự mở nhiệm vụ tiếp theo trước Owner.

## Thứ tự nâng cấp THCS — Owner chốt 06/12/2026

Bước 0 đã được Owner chấp thuận trong cuộc trao đổi đánh giá kế hoạch ngày 06/12/2026; quyết định và nhiệm vụ kế tiếp được ghi tại [Issue #1166](https://github.com/TMA2015/self-learning-math/issues/1166). Bảo toàn THPT 1.0; không suy phê duyệt kế hoạch thành quyền merge/deploy hoặc quyền thay đổi dữ liệu.

**Đích thống nhất:** Dùng chính giao diện, cấu trúc và component Golden THPT 1.0, chỉ bổ sung đặc thù THCS cần giữ; không thiết kế lại. SGK: thẻ lớp 6–9 → tổng quan lớp/thẻ chương → tổng quan chương/thẻ bài Kiến thức, Core/Luyện tập, Tự kiểm tra. Trang Kiến thức đúng bốn tab theo Chuẩn học liệu. CĐ: danh mục thẻ 25 CĐ (giữ nhóm phù hợp), mỗi CĐ ba trang Kiến thức, Luyện tập, Tự kiểm tra; Kiến thức dùng tab ngang thích ứng tối đa hai cấp như THPT. Không giữ 9–11 mục cũ chỉ vì từng có; bỏ mục/thông tin trùng chức năng, ghi chú quản trị, lời diễn giải tiêu đề và mọi thông tin không phục vụ trực tiếp việc đọc, hiểu, học toán. Nguồn hiển thị chỉ ghi một lần ở cuối đơn vị khi cần; provenance chi tiết lưu ngoài lời học sinh. Chuẩn hóa tên trang/tab/đầu mục dùng chung toàn SLM, theo chuẩn và Golden hiện có.

**Nguồn duy nhất:** Một bản thảo Kiến thức canonical cho mỗi bài SGK hoặc CĐ; mỗi bài tương tác hoặc tự luận có một nguồn canonical và một phiên bản hiện hành. Mọi thay đổi trực tiếp vào nguồn đó; bản hiển thị/projection không là bản thảo thứ hai. Có thể còn phân tán ở giai đoạn đầu; gom kho chung sau, giữ ID, version và chứng cứ lịch sử phục vụ đọc đúng kết quả cũ. Không di trú toàn bộ kho như điều kiện bắt đầu Kiến thức.

1. **Dọn hồ sơ, kiểm kê và chuẩn bị nguồn** (#1166). Giữ nguồn đang dùng, tài sản duy nhất, PASS và consumer; kết thúc candidate cũ không còn là cách thực thi. Đối chiếu SGK/SBT KNTT đến từng bài, nguồn bản thảo, Core, Luyện tập, Tự kiểm tra, Written, hình, placement, chức năng và dữ liệu cần bảo toàn. Phân rõ có/thiếu/lỗi/chưa xác minh; kiểm kê placement sớm để biết phạm vi phù hợp, không di trú kho ở bước này.
2. **Áp dụng Golden THPT 1.0 cho THCS.** Kế thừa shell/nút/tab/thẻ/nhãn, điều hướng, modal, typography và hành vi đã nghiệm thu; mẫu HTML thống nhất chỉ để xác nhận các màn hình THCS và đặc thù cần giữ, không phát minh giao diện khác. Owner duyệt mẫu; pilot tích hợp đại diện số học và hình học trên môi trường cô lập, kiểm luồng SGK/CĐ, công thức, hình, tương tác, dữ liệu thử và responsive trước nhân rộng. Chưa chọn bài/chương pilot tại bước 1.
3. **Soạn Kiến thức SGK theo Lớp → Chương → Bài** (mặc định lớp 6, 7, 8, 9). Mỗi bài bám SGK KNTT; đúng bốn tab, lời giảng phù hợp lứa tuổi, chỉ nội dung phục vụ học sinh. Nối Core/Luyện tập đã có theo ID/kỹ năng/phạm vi; bổ sung bài tập khi có thiếu hụt thực chất và quyền tương ứng. Dùng chương làm đơn vị hoàn thiện, không yêu cầu một PR/CI mỗi bài.
4. **Phát hành SGK** theo lô chương/nhóm tương thích khi nguồn đủ, không chờ đủ bốn lớp; giữ URL/dữ liệu và quyền Owner. Xác định hợp đồng Tự kiểm tra cuối chương sớm; chỉ hiển thị hoạt động sẵn sàng, không suy PASS từ manifest theo CĐ.
5. **Chuẩn hóa rồi phát hành lại 25 CĐ.** Một bản thảo Kiến thức mỗi CĐ; tái dùng nội dung tốt, tổ chức lại mạch và bỏ phần trùng/thừa, giữ ranh giới CĐ22/CĐ24/CĐ25 và các lớp kiến thức. Đúng ba trang; không Core riêng trong hành trình CĐ mới, giữ deep link/URL Core lịch sử hoặc chuyển hướng đúng nội dung. Không nhân bản bài tập.
6. **Hoàn thiện kho bài tập chung và Tự kiểm tra cuối chương.** Kiểm ID/nguồn/version/placement, giữ lịch sử và nguồn duy nhất; không nhập câu Readiness riêng tư hoặc chưa được phép. Bổ sung đúng phần thiếu; không đổi schema, điểm hoặc Mastery chỉ để đồng nhất.
7. **Nghiệm thu THCS 1.0** (tên mốc quản trị, không đổi version runtime): hai hành trình hoàn chỉnh, đúng chuẩn, trải nghiệm thực, bảo toàn dữ liệu/chức năng, quyền riêng tư và tương thích THPT; kiểm đúng bản được phép phát hành.
8. **Nghiên cứu tương tác** sau mốc trên, ưu tiên hình học nếu có ích; không tự đổi engine.

PR #153, #155, #565 đã đóng unmerged; ba lỗi CĐ24 nêu ở phần kiểm kê chưa được coi đã sửa. Phân số không phải chương được chọn để biên soạn trước; ví dụ cũ chỉ minh họa một ca nghiệm thu có thể dùng khi phù hợp.

## Điều kiện kích hoạt tài liệu

#1157/#1164 là tiền lệ dùng lại bằng chứng PR đúng bản đã phát hành. Kiểm tra cục bộ trên bảy đường dẫn Markdown RC cho kết quả PR `FULL / SHARED_OR_UNRECOGNIZED_CHANGE` và push `DEPLOY_REQUIRED / SITE_OR_UNKNOWN_CHANGE_REQUIRES_FULL_DEPLOY_QA` mặc dù không chạm website. Lô kích hoạt sửa định tuyến PR/push dùng chung danh sách đường dẫn quản trị non-site, giữ fail-closed; yêu cầu kiểm thử ca âm runtime/đường dẫn lạ, kiểm manifest/V2 và QA reader, không build/deploy website nếu chỉ thay quản trị. Không nới gate sản phẩm. Giữ Q01–Q18/V2/REGISTER và bằng chứng tương thích; đồng bộ điểm vào Project sau khi main được kích hoạt. Chỉ tuyên bố cơ chế QA sản phẩm chung đã thay thế khi có một lô sản phẩm thật đi từ PR đến LIVE, không dùng PASS cũ cho thay đổi khác. Với lô quản trị, xác minh main và gh-pages không đổi, không phát hành lại website.
