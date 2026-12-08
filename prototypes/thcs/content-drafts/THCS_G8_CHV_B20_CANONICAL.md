# Toán 8 · Bài 20. Phân tích số liệu thống kê dựa vào biểu đồ

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 8 · CHƯƠNG V · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Cùng số liệu, khác cảm giác

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 235" width="360" role="img" aria-label="Tỉ lệ hoàn thành (giả định); Tỉ lệ: 82, 84"><title>Tỉ lệ hoàn thành (giả định); Tỉ lệ: 82, 84</title><text x="180" y="16" font-size="12" text-anchor="middle" fill="currentColor">Tỉ lệ hoàn thành (giả định)</text><text x="6" y="31" font-size="10" text-anchor="start" fill="currentColor">%</text><path d="M45 180H337" stroke="currentColor" opacity=".18"/><text x="39" y="184" font-size="10" text-anchor="end" fill="currentColor">80</text><path d="M45 133.33333333333334H337" stroke="currentColor" opacity=".18"/><text x="39" y="137.33333333333334" font-size="10" text-anchor="end" fill="currentColor">82</text><path d="M45 86.66666666666667H337" stroke="currentColor" opacity=".18"/><text x="39" y="90.66666666666667" font-size="10" text-anchor="end" fill="currentColor">84</text><path d="M45 40H337" stroke="currentColor" opacity=".18"/><text x="39" y="44" font-size="10" text-anchor="end" fill="currentColor">86</text><path d="M45 40V180H337" stroke="currentColor" fill="none"/><text x="118" y="197" font-size="12" text-anchor="middle" fill="currentColor">A</text><text x="264" y="197" font-size="12" text-anchor="middle" fill="currentColor">B</text><rect x="100" y="133.33333333333334" width="33" height="46.66666666666666" fill="#367aa8"/><text x="116.5" y="129.33333333333334" font-size="10" text-anchor="middle" fill="currentColor">82</text><rect x="246" y="86.66666666666667" width="33" height="93.33333333333333" fill="#367aa8"/><text x="262.5" y="82.66666666666667" font-size="10" text-anchor="middle" fill="currentColor">84</text></svg>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 235" width="360" role="img" aria-label="Tỉ lệ hoàn thành (giả định); Tỉ lệ: 82, 84"><title>Tỉ lệ hoàn thành (giả định); Tỉ lệ: 82, 84</title><text x="180" y="16" font-size="12" text-anchor="middle" fill="currentColor">Tỉ lệ hoàn thành (giả định)</text><text x="6" y="31" font-size="10" text-anchor="start" fill="currentColor">%</text><path d="M45 180H337" stroke="currentColor" opacity=".18"/><text x="39" y="184" font-size="10" text-anchor="end" fill="currentColor">0</text><path d="M45 152H337" stroke="currentColor" opacity=".18"/><text x="39" y="156" font-size="10" text-anchor="end" fill="currentColor">20</text><path d="M45 124H337" stroke="currentColor" opacity=".18"/><text x="39" y="128" font-size="10" text-anchor="end" fill="currentColor">40</text><path d="M45 96H337" stroke="currentColor" opacity=".18"/><text x="39" y="100" font-size="10" text-anchor="end" fill="currentColor">60</text><path d="M45 68H337" stroke="currentColor" opacity=".18"/><text x="39" y="72" font-size="10" text-anchor="end" fill="currentColor">80</text><path d="M45 40H337" stroke="currentColor" opacity=".18"/><text x="39" y="44" font-size="10" text-anchor="end" fill="currentColor">100</text><path d="M45 40V180H337" stroke="currentColor" fill="none"/><text x="118" y="197" font-size="12" text-anchor="middle" fill="currentColor">A</text><text x="264" y="197" font-size="12" text-anchor="middle" fill="currentColor">B</text><rect x="100" y="65.2" width="33" height="114.8" fill="#367aa8"/><text x="116.5" y="61.2" font-size="10" text-anchor="middle" fill="currentColor">82</text><rect x="246" y="62.400000000000006" width="33" height="117.6" fill="#367aa8"/><text x="262.5" y="58.400000000000006" font-size="10" text-anchor="middle" fill="currentColor">84</text></svg>

    Hai biểu đồ giả định đều cho A=82%, B=84%. Hình đầu trục đứng bắt đầu từ 80%, nên chiều cao cột B gấp đôi A: (84−80)/(82−80)=2. Nhưng số liệu chỉ có tỉ số 84/82, khoảng 1,024. Mức chênh lệch là 2 điểm phần trăm, không phải tăng gấp đôi. Để so sánh theo chiều cao, nên dùng gốc 0.

    ### 1.2. Khoảng thời gian trên trục ngang

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 235" width="360" role="img" aria-label="Số cây (mốc vẽ cách đều); Số cây: 10, 16, 28"><title>Số cây (mốc vẽ cách đều); Số cây: 10, 16, 28</title><text x="180" y="16" font-size="12" text-anchor="middle" fill="currentColor">Số cây (mốc vẽ cách đều)</text><text x="6" y="31" font-size="10" text-anchor="start" fill="currentColor">Cây</text><path d="M45 180H337" stroke="currentColor" opacity=".18"/><text x="39" y="184" font-size="10" text-anchor="end" fill="currentColor">0</text><path d="M45 133.33333333333334H337" stroke="currentColor" opacity=".18"/><text x="39" y="137.33333333333334" font-size="10" text-anchor="end" fill="currentColor">10</text><path d="M45 86.66666666666667H337" stroke="currentColor" opacity=".18"/><text x="39" y="90.66666666666667" font-size="10" text-anchor="end" fill="currentColor">20</text><path d="M45 40H337" stroke="currentColor" opacity=".18"/><text x="39" y="44" font-size="10" text-anchor="end" fill="currentColor">30</text><path d="M45 40V180H337" stroke="currentColor" fill="none"/><text x="59" y="197" font-size="12" text-anchor="middle" fill="currentColor">T1</text><text x="191" y="197" font-size="12" text-anchor="middle" fill="currentColor">T2</text><text x="323" y="197" font-size="12" text-anchor="middle" fill="currentColor">T5</text><polyline points="59,133.33333333333334 191,105.33333333333333 323,49.33333333333334" fill="none" stroke="#367aa8" stroke-width="2.5"/><circle cx="59" cy="133.33333333333334" r="3.5" fill="#367aa8"/><text x="59" y="126.33333333333334" font-size="10" text-anchor="middle" fill="currentColor">10</text><circle cx="191" cy="105.33333333333333" r="3.5" fill="#367aa8"/><text x="191" y="98.33333333333333" font-size="10" text-anchor="middle" fill="currentColor">16</text><circle cx="323" cy="49.33333333333334" r="3.5" fill="#367aa8"/><text x="323" y="42.33333333333334" font-size="10" text-anchor="middle" fill="currentColor">28</text></svg>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 235" width="360" role="img" aria-label="Số cây (mốc theo thời gian); Số cây: 10, 16, 28"><title>Số cây (mốc theo thời gian); Số cây: 10, 16, 28</title><text x="180" y="16" font-size="12" text-anchor="middle" fill="currentColor">Số cây (mốc theo thời gian)</text><text x="6" y="31" font-size="10" text-anchor="start" fill="currentColor">Cây</text><path d="M45 180H337" stroke="currentColor" opacity=".18"/><text x="39" y="184" font-size="10" text-anchor="end" fill="currentColor">0</text><path d="M45 133.33333333333334H337" stroke="currentColor" opacity=".18"/><text x="39" y="137.33333333333334" font-size="10" text-anchor="end" fill="currentColor">10</text><path d="M45 86.66666666666667H337" stroke="currentColor" opacity=".18"/><text x="39" y="90.66666666666667" font-size="10" text-anchor="end" fill="currentColor">20</text><path d="M45 40H337" stroke="currentColor" opacity=".18"/><text x="39" y="44" font-size="10" text-anchor="end" fill="currentColor">30</text><path d="M45 40V180H337" stroke="currentColor" fill="none"/><text x="59" y="197" font-size="12" text-anchor="middle" fill="currentColor">T1</text><text x="125" y="197" font-size="12" text-anchor="middle" fill="currentColor">T2</text><text x="323" y="197" font-size="12" text-anchor="middle" fill="currentColor">T5</text><polyline points="59,133.33333333333334 125,105.33333333333333 323,49.33333333333334" fill="none" stroke="#367aa8" stroke-width="2.5"/><circle cx="59" cy="133.33333333333334" r="3.5" fill="#367aa8"/><text x="59" y="126.33333333333334" font-size="10" text-anchor="middle" fill="currentColor">10</text><circle cx="125" cy="105.33333333333333" r="3.5" fill="#367aa8"/><text x="125" y="98.33333333333333" font-size="10" text-anchor="middle" fill="currentColor">16</text><circle cx="323" cy="49.33333333333334" r="3.5" fill="#367aa8"/><text x="323" y="42.33333333333334" font-size="10" text-anchor="middle" fill="currentColor">28</text></svg>

    Số cây giả định ở tháng 1,2,5 lần lượt 10,16,28. Hình đầu đặt ba mốc cách đều, dễ tạo cảm giác giai đoạn cuối tăng nhanh hơn. Thực tế tháng 1–2 tăng 6 cây trong 1 tháng, tháng 2–5 tăng 12 cây trong 3 tháng (trung bình 4 cây/tháng). Hình thứ hai đặt khoảng cách theo số tháng. Khi thang thời gian không đúng tỉ lệ, không dựa vào độ dốc để so tốc độ. Ngay cả khi thang đúng, đoạn nối chỉ cho mức thay đổi trung bình giữa hai quan sát.

    ### 1.3. Kết hợp các biểu đồ cơ cấu

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 210" width="360" role="img" aria-label="Năm 1: 100 lượt (giả định); Xe đạp: 40%; Đi bộ: 35%; Khác: 25%"><title>Năm 1: 100 lượt (giả định); Xe đạp: 40%; Đi bộ: 35%; Khác: 25%</title><text x="180" y="17" font-size="12" text-anchor="middle" fill="currentColor">Năm 1: 100 lượt (giả định)</text><path d="M104 113L104 36A77 77 0 0 1 149.25946442652042 175.29430856687094Z" fill="#367aa8" stroke="currentColor" stroke-width=".7"/><text x="150.13575160547788" y="102.0095856028713" font-size="12" text-anchor="middle" fill="white">40%</text><rect x="205" y="60" width="13" height="13" fill="#367aa8"/><text x="225" y="71" font-size="12" text-anchor="start" fill="currentColor">Xe đạp</text><path d="M104 113L149.25946442652042 175.29430856687094A77 77 0 0 1 27 113.00000000000001Z" fill="#e49b3c" stroke="currentColor" stroke-width=".7"/><text x="81.9769208576346" y="160.22272648837773" font-size="12" text-anchor="middle" fill="#17263b">35%</text><rect x="205" y="88" width="13" height="13" fill="#e49b3c"/><text x="225" y="99" font-size="12" text-anchor="start" fill="currentColor">Đi bộ</text><path d="M104 113L27 113.00000000000001A77 77 0 0 1 103.99999999999999 36Z" fill="#438d73" stroke="currentColor" stroke-width=".7"/><text x="69.69825004464057" y="82.69825004464059" font-size="12" text-anchor="middle" fill="#0b1220">25%</text><rect x="205" y="116" width="13" height="13" fill="#438d73"/><text x="225" y="127" font-size="12" text-anchor="start" fill="currentColor">Khác</text></svg>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 210" width="360" role="img" aria-label="Năm 2: 200 lượt (giả định); Xe đạp: 30%; Đi bộ: 45%; Khác: 25%"><title>Năm 2: 200 lượt (giả định); Xe đạp: 30%; Đi bộ: 45%; Khác: 25%</title><text x="180" y="17" font-size="12" text-anchor="middle" fill="currentColor">Năm 2: 200 lượt (giả định)</text><path d="M104 113L104 36A77 77 0 0 1 177.23135175472683 136.79430856687094Z" fill="#367aa8" stroke="currentColor" stroke-width=".7"/><text x="143.24541439712868" y="88.48653741129212" font-size="12" text-anchor="middle" fill="white">30%</text><rect x="205" y="60" width="13" height="13" fill="#367aa8"/><text x="225" y="71" font-size="12" text-anchor="start" fill="currentColor">Xe đạp</text><path d="M104 113L177.23135175472683 136.79430856687094A77 77 0 0 1 27 113.00000000000001Z" fill="#e49b3c" stroke="currentColor" stroke-width=".7"/><text x="96.4113641008984" y="164.91276140227012" font-size="12" text-anchor="middle" fill="#17263b">45%</text><rect x="205" y="88" width="13" height="13" fill="#e49b3c"/><text x="225" y="99" font-size="12" text-anchor="start" fill="currentColor">Đi bộ</text><path d="M104 113L27 113.00000000000001A77 77 0 0 1 103.99999999999999 36Z" fill="#438d73" stroke="currentColor" stroke-width=".7"/><text x="69.69825004464057" y="82.69825004464059" font-size="12" text-anchor="middle" fill="#0b1220">25%</text><rect x="205" y="116" width="13" height="13" fill="#438d73"/><text x="225" y="127" font-size="12" text-anchor="start" fill="currentColor">Khác</text></svg>

    Tỉ lệ lượt đi xe đạp giảm từ 40% xuống 30%, tức giảm 10 điểm phần trăm. Tuy nhiên tổng lượt tăng từ 100 lên 200; số lượt xe đạp tăng từ 40 lên 60. Không thể suy số lượng giảm chỉ vì tỉ lệ giảm.

    ### 1.4. So sánh xu hướng và liên môn

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 235" width="360" role="img" aria-label="Nhiệt độ hai địa điểm (giả định); Nơi A: 12, 20, 28, 20; Nơi B: 28, 20, 12, 20"><title>Nhiệt độ hai địa điểm (giả định); Nơi A: 12, 20, 28, 20; Nơi B: 28, 20, 12, 20</title><text x="180" y="16" font-size="12" text-anchor="middle" fill="currentColor">Nhiệt độ hai địa điểm (giả định)</text><text x="6" y="31" font-size="10" text-anchor="start" fill="currentColor">°C</text><path d="M45 180H337" stroke="currentColor" opacity=".18"/><text x="39" y="184" font-size="10" text-anchor="end" fill="currentColor">0</text><path d="M45 145H337" stroke="currentColor" opacity=".18"/><text x="39" y="149" font-size="10" text-anchor="end" fill="currentColor">10</text><path d="M45 110H337" stroke="currentColor" opacity=".18"/><text x="39" y="114" font-size="10" text-anchor="end" fill="currentColor">20</text><path d="M45 75H337" stroke="currentColor" opacity=".18"/><text x="39" y="79" font-size="10" text-anchor="end" fill="currentColor">30</text><path d="M45 40H337" stroke="currentColor" opacity=".18"/><text x="39" y="44" font-size="10" text-anchor="end" fill="currentColor">40</text><path d="M45 40V180H337" stroke="currentColor" fill="none"/><text x="59" y="197" font-size="12" text-anchor="middle" fill="currentColor">T1</text><text x="147" y="197" font-size="12" text-anchor="middle" fill="currentColor">T4</text><text x="235" y="197" font-size="12" text-anchor="middle" fill="currentColor">T7</text><text x="323" y="197" font-size="12" text-anchor="middle" fill="currentColor">T10</text><polyline points="59,138 147,110 235,82 323,110" fill="none" stroke="#367aa8" stroke-width="2.5"/><circle cx="59" cy="138" r="3.5" fill="#367aa8"/><text x="59" y="131" font-size="10" text-anchor="middle" fill="currentColor">12</text><circle cx="147" cy="110" r="3.5" fill="#367aa8"/><text x="147" y="103" font-size="10" text-anchor="middle" fill="currentColor">20</text><circle cx="235" cy="82" r="3.5" fill="#367aa8"/><text x="235" y="75" font-size="10" text-anchor="middle" fill="currentColor">28</text><circle cx="323" cy="110" r="3.5" fill="#367aa8"/><text x="323" y="103" font-size="10" text-anchor="middle" fill="currentColor">20</text><rect x="75" y="211" width="12" height="10" fill="#367aa8"/><text x="92" y="220" font-size="11" text-anchor="start" fill="currentColor">Nơi A</text><polyline points="59,82 147,110 235,138 323,110" fill="none" stroke="#e49b3c" stroke-width="2.5" stroke-dasharray="5 3"/><rect x="56" y="79" width="6" height="6" fill="#e49b3c"/><text x="59" y="95" font-size="10" text-anchor="middle" fill="currentColor">28</text><rect x="144" y="107" width="6" height="6" fill="#e49b3c"/><text x="147" y="123" font-size="10" text-anchor="middle" fill="currentColor">20</text><rect x="232" y="135" width="6" height="6" fill="#e49b3c"/><text x="235" y="151" font-size="10" text-anchor="middle" fill="currentColor">12</text><rect x="320" y="107" width="6" height="6" fill="#e49b3c"/><text x="323" y="123" font-size="10" text-anchor="middle" fill="currentColor">20</text><rect x="220" y="211" width="12" height="10" fill="#e49b3c"/><text x="237" y="220" font-size="11" text-anchor="start" fill="currentColor">Nơi B</text></svg>

    Dữ liệu nhiệt độ giả định ở hai nơi theo quý: A 12,20,28,20°C; B 28,20,12,20°C. Hai nơi bằng nhau ở tháng 4,10; A tăng đến tháng 7 rồi giảm, B ngược lại. Trong môn Địa lí, có thể khảo sát vị trí bán cầu để tìm lời giải thích nếu đây là số đo thực. Bộ số liệu giả định không chứng minh hai nơi thuộc bán cầu nào, cũng không đủ để xác định nguyên nhân. So sánh trên cùng trục, đọc điểm lớn nhất/nhỏ nhất, mức chênh và xu thế; chỉ kết luận trong phạm vi quan sát.

    **Vận dụng.** Tỉ lệ đạt mục tiêu của hai nhóm là 60% trong 50 người và 50% trong 80 người. Nhóm nào có tỉ lệ cao hơn, nhóm nào có số người đạt nhiều hơn?

    ??? question "Đối chiếu"

        Nhóm đầu có tỉ lệ cao hơn 10 điểm phần trăm; số đạt là 30 và 40, nên nhóm thứ hai nhiều hơn 10 người.

