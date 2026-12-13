# SELF-LEARNING MATH — MASTER PLAN

**Document ID:** SLM-MASTER-001
**Phiên bản:** 2.0.0 (THPT 1.0 và nâng cấp THCS)
**Ngày:** 05/12/2026
**Owner:** Chủ dự án Self-Learning Math / G Learning
**Trạng thái:** Owner 06/12/2026 — có hiệu lực khi PR kích hoạt được merge vào main và các kiểm tra phạm vi quản trị đạt; không cấp quyền sửa học liệu, runtime, dữ liệu hoặc tự phát hành.
**Loại tài liệu:** Hiến chương sản phẩm và kiến trúc dài hạn.
**Nguồn canonical:** giữ `governance/TOAN_THCS_MASTER_PLAN.md` (tên đường dẫn lịch sử, phạm vi toàn SLM). Đổi tên chỉ khi có nhu cầu và đã xử lý tham chiếu. Chỉ một Master Plan hiện hành.

## 0. Phạm vi và cách sử dụng

Master Plan xác định SLM phục vụ ai, mang lại giá trị gì, có kiến trúc sản phẩm ra sao và phát triển theo hướng nào. Lấy mô hình giáo dục, học liệu và Golden UI đã hình thành ở THPT làm nền tham chiếu, bảo toàn giá trị THCS hiện hữu. Không mặc định mọi cách triển khai kỹ thuật hoặc quy trình lịch sử THPT đều là chuẩn tối ưu.

Master Plan không phải backlog, báo cáo tiến độ, checklist tác nghiệp hay đặc tả kỹ thuật. Phạm vi thực thi và quyền sửa, merge, deploy phải được xác định từ nhiệm vụ và ủy quyền của Owner; tài liệu định hướng không tự cấp những quyền này. Kiến trúc đích không chứng minh chức năng đã tồn tại trên website.

## 1. Sứ mệnh và giá trị sản phẩm

### 1.1. Định danh

**Self-Learning Math (SLM)** thuộc hệ sinh thái **G Learning — Learn · Grow · Go**. SLM là công cụ hỗ trợ tự học Toán miễn phí, có hệ thống, phục vụ học sinh từ lớp 6 đến lớp 12 theo chương trình Kết nối tri thức (KNTT), có thể mở rộng khi có nhu cầu thực tế.

SLM bổ trợ việc học chính khóa. Học sinh còn học ở trường, làm bài tập trên lớp và ở nhà, sử dụng SGK và các nguồn khác. SLM không phải giáo trình chính thức thay thế nhà trường, không phải hệ thống quản lý toàn bộ quá trình học tập, cũng không phải công cụ chứng nhận năng lực Toán toàn diện.

### 1.2. Ba giá trị khác biệt

1. **Khám phá kiến thức:** lời giảng dễ hiểu, bằng văn xuôi mạch lạc, ví dụ trực quan và hình minh họa phù hợp, giúp hiểu những nội dung SGK trình bày cô đọng.
2. **Bài tập tương tác và phản hồi:** học sinh tự làm, được chấm thật, biết đúng sai, xem lời giải hoặc gợi ý đúng thời điểm, kiểm lỗi và luyện lại. Tự kiểm tra nộp toàn lượt mới chấm.
3. **AI Tutor theo ngữ cảnh:** trợ giảng Gemini hiện hữu hỗ trợ giải thích thêm ngay trong phạm vi bài đang học, giúp học sinh hiểu một khái niệm hoặc bước giải. Đây là tính năng tùy chọn, không thay học liệu đã kiểm chứng.

Học liệu cốt lõi vẫn hữu ích khi Tutor không khả dụng. Không mặc định cần dịch vụ trả phí hoặc phụ thuộc độc quyền vào một nhà cung cấp AI.

### 1.3. Quyền lựa chọn của học sinh và giới hạn trách nhiệm

Học sinh có thể học đầy đủ một bài, tra cứu một công thức, chỉ đọc Ví dụ, luyện một nhóm câu hoặc ôn theo Chuyên đề; có thể đến và rời SLM tùy nhu cầu. Không bắt đọc Tab 1 trước Tab 2, không đặt ngưỡng hoàn thành 100% hoặc khóa quyền học vì điểm số. Bốn tab có các chức năng riêng, việc bỏ qua tab không phải lỗi cần ngăn chặn.

Điều hướng rõ và liên kết ôn lại đúng kiến thức giúp người học lựa chọn, không thay họ lập và giám sát toàn bộ kế hoạch học tập. Dữ liệu ít hoặc không đại diện không đủ để chẩn đoán năng lực. Phụ huynh có thể xem thông tin tiến độ đã ghi nhận nếu muốn; chỉ mang tính tham khảo, không phải đánh giá mức chăm chỉ hoặc năng lực toàn diện. Không xác định phụ huynh là nhóm chức năng độc lập cần phát triển dashboard riêng.

### 1.4. Thành công của SLM

Học sinh tìm được phần cần học, hiểu nội dung và biết cách áp dụng, có thể tự làm bài tương tự, nhận diện lỗi và tìm lại kiến thức cần xem. SLM chịu trách nhiệm tạo điều kiện và cung cấp học liệu tốt nhất trong khả năng, không cam kết mọi học sinh sẽ học hoặc đạt kết quả giống nhau.

