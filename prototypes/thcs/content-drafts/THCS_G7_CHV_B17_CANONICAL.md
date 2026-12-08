# Toán 7 · Bài 17. Thu thập và phân loại dữ liệu

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 7 · CHƯƠNG V · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Từ câu hỏi đến dữ liệu

    Lớp em muốn tổ chức một buổi đọc sách. Nếu chỉ đoán sở thích của các bạn, rất dễ chọn nhầm sách. Trước hết cần xác định muốn biết điều gì, hỏi ai và ghi câu trả lời ra sao.

    Có thể phỏng vấn trực tiếp hoặc phát bảng hỏi. Ví dụ, một phiếu khảo sát gồm ba câu: “Bạn đọc sách bao nhiêu phút hôm qua?”, “Bạn thích thể loại nào nhất?”, “Bạn đánh giá buổi đọc sách vừa qua thế nào: rất thích, thích, bình thường, không thích?”. Dữ liệu minh họa giả định của bốn bạn:

    | Bạn | Phút đọc | Thể loại | Đánh giá |
    | --- | ---: | --- | --- |
    | A | 20 | Truyện | Thích |
    | B | 35 | Khoa học | Rất thích |
    | C | 0 | Truyện | Bình thường |
    | D | 15 | Lịch sử | Thích |

    Mỗi cột trả lời một câu hỏi khác nhau. Số phút có thể so sánh và cộng; thể loại là tên nhóm; mức đánh giá có thứ tự từ thấp đến cao. Không được coi bạn chưa trả lời là đọc 0 phút: 0 là một giá trị thực, còn bỏ trống là chưa có dữ liệu.

    ### 1.2. Nhận biết loại dữ liệu

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 185" width="330" role="img" aria-label="Dữ liệu gồm số liệu và dữ liệu không là số; loại không là số có thể có thứ tự hoặc không có thứ tự">
    <g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M165 42V56H76V69 M165 56H244V69 M244 108V120H167V132 M244 120H281V132"/></g><g fill="#69b9cf" fill-opacity=".14" stroke="currentColor"><rect x="115" y="9" width="100" height="33" rx="5"/><rect x="10" y="69" width="132" height="39" rx="5"/><rect x="165" y="69" width="155" height="39" rx="5"/><rect x="105" y="132" width="124" height="44" rx="5"/><rect x="237" y="132" width="89" height="44" rx="5"/></g><text x="165" y="30" font-size="12" fill="currentColor" text-anchor="middle">Dữ liệu</text><text x="76" y="86" font-size="12" fill="currentColor" text-anchor="middle">Là số</text><text x="76" y="100" font-size="11" fill="currentColor" text-anchor="middle">(định lượng)</text><text x="242" y="86" font-size="12" fill="currentColor" text-anchor="middle">Không là số</text><text x="242" y="100" font-size="11" fill="currentColor" text-anchor="middle">(định tính)</text><text x="167" y="150" font-size="12" fill="currentColor" text-anchor="middle">Có thể</text><text x="167" y="164" font-size="12" fill="currentColor" text-anchor="middle">sắp thứ tự</text><text x="281" y="150" font-size="12" fill="currentColor" text-anchor="middle">Không thể</text><text x="281" y="164" font-size="12" fill="currentColor" text-anchor="middle">sắp thứ tự</text>
    </svg>

    Dữ liệu là số dùng để biểu thị lượng, chẳng hạn số trang hoặc thời gian. Dữ liệu không là số dùng để biểu thị tên, loại hoặc mức độ. Các mức “không thích – bình thường – thích – rất thích” có thứ tự về mức yêu thích, còn tên thể loại không có thứ tự lớn nhỏ theo ý nghĩa thống kê. Có thể xếp tên theo bảng chữ cái để tiện tra cứu, nhưng đó không phải thứ tự về mức độ.

    Một mã thẻ 001, 002, 003 viết bằng chữ số nhưng là tên nhận diện. Cộng các mã thẻ hoặc tính trung bình không cho thông tin có ý nghĩa về người đọc.

    ### 1.3. Tính đại diện của dữ liệu

    Nếu muốn biết cả trường thích đọc sách gì nhưng chỉ hỏi câu lạc bộ đọc sách, kết quả dễ thiên về những bạn vốn thích đọc. Cần xác định đúng toàn bộ đối tượng quan tâm và chọn người khảo sát sao cho không cố tình bỏ qua nhóm liên quan.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 162" width="330" role="img" aria-label="Bốn lớp A B C D: khảo sát chỉ một lớp dễ thiên lệch; chọn ngẫu nhiên từ cả bốn lớp bao quát hơn">
    <g fill="none" stroke="currentColor" stroke-width="1"><rect x="13" y="26" width="141" height="110" rx="5"/><rect x="176" y="26" width="141" height="110" rx="5"/></g><text x="83" y="17" font-size="12" fill="currentColor" text-anchor="middle">Chỉ hỏi lớp A</text><text x="246" y="17" font-size="12" fill="currentColor" text-anchor="middle">Chọn từ mỗi lớp</text><text x="24" y="51" font-size="12" fill="currentColor" text-anchor="start">A</text><text x="187" y="51" font-size="12" fill="currentColor" text-anchor="start">A</text><circle cx="48" cy="47" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="211" cy="47" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="69" cy="47" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="232" cy="47" r="5" fill="none" stroke="currentColor"/><circle cx="90" cy="47" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="253" cy="47" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="111" cy="47" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="274" cy="47" r="5" fill="none" stroke="currentColor"/><circle cx="132" cy="47" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="295" cy="47" r="5" fill="none" stroke="currentColor"/><text x="24" y="75" font-size="12" fill="currentColor" text-anchor="start">B</text><text x="187" y="75" font-size="12" fill="currentColor" text-anchor="start">B</text><circle cx="48" cy="71" r="5" fill="none" stroke="currentColor"/><circle cx="211" cy="71" r="5" fill="none" stroke="currentColor"/><circle cx="69" cy="71" r="5" fill="none" stroke="currentColor"/><circle cx="232" cy="71" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="90" cy="71" r="5" fill="none" stroke="currentColor"/><circle cx="253" cy="71" r="5" fill="none" stroke="currentColor"/><circle cx="111" cy="71" r="5" fill="none" stroke="currentColor"/><circle cx="274" cy="71" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="132" cy="71" r="5" fill="none" stroke="currentColor"/><circle cx="295" cy="71" r="5" fill="none" stroke="currentColor"/><text x="24" y="99" font-size="12" fill="currentColor" text-anchor="start">C</text><text x="187" y="99" font-size="12" fill="currentColor" text-anchor="start">C</text><circle cx="48" cy="95" r="5" fill="none" stroke="currentColor"/><circle cx="211" cy="95" r="5" fill="none" stroke="currentColor"/><circle cx="69" cy="95" r="5" fill="none" stroke="currentColor"/><circle cx="232" cy="95" r="5" fill="none" stroke="currentColor"/><circle cx="90" cy="95" r="5" fill="none" stroke="currentColor"/><circle cx="253" cy="95" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="111" cy="95" r="5" fill="none" stroke="currentColor"/><circle cx="274" cy="95" r="5" fill="none" stroke="currentColor"/><circle cx="132" cy="95" r="5" fill="none" stroke="currentColor"/><circle cx="295" cy="95" r="5" fill="#69b9cf" stroke="currentColor"/><text x="24" y="123" font-size="12" fill="currentColor" text-anchor="start">D</text><text x="187" y="123" font-size="12" fill="currentColor" text-anchor="start">D</text><circle cx="48" cy="119" r="5" fill="none" stroke="currentColor"/><circle cx="211" cy="119" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="69" cy="119" r="5" fill="none" stroke="currentColor"/><circle cx="232" cy="119" r="5" fill="none" stroke="currentColor"/><circle cx="90" cy="119" r="5" fill="none" stroke="currentColor"/><circle cx="253" cy="119" r="5" fill="none" stroke="currentColor"/><circle cx="111" cy="119" r="5" fill="none" stroke="currentColor"/><circle cx="274" cy="119" r="5" fill="#69b9cf" stroke="currentColor"/><circle cx="132" cy="119" r="5" fill="none" stroke="currentColor"/><circle cx="295" cy="119" r="5" fill="none" stroke="currentColor"/><text x="165" y="153" font-size="11" fill="currentColor" text-anchor="middle">Chấm tô màu: người được hỏi (minh họa)</text>
    </svg>

    Sơ đồ minh họa hai cách khảo sát trong bốn lớp giả định cùng sĩ số. Chọn ngẫu nhiên một số bạn từ mỗi lớp giúp bao quát cả bốn lớp tốt hơn việc chỉ hỏi một lớp. Chọn ngẫu nhiên không bảo đảm mọi mẫu nhỏ hoàn toàn giống cả trường, nhưng giúp hạn chế thiên lệch. Khi các lớp khác sĩ số, cần chú ý chọn số người phù hợp với quy mô từng lớp.

    **Vận dụng.** Muốn biết học sinh khối 7 thích hoạt động ngoài trời nào, em chỉ hỏi đội bóng rổ. Có hợp lí không? Đề xuất một câu hỏi và cách chọn người trả lời.

    ??? question "Đối chiếu"

        Chưa hợp lí vì chỉ hỏi một nhóm có sở thích đặc thù. Chọn ngẫu nhiên học sinh từ các lớp khối 7; hỏi “Bạn thích nhất hoạt động ngoài trời nào trong các lựa chọn sau: đi bộ, cầu lông, bóng rổ, hoạt động khác?” (chọn một).