=== "Kiến thức SGK"

    ### 2.1. Lưu ý khi đọc và diễn giải

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Kiến thức cần nhớ:</strong> Kiểm tra tiêu đề, nguồn, đơn vị, chú giải, gốc và thang chia trục. Cột không bắt đầu từ 0 có thể làm sai cảm nhận về tỉ số chiều cao. Với đoạn thẳng, khoảng cách trục thời gian không đúng tỉ lệ làm sai cảm nhận tốc độ tăng giảm.</div>

    Đọc giá trị theo nhãn và vạch, không chỉ nhìn độ cao/độ dốc. Nếu hai hình có thang khác nhau, không so trực tiếp hình dáng. Chênh lệch giữa 82% và 84% là 2 điểm phần trăm; mức tăng tương đối là (84−82)/82 ×100%, xấp xỉ 2,44%.

    ### 2.2. Đọc và phân tích số liệu

    Lập bảng nếu cần; xác định lớn nhất, nhỏ nhất, chênh lệch, tổng, tỉ lệ, khoảng tăng giảm và các mốc bằng nhau. Khi so sánh cơ cấu của nhiều tổng thể, cần cả tỉ lệ và tổng số để tính số lượng. Để đối chiếu xu hướng hai đại lượng cùng đơn vị theo thời gian, vẽ chung một biểu đồ với chú giải rõ.

    ### 2.3. Tính hợp lí và giới hạn kết luận

    Kiểm điều kiện của đại lượng (ví dụ số người nguyên không âm), các phần cơ cấu không chồng lặp, tổng và độ chính xác. Đặt số liệu trong ngữ cảnh môn học và thực tiễn; phân biệt quan sát, giả thuyết giải thích và kết luận đã có chứng cứ. Không tự suy quan hệ nhân quả hoặc dự báo chắc chắn.