Khả năng giải thích bằng lời, nhận diện phản ví dụ, giải bài khác ví dụ và tự sửa lỗi là dấu hiệu có giá trị để đánh giá học liệu mẫu. Không biến chúng thành yêu cầu theo dõi bắt buộc từng học sinh. Số trang, số hình, số câu, tỷ lệ đúng hay CI xanh không tự chứng minh chất lượng giáo dục.

## 2. Kiến trúc học thuật: hai hành trình, cùng nền kiến thức

### 2.1. Mô hình THPT làm nền tham chiếu

THPT đã hình thành hai hành trình hoàn chỉnh về học liệu: 79 bài SGK KNTT lớp 10–12 và 22 Chuyên đề, theo phạm vi chương trình đã xác lập. Cấu trúc SGK bốn tab, Chuyên đề ba trang, cách diễn giải Writer First, Golden UI, tương tác và kho bài tập dùng chung là kết quả cần kế thừa. Việc hoàn tất cutover kho chung và dọn nguồn trùng là công việc riêng, không suy từ kiến trúc đích rằng toàn bộ đã nghiệm thu.

| Hành trình | Cách tổ chức | Nhu cầu chính |
|---|---|---|
| SGK (trục ngang) | Lớp → Chương → Bài | Học theo chương trình trên lớp, hiểu bài hiện tại, nắm dạng toán và củng cố thường xuyên. |
| Chuyên đề (trục dọc) | Mảng toán → Nội dung, xuyên lớp khi phù hợp | Tổ chức lại kiến thức, kết nối các phần liên quan, luyện tổng hợp và ôn thi. |

Ở lớp 6, 7, 8, 10, 11, nhu cầu điển hình là học theo SGK. Từ cuối lớp 8 và cuối lớp 11, Chuyên đề có giá trị đặc biệt cho hệ thống hóa kiến thức và chuẩn bị kỳ thi cuối cấp; lớp 9 và 12 tiếp tục học SGK khi cần. Đây là định hướng sử dụng sản phẩm, không phải lịch học bắt buộc hoặc giả định mọi học sinh có cùng khả năng tự học. Học sinh vẫn có thể dùng CĐ để củng cố từ sớm và SGK để ôn một bài cụ thể vào cuối cấp.

Mỗi hành trình phải tự đủ kiến thức trong phạm vi của mình. SGK không chỉ là danh mục trỏ vào Chuyên đề; CĐ không chỉ là bảng công thức hoặc ghép nguyên các bài SGK. Liên kết chéo hỗ trợ học, không thay phần giảng bị thiếu. Hai mạch có thể dùng lời giảng khác nhau cho cùng một khái niệm.

### 2.2. Một Knowledge Graph — nhiều cách trình bày

Hai hành trình dựa trên cùng kiến thức chính thức KNTT và hệ định danh skill/outcome. Bài SGK ↔ skill/outcome ↔ Chuyên đề là ánh xạ nhiều–nhiều, phải có căn cứ nội dung thật. Không nhân bản skill chỉ vì đổi đường học. Phân biệt định danh bài/thẻ, skill và item. Giữ ý nghĩa các ID đã tồn tại.

Quan hệ tiên quyết thực sự khác thứ tự học hữu ích, liên hệ chéo và đường ôn bù. Chỉ xác lập quan hệ có căn cứ; không suy rằng một lỗi chứng minh học sinh yếu mọi skill liên quan. Graph bên trong có thể phong phú nhưng giao diện chỉ hiển thị những liên kết hữu ích, dễ hiểu. Không mặc định phải hợp nhất toàn bộ graph liên cấp ngay để nâng cấp Kiến thức THCS.

### 2.3. Phạm vi kiến thức

SGK và chương trình chính thức xác định kiến thức bắt buộc; SBT, đề thi và nguồn tin cậy giúp tham khảo dạng toán, phương pháp, độ khó và ứng dụng. Phần hỗ trợ, kiến thức tiên quyết, ôn thi và mở rộng phải có vai trò rõ; độ khó hoặc tần suất xuất hiện trong đề thi không tự biến nội dung thành Core. Nhận định về đề thi cần căn cứ trường hợp, địa phương và năm thích hợp. Không áp taxonomy đặc thù THCS cho toàn SLM hoặc tự dùng cùng thang điểm cho chương trình khác.

## 3. Trải nghiệm học tập

### 3.1. Học theo SGK

Trang Kiến thức gồm đúng bốn tab theo mẫu THPT, dùng cho THPT và đích nâng cấp THCS:

| Tab | Chức năng |
|---|---|
| Khám phá kiến thức | Lời giảng giúp hiểu bản chất, mục đích, điều kiện và cách dùng, bằng văn xuôi, ví dụ, hình/bảng/đồ thị khi hữu ích. |
| Kiến thức SGK | Sổ tay tự đủ, đúng các định nghĩa, khái niệm, định lý, tính chất, quy tắc, công thức, điều kiện và ghi nhớ quan trọng. |
| Ví dụ | Giới thiệu dạng toán và phương pháp giải, giúp nhận dạng đề, áp dụng kiến thức bài học và hiểu các bước lập luận. |
| Lỗi thường gặp | Chỉ rõ ngộ nhận/sai lầm toán học, nguyên nhân, hậu quả và cách khắc phục. |

