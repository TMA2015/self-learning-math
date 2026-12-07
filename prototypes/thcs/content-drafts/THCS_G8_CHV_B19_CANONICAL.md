# Toán 8 · Bài 19. Biểu diễn dữ liệu bằng bảng, biểu đồ

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 8 · CHƯƠNG V · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Biểu đồ tranh hay biểu đồ cột?

    Dữ liệu giả định: ba nhóm A, B, C quyên góp 12, 8, 16 cuốn sách. Cùng bộ dữ liệu có thể biểu diễn bằng hai cách.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" width="360" role="img" aria-label="Sách quyên góp: nhóm A 12, B 8, C 16; mỗi hình vuông là 4 cuốn"><title>Sách quyên góp: nhóm A 12, B 8, C 16; mỗi hình vuông là 4 cuốn</title><text x="180" y="20" font-size="12" text-anchor="middle" fill="currentColor">Sách quyên góp (giả định)</text><text x="32" y="54" font-size="12" text-anchor="middle" fill="currentColor">A</text><rect x="60" y="40" width="18" height="18" rx="2" fill="#367aa8"/><rect x="88" y="40" width="18" height="18" rx="2" fill="#367aa8"/><rect x="116" y="40" width="18" height="18" rx="2" fill="#367aa8"/><text x="32" y="86" font-size="12" text-anchor="middle" fill="currentColor">B</text><rect x="60" y="72" width="18" height="18" rx="2" fill="#367aa8"/><rect x="88" y="72" width="18" height="18" rx="2" fill="#367aa8"/><text x="32" y="118" font-size="12" text-anchor="middle" fill="currentColor">C</text><rect x="60" y="104" width="18" height="18" rx="2" fill="#367aa8"/><rect x="88" y="104" width="18" height="18" rx="2" fill="#367aa8"/><rect x="116" y="104" width="18" height="18" rx="2" fill="#367aa8"/><rect x="144" y="104" width="18" height="18" rx="2" fill="#367aa8"/><rect x="60" y="143" width="18" height="18" fill="#367aa8"/><text x="86" y="157" font-size="12" text-anchor="start" fill="currentColor">= 4 cuốn</text></svg>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 235" width="360" role="img" aria-label="Sách quyên góp (giả định); Số sách: 12, 8, 16"><title>Sách quyên góp (giả định); Số sách: 12, 8, 16</title><text x="180" y="16" font-size="12" text-anchor="middle" fill="currentColor">Sách quyên góp (giả định)</text><text x="6" y="31" font-size="10" text-anchor="start" fill="currentColor">Cuốn</text><path d="M45 180H337" stroke="currentColor" opacity=".18"/><text x="39" y="184" font-size="10" text-anchor="end" fill="currentColor">0</text><path d="M45 152H337" stroke="currentColor" opacity=".18"/><text x="39" y="156" font-size="10" text-anchor="end" fill="currentColor">4</text><path d="M45 124H337" stroke="currentColor" opacity=".18"/><text x="39" y="128" font-size="10" text-anchor="end" fill="currentColor">8</text><path d="M45 96H337" stroke="currentColor" opacity=".18"/><text x="39" y="100" font-size="10" text-anchor="end" fill="currentColor">12</text><path d="M45 68H337" stroke="currentColor" opacity=".18"/><text x="39" y="72" font-size="10" text-anchor="end" fill="currentColor">16</text><path d="M45 40H337" stroke="currentColor" opacity=".18"/><text x="39" y="44" font-size="10" text-anchor="end" fill="currentColor">20</text><path d="M45 40V180H337" stroke="currentColor" fill="none"/><text x="93.66666666666666" y="197" font-size="12" text-anchor="middle" fill="currentColor">A</text><text x="191" y="197" font-size="12" text-anchor="middle" fill="currentColor">B</text><text x="288.33333333333337" y="197" font-size="12" text-anchor="middle" fill="currentColor">C</text><rect x="75.66666666666666" y="96" width="33" height="84" fill="#367aa8"/><text x="92.16666666666666" y="92" font-size="10" text-anchor="middle" fill="currentColor">12</text><rect x="173" y="124" width="33" height="56" fill="#367aa8"/><text x="189.5" y="120" font-size="10" text-anchor="middle" fill="currentColor">8</text><rect x="270.33333333333337" y="68" width="33" height="112" fill="#367aa8"/><text x="286.83333333333337" y="64" font-size="10" text-anchor="middle" fill="currentColor">16</text></svg>

    Biểu đồ tranh dễ đọc khi số biểu tượng ít và đơn vị biểu tượng thích hợp. Khi số liệu lớn hoặc khó chia đều cho một đơn vị biểu tượng, dùng cột sẽ gọn và chính xác hơn. Từ mỗi biểu đồ có thể lập lại bảng A:12, B:8, C:16; không thay dữ liệu khi đổi cách biểu diễn.

    ### 1.2. Cột hay đoạn thẳng?

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 235" width="360" role="img" aria-label="Chiều cao cây theo tuần (giả định); Chiều cao: 10, 14, 20, 24"><title>Chiều cao cây theo tuần (giả định); Chiều cao: 10, 14, 20, 24</title><text x="180" y="16" font-size="12" text-anchor="middle" fill="currentColor">Chiều cao cây theo tuần (giả định)</text><text x="6" y="31" font-size="10" text-anchor="start" fill="currentColor">cm</text><path d="M45 180H337" stroke="currentColor" opacity=".18"/><text x="39" y="184" font-size="10" text-anchor="end" fill="currentColor">0</text><path d="M45 133.33333333333334H337" stroke="currentColor" opacity=".18"/><text x="39" y="137.33333333333334" font-size="10" text-anchor="end" fill="currentColor">10</text><path d="M45 86.66666666666667H337" stroke="currentColor" opacity=".18"/><text x="39" y="90.66666666666667" font-size="10" text-anchor="end" fill="currentColor">20</text><path d="M45 40H337" stroke="currentColor" opacity=".18"/><text x="39" y="44" font-size="10" text-anchor="end" fill="currentColor">30</text><path d="M45 40V180H337" stroke="currentColor" fill="none"/><text x="59" y="197" font-size="12" text-anchor="middle" fill="currentColor">T1</text><text x="147" y="197" font-size="12" text-anchor="middle" fill="currentColor">T2</text><text x="235" y="197" font-size="12" text-anchor="middle" fill="currentColor">T3</text><text x="323" y="197" font-size="12" text-anchor="middle" fill="currentColor">T4</text><polyline points="59,133.33333333333334 147,114.66666666666667 235,86.66666666666667 323,68" fill="none" stroke="#367aa8" stroke-width="2.5"/><circle cx="59" cy="133.33333333333334" r="3.5" fill="#367aa8"/><text x="59" y="126.33333333333334" font-size="10" text-anchor="middle" fill="currentColor">10</text><circle cx="147" cy="114.66666666666667" r="3.5" fill="#367aa8"/><text x="147" y="107.66666666666667" font-size="10" text-anchor="middle" fill="currentColor">14</text><circle cx="235" cy="86.66666666666667" r="3.5" fill="#367aa8"/><text x="235" y="79.66666666666667" font-size="10" text-anchor="middle" fill="currentColor">20</text><circle cx="323" cy="68" r="3.5" fill="#367aa8"/><text x="323" y="61" font-size="10" text-anchor="middle" fill="currentColor">24</text></svg>

    Chiều cao cây ở bốn tuần liên tiếp là 10,14,20,24 cm (giả định). Nối các điểm theo thời gian giúp thấy xu hướng tăng. Nếu chỉ so sánh vài thời điểm, cột cũng dùng được. Không nối các loại đồ vật không có thứ tự thời gian như thể chúng là một quá trình. Các điểm là số đo tại thời điểm quan sát, đoạn nối không khẳng định đã đo mọi thời điểm ở giữa.

    ### 1.3. Cột kép hay hình quạt tròn?

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 235" width="360" role="img" aria-label="Số lượt tham gia (giả định); Nhóm A: 12, 8, 10; Nhóm B: 8, 12, 10"><title>Số lượt tham gia (giả định); Nhóm A: 12, 8, 10; Nhóm B: 8, 12, 10</title><text x="180" y="16" font-size="12" text-anchor="middle" fill="currentColor">Số lượt tham gia (giả định)</text><text x="6" y="31" font-size="10" text-anchor="start" fill="currentColor">Lượt</text><path d="M45 180H337" stroke="currentColor" opacity=".18"/><text x="39" y="184" font-size="10" text-anchor="end" fill="currentColor">0</text><path d="M45 145H337" stroke="currentColor" opacity=".18"/><text x="39" y="149" font-size="10" text-anchor="end" fill="currentColor">4</text><path d="M45 110H337" stroke="currentColor" opacity=".18"/><text x="39" y="114" font-size="10" text-anchor="end" fill="currentColor">8</text><path d="M45 75H337" stroke="currentColor" opacity=".18"/><text x="39" y="79" font-size="10" text-anchor="end" fill="currentColor">12</text><path d="M45 40H337" stroke="currentColor" opacity=".18"/><text x="39" y="44" font-size="10" text-anchor="end" fill="currentColor">16</text><path d="M45 40V180H337" stroke="currentColor" fill="none"/><text x="93.66666666666666" y="197" font-size="12" text-anchor="middle" fill="currentColor">Đọc</text><text x="191" y="197" font-size="12" text-anchor="middle" fill="currentColor">Vẽ</text><text x="288.33333333333337" y="197" font-size="12" text-anchor="middle" fill="currentColor">Nhạc</text><rect x="61.22222222222221" y="75" width="29.444444444444443" height="105" fill="#367aa8"/><text x="75.94444444444443" y="71" font-size="10" text-anchor="middle" fill="currentColor">12</text><rect x="158.55555555555554" y="110" width="29.444444444444443" height="70" fill="#367aa8"/><text x="173.27777777777777" y="106" font-size="10" text-anchor="middle" fill="currentColor">8</text><rect x="255.8888888888889" y="92.5" width="29.444444444444443" height="87.5" fill="#367aa8"/><text x="270.61111111111114" y="88.5" font-size="10" text-anchor="middle" fill="currentColor">10</text><rect x="75" y="211" width="12" height="10" fill="#367aa8"/><text x="92" y="220" font-size="11" text-anchor="start" fill="currentColor">Nhóm A</text><rect x="93.66666666666666" y="110" width="29.444444444444443" height="70" fill="#e49b3c"/><text x="108.38888888888889" y="106" font-size="10" text-anchor="middle" fill="currentColor">8</text><rect x="191" y="75" width="29.444444444444443" height="105" fill="#e49b3c"/><text x="205.72222222222223" y="71" font-size="10" text-anchor="middle" fill="currentColor">12</text><rect x="288.33333333333337" y="92.5" width="29.444444444444443" height="87.5" fill="#e49b3c"/><text x="303.0555555555556" y="88.5" font-size="10" text-anchor="middle" fill="currentColor">10</text><rect x="220" y="211" width="12" height="10" fill="#e49b3c"/><text x="237" y="220" font-size="11" text-anchor="start" fill="currentColor">Nhóm B</text></svg>

    Hai nhóm A,B có số lượt tham gia ba hoạt động như hình. Cột kép giúp so sánh từng hoạt động giữa hai nhóm. Cộng hai cột theo từng hoạt động được 20,20,20 lượt, tổng 60 lượt. Nếu mục đích là biểu diễn cơ cấu của tổng số lượt thì mỗi hoạt động chiếm một phần ba.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 210" width="360" role="img" aria-label="Cơ cấu lượt tham gia (giả định); Đọc: 33,33% (làm tròn); Vẽ: 33,33% (làm tròn); Nhạc: 33,33% (làm tròn)"><title>Cơ cấu lượt tham gia (giả định); Đọc: 33,33% (làm tròn); Vẽ: 33,33% (làm tròn); Nhạc: 33,33% (làm tròn)</title><text x="180" y="17" font-size="12" text-anchor="middle" fill="currentColor">Cơ cấu lượt tham gia (giả định)</text><path d="M104 113L104 36A77 77 0 0 1 170.6839560914018 151.5Z" fill="#367aa8" stroke="currentColor" stroke-width=".7"/><text x="146.01089233758313" y="92.745" font-size="12" text-anchor="middle" fill="white">33,33%</text><rect x="205" y="60" width="13" height="13" fill="#367aa8"/><text x="225" y="71" font-size="12" text-anchor="start" fill="currentColor">Đọc</text><path d="M104 113L170.6839560914018 151.5A77 77 0 0 1 37.31604390859823 151.50000000000003Z" fill="#e49b3c" stroke="currentColor" stroke-width=".7"/><text x="104.00000000000001" y="165.51" font-size="12" text-anchor="middle" fill="#17263b">33,33%</text><rect x="205" y="88" width="13" height="13" fill="#e49b3c"/><text x="225" y="99" font-size="12" text-anchor="start" fill="currentColor">Vẽ</text><path d="M104 113L37.31604390859823 151.50000000000003A77 77 0 0 1 103.99999999999999 36Z" fill="#438d73" stroke="currentColor" stroke-width=".7"/><text x="61.98910766241688" y="92.74500000000002" font-size="12" text-anchor="middle" fill="#0b1220">33,33%</text><rect x="205" y="116" width="13" height="13" fill="#438d73"/><text x="225" y="127" font-size="12" text-anchor="start" fill="currentColor">Nhạc</text></svg>

    Hình quạt tròn chỉ phù hợp khi các phần không chồng lặp và cộng thành toàn bộ tổng thể đang xét. Ở đây tổng là lượt, không nhất thiết là số người. Mỗi phần được ghi 33,33% (làm tròn), tổng hiển thị là 99,99%. Nếu số liệu phần trăm được làm tròn thì tổng có thể sai khác 100% rất nhỏ; cần nêu rõ.

    **Vận dụng.** Giả định một thư viện cho mượn 80 cuốn trong ngày, gồm 32 truyện, 28 khoa học, 20 loại khác. Chọn biểu đồ để biểu diễn cơ cấu; tính tỉ lệ và góc ở tâm từng phần.

    ??? question "Đối chiếu"

        Hình quạt tròn; 40%, 35%, 25%; góc 144°,126°,90°. Tổng 100% và 360°.