=== "Ví dụ"

    ### 3.1. So sánh hai chiều cao cột

    **Đề bài.** Hai cột biểu diễn 91 và 93 nghìn đồng, trục đứng bắt đầu ở 90. Tính tỉ số chiều cao cột thứ hai so với cột thứ nhất; so với tỉ số số liệu.

    **Lời giải.** Chiều cao có tỉ số (93−90)/(91−90)=3. Số liệu có tỉ số 93/91≈1,022; cột cao gấp ba không có nghĩa số tiền gấp ba.

    ### 3.2. Khoảng thời gian không đều

    **Đề bài.** Số lượt khách tại ngày 1,3,7 là 20,30,42 (giả định). So mức tăng trung bình mỗi ngày ở hai khoảng.

    **Lời giải.** Ngày 1–3 tăng 10/2=5 lượt/ngày; ngày 3–7 tăng 12/4=3 lượt/ngày. Khoảng sau tăng tổng nhiều hơn nhưng tăng trung bình mỗi ngày ít hơn.

    ### 3.3. So sánh cơ cấu

    **Đề bài.** Đợt 1 có 120 lượt, nhóm X chiếm 50%; đợt 2 có 200 lượt, X chiếm 40%. Nhận xét.

    **Lời giải.** Tỉ lệ giảm 10 điểm phần trăm; số lượt X tăng từ 60 lên 80, tức thêm 20 lượt.

    ### 3.4. Đọc hai dãy theo thời gian

    **Đề bài.** Giả định nhiệt độ hai vị trí ở ba thời điểm 6h,12h,18h lần lượt A: 18,26,22°C; B: 20,24,22°C. So sánh chênh lệch và thời điểm bằng nhau.

    **Lời giải.** 6h B cao hơn 2°C; 12h A cao hơn 2°C; 18h bằng nhau. Cả hai tăng rồi giảm trong các khoảng quan sát. Không suy ra nhiệt độ cực đại cả ngày từ ba lần đo.

    ### 3.5. Kiểm dữ liệu và giải thích

    **Đề bài.** Hai nhóm học sinh có số lượt đọc sách tăng trong một tuần sau khi thư viện mở lâu hơn. Có kết luận thời gian mở cửa là nguyên nhân duy nhất không?

    **Lời giải.** Không. Dữ liệu mô tả sự thay đổi đồng thời; có thể còn yếu tố khác. Cần thêm thông tin, chẳng hạn thời gian rảnh, hoạt động khuyến đọc và dữ liệu so sánh phù hợp.

=== "Lỗi thường gặp"

    ### 4.1. Chỉ nhìn chiều cao cột

    Đọc trục và số liệu; nếu gốc khác 0, tỉ số chiều cao không phải tỉ số số liệu.

    ### 4.2. So độ dốc khi mốc không đều

    Tính mức thay đổi chia khoảng thời gian thực tế.

    ### 4.3. Tỉ lệ giảm thì số lượng giảm

    Phải biết tổng của từng nhóm để tính số lượng.

    ### 4.4. Suy quá dữ liệu

    Không khẳng định nguyên nhân, kết quả tương lai hoặc giá trị giữa hai mốc nếu chưa có căn cứ.

*Nguồn kiến thức: SGK Toán 8 Kết nối tri thức với cuộc sống, tập một, Bài 20. Dữ liệu, ví dụ và hình tự biên soạn.*

<!-- AUTHORING SOURCE: SGK tập 1 mục lục B18–20, văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-1.pdf#page=92; screenshot không truy xuất được. -->