Hai tab đầu đối ứng đủ các ý kiến thức chính theo thứ tự SGK, không bịa đề mục chính thức. Không bắt hai tab có cùng số mục con/hình/ví dụ. Học sinh chọn tab tùy nhu cầu; các tab vẫn phải làm tròn chức năng riêng.

Ngoài trang Kiến thức, SGK có Core (củng cố kiến thức cơ bản của bài), Luyện tập (rèn dạng toán, vận dụng và phối hợp phương pháp) và Tự kiểm tra cuối chương. Cấu trúc này là tham chiếu THPT. Theo quyết định Owner 13/12/2026 tại #1217, SGK THCS có một trang Tự luận mỗi chương; Luyện tập chỉ bài tương tác, tự luận thường đưa về trang Tự luận.

### 3.2. Học theo Chuyên đề

| Trang | Chức năng |
|---|---|
| Kiến thức | Tổ chức theo mạch toán học, đủ các kiến thức SGK trong phạm vi, dẫn dắt bản chất, phát biểu chính thức, ví dụ, Vận dụng và lỗi thường gặp đặt tại nội dung phù hợp. |
| Luyện tập | THPT giữ cấu trúc hiện hành; THCS chỉ bài tương tác. Core là cấp đầu tiên, dùng lại bài Core phù hợp. Bài mỏ neo chỉ tổ chức trong Thư viện. |
| Tự luận (THCS) | Một trang riêng mỗi CĐ, tập hợp thẻ bài tự luận thường từ nguồn chuẩn theo placement, không nhân bản nội dung. |
| Tự kiểm tra | Đánh giá toàn phạm vi CĐ; tự làm, nộp, nhận kết quả và lời giải theo quy tắc đánh giá. |

CĐ không có trang Core riêng. Lỗi thường gặp có thể tích hợp tại mảng kiến thức thích hợp, không ép thêm trang/tab riêng. Mạch CĐ tiến từ nền đến kiến thức mới hoặc từ vấn đề đến công cụ, giải thích mối liên hệ giữa các mảng. Golden CĐ tổ chức tab ngang tối đa hai cấp theo nội dung thực; không ép số mảng/subtab.

### 3.3. Vận dụng, Core và Luyện tập

Vận dụng là hoạt động nhỏ trong mạch giảng: học sinh dùng kiến thức vừa đọc hoặc ví dụ vừa xem để tự giải một bài tương tự nhưng không sao y. Đối chiếu để kiểm kết quả/cách làm sau khi tự thử; Kiểm lỗi khi có ích. Không lộ đáp án trước khi học sinh có cơ hội làm. Không biến Vận dụng thành một bước bắt buộc trước Core, một level mới hoặc một bài kiểm tra đầu vào. Thuật ngữ lịch sử “Tự thử trước Core” không còn là yêu cầu biên soạn.

Core là bài củng cố cơ bản nhất của bài SGK, tương đương về chức năng/mức cơ bản với nhóm luyện tập thấp nhất của CĐ. THPT sử dụng bốn cấp độ bài tương tác theo quy cách hiện hành; không phát minh thêm cấp độ hay quota. Bài tập có thể dùng chung nếu phù hợp kiến thức và mục đích. Học sinh tự chọn làm Vận dụng, Core hoặc Luyện tập khi cần; không ép trình tự.

## 4. Chất lượng học liệu

### 4.1. Writer First

Viết như một người thầy giải thích cho học sinh lần đầu tiếp cận. Dùng tiếng Việt đơn giản, gần gũi, chính xác, có mạch văn tự nhiên. Tiêu chí “là gì, vì sao, dùng thế nào” giúp tác giả tự kiểm chất lượng, không phải các heading bắt buộc. Chia mục theo nội dung Toán, không theo nhãn QA. Không dùng hàng loạt callout, công thức hoặc đầu mục vụn để thay lời giảng.

Giữ đủ các phát biểu chính thức, điều kiện, ngoại lệ; phân biệt trực giác, minh họa và chứng minh. Kiểm đúng toán, ký hiệu, giả thiết, miền xác định, biến đổi tương đương, nghiệm ngoại lai, đơn vị và trường hợp biên khi áp dụng. Lời văn phù hợp với kiến thức và độ tuổi. Ngay cả THPT cũng ưu tiên dễ hiểu; THCS kế thừa phương pháp nhưng không sao chép mức trừu tượng hay độ phức tạp THPT. Không đơn giản hóa đến mức sai bản chất.

Mọi bài phải đúng, đủ và tự học được; bài đơn giản có thể ngắn, bài phức tạp cần giải thích sâu hơn. Không có quota số chữ, hình, ví dụ hoặc tiểu mục. Không giảm chuẩn vì bài ít quan trọng.

### 4.2. Ví dụ và phương pháp giải

Ví dụ minh họa trực tiếp giúp hiểu kiến thức; Ví dụ phương pháp giới thiệu dạng toán, cách nhận diện, chọn công cụ và giải. Đề tự đủ; lời giải đủ bước và rõ lý do. Ưu tiên phương pháp trực tiếp, đơn giản nhất trong phạm vi kiến thức học sinh đã học, đặc biệt phương pháp thuộc bài hiện tại. Chỉ trình bày cách khác khi có giá trị nhận thức thực sự; không yêu cầu nhiều cách giải cho mọi ví dụ.

