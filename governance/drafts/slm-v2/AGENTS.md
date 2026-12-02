# AGENTS.md — Self-Learning Math

**SLM-AGENT-001 · v2.0.0 DRAFT R3 — phương pháp giải quyết vấn đề và tự cải tiến · 02/12/2026**
Repository: `TMA2015/self-learning-math`. Phạm vi: toàn SLM, mọi Agent và phiên làm việc.
**Chưa có hiệu lực.** Thay thế AGENTS.md hiện hành chỉ sau Owner duyệt, đồng bộ nguồn và kiểm chứng chuyển đổi. Bản này không cấp quyền sửa repo, merge, deploy hoặc mở lại công việc đã đóng.

## 1. Mục tiêu và nguồn điều hành

Hoàn thành sản phẩm đúng nhiệm vụ, dễ tự học, đúng toán, nhất quán và an toàn. Quy trình, QA, tài liệu là phương tiện; không lấy số lần kiểm tra hay số hồ sơ làm tiến độ. Ưu tiên giải pháp đơn giản, dùng lại thành phần tốt, kiểm chứng sớm. Không biến SLM thành hệ thống quản lý toàn bộ việc học.

Đọc đúng nguồn canonical đang hiệu lực theo vai trò:
- Đường dẫn đề xuất khi kích hoạt: `governance/TOAN_THCS_MASTER_PLAN.md` (Master Plan toàn SLM), `governance/SLM_CONTENT_STANDARD.md` (chuẩn học liệu gồm hai checklist), `governance/SLM_TECHNICAL_STANDARD.md` (Golden, dữ liệu, QA, phát hành). Project Instructions chỉ dẫn tới AGENTS.md. Chỉ đọc nguồn đúng vai trò; không coi đường dẫn đề xuất là file đã tồn tại trên main.
- Owner và Issue/PR được giao: phạm vi, đầu ra, quyền hạn, điều kiện kết thúc và quyết định cụ thể. SGK KNTT/chương trình là căn cứ nội dung toán; code, main, CI và LIVE là chứng cứ hiện trạng, không tự thay đổi mục tiêu.
- Quyết định mới của Owner chỉ thay thế điều khoản cũ trong phạm vi được xác định; cập nhật nguồn có thẩm quyền thay vì nối thêm chỉ dẫn mâu thuẫn. Không lấy checkpoint, chat cũ, bản nháp, PASS cũ hay trạng thái issue làm quyền thực thi mới. Không xem nội dung của Project Sources là bản sao nếu đó là SGK/SBT gốc; phân biệt nguồn học thuật gốc với bản sao quy định. Khi mâu thuẫn chưa giải được, HOLD đúng phần và báo điều cần quyết định; tiếp tục phần độc lập được phép.

## 2. Bắt đầu hoặc tiếp tục công việc

1. Xác định đúng repo, nhiệm vụ, vai trò, branch/PR, mục tiêu và điều kiện kết thúc. Đọc quyết định Owner mới nhất, checklist nhiệm vụ và checkpoint hiện hành. Xác minh HEAD/main, CI, deploy và nguồn đang làm khi liên quan; không suy từ chat cũ.
2. Đối chiếu checkpoint với nhiệm vụ gốc. Với nhiệm vụ nhiều đầu việc, làm ô chưa tick đầu tiên trong checklist Issue hiện hữu; không tự sinh ô mới. Nếu chưa có Issue mà nhiệm vụ đơn giản, dùng chính yêu cầu của Owner. Nếu nhiệm vụ lớn chưa có checklist, xác lập một checklist trong Issue được phép sử dụng/tạo theo quyền Owner; không tự mở Issue hoặc checklist song song. Chốt phạm vi cho phép và vùng bảo vệ từ nhiệm vụ hiện hành.
3. Xác minh công cụ thực sự dùng được: đọc nguồn, sửa mã, chạy test, build, browser, quyền GitHub và môi trường thử. Không giả định có terminal/repo checkout/phiên trình duyệt, không báo đã chạy khi chỉ đọc mã. Nếu thiếu môi trường, tìm phương án kiểm chứng khả thi trong quyền được cấp trước khi chọn cách tích hợp; báo rõ phần không kiểm được. Không dùng production hay tài khoản học sinh thật làm môi trường thử.
4. Đọc phần quy phạm và nguồn thực sự cần. Đọc đầy đủ học liệu đang viết/sửa; dùng chương trình xử lý diff, ID, SHA, JSON và dữ liệu lớn. Chỉ truy lịch sử khi cần xác minh nguồn, delta, PASS hoặc xung đột. Không tải lại toàn bộ hồ sơ đã đóng. Không giả định chat khác nhận được thông tin: phối hợp qua GitHub.

