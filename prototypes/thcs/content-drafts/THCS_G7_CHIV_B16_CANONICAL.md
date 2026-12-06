# Toán 7 · Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 7 · CHƯƠNG IV · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Tam giác có hai cạnh bằng nhau

    Một mái nhà có hai cạnh mái dài bằng nhau tạo hình tam giác cân. Nếu AB = AC, ta nói tam giác ABC cân tại A: AB và AC là cạnh bên, BC là cạnh đáy, A là đỉnh, B và C là góc ở đáy.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 160" width="330" role="img" aria-label="Tam giác ABC cân tại A; M là trung điểm BC, hai cạnh bên và hai nửa đáy có dấu bằng nhau">
    <polygon points="165,20 65,135 265,135" fill="#69b9cf" fill-opacity=".09" stroke="currentColor" stroke-width="1.5"/><text x="161" y="13" font-size="12" fill="currentColor">A</text><text x="51" y="150" font-size="12" fill="currentColor">B</text><text x="270" y="150" font-size="12" fill="currentColor">C</text><path d="M111.23 74.22L118.77 80.78" stroke="#69b9cf" stroke-width="1.8"/><path d="M211.23 80.78L218.77 74.22" stroke="#69b9cf" stroke-width="1.8"/><path d="M77.47 120.66 A19 19 0 0 1 84.00 135.00" stroke="#69b9cf" stroke-width="1.6" fill="none"/><path d="M252.53 120.66 A19 19 0 0 0 246.00 135.00" stroke="#69b9cf" stroke-width="1.6" fill="none"/><path d="M165 20L165 135" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M112.50 140.00L112.50 130.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M117.50 140.00L117.50 130.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M212.50 140.00L212.50 130.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M217.50 140.00L217.50 130.00" stroke="#69b9cf" stroke-width="1.8"/><text x="160" y="151" font-size="12" fill="currentColor">M</text>
    </svg>

    Lấy M là trung điểm BC. AB = AC, BM = CM, AM chung nên \(\triangle ABM=\triangle ACM\) (c.c.c). Do B,M,C thẳng hàng và M nằm giữa B,C, hai góc B và C của tam giác ABC chính là hai góc tương ứng của hai tam giác bằng nhau, vì vậy bằng nhau. Hai góc AMB, AMC cũng bằng nhau và kề bù, nên mỗi góc 90 độ; BAM = CAM nên AM là phân giác.

    Ngược lại, nếu B = C, dựng phân giác AD của góc A cắt BC tại D. BAD = CAD; góc ADB và ADC bằng nhau theo tổng ba góc. AD chung nên \(\triangle ABD=\triangle ACD\) (g.c.g), suy ra AB = AC. Như vậy biết hai góc bằng nhau cũng đủ nhận biết tam giác cân.

    ### 1.2. Tam giác đều và vuông cân

    Tam giác đều có ba cạnh bằng nhau; áp dụng tính chất cân ở các đỉnh, ba góc bằng nhau và mỗi góc bằng 60 độ. Ngược lại nếu ba góc bằng nhau, áp dụng dấu hiệu cân hai lần, ba cạnh bằng nhau. Tam giác cân có một góc 60 độ cũng đều (dù là góc đỉnh hay góc đáy, tổng góc buộc cả ba đều 60 độ).

    Tam giác vuông cân là tam giác vuông có hai cạnh bằng nhau. Hai cạnh bằng nhau phải là hai cạnh góc vuông: nếu một cạnh huyền bằng cạnh góc vuông, tính chất cân cho thêm một góc vuông, vô lí. Hai góc nhọn bằng nhau và tổng 90 độ nên mỗi góc 45 độ.

    ### 1.3. Đường trung trực và điểm cách đều

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 186" width="330" role="img" aria-label="Đường trung trực d qua trung điểm O của AB, vuông góc AB; hai đường tròn cùng bán kính tâm A,B giao tại M,N">
    <circle cx="100" cy="92" r="85" stroke="currentColor" stroke-opacity=".40" stroke-dasharray="4 4" fill="none"/><circle cx="230" cy="92" r="85" stroke="currentColor" stroke-opacity=".40" stroke-dasharray="4 4" fill="none"/><path d="M100 92L230 92" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M165 8L165 176" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M165 82L175 82" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M175 82L175 92" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M100 92L165 37.228" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M230 92L165 37.228" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M132.50 97.00L132.50 87.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M197.50 97.00L197.50 87.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M133.81 70.05L127.37 62.40" stroke="#69b9cf" stroke-width="1.8"/><path d="M137.63 66.83L131.19 59.18" stroke="#69b9cf" stroke-width="1.8"/><path d="M202.63 62.40L196.19 70.05" stroke="#69b9cf" stroke-width="1.8"/><path d="M198.81 59.18L192.37 66.83" stroke="#69b9cf" stroke-width="1.8"/><text x="87" y="105" font-size="12" fill="currentColor">A</text><text x="234" y="105" font-size="12" fill="currentColor">B</text><text x="153" y="105" font-size="12" fill="currentColor">O</text><text x="172" y="33" font-size="12" fill="currentColor">M</text><text x="171" y="151" font-size="12" fill="currentColor">N</text><text x="172" y="174" font-size="12" fill="currentColor">d</text>
    </svg>

    Đường d vuông góc AB tại trung điểm O gọi là đường trung trực AB. Với M thuộc d và khác O, hai tam giác OAM và OBM vuông tại O, OA = OB, OM chung, nên bằng nhau (c.g.c). Suy ra MA = MB. Nếu M = O thì cũng đúng do O là trung điểm.

    Ngược lại, nếu MA = MB và M không nằm trên AB, lấy O là trung điểm AB. \(\triangle OAM=\triangle OBM\) (c.c.c), nên góc AOM = BOM, chúng kề bù nên đều vuông. Do đó M thuộc d. Nếu M thuộc đường thẳng AB và MA = MB, M chính là trung điểm O, cũng thuộc d. Vậy đường trung trực gồm đúng các điểm cách đều hai đầu mút.

    ### 1.4. Dựng bằng thước thẳng và compa

    Vẽ hai đường tròn (hoặc cung) tâm A và B cùng bán kính lớn hơn một nửa AB. Hai giao điểm M, N khác nhau đều cách đều A và B, nên đường thẳng MN là đường trung trực AB. Giao của MN với AB là trung điểm O; có thể tìm trung điểm mà không dùng thước chia độ.

    **Vận dụng.** A và B là hai cột mốc. P cách đều A,B; Q cũng cách đều A,B, P khác Q. Giải thích vì sao PQ đi qua trung điểm AB và vuông góc AB.

    ??? question "Đối chiếu"

        P và Q đều thuộc đường trung trực AB theo tính chất đảo. Qua hai điểm phân biệt chỉ có một đường thẳng, nên PQ chính là đường trung trực AB.