Phân tích, Kiểm lại, Lưu ý và Vận dụng được dùng đúng lúc, không phải khuôn cứng. Bài vận dụng có khác biệt có ý nghĩa, không lộ kết quả qua hình hoặc lời dẫn. Khi phù hợp, giúp học sinh tiến từ nhận diện công cụ đến phối hợp phương pháp và chuyển giao. Dạng bài, ví dụ minh họa, độ khó và tầng chương trình là các chiều khác nhau; dùng nhất quán tên dạng toán.

### 4.3. Hình và công thức

Hình phục vụ việc hiểu hoặc hệ thống hóa kiến thức. Chọn hình/bảng/đồ thị theo nhu cầu thực, đặt sát lời giải thích, chỉ rõ điều cần quan sát, kiểm đúng ký hiệu, đơn vị, tỷ lệ và quan hệ toán học. Tái sử dụng asset đúng và phù hợp trước khi tạo mới, có chú giải theo ngữ cảnh. Hình vẽ không phải chứng minh; phân biệt giả thiết, dựng thêm và suy luận. Công thức, hình, bảng và infographic phải dễ đọc, không làm lộ đáp án chưa đến lúc xem. Bản in và chỗ ghi chép hữu ích khi phù hợp.

### 4.4. Bài tập và tự luận

Bài tập có đề rõ, đúng toán, đáp án/rule và lời giải được kiểm tra, phân tầng phù hợp; nhiễu có ý nghĩa, không đánh đố bằng mơ hồ. Written có đề, lời giải đủ bước, rubric đúng tổng điểm và chấp nhận phương pháp khác đúng; học sinh có thể làm trên giấy. Không bắt gõ lời giải dài hay nộp ảnh nếu không có nhu cầu thực và năng lực đánh giá đáng tin cậy.

Bài mỏ neo là bài tuyển chọn giải sâu, có nhận dạng, lý do chọn phương pháp, tư duy suy ngược khi phù hợp, gợi ý, lập luận và biến thể; không đồng nhất với mọi bài Written. Theo quyết định Owner 10/12/2026, bài mỏ neo được tổ chức tại Thư viện → Bài mẫu tiêu biểu, không phải nhóm bài Luyện tập SGK/CĐ; giữ liên kết đúng vai trò và một nguồn nội dung. Bảo toàn chuẩn chuyên biệt hiện hữu của bài mỏ neo, đề luyện THCS cho tới khi được thay thế có chủ đích. Phân biệt đề chính thức, mô phỏng có nguồn và đề tự biên soạn; không suy tần suất thi từ đề tự viết. Bài mới có giá trị suy luận, không chỉ thay số.

### 4.5. Xây dựng chuẩn học liệu từ sản phẩm

Mục tiêu là **một chuẩn chất lượng gọn, dễ đọc, đủ dùng**, cùng hai checklist trực quan SGK/CĐ theo chức năng riêng. Lấy học liệu THPT đã hoàn thiện và mẫu Golden được Owner nghiệm thu, hai checklist cuối kỳ và quyết định Owner còn hiệu lực làm cơ sở. Dùng hệ thống tiêu chuẩn lịch sử để đối chiếu, chỉ giữ yêu cầu có giá trị thực chất chưa được bao quát. Không tích lũy thêm lớp tiêu chí, không biến checklist thành cấu trúc lời giảng hoặc nhiều vòng kiểm toán cùng nội dung.

Phân biệt yêu cầu chất lượng toán/sư phạm với quy cách UI, dữ liệu, kiểm thử và phát hành. Chi tiết thuộc nguồn chuyên môn hoặc kỹ thuật có thẩm quyền; không lặp lại trong Master Plan. Q01–Q18 và các hợp đồng hiện hành vẫn có hiệu lực cho đến khi bản thay thế được Owner duyệt và chuyển đổi an toàn; bản này không xóa mã test, receipt hoặc chứng cứ cũ. Khi cần có thể giữ mã tương thích kỹ thuật mà không giữ ý nghĩa tác nghiệp lỗi thời. Không dùng mã lịch sử để tái áp đặt “Tự thử trước Core”.

## 5. Nguồn học liệu và kho bài tập

### 5.1. Một nguồn canonical cho mỗi đối tượng

Mỗi bài SGK và mỗi CĐ có một nguồn bản thảo canonical thống nhất của chính nó (có thể gồm các file cấu thành, không có bản cạnh tranh): kiến thức, diễn giải, ví dụ giảng giải, hình và lời dẫn. Hai đơn vị trình bày khác nhau có thể có lời giảng khác nhau. Kho bài tập quản lý một nguồn nội dung cho mỗi item/version: đề, đáp án/rule, hint, lời giải, rubric khi có. Placement xác định vị trí, nhóm, thứ tự, vai trò sử dụng; không nhân bản câu hoặc ID theo từng hành trình. Written/Anchor dùng chung nguồn, Anchor là vai trò, không phải kho khác.