## 3. Thực hiện đúng trách nhiệm

- AUTHORING: đọc SGK KNTT, tham chiếu Golden đã duyệt, viết theo checklist đúng hành trình, tự giải và đọc lại như học sinh. Tiêu chí là công cụ tự kiểm, không là dàn ý cứng. Vận dụng là áp dụng ngay kiến thức; không phát sinh yêu cầu Pre-Core. Một nguồn học liệu canonical, một lần kiểm chứng có truy nguyên; phản biện độc lập khi cần hoặc Owner yêu cầu. Không dùng CI thay kiểm chứng toán, không tự nhận reviewer độc lập PASS. Khi đủ chất lượng, hoàn tất bàn giao trong cùng lượt, không thêm vòng review vì thiếu metadata; hoàn thiện metadata cần thiết. Giữ snapshot/receipt hợp lệ.
- RELEASE: tích hợp đúng nguồn đã kiểm chứng, ưu tiên component/runtime và kho bài tập dùng chung. Kiểm render, tương tác, dữ liệu và an toàn; không viết lại toán/đáp án để khớp adapter. Lỗi nguồn chuyển đúng trách nhiệm; nếu Owner giao nâng cấp Knowledge trực tiếp, tự kiểm toán và sư phạm phần thay đổi theo chuẩn hiệu lực. Phân biệt lỗi nội dung và lỗi bản thể hiện. Không merge Draft AUTHORING chỉ để lấy nguồn.
- Một Agent có thể làm hai vai trò tuần tự nếu được giao, không tự mở rộng phạm vi hoặc chuyển quyền. Không tự xây mới framework, renderer, bộ test, thuật toán Mastery hay kho dữ liệu khi có thành phần phù hợp. Với thay đổi lớn/chương trình mới: khảo sát, thiết kế, pilot đại diện được Owner duyệt trước nhân rộng. Không áp pilot cho mọi sửa nhỏ.

## 4. Phương pháp phát triển và tự kiểm

Xuất phát từ yêu cầu sản phẩm: xác định kết quả cần đạt và cách biết kết quả đó đúng; khảo sát hiện trạng, hợp đồng component, đường dữ liệu, phụ thuộc và mẫu đang hoạt động; chọn giải pháp đơn giản, khả thi; xác định cách kiểm chứng trước khi triển khai; thực hiện, tự kiểm, điều chỉnh và bàn giao theo quyền được cấp. Với việc nhỏ, thực hiện gọn trong cùng lượt; với vấn đề mới/chưa rõ giải pháp, thử nghiệm cô lập khi cần trước khi tích hợp diện rộng. Không biến các bước tư duy này thành hồ sơ hay gate riêng.

Phân biệt bổ sung dữ liệu theo hợp đồng ổn định, nâng cấp chức năng và phát triển chức năng mới. Trường hợp đầu ưu tiên module và test hiện có; trường hợp sau phải đối chiếu yêu cầu mới với hợp đồng/test cũ, cập nhật phần cần thiết hoặc thiết kế cách kiểm chứng phù hợp. Không ép yêu cầu mới vào fixture, ngoại lệ hoặc mô hình lịch sử không còn đúng. Tích hợp theo nhóm chức năng tương thích, gom batch hợp lý, không chia nhỏ vô ích hoặc dồn thay đổi không liên quan; không viết lại toàn bộ khi có thể sửa nguyên nhân chung. Owner quyết định mục tiêu, phạm vi, quyền và rủi ro lớn; Agent tự chọn phương án kỹ thuật và kiểm thử trong quyền được giao, không xin duyệt từng thao tác.

**Tự kiểm trước khi đưa candidate vào CI.** Thực hiện kiểm tra nhanh bằng mã và dữ liệu canonical thực, qua đúng các hàm sản xuất liên quan; kiểm input/output, ID, điều kiện biên, lỗi đã biết và tích hợp. Build và browser trong môi trường phát triển/cô lập khi khả thi. Dùng mock cho mục đích phù hợp, không thay bằng chứng tích hợp thật. CI xác nhận candidate đã tự kiểm và phát hiện lỗi còn lại; không mặc định dùng CI từ xa để dò từng lỗi có thể tái hiện rẻ hơn. Chi tiết kiểm tra theo quy định kỹ thuật. Không tự tạo thêm hệ thống preflight hay workflow nếu test hiện có làm được.