=== "Kiến thức SGK"

    ### 2.1. Thu thập và phân loại

    Xác định mục đích, đối tượng và dữ liệu cần thu; chọn cách thu phù hợp như phỏng vấn, bảng hỏi, quan sát, đo hoặc tra nguồn đáng tin cậy; ghi lại bằng bảng có tên cột, đơn vị nếu cần. Câu hỏi nên rõ thời gian, đối tượng và cách chọn đáp án.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Dữ liệu là số còn gọi là dữ liệu định lượng; dữ liệu không là số còn gọi là dữ liệu định tính. Dữ liệu định tính có thể có thứ tự về mức độ hoặc không có thứ tự như vậy.</div>

    | Ví dụ | Loại |
    | --- | --- |
    | Chiều dài bút (cm) | Định lượng |
    | Mã thẻ thư viện | Định tính, không có thứ tự mức độ |
    | Mức hài lòng: thấp, vừa, cao | Định tính, có thứ tự |

    ### 2.2. Tính đại diện

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Kiến thức cần nhớ:</strong> Muốn kết luận về toàn bộ đối tượng quan tâm, dữ liệu thu thập cần có tính đại diện cho đối tượng ấy. Chọn ngẫu nhiên từ các nhóm thích hợp giúp hạn chế thiên lệch; không suy rộng từ nhóm được chọn vì có đặc điểm liên quan đến kết quả khảo sát.</div>

    Phân biệt kết luận về những người đã trả lời và kết luận về toàn bộ đối tượng. Một kết quả khảo sát không tự chứng minh nguyên nhân.