Bản build, projection và preview là dẫn xuất, không trở thành nguồn cạnh tranh. Không xóa ví dụ giảng giải, kiến thức, hình hoặc nguồn Written duy nhất khi dọn bản sao bài tập. Với Vận dụng, nếu là item của kho thì bản thảo dẫn tới item chuẩn; ví dụ giảng giải thuần túy vẫn thuộc bản thảo. Chỉ dọn phần trùng sau khi xác minh nguồn và các binding liên quan hoạt động thật.

### 5.2. Dùng chung SGK và CĐ

Cùng khung kiến thức KNTT cho phép tái sử dụng bài tập giữa trục ngang và dọc, không nhất thiết mọi bài phù hợp cả hai nơi. Mỗi item có ID, version, skill chính, phạm vi, dạng/mức độ và placement phù hợp. Với Written, `kntt_placements`, `topic_placements`, `prerequisite_skills` và `written_role` giữ ý nghĩa riêng. Bài lớp 8 dùng phân số lớp 6 không tự động thuộc curriculum lớp 6. Không buộc mọi chương trình có cùng một file vật lý hoặc schema nếu chưa cần.

THPT hoàn tất mô hình kho chung INTERACTIVE/Written theo nhiệm vụ hiện hành. THCS ưu tiên tận dụng kho hiện có, khảo sát tương thích trước khi chuyển đổi; không để việc bổ sung Kiến thức bị phụ thuộc vào một dự án di trú bài tập không cần thiết.

### 5.3. Bảo toàn định danh và dữ liệu

Ưu tiên giữ ID và URL cũ; dùng adapter/tham chiếu hoặc redirect khi phù hợp. Khi buộc đổi ID/schema hoặc ý nghĩa đánh giá, cần mapping, version, sao lưu, kiểm tra tương thích và rollback phù hợp với rủi ro. Không lập mapping ID mới chỉ vì chuẩn hóa UI. Không xóa lịch sử điểm hoặc ghi đè bằng chứng cũ; giữ snapshot đã nghiệm thu theo đúng phạm vi. Bảo toàn dữ liệu và tài sản khi chỉnh sửa phần liên quan.

## 6. Tương tác, chấm điểm và Mastery

### 6.1. Chấm thật, phản hồi đúng thời điểm

| Hoạt động | Hành vi |
|---|---|
| Vận dụng, Core, Luyện tập | Mọi INTERACTIVE có key/rule đã kiểm chứng phải được tích hợp để tự trả lời, nộp, chấm thật và phản hồi theo lượt; học sinh chủ động mở lời giải, không tự mở chỉ vì đã nộp. |
| Tự kiểm tra SGK/CĐ | Chọn/đổi đáp án, chuyển câu, nộp toàn lượt rồi mới chấm, hiện kết quả, lời giải và đường ôn lại; trước nộp không hint, Tutor, key hoặc đúng/sai. |
| Khảo thí độc lập (nếu có và được duyệt) | Đúng nguồn, scope, điều kiện độc lập và ranh giới Final Submit; bảo vệ RD1 riêng tư; kết quả là chỉ số riêng, không phải điều kiện của Mastery học tập. |

Written là loại bài tự luận, không phải một mode. Tự đối chiếu rubric là phương thức đánh giá; không gọi điểm tự chấm là điểm hệ thống xác minh. Không thay INTERACTIVE có engine bằng tự đối chiếu chỉ vì câu đã công khai. Bài thực sự chỉ tự làm/tự đối chiếu theo thiết kế có thể dùng Đối chiếu; không giả khả năng chấm tự động. Nếu INTERACTIVE chưa được engine hỗ trợ thì đó là thiếu tích hợp cần xử lý hoặc HOLD đúng item, không tự đổi thành bài đọc lời giải.

### 6.2. Dữ liệu có ý nghĩa nhưng có giới hạn

Kết quả làm thật, kể cả câu đã gặp, đã xem lời giải, có hỗ trợ hoặc làm lại, được ghi nhận theo hệ thống điểm và Mastery hiện có. Lưu bối cảnh khi có dữ liệu; không tính điểm chỉ vì mở lời giải, không ghi kép một lượt qua nhiều placement. Mỗi bài có skill chính được đánh giá; skill hỗ trợ không tự nhận điểm chỉ vì bài tổng hợp đúng. Không phát minh thuật toán Mastery hoặc thang điểm mới khi chưa có căn cứ và quyết định.

Skill, Mastery, điểm và tiến độ là thông tin tham khảo về những gì học sinh đã thực hiện trên SLM, không đại diện đầy đủ cho năng lực hay việc học bên ngoài. Tần suất sử dụng, việc chọn bài dễ/khó, hỗ trợ và làm lại đều ảnh hưởng kết quả. Không suy từ ít lượt dùng rằng học sinh yếu hoặc lười; không so sánh học sinh như một bảng xếp hạng năng lực. Thiếu bằng chứng thì nói chưa đủ dữ liệu.

Mục đích chính của chấm điểm là phản hồi, giúp tự kiểm, phát hiện sai lầm và bớt chủ quan. Liên kết ôn lại hướng đến kiến thức liên quan, có căn cứ, không chẩn đoán chắc chắn từ một câu sai. Không phát triển hệ thống dự báo điểm thi, hiệu chuẩn năng lực toàn diện hoặc giám sát toàn bộ việc học chỉ để tăng chỉ số quản trị. Dữ liệu hiện hữu cần được xử lý chính xác, minh bạch.