=== "Kiến thức SGK"

    ### 2.1. Lựa chọn theo mục đích

    | Mục đích | Biểu đồ phù hợp |
    |---|---|
    | Số lượng theo nhóm, ít biểu tượng | Tranh hoặc cột |
    | So sánh số lượng theo nhóm, nhiều biểu tượng hoặc số đo | Cột |
    | Sự biến đổi theo thời gian | Đoạn thẳng; ít mốc có thể dùng cột |
    | So sánh hai dãy hoặc nhiều dãy theo cùng các nhóm | Cột kép (hai dãy), cột bội (nhiều dãy) |
    | Cơ cấu các phần của một tổng thể | Hình quạt tròn |

    Không phải mọi bộ dữ liệu chỉ có một cách biểu diễn. Chọn theo câu hỏi cần trả lời.

    ### 2.2. Chuyển đổi

    Đọc tiêu đề, nhãn, đơn vị, chú giải và thang chia; lập bảng số liệu đúng cặp nhóm–giá trị. Khi vẽ cột, chiều cao tỉ lệ số liệu với gốc 0; các cột rộng bằng nhau. Với cột kép, đặt hai cột cạnh nhau theo mỗi nhóm và phân biệt bằng chú giải. Với đoạn thẳng, đặt điểm đúng thời gian và giá trị, nối theo thứ tự, dùng thang thời gian phù hợp.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> Tỉ lệ phần trăm = số lượng phần / tổng số lượng × 100%. Góc ở tâm = tỉ lệ dưới dạng phân số hoặc số thập phân × 360°.</div>

    Khi chuyển quạt tròn thành bảng số lượng cần biết tổng. Kiểm tổng, đơn vị, chú giải; không cộng số người hai lần nếu một người thuộc nhiều nhóm.