=== "Kiến thức SGK"

    ### 2.1. Tam giác cân và tính chất

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định nghĩa:</strong> Tam giác cân có hai cạnh bằng nhau. Nếu AB = AC thì ABC cân tại A; BC là đáy.</div>

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Tính chất và dấu hiệu:</strong> Trong tam giác cân, hai góc ở đáy bằng nhau. Ngược lại, tam giác có hai góc bằng nhau thì cân tại đỉnh còn lại.</div>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 160" width="330" role="img" aria-label="Tam giác ABC cân tại A; M là trung điểm BC, hai cạnh bên và hai nửa đáy có dấu bằng nhau">
    <polygon points="165,20 65,135 265,135" fill="#69b9cf" fill-opacity=".09" stroke="currentColor" stroke-width="1.5"/><text x="161" y="13" font-size="12" fill="currentColor">A</text><text x="51" y="150" font-size="12" fill="currentColor">B</text><text x="270" y="150" font-size="12" fill="currentColor">C</text><path d="M111.23 74.22L118.77 80.78" stroke="#69b9cf" stroke-width="1.8"/><path d="M211.23 80.78L218.77 74.22" stroke="#69b9cf" stroke-width="1.8"/><path d="M77.47 120.66 A19 19 0 0 1 84.00 135.00" stroke="#69b9cf" stroke-width="1.6" fill="none"/><path d="M252.53 120.66 A19 19 0 0 0 246.00 135.00" stroke="#69b9cf" stroke-width="1.6" fill="none"/><path d="M165 20L165 135" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M112.50 140.00L112.50 130.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M117.50 140.00L117.50 130.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M212.50 140.00L212.50 130.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M217.50 140.00L217.50 130.00" stroke="#69b9cf" stroke-width="1.8"/><text x="160" y="151" font-size="12" fill="currentColor">M</text>
    </svg>

    Nếu cân tại A, \(\widehat B=\widehat C=(180^\circ-\widehat A)/2\). Đường nối A với trung điểm M của đáy vừa vuông góc đáy vừa là phân giác góc A, theo chứng minh mục 1.1.

    ### 2.2. Tam giác đều, vuông cân

    Tam giác đều có ba cạnh bằng nhau, tương đương ba góc bằng nhau; mỗi góc bằng \(60^\circ\). Tam giác cân có một góc \(60^\circ\) là tam giác đều. Tam giác vuông cân tại đỉnh góc vuông có hai cạnh góc vuông bằng nhau, hai góc nhọn \(45^\circ\); ngược lại tam giác vuông có một góc nhọn \(45^\circ\) là vuông cân.

    ### 2.3. Đường trung trực của đoạn thẳng

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định nghĩa:</strong> Đường trung trực của đoạn AB (A khác B) là đường thẳng đi qua trung điểm và vuông góc AB.</div>

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Tính chất:</strong> Điểm M thuộc đường trung trực của AB thì MA = MB; ngược lại, nếu MA = MB thì M thuộc đường trung trực AB.</div>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 186" width="330" role="img" aria-label="Đường trung trực d qua trung điểm O của AB, vuông góc AB; hai đường tròn cùng bán kính tâm A,B giao tại M,N">
    <circle cx="100" cy="92" r="85" stroke="currentColor" stroke-opacity=".40" stroke-dasharray="4 4" fill="none"/><circle cx="230" cy="92" r="85" stroke="currentColor" stroke-opacity=".40" stroke-dasharray="4 4" fill="none"/><path d="M100 92L230 92" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M165 8L165 176" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M165 82L175 82" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M175 82L175 92" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M100 92L165 37.228" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M230 92L165 37.228" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M132.50 97.00L132.50 87.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M197.50 97.00L197.50 87.00" stroke="#69b9cf" stroke-width="1.8"/><path d="M133.81 70.05L127.37 62.40" stroke="#69b9cf" stroke-width="1.8"/><path d="M137.63 66.83L131.19 59.18" stroke="#69b9cf" stroke-width="1.8"/><path d="M202.63 62.40L196.19 70.05" stroke="#69b9cf" stroke-width="1.8"/><path d="M198.81 59.18L192.37 66.83" stroke="#69b9cf" stroke-width="1.8"/><text x="87" y="105" font-size="12" fill="currentColor">A</text><text x="234" y="105" font-size="12" fill="currentColor">B</text><text x="153" y="105" font-size="12" fill="currentColor">O</text><text x="172" y="33" font-size="12" fill="currentColor">M</text><text x="171" y="151" font-size="12" fill="currentColor">N</text><text x="172" y="174" font-size="12" fill="currentColor">d</text>
    </svg>

    Dựng: lấy hai cung tâm A, B cùng bán kính lớn hơn AB/2 cắt nhau tại hai điểm M, N. Đường MN là trung trực, giao với AB tại trung điểm.