## 7. Golden UI và nền tảng dùng chung

Tham chiếu mẫu Golden SGK và CĐ THPT đã nghiệm thu về tab, nhãn, điều hướng, typography, ngữ nghĩa khung 3+1, công thức, disclosure, modal, hành vi chấm điểm, light/slate và responsive. Cùng chức năng ưu tiên cùng component/implementation; không tạo nhiều modal hoặc theme độc lập rồi dùng QA để ép chúng giống nhau. Adapter riêng được dùng khi cần cho dữ liệu/chương trình, phải giữ hành vi chung. Khác bố cục do mục đích học tập không phải lỗi nhất quán.

Tách nguồn nội dung, metadata, renderer/engine, giao diện và dữ liệu. Tái sử dụng thành phần đã kiểm chứng trước; không sao chép nguyên preview CSS hoặc các ngoại lệ kỹ thuật lịch sử chỉ vì THPT-first. Không xây framework mới nếu thành phần hiện hữu đáp ứng tốt. Chi tiết Golden và kiểm thử thuộc hợp đồng kỹ thuật.

Giao diện đọc được trên desktop, iPad, mobile; menu dễ quay về, thao tác cảm ứng phù hợp, chữ/công thức/bảng/hình không tràn, focus/bàn phím và bản in khi hữu ích. Trạng thái lỗi, đang tải, lưu và chấm phải phản ánh việc thật. Bảo toàn hoạt động hiện hữu và dữ liệu khi thay đổi nền tảng.

## 8. AI Tutor, quyền riêng tư và an toàn

Tutor trợ giảng theo yêu cầu tại bài học, giải thích từ đầu khi được hỏi, gợi ý bước phù hợp, ưu tiên phương pháp trong phạm vi kiến thức đang học. Dùng ngữ cảnh có chọn lọc và lời giải canonical khi có; không tự bịa lịch sử học, điểm yếu hoặc quan hệ kiến thức. Không gửi toàn bộ lịch sử/localStorage, dữ liệu không cần thiết, secret hoặc nguồn riêng tư vào context.

Phản hồi trực tiếp của Gemini là giải thích bổ sung, có thể sai. Yêu cầu Tutor tự kiểm phép tính, điều kiện và lập luận khi trả lời, đối chiếu nguồn chuẩn khi có, nói rõ khi không chắc. Không có người hoặc cơ chế độc lập kiểm chứng từng câu trả lời trước khi học sinh xem; không tuyên bố đã xác minh từng bước. Không mở dự án AI thứ hai hoặc symbolic verifier chỉ vì rủi ro chung; điều chỉnh prompt/context khi có lỗi thực tế, nghiên cứu công cụ bổ sung nếu thật sự cần.

Không cung cấp đáp án, hint, đúng/sai, lời giải trước Final Submit của Tự kiểm tra/Readiness; không cung cấp Tutor trên route Tự kiểm tra/Readiness/Final Submit cả trước lẫn sau nộp. Tuân hợp đồng bảo mật và giới hạn dữ liệu; không làm lộ RD1. Không đưa khóa vào repo/client; không can thiệp trực tiếp Firebase rules hoặc dữ liệu production ngoài quy trình được phép. Thay đổi lưu trữ phải bảo toàn dữ liệu, có tương thích/migration an toàn. Không mặc định cần lưu trữ thêm thông tin cá nhân.

## 9. Phương thức phát triển và kiểm soát chất lượng

**Thiết kế trước – mẫu trước – nhân rộng sau.** Với chương trình mới hoặc thay đổi lớn: khảo sát hiện trạng, xác định sản phẩm đích, chọn bài mẫu đại diện (cả Đại số và Hình học khi phù hợp), kiểm trải nghiệm thực tế, Owner nghiệm thu quy cách, rồi triển khai theo nhóm. Không mặc định áp toàn bộ pilot/gate nặng cho sửa lỗi nhỏ. Mức kiểm soát tương xứng tác động/rủi ro; chi tiết phân loại và QA thuộc AGENTS.md/hợp đồng kỹ thuật.

Một nhiệm vụ có một đầu mối, không duy trì hai nhánh giao việc thường trực. Cổng AUTHORING chịu trách nhiệm nguồn, Toán, diễn giải, bài tập; cổng RELEASE chịu trách nhiệm tích hợp đúng nguồn, UI, tương tác, dữ liệu, an toàn và phát hành. Hai cổng khác nhau dù một đầu mối thực hiện tuần tự; không lấy Engineering PASS thay kiểm chứng học thuật. Kiểm chứng trong khi thực hiện, phản biện NotebookLM khi cần hoặc Owner yêu cầu theo chuẩn hiệu lực; không tạo một vòng độc lập mặc định. Phản biện đúng nguồn/phiên bản/phạm vi, không suy phần không được review là PASS.

