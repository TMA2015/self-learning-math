# Kho bài tập THPT dùng chung — nguồn canonical

Kho đã phát hành (R01) và xác minh nguồn LIVE (R02) theo [#1091](https://github.com/TMA2015/self-learning-math/pull/1091). R03 xác lập quyền quản lý duy nhất, không phát hành lại học liệu. Phạm vi: 22 CĐ, 24 chương SGK, 3 nhóm bổ sung; 2.562 ID (2.237 interactive, 325 Written/Anchor), 4.309 placement theo snapshot nghiệm thu.

## Nơi duy nhất được sửa nội dung bài tập

- `items/`: một record theo ID chứa đề, lựa chọn, đáp án, gợi ý, lời giải, version; không nhân bản theo SGK/CĐ.
- `written-references.json`: mỗi ID tham chiếu đúng một nguồn Written/Anchor canonical do kho quản lý; sửa đề/lời giải/rubric tại nguồn được chỉ định, không chép lần hai. Nếu nguồn nằm trong bản thảo cần dọn, R04 bảo toàn hoặc chuyển nguyên vẹn vào `written/` và cập nhật binding trước khi bỏ bản sao.
- `placements/`: collection, role, order, outcome/skill, D6 và liên kết ngữ cảnh; tham chiếu ID, không chép đề/đáp án.
- `schema.json`: hợp đồng dữ liệu hiện có; không tạo chuẩn học thuật mới.
- `import-manifest.json`: trạng thái và checkpoint hiện hành; số liệu import lịch sử không thay thế kiểm kê thật.

Bản thảo hiện hành chỉ quản lý Kiến thức, ví dụ giảng giải, hình và lời dẫn; bài tập dùng ID tham chiếu sau R04. Projection sinh tự động từ kho và placement; không sửa tay hoặc đồng bộ ngược đề/key/solution vào bản thảo. Không duy trì nguồn dự phòng độc lập. R04 xử lý nội dung trùng và dependency cũ, không xóa nguồn Written duy nhất hoặc snapshot/nhánh lịch sử. Giữ ID, version, key, rubric, URL, D6.

## An toàn và truy xuất

Tuân thủ Q01–Q18 và quyết định owner mới nhất tại #1091/AGENTS.md. INTERACTIVE chấm và ghi evidence theo runtime hiện hữu; tự kiểm tra chỉ hiện đáp án sau nộp toàn lượt; Written tự đối chiếu, không giả chấm. Không thay RD1 private, Final Submit chính thức, Firebase, Mastery hoặc dữ liệu học sinh. auto_grade=false trong snapshot AUTHORING là khóa staging.

Hồ sơ AUTHORING #1090 và signed source/receipt/handoff giữ nguyên. [Manifest trước R03](https://github.com/TMA2015/self-learning-math/blob/7d1db8fc8236df3f6b0fcb53c55ec2667c33690e/prototypes/thpt/shared-items/exercise-bank/import-manifest.json), blob `e1f16d106932b28536b8035d97afba278745500d`, lưu nguyên vẹn toàn bộ authority/audit/tiến độ cũ. Manifest trước thu gọn tại db24d69c05e230f1e50fb51d94b7b30ab37cf1f9. Đọc checklist #1091 và checkpoint mới nhất; không mở hồ sơ song song, không kiểm toán lại phần PASS. R04/R05 còn lại; không tự merge/deploy ngoài quyền owner.