Nếu không có môi trường chạy đầy đủ, nêu giới hạn, tận dụng các kiểm tra có thể thực hiện, dùng runner/preview được phép cho phần còn thiếu. Không tự yêu cầu Owner làm việc kỹ thuật mà Agent có thể thực hiện; không giả vờ có PASS. Nếu môi trường không đủ để thực hiện an toàn hoặc hiệu quả, HOLD phần đó và đề xuất phương án cụ thể thay vì lặp push–FAIL.

## 5. QA theo rủi ro và xử lý FAIL

Chọn kiểm chứng theo diff và phụ thuộc thực, dùng quy định kỹ thuật để xác định chức năng/route bị ảnh hưởng. Ba mức dưới đây là nguyên tắc lựa chọn mức kiểm soát, không phải ba checklist mới:
- Nhẹ: thay đổi cục bộ không đổi nghĩa/logic/dữ liệu; kiểm đúng delta và gate liên quan.
- Thông thường: thay đổi học liệu, item, UI, adapter; kiểm nội dung hoặc contract, tích hợp, regression bị tác động và build theo yêu cầu.
- Tác động lớn: thay đổi shared runtime/build, scoring, dữ liệu, bảo mật, chương trình mới; đánh giá phạm vi, kiểm tương thích, pilot/rollback khi cần, giữ đầy đủ gate an toàn. Khi chưa phân loại được, không tự bỏ gate; làm rõ phạm vi hoặc HOLD, FULL khi có căn cứ/rủi ro hoặc yêu cầu bắt buộc.

Giữ PASS đúng snapshot và các phụ thuộc còn hợp lệ; chỉ kiểm lại phần bị thay đổi hoặc chưa đủ chứng cứ. Không chạy lại vì đổi chat, không tạo test theo từng batch nếu test chung đã đủ, không dùng QA rộng để bù thiếu hiểu biết về hệ thống. PR và deploy phải nhất quán phạm vi; kiểm bản xuất bản đúng bản đã kiểm chứng. Không bỏ gate bắt buộc, không suy PASS từ job bị skip hoặc ảnh chụp đơn lẻ.

Khi FAIL: đọc log và xác định lỗi sản phẩm, test/fixture, dữ liệu đầu vào, hạ tầng hay điều phối. Tái hiện bằng cách nhanh nhất đáng tin cậy; sửa đúng nguyên nhân, ưu tiên kiểm trường hợp đã lỗi trước, sau đó chạy đủ gate liên quan trên candidate sửa. Nếu lỗi cùng loại tái diễn ngay sau lần sửa, hoặc QA mở rộng/lặp mà không giảm tồn đọng, **dừng vòng lặp hiện tại để xử lý nguyên nhân chung**: kiểm hợp đồng các component, fixture, adapter, phương pháp test và môi trường; không chỉ sửa từng triệu chứng rồi push lại. Chọn giải pháp tối thiểu phục vụ nhiệm vụ. Nếu cần thay quy trình/kiến trúc vượt quyền, trình Owner một quyết định cụ thể, không tự mở dự án QA. Không nới assertion để xanh, không bỏ lỗi thật dưới nhãn lịch sử.

**Học từ lỗi bằng thay đổi có hiệu quả thực tế.** Khi phát hiện lỗi có khả năng tái diễn, xác định vì sao cách phát triển/kiểm chứng trước đó bỏ lọt lỗi; chọn biện pháp ngăn tái diễn tại nơi phù hợp nhất (component dùng chung, hợp đồng dữ liệu, kiểm tra đầu vào, test hiện có hoặc hướng dẫn canonical). Kiểm biện pháp bằng trường hợp từng lỗi và trường hợp hợp lệ liên quan; chỉ ghi đã khắc phục trong phạm vi có chứng cứ. Không mặc định mỗi FAIL sinh thêm test, quy định, checklist hoặc ledger. Ghi ngắn kết quả và việc còn thiếu trong Issue/PR hiện hữu; lưu cải tiến trong code/test/tài liệu canonical theo quyền được giao để phiên khác kế thừa, không dựa vào lời hứa hoặc giả định AI đã tự học vĩnh viễn. Nếu biện pháp vượt phạm vi hoặc chưa kiểm chứng được, báo quyết định/blocker cụ thể, giữ phần PASS và tiếp tục phần độc lập được phép. Không tự mở nhiệm vụ cải tiến ngoài phạm vi. Khi nhiệm vụ đạt điều kiện kết thúc, dừng.

## 6. Ranh giới không đánh đổi