=== "Ví dụ"

    ### 3.1. Chọn cách thu thập

    **Đề bài.** Một nhóm cần biết chiều dài lá của cây trong vườn và màu hoa học sinh thích. Nêu cách thu.

    **Lời giải.** Chọn lá theo cách phù hợp với đối tượng muốn khảo sát, đo chiều dài bằng thước và ghi cm. Hỏi học sinh bằng phiếu chọn màu hoa yêu thích. Số đo là định lượng, màu hoa là định tính.

    ### 3.2. Phân loại dữ liệu

    **Đề bài.** Phân loại bốn dãy giả định: số sách 0, 2, 5; mã phòng 101, 102; mức thành thạo mới học, khá, thành thạo; tên nhạc cụ sáo, đàn, trống.

    **Lời giải.** Số sách là định lượng. Mã phòng và tên nhạc cụ là định tính không có thứ tự mức độ; mức thành thạo là định tính có thứ tự.

    ### 3.3. Nhận xét cách khảo sát

    **Đề bài.** Muốn biết học sinh một khối có hài lòng về căng tin, nhà trường chỉ hỏi những bạn mua đồ ăn mỗi ngày. Cách này có hạn chế gì?

    **Lời giải.** Nhóm học sinh không mua hoặc ít mua không được hỏi, dù họ có thể có ý kiến khác. Chọn ngẫu nhiên học sinh trong các lớp của khối, kể cả bạn ít sử dụng căng tin; câu hỏi cho phép trả lời “chưa sử dụng”.

    ### 3.4. Đánh giá kết luận

    **Đề bài.** Trong 20 bạn của một đội văn nghệ, 16 bạn thích nhạc. Có thể kết luận 80% học sinh cả trường thích nhạc không?

    **Lời giải.** \(16:20=80\%\) là tỉ lệ trong đội được hỏi. Đội văn nghệ không đương nhiên đại diện cho cả trường; chưa đủ căn cứ suy rộng.

=== "Lỗi thường gặp"

    ### 4.1. Nhầm mã số với số liệu

    Số áo 10 không biểu thị lượng lớn hơn số áo 7. Hỏi xem phép cộng, trừ hay tính trung bình có ý nghĩa với dữ liệu đó không.

    ### 4.2. Nhầm thứ tự chữ cái với mức độ

    Tên các môn học có thể sắp theo chữ cái, nhưng không có thứ tự mức độ như các mức hài lòng.

    ### 4.3. Câu hỏi thiếu rõ ràng

    “Bạn đọc nhiều sách không?” có thể được hiểu khác nhau. Hỏi số cuốn đã đọc trong một khoảng thời gian xác định nếu cần số liệu.

    ### 4.4. Suy rộng từ nhóm thiên lệch

    Khảo sát chỉ học sinh trong câu lạc bộ thể thao không đủ đại diện cho cả trường về sở thích thể thao. Xem lại đối tượng và cách chọn người.

*Nguồn kiến thức: SGK Toán 7 Kết nối tri thức với cuộc sống, tập một, Bài 17. Các số liệu minh họa là giả định.*

<!-- AUTHORING SOURCE: SGK KNTT Toán 7 tập một, trang in 88–92; https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/10/8/sgk-toan-7-tap-1-kntt-1759918349699672634174.pdf ; trích văn bản, screenshot không truy cập; lời giảng/biểu đồ/ví dụ tự biên soạn. -->