=== "Ví dụ"

    ### 3.1. Tính góc của tam giác cân

    **Đề bài.** ABC cân tại B, góc B bằng \(38^\circ\). Tính A, C.

    **Lời giải.** A = C; A + C = \(142^\circ\), nên mỗi góc \(71^\circ\).

    ### 3.2. Nhận dạng qua góc

    **Đề bài.** Tam giác DEF có D = E = \(60^\circ\). Chứng minh tam giác đều.

    **Lời giải.** F = \(60^\circ\). D = E cho EF = DF; E = F cho DF = DE. Ba cạnh bằng nhau nên đều.

    ### 3.3. Tìm điểm cách đều

    **Đề bài.** AB = 10 cm, O là trung điểm AB. P nằm trên đường vuông góc AB tại O, PA = 8 cm. Tính PB và OA.

    **Lời giải.** P thuộc trung trực AB, PB = PA = 8 cm. OA = AB/2 = 5 cm.

    ### 3.4. Chứng minh trung trực

    **Đề bài.** Cho P,Q phân biệt với PA = PB và QA = QB (A khác B). Chứng minh giao của PQ và AB là trung điểm AB.

    **Lời giải.** P và Q thuộc trung trực AB theo tính chất đảo; vậy PQ là trung trực, giao với AB tại trung điểm theo định nghĩa.

    ### 3.5. Đường phân giác và đáy

    **Đề bài.** ABC cân tại A, AD là phân giác, D thuộc đoạn BC. Chứng minh BD = DC và AD vuông góc BC.

    **Lời giải.** AB = AC, góc BAD = CAD, AD chung. \(\triangle ABD=\triangle ACD\) (c.g.c), nên BD = DC và ADB = ADC. Hai góc này kề bù, mỗi góc 90 độ, nên AD vuông góc BC.

=== "Lỗi thường gặp"

    ### 4.1. Nhầm đỉnh cân

    Nếu AB = BC thì tam giác cân tại B, đáy AC, không phải cân tại A.

    ### 4.2. Quên chia hai khi tính góc đáy

    Góc đỉnh \(80^\circ\) cho tổng hai góc đáy \(100^\circ\), mỗi góc \(50^\circ\).

    ### 4.3. Chỉ có một điều kiện trung trực

    Đường qua trung điểm nhưng không vuông góc chưa phải trung trực. Đường vuông góc nhưng không qua trung điểm cũng chưa đủ.

    ### 4.4. Cách đều không có nghĩa là trung điểm

    P có PA = PB thì thuộc trung trực; P có thể nằm ngoài AB. Chỉ khi P nằm trên AB mới là trung điểm.

    ### 4.5. Hai cung không giao nhau

    Khi dựng trung trực, bán kính phải lớn hơn AB/2; bằng đúng AB/2 chỉ cho một giao điểm, nhỏ hơn thì không có giao điểm.

*Nguồn kiến thức: SGK Toán 7 Kết nối tri thức với cuộc sống, tập một, Bài 16.*

<!-- AUTHORING SOURCE: SGK KNTT Toán 7 tập một, trang in 80–84; https://sgk.olm.vn/thu-vien-so/doc-sach/shs-toan-tap-1.4491569926 ; ảnh chọn lọc và văn bản đối chiếu SGKVN/ThuVienThayCo/GioiToan, xem receipt; lời giảng/hình/ví dụ tự biên soạn, 06/12/2026. -->