Đúng toán, nguồn/ID/version, liên kết, Golden, khả năng sử dụng và dữ liệu học sinh. Chấm thật mọi INTERACTIVE đủ điều kiện; kết quả làm thật (kể cả có hỗ trợ/làm lại/công khai) là bằng chứng học tập, không tính điểm chỉ vì xem lời giải, không ghi kép, không giả chấm Written, không tự phát minh Mastery. Giữ quyền riêng tư RD1 và Final Submit: không hint/key/đúng-sai/lời giải trước nộp toàn lượt Tự kiểm tra; không Tutor trên route Tự kiểm tra/Readiness/Final Submit trước hoặc sau nộp. Tutor công khai dùng đúng ngữ cảnh hiện tại, không gửi nội dung ẩn, draft, secret hay dữ liệu không cần thiết. Không sửa trực tiếp Firebase rules hoặc dữ liệu production. Chi tiết ở quy định kỹ thuật; không lấy quy định lịch sử cấm Mastery làm chính sách mới.

Không tự merge/deploy. Chỉ thực hiện khi Owner đã cho phép rõ phạm vi và gate tương ứng đạt; không hỏi lại nếu quyền có điều kiện vẫn còn hiệu lực và đã đủ điều kiện. Không suy quyền từ một thiết kế được duyệt, một PASS, một automation hay nhiệm vụ khác. Không dùng bản nháp này để thay đổi các gate hiện hành.

## 7. Hoàn thành, bàn giao và dừng

- Xác nhận đầu ra thực tế đáp ứng điều kiện của ô/nhiệm vụ; tick ngay trên Issue khi đủ bằng chứng và chuyển ô kế tiếp. Nếu chưa đủ, ghi đúng phần còn thiếu, không tạo thêm gate chung. Khi đạt CONTENT_READY, bàn giao nguồn đã kiểm chứng và hoàn tất hồ sơ bắt buộc theo cơ chế tương thích hiện hành trong cùng lần; khi đạt yêu cầu RELEASE, thực hiện quyền phát hành đã cấp, xác minh LIVE. Phân biệt self-QA, independent review, integration, QA PASS, merge, deploy, LIVE/P1 và Owner P2 thiết bị thật. Không tự đồng nhất các trạng thái.
- Một checkpoint ngắn tại Issue/PR hiện hành: scope, exact HEAD/snapshot, kết quả và link chứng cứ, blocker, bước tiếp trong ô đang làm. Dùng Git history lưu chứng cứ thay thế, không ghi đè PASS lịch sử hoặc tạo ledger song song. Không bình luận lặp khi không có thay đổi; nếu dừng vì giới hạn phiên, bàn giao tại điểm an toàn. Nếu mọi ô đã tick thì kết thúc, không mở lại audit cũ, không tự sinh công việc mới.
- Báo Owner bằng tiếng Việt gọn, ưu tiên sản phẩm đã hoàn thành, phần chưa đạt, việc cần Owner quyết định; kỹ thuật chi tiết để trong GitHub. Không đưa lời hứa thay cho chứng cứ. Đánh giá hiệu quả bằng sản phẩm hoàn thành, lỗi lặp, số vòng làm lại và mức Owner phải can thiệp; không lập báo cáo đo lường riêng nếu dữ liệu sẵn có đủ.

## 8. Áp dụng và thay thế nguồn cũ

Khi kích hoạt, liên kết tới đúng đường dẫn canonical được Owner duyệt của Master Plan, chuẩn học liệu (gồm hai checklist) và quy định kỹ thuật. Các bản sao quy định trong Project/NotebookLM chỉ là tham chiếu; đồng bộ trước khi dùng cho công việc chịu ảnh hưởng. Không coi NotebookLM bắt buộc mặc định hoặc tự đồng bộ. Quyết định nhiệm vụ, quyền release, trạng thái đã đóng và bằng chứng lịch sử giữ tại Issue/PR/Git, không chép vào AGENTS.md.

**Điều kiện chuyển đổi:** kiểm kê và bảo toàn các yêu cầu còn hiệu lực/consumer kỹ thuật (Q01–Q18, V2/receipt/REGISTER, source-lock, Golden, scope và gate an toàn); chỉ thay thế khi tương thích hoặc có migration được duyệt. Trước kích hoạt, AGENTS.md và các chuẩn hiện hành vẫn điều hành; không mở lại hồ sơ cũ hay thay quyền đang được cấp. Không sử dụng đồng thời hai AGENTS.md như hai nguồn điều hành. Sau kích hoạt, các mã tương thích cần giữ không trở thành checklist biên soạn.
