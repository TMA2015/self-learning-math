# Toán 7 · Bài 33. Quan hệ giữa ba cạnh của một tam giác

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 7 · CHƯƠNG IX · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Ba thanh có ghép thành tam giác không?

    Ba thanh dài 3,4,5 cm ghép được thành tam giác; ba thanh 2,3,5 cm chỉ có thể xếp thẳng; 2,3,6 cm không khép kín. Cạnh dài nhất phải nhỏ hơn tổng hai cạnh còn lại.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 218" width="330" role="img" aria-label="Đi từ B đến C trực tiếp hoặc qua A; đường gấp khúc BA rồi AC dài hơn BC"><title>Đi từ B đến C trực tiếp hoặc qua A; đường gấp khúc BA rồi AC dài hơn BC</title><path d="M100 30 L35 178" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M35 178 L275 178" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M275 178 L100 30" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="100" y="23" font-size="12" text-anchor="middle" fill="currentColor">A</text><text x="25" y="193" font-size="12" text-anchor="middle" fill="currentColor">B</text><text x="285" y="193" font-size="12" text-anchor="middle" fill="currentColor">C</text><path d="M35 178 L100 30" fill="none" stroke="#258d88" stroke-width="1.7"/><path d="M100 30 L275 178" fill="none" stroke="#258d88" stroke-width="1.7"/><path d="M35 178 L275 178" fill="none" stroke="#647fd5" stroke-width="1.7"/><text x="170" y="202" font-size="12" text-anchor="middle" fill="currentColor">BC &lt; BA + AC</text></svg>

    Đi trực tiếp từ B đến C ngắn hơn đi từ B qua A rồi đến C nếu A,B,C không thẳng hàng. Định lí phát biểu tương tự cho từng cạnh.

    Có thể chứng minh BC < AB + AC bằng cách kéo dài BA qua A đến D sao cho AD = AC. Tam giác ACD cân tại A nên góc ACD = góc CDA. Tại C, tia CA nằm trong góc BCD, suy góc BCD > góc ACD = góc BDC. Trong tam giác BCD, BD > BC theo Bài 31; BD = BA + AC.

    ### 1.2. Tìm giới hạn cạnh thứ ba

    Biết hai cạnh a,b, cạnh c phải nhỏ hơn a+b. Từ a < b+c và b < a+c suy c > a−b và c > b−a, tức \(c>|a-b|\). Chẳng hạn hai cạnh 4 cm, 7 cm thì cạnh còn lại nằm giữa 3 cm và 11 cm, không lấy hai đầu mút.

    ### 1.3. Ứng dụng

    Nếu A,B là hai điểm cố định và điểm C di động trên đường thẳng cắt đoạn AB tại P, đường gấp khúc AC+CB ngắn nhất khi C=P, bằng AB. Nếu C không thuộc đoạn AB thì tổng lớn hơn AB (bất đẳng thức tam giác khi không thẳng hàng; nếu thẳng hàng ngoài đoạn thì cộng độ dài trực tiếp).

    **Vận dụng.** Tam giác cân có hai độ dài cạnh là 4 cm và 9 cm. Tìm chu vi.

    ??? question "Đối chiếu"

        Không thể có hai cạnh 4 vì 4+4<9. Hai cạnh bên dài 9 cm, đáy 4 cm; chu vi 22 cm.

=== "Kiến thức SGK"

    ### 2.1. Bất đẳng thức tam giác

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định lí:</strong> Trong một tam giác, độ dài mỗi cạnh nhỏ hơn tổng độ dài hai cạnh còn lại.</div>

    \[
    AB+AC>BC,\quad AB+BC>AC,\quad AC+BC>AB.
    \]

    ### 2.2. Hệ quả

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Hệ quả:</strong> Mỗi cạnh lớn hơn hiệu tuyệt đối của hai cạnh kia và nhỏ hơn tổng của chúng.</div>

    \[
    |AB-AC|<BC<AB+AC.
    \]

    Với ba độ dài dương a,b,c, nếu c lớn nhất thì kiểm \(c<a+b\) là đủ để xác định ba độ dài có thể là ba cạnh của tam giác; hai bất đẳng thức còn lại tự đúng. Có thể dựng cạnh c rồi lấy giao của hai đường tròn bán kính a,b từ hai đầu mút; điều kiện nghiêm bảo đảm giao điểm không thẳng hàng.

    ### 2.3. Đường đi ngắn

    Với A,B phân biệt, mọi điểm M thỏa \(AM+MB\ge AB\). Dấu bằng khi và chỉ khi M thuộc đoạn AB, kể cả hai đầu.

=== "Ví dụ"

    ### 3.1. Kiểm bộ ba

    **Đề bài.** Các bộ (3;5;8), (4;6;9), (5;6;12) cm, bộ nào tạo tam giác?

    **Lời giải.** 3+5=8 nên không; 4+6>9 nên có; 5+6<12 nên không.

    ### 3.2. Cạnh nguyên

    **Đề bài.** Hai cạnh 5 và 8 cm. Cạnh còn lại là số nguyên lẻ.

    **Lời giải.** 3 < c < 13. Các giá trị 5,7,9,11 cm.

    ### 3.3. Chu vi tam giác cân

    **Đề bài.** Hai độ dài khác nhau của tam giác cân là 6 và 10 cm. Tìm các chu vi.

    **Lời giải.** (6,6,10) thỏa 12>10, chu vi 22 cm; (10,10,6) cũng thỏa, chu vi 26 cm. Cả hai khả dĩ.

    ### 3.4. Chứng minh bất đẳng thức

    **Đề bài.** M nằm giữa B,C của tam giác ABC. Chứng minh AB+AC > BC và AM+BM+MC > AC.

    **Lời giải.** Bất đẳng thức tam giác ABC cho AB+AC>BC. Trong tam giác AMC, AM+MC>AC. Vì BM>0 nên AM+BM+MC>AC.

    ### 3.5. Tối ưu

    **Đề bài.** Hai điểm X,Y ở hai phía đường d, đoạn XY cắt d ở P. Chọn M trên d sao cho XM+MY nhỏ nhất.

    **Lời giải.** XM+MY≥XY, dấu bằng chỉ khi M nằm trên XY; M=P là điểm duy nhất thuộc cả d và đoạn XY.

=== "Lỗi thường gặp"

    ### 4.1. Dùng dấu không nghiêm

    a+b=c cho ba điểm thẳng hàng, không tạo tam giác.

    ### 4.2. Chỉ dùng giới hạn trên

    Biết 3 và 8, cạnh thứ ba phải lớn hơn 5 và nhỏ hơn 11, không chỉ nhỏ hơn 11.

    ### 4.3. Bỏ sót trường hợp cân

    Hai độ dài 6 và 10 có thể là cạnh bên hoặc đáy. Kiểm bất đẳng thức từng bộ.

    ### 4.4. Nhầm đường gấp khúc với đoạn

    Dấu bằng chỉ xảy ra khi điểm trung gian thuộc đoạn nối hai đầu mút.

*Nguồn kiến thức: SGK Toán 7 Kết nối tri thức với cuộc sống, tập hai, Bài 33. Ví dụ và hình minh họa tự biên soạn.*

<!-- AUTHORING SOURCE: SGK tập hai, trang in 66–69; luyện tập 70–71; SGKVN và trích PDF https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf ; B34 đọc văn bản, các bài khác trích và nguồn bổ trợ; không đọc được PDF trực tiếp. -->