QA phục vụ sản phẩm: kiểm nội dung và hành vi chịu tác động, tái sử dụng bằng chứng còn hợp lệ, không lặp kiểm toán phần bất biến. Thay đổi nhỏ không mặc định Full QA; thay đổi rủi ro cao phải giữ các cổng an toàn thích hợp. Không bỏ test bảo mật, dữ liệu, chấm điểm hoặc gate đang bắt buộc để giảm thời gian. Không thêm checklist, receipt hoặc vòng review khi bằng chứng đã đủ. Quy định tác nghiệp, kiểm thử, quyền hạn và điều kiện dừng chi tiết thuộc nguồn quản trị/kỹ thuật, không phải Master Plan.

Hiệu quả được đánh giá bằng chất lượng học liệu và sản phẩm thực tế, giảm lỗi lặp, sai phạm vi và công việc thừa. Người thiết kế sản phẩm phải có thể đọc hiểu các yêu cầu học liệu và thấy vì sao chúng cần thiết. Không dùng số lượng quy định làm thước đo mức kiểm soát.

## 10. Lộ trình và giới hạn mở rộng

### 10.1. Hoàn tất THPT

Bản THPT đã phát hành sau đợt tích hợp kho bài tập và Visual R3 được dùng làm mốc quản trị THPT 1.0; không thay version dữ liệu hay URL. #1091 và #1164 là hồ sơ chứng cứ; [hồ sơ chuyển tiếp](SLM_TRANSITION.md) lưu mốc và phân loại nguồn. Không mở lại học liệu THPT đã phát hành chỉ vì cải tổ quản trị.

### 10.2. Chuẩn hóa quản trị

Đồng bộ Master Plan, AGENTS.md và Project Instructions. Tinh gọn nguồn chuẩn học liệu và quy định kỹ thuật hiện hữu trên căn cứ sản phẩm mẫu và hai checklist cuối kỳ; loại bỏ yêu cầu lỗi thời và trùng lặp, bảo toàn gate an toàn, khả năng tương thích và lịch sử hợp lệ. Không tạo thêm tầng quản trị hoặc nguồn cạnh tranh. Kích hoạt tại thời điểm an toàn theo quyết định Owner và bằng chứng chuyển đổi; không coi nhánh đề nghị là nguồn đang hiệu lực.

### 10.3. THCS — phạm vi nâng cấp trọng tâm

| Hạng mục | Định hướng đã thống nhất |
|---|---|
| Kiến thức SGK | Bổ sung đầy đủ trang Kiến thức lớp 6–9, theo bốn tab Golden THPT, phù hợp kiến thức và lứa tuổi. |
| Kiến thức CĐ | Rà lại mạch diễn giải, dẫn dắt, bố cục và độ đầy đủ; chuẩn hóa phần thực sự cần, giữ phần tốt. |
| Giao diện | Chuẩn hóa theo Golden THPT, tái sử dụng component, bảo toàn truy cập và dữ liệu. |

THCS đã có 25 Chuyên đề và Core của SGK. Không mặc định viết lại toàn bộ kho bài tập, chuyển ID/schema hoặc hợp nhất graph liên cấp. Khảo sát Core, Luyện tập, Tự kiểm tra và kho chung trước khi đề xuất phạm vi bổ sung; các việc này không tự trở thành điều kiện chặn việc nâng cấp Kiến thức nếu có thể độc lập. Thực hiện tuần tự: đánh giá kỹ lại kế hoạch trên căn cứ hiện trạng, chốt với Owner → dọn hồ sơ và kiểm kê → mẫu giao diện chung được duyệt → soạn Kiến thức SGK, nối Core/Luyện tập sẵn có và phát hành SGK → một bản thảo Kiến thức canonical mỗi CĐ, phát hành lại và tách Luyện tập/Tự luận/Tự kiểm tra → gom bài hiện có thành kho chung và gắn Tự kiểm tra cuối chương → nghiên cứu tương tác theo ích lợi, nhất là hình học. Thứ tự và hiện trạng cụ thể chỉ lưu tại [hồ sơ chuyển tiếp](SLM_TRANSITION.md).

**Di sản THCS cần bảo toàn (không phải chuẩn chung):** 25 CĐ hiện hữu (CĐ01 bản đồ, CĐ02–12 Số và Đại số, CĐ13–20 Hình học và Đo lường, CĐ21–23 Thống kê/Xác suất theo cấu trúc cũ; CĐ22 là cầu nối THPT, không tự gán Core; CĐ24 thực tế/mô hình hóa; CĐ25 ôn tổng hợp và thi vào 10). Thứ tự số không bắt buộc là thứ tự học. Giữ ý nghĩa `KNTT-Core`, `Core-Support`, `Entrance10`, `Specialized-Challenge`, `THPT-Bridge` và ranh giới Core/Extension; không áp các tên này sang chương trình khác. Bảo toàn Core Cards, Coverage Matrix, Written Library, bài mỏ neo, rubric, skill, ID, URL và dữ liệu. Lộ trình học trước để cuối lớp 8 hoặc hè sau lớp 8 tổng hợp và lớp 9 ôn thi là lựa chọn, không bắt buộc. Khi thay thế v1.2.1, đưa yêu cầu THCS chuyên biệt còn giá trị về đúng nguồn chuyên môn, không để Master Plan cũ điều hành song song.

### 10.4. Hướng nghiên cứu — chưa mở triển khai