=== "Ví dụ"

    ### 3.1. Chuyển biểu đồ tranh thành bảng

    **Đề bài.** Mỗi kí hiệu ★ biểu diễn 5 sản phẩm. Ba tổ có ★★, ★★★, ★★★★. Lập bảng.

    **Lời giải.**

    | Tổ | 1 | 2 | 3 |
    |---|---:|---:|---:|
    | Sản phẩm | 10 | 15 | 20 |

    ### 3.2. Chọn biểu đồ

    **Đề bài.** Giả định khối lượng ba kiện hàng là 1,3; 2,7; 4,2 kg. Nên dùng tranh, cột hay đoạn thẳng?

    **Lời giải.** Dùng cột để so sánh ba kiện, vì số đo có phần thập phân và không phải chuỗi thời gian.

    ### 3.3. Đổi bảng sang quạt tròn

    **Đề bài.** 60 học sinh mỗi em chọn một câu lạc bộ: khoa học 18, âm nhạc 12, thể thao 30. Tính tỉ lệ, góc và biểu diễn cơ cấu.

    **Lời giải.** Tỉ lệ 30%,20%,50%; góc 108°,72°,180°.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 210" width="360" role="img" aria-label="Đăng ký câu lạc bộ (giả định); Khoa học: 30%; Âm nhạc: 20%; Thể thao: 50%"><title>Đăng ký câu lạc bộ (giả định); Khoa học: 30%; Âm nhạc: 20%; Thể thao: 50%</title><text x="180" y="17" font-size="12" text-anchor="middle" fill="currentColor">Đăng ký câu lạc bộ (giả định)</text><path d="M104 113L104 36A77 77 0 0 1 177.2313517547268 136.79430856687094Z" fill="#367aa8" stroke="currentColor" stroke-width=".7"/><text x="143.24541439712868" y="88.48653741129213" font-size="12" text-anchor="middle" fill="white">30%</text><rect x="205" y="60" width="13" height="13" fill="#367aa8"/><text x="225" y="71" font-size="12" text-anchor="start" fill="currentColor">Khoa học</text><path d="M104 113L177.2313517547268 136.79430856687094A77 77 0 0 1 104 190Z" fill="#e49b3c" stroke="currentColor" stroke-width=".7"/><text x="132.51346258870788" y="156.24541439712868" font-size="12" text-anchor="middle" fill="#17263b">20%</text><rect x="205" y="88" width="13" height="13" fill="#e49b3c"/><text x="225" y="99" font-size="12" text-anchor="start" fill="currentColor">Âm nhạc</text><path d="M104 113L104 190A77 77 0 0 1 103.99999999999999 36Z" fill="#438d73" stroke="currentColor" stroke-width=".7"/><text x="55.49" y="117" font-size="12" text-anchor="middle" fill="#0b1220">50%</text><rect x="205" y="116" width="13" height="13" fill="#438d73"/><text x="225" y="127" font-size="12" text-anchor="start" fill="currentColor">Thể thao</text></svg>

    ### 3.4. Từ quạt tròn sang cột

    **Đề bài.** Tổng 150 kg rau, ba loại chiếm 20%, 40%, 40%. Lập bảng và mô tả cách vẽ cột.

    **Lời giải.** Nhân 150 kg lần lượt với 20%, 40%, 40%.

    | Loại rau | Loại 1 | Loại 2 | Loại 3 |
    |---|---:|---:|---:|
    | Khối lượng (kg) | 30 | 60 | 60 |

    Dùng ba cột cùng chiều rộng, trục đứng 0–60 kg, mỗi vạch 10 kg, chiều cao 3,6,6 vạch; ghi tên từng loại.

    ### 3.5. Biểu đồ cột kép

    **Đề bài.** Hai lớp quyên góp giấy và nhựa (kg): lớp A 15,10; lớp B 20,5. Mô tả cách biểu diễn để so sánh từng loại.

    **Lời giải.** Trục ngang gồm giấy, nhựa; mỗi nhóm có hai cột A,B theo cùng thang kg từ 0. Hai cặp chiều cao tương ứng (15,20), (10,5); thêm chú giải. Hai lớp đều có tổng 25 kg nhưng cơ cấu khác.

    ### 3.6. So sánh ba dãy bằng biểu đồ cột bội

    **Đề bài.** Ba tổ ghi số sách đọc trong hai tháng (dữ liệu giả định). Tháng 1: tổ A, B, C lần lượt 12, 9, 15; tháng 2 lần lượt 10, 13, 16. Hãy mô tả biểu đồ thích hợp.

    **Lời giải.** Dùng biểu đồ cột bội: trục ngang là hai tháng, mỗi tháng có ba cột A, B, C cạnh nhau, cùng độ rộng, cùng thang số sách bắt đầu từ 0. Dùng ba màu hoặc kiểu nét kèm chú giải. Chiều cao các nhóm lần lượt (12,9,15) và (10,13,16). Tổ C đọc nhiều nhất ở cả hai tháng.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" width="360" role="img" aria-label="Số sách đọc: tháng 1 A 12, B 9, C 15; tháng 2 A 10, B 13, C 16"><title>Biểu đồ cột bội số sách đọc</title><g fill="none" stroke="currentColor"><path d="M45 26V185H340"/><path d="M40 185H45"/><path d="M40 140H45"/><path d="M40 95H45"/><path d="M40 50H45"/></g><g fill="currentColor" font-size="12" text-anchor="end"><text x="36" y="189">0</text><text x="36" y="144">5</text><text x="36" y="99">10</text><text x="36" y="54">15</text></g><text x="8" y="17" fill="currentColor" font-size="12">Cuốn</text><rect x="83" y="77" width="20" height="108" fill="#367aa8"/><text x="93" y="72" fill="currentColor" text-anchor="middle" font-size="12">12</text><rect x="107" y="104" width="20" height="81" fill="#e49b3c"/><text x="117" y="99" fill="currentColor" text-anchor="middle" font-size="12">9</text><rect x="131" y="50" width="20" height="135" fill="#438d73"/><text x="141" y="45" fill="currentColor" text-anchor="middle" font-size="12">15</text><rect x="219" y="95" width="20" height="90" fill="#367aa8"/><text x="229" y="90" fill="currentColor" text-anchor="middle" font-size="12">10</text><rect x="243" y="68" width="20" height="117" fill="#e49b3c"/><text x="253" y="63" fill="currentColor" text-anchor="middle" font-size="12">13</text><rect x="267" y="41" width="20" height="144" fill="#438d73"/><text x="277" y="36" fill="currentColor" text-anchor="middle" font-size="12">16</text><g fill="currentColor" text-anchor="middle" font-size="12"><text x="117" y="202">Tháng 1</text><text x="253" y="202">Tháng 2</text></g><rect x="93" y="219" width="12" height="12" fill="#367aa8"/><text x="110" y="229" font-size="12" fill="currentColor">A</text><rect x="159" y="219" width="12" height="12" fill="#e49b3c"/><text x="176" y="229" font-size="12" fill="currentColor">B</text><rect x="225" y="219" width="12" height="12" fill="#438d73"/><text x="242" y="229" font-size="12" fill="currentColor">C</text></svg>

=== "Lỗi thường gặp"

    ### 4.1. Chọn biểu đồ không theo mục đích

    Ba nhiệt độ theo thời gian không phải ba phần của một tổng 100%.

    ### 4.2. Đọc thiếu đơn vị biểu tượng

    Một biểu tượng có thể là 10 hoặc 100 đối tượng, không mặc định là 1.

    ### 4.3. Nhầm phần trăm và góc

    25% tương ứng 90°, không phải 25°.

    ### 4.4. Đổi biểu đồ làm mất dữ liệu

    Cần giữ đúng giá trị, đơn vị và nhóm; không gộp hai dãy nếu mục tiêu là so sánh chúng.

*Nguồn kiến thức: SGK Toán 8 Kết nối tri thức với cuộc sống, tập một, Bài 19. Dữ liệu, ví dụ và hình tự biên soạn.*

<!-- AUTHORING SOURCE: SGK tập 1 mục lục B18–20, văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-1.pdf#page=92; screenshot không truy xuất được. -->

<!-- SOURCE ADDENDUM 07/12/2026: đối chiếu ảnh PDF gốc Google Drive, SBT tập 1 trang 59; bổ sung dạng luyện tập tự biên soạn theo Issue #1192. Không thay kết luận Core cũ. -->