- **SAT/ACT Math:** nghiên cứu giá trị tuyển sinh đại học Việt Nam theo trường/ngành/năm, yêu cầu chứng chỉ, chi phí, ngôn ngữ, phần trùng chương trình và lợi ích thực tế. SAT và ACT có mục đích/blueprint/thang điểm riêng. Chỉ đề xuất curriculum/pilot nếu nghiên cứu cho thấy đáng làm và Owner chấp thuận.
- **Logic & Reasoning:** khảo sát Logic App hiện có, mục tiêu và nhu cầu người học, nội dung/engine có thể dùng lại, khả năng tích hợp. Không mặc định sáp nhập hoặc xây nhánh mới.
- **Cá nhân hóa, ôn giãn cách, đồng bộ đa thiết bị:** cân nhắc khi có nhu cầu thực, dữ liệu đủ đáng tin cậy, chi phí và quyền riêng tư phù hợp. Không mở rộng thành quản lý toàn bộ việc học hoặc theo dõi phụ huynh.

Có thể nghiên cứu độc lập mà không cần đợi hoàn tất 100% THCS; triển khai cần mục tiêu, phạm vi, tính khả thi và quyết định rõ của Owner. Lộ trình là định hướng, không tự sinh backlog.

## 11. Thẩm quyền và bảo trì nguồn

| Nguồn | Vai trò |
|---|---|
| Owner | Quyết định mục tiêu, thiết kế, phạm vi, chấp thuận rủi ro và quyền thực thi/phát hành. |
| Master Plan | Tầm nhìn và kiến trúc sản phẩm. |
| AGENTS.md | Cách Agent bắt đầu, thực hiện, kiểm chứng, dừng và bàn giao. |
| SGK/chương trình, chuẩn và checklist được duyệt | Thẩm quyền nội dung học thuật, quy cách học liệu và hướng dẫn áp dụng. |
| Hợp đồng kỹ thuật, code, test | Quy cách triển khai và kiểm chứng kỹ thuật; main và website đang LIVE là bằng chứng hiện trạng, không tự sửa mục tiêu. |
| Issue/PR hiện hành | Mục tiêu nhiệm vụ, phạm vi, quyền hạn cụ thể, checklist công việc, kết quả, blocker. |
| Project Instructions | Điểm vào tới nguồn canonical và nhiệm vụ đang hiệu lực; không sao chép thành chuẩn khác. |
| Project Sources, NotebookLM | Nơi cung cấp nguồn học thuật gốc và bản tham chiếu quản trị; bản sao quy định phải đúng phiên bản, phản biện đúng phạm vi, không tạo thẩm quyền quản trị độc lập. |
| Chat cũ, snapshot, lịch sử Git | Bối cảnh và chứng cứ quá khứ, không tự trở thành lệnh hiện hành. |

Quyết định Owner mới phải thay thế đúng phần quy định cũ mâu thuẫn trong nguồn có thẩm quyền, đúng phạm vi; không chỉ nối thêm văn bản. Khi xung đột, xác minh thẩm quyền và quyết định thay thế; bảo toàn phần đúng, chỉ chặn phần chưa có căn cứ để xử lý. Không lấy bản nháp, lịch sử hoặc code hiện trạng để tự cấp quyền thực thi.

Master Plan chỉ đổi khi mục tiêu hoặc nguyên tắc sản phẩm thay đổi được Owner duyệt; ghi mã, phiên bản, trạng thái và ngày hiệu lực thực tế. Lịch sử giữ trong Git, không tạo nhật ký tiến độ riêng trong Master Plan. Bản sao Project/NotebookLM liên quan phải đồng phiên bản canonical trước khi dùng để điều hành hoặc phản biện công việc chịu ảnh hưởng; không giả định tự đồng bộ. Quy định chuyển tiếp và quản lý task chi tiết thuộc AGENTS.md và Issue/PR.

---

**Nguồn gốc phiên bản:** hợp nhất định hướng THPT 1.0, phản biện các dự thảo và quyết định Owner; các yêu cầu kỹ thuật chưa chuyển đổi giữ nguyên theo Chuẩn kỹ thuật và hồ sơ chuyển tiếp.

**Nguồn đối chiếu lịch sử (không phải nguồn điều hành song song):**
- [Master Plan v1.2.1](https://github.com/TMA2015/self-learning-math/blob/b331317064c84c405c5de8d0a6da9d41e43cc7eb/governance/TOAN_THCS_MASTER_PLAN.md)
- [Checklist SGK cuối kỳ](https://github.com/TMA2015/self-learning-math/blob/main/prototypes/thpt/SGK_11_12_AUTHORING_CHECKLIST_OWNER_RESET_20261122.md)
- [Checklist CĐ cuối kỳ](https://github.com/TMA2015/self-learning-math/blob/main/prototypes/thpt/THPT_TOPIC_AUTHORING_CHECKLIST.md)
- [Chuẩn THPT hiện hành](https://github.com/TMA2015/self-learning-math/blob/main/prototypes/thpt/THPT_UNIFIED_LEARNING_CONTENT_STANDARD_v1.0_20261102.md)
- Bản nháp R2; phản biện Google/Gemini và các quyết định Owner trong cuộc trao đổi cải tổ quản trị ngày 01/12/2026.
