# Toán 8 · Bài 33. Hai tam giác đồng dạng

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 8 · CHƯƠNG IX · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Cùng hình dạng, khác kích thước

    Một bản vẽ thu nhỏ của tấm biển tam giác vẫn giữ nguyên các góc. Nếu mọi cạnh của bản vẽ bằng một nửa cạnh tương ứng của tấm biển, hình dạng không đổi. Ta gọi hai tam giác như vậy là đồng dạng.

    Ví dụ, tam giác có ba cạnh 3 cm, 4 cm, 5 cm và tam giác có các cạnh tương ứng 6 cm, 8 cm, 10 cm có cùng hình dạng. Kích thước tam giác thứ hai gấp đôi tam giác thứ nhất. Tỉ số đồng dạng luôn phụ thuộc vào thứ tự hai tam giác.

    ### 1.2. Tìm tam giác đồng dạng từ đường song song

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 210" width="320" role="img" aria-label="Tam giác ABC có M, N là trung điểm AB, AC và MN song song BC"><title>Tam giác ABC có M, N là trung điểm AB, AC và MN song song BC</title><rect width="320" height="210" fill="#fff"/><polygon points="160,20 40,170 280,170" stroke="#245b8a" stroke-width="2" fill="none"/><line x1="100" y1="95" x2="220" y2="95" stroke="#c26724" stroke-width="2" /><line x1="220" y1="95" x2="160" y2="170" stroke="#777" stroke-width="2" stroke-dasharray="5 4"/><text x="155" y="15" fill="#17263b" font-size="13">A</text><text x="27" y="185" fill="#17263b" font-size="13">B</text><text x="284" y="185" fill="#17263b" font-size="13">C</text><text x="85" y="94" fill="#17263b" font-size="13">M</text><text x="224" y="95" fill="#17263b" font-size="13">N</text><text x="154" y="187" fill="#17263b" font-size="13">P</text></svg>

    Trong hình, \(M\in AB,\ N\in AC,\ MN\parallel BC\). Hai tam giác \(AMN\) và \(ABC\) có chung góc A; các góc tại M, N lần lượt bằng các góc B, C. Định lí Thalès cho \(\dfrac{AM}{AB}=\dfrac{AN}{AC}\). Cạnh MN cũng thu nhỏ theo cùng tỉ số đó. 

    **Vận dụng.** Cho tam giác ABC có M, N lần lượt là trung điểm AB, AC. Biết BC = 14 cm. Tìm MN và tỉ số đồng dạng của AMN với ABC.

    ??? question "Đối chiếu"

        MN là đường trung bình nên MN = 7 cm. Tam giác AMN đồng dạng với ABC theo tỉ số \(1/2\).

=== "Kiến thức SGK"

    ### 2.1. Định nghĩa và thứ tự tương ứng

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định nghĩa:</strong> Tam giác \(A'B'C'\) đồng dạng với tam giác \(ABC\) nếu \(\widehat{A'}=\widehat A,\ \widehat{B'}=\widehat B,\ \widehat{C'}=\widehat C\) và \(\dfrac{A'B'}{AB}=\dfrac{B'C'}{BC}=\dfrac{C'A'}{CA}=k>0\). Kí hiệu \(\triangle A'B'C'\sim\triangle ABC\); k là tỉ số đồng dạng.</div>

    Đỉnh đứng cùng vị trí trong kí hiệu là đỉnh tương ứng. Khi đổi thứ tự hai tam giác, tỉ số đổi thành \(1/k\). Mỗi tam giác đồng dạng với chính nó. Hai tam giác bằng nhau thì đồng dạng theo tỉ số 1; tính đồng dạng có tính bắc cầu, các tỉ số tương ứng được nhân với nhau.

    ### 2.2. Định lí về đường thẳng song song

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 210" width="320" role="img" aria-label="Tam giác ABC có M, N là trung điểm AB, AC và MN song song BC"><title>Tam giác ABC có M, N là trung điểm AB, AC và MN song song BC</title><rect width="320" height="210" fill="#fff"/><polygon points="160,20 40,170 280,170" stroke="#245b8a" stroke-width="2" fill="none"/><line x1="100" y1="95" x2="220" y2="95" stroke="#c26724" stroke-width="2" /><line x1="220" y1="95" x2="160" y2="170" stroke="#777" stroke-width="2" stroke-dasharray="5 4"/><text x="155" y="15" fill="#17263b" font-size="13">A</text><text x="27" y="185" fill="#17263b" font-size="13">B</text><text x="284" y="185" fill="#17263b" font-size="13">C</text><text x="85" y="94" fill="#17263b" font-size="13">M</text><text x="224" y="95" fill="#17263b" font-size="13">N</text><text x="154" y="187" fill="#17263b" font-size="13">P</text></svg>

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định lí:</strong> Nếu đường thẳng cắt hai cạnh của một tam giác và song song với cạnh còn lại thì nó tạo thành một tam giác đồng dạng với tam giác đã cho.</div>

    **Chứng minh.** Với M, N nằm trong hai cạnh như hình, các góc tương ứng bằng nhau do MN song song BC. Qua N kẻ NP song song AB, P thuộc BC. BMNP là hình bình hành, nên MN = BP. Theo Thalès, \(\dfrac{AM}{AB}=\dfrac{AN}{AC}\) và \(\dfrac{CP}{CB}=\dfrac{CN}{CA}\). Do đó \(\dfrac{MN}{BC}=\dfrac{BP}{BC}=1-\dfrac{CP}{CB}=1-\dfrac{CN}{CA}=\dfrac{AN}{AC}\). Đủ các điều kiện định nghĩa.

    Kết luận cũng đúng khi đường thẳng song song cắt hai tia kéo dài của AB, AC hoặc hai tia đối của chúng qua A, miễn tạo thành tam giác không suy biến. Khi viết kí hiệu phải theo đúng đỉnh tương ứng.

    ### 2.3. Tỉ số độ dài và chu vi

    Nếu \(\triangle A'B'C'\sim\triangle ABC\) theo k thì mỗi cạnh của tam giác thứ nhất bằng k lần cạnh tương ứng của tam giác thứ hai. Cộng ba đẳng thức cho \(P_{A'B'C'}=kP_{ABC}\).

=== "Ví dụ"

    ### 3.1. Đọc kí hiệu đồng dạng

    **Đề bài.** Cho \(\triangle ABC\sim\triangle MNP\), AB = 6, BC = 9, MN = 4 (cm). Tính NP và nêu góc tương ứng với góc C.

    **Lời giải.** A ↔ M, B ↔ N, C ↔ P. \(\dfrac{AB}{MN}=\dfrac{BC}{NP}=\dfrac32\), nên NP = 6 cm. Góc C tương ứng góc P.

    ### 3.2. Đường thẳng song song

    **Đề bài.** Trong tam giác ABC, D thuộc AB, E thuộc AC, DE song song BC. AD = 3, AB = 8, AC = 12, BC = 10 (cm). Tính AE, DE.

    **Lời giải.** \(\triangle ADE\sim\triangle ABC\) theo tỉ số \(3/8\). Vậy AE = 4,5 cm; DE = 3,75 cm.

    ### 3.3. Dùng tỉ số chu vi

    **Đề bài.** Hai tam giác đồng dạng có chu vi lần lượt 24 cm và 36 cm. Cạnh tương ứng của tam giác thứ hai dài 15 cm. Tính cạnh của tam giác thứ nhất.

    **Lời giải.** Tỉ số đồng dạng thứ nhất với thứ hai là \(24/36=2/3\). Cạnh cần tìm là \(15\cdot2/3=10\) cm.

    ### 3.4. Hai tam giác ở hai phía của đỉnh chung

    **Đề bài.** Hai đường thẳng AC và BD cắt nhau tại O, O nằm giữa A, C và B, D. AB song song CD, OA = 4, OC = 6, OB = 5 cm. Tính OD.

    **Lời giải.** Đường thẳng AB song song CD cắt các tia đối của OC, OD tại A, B nên \(\triangle OAB\sim\triangle OCD\). \(\dfrac{OA}{OC}=\dfrac{OB}{OD}\). Vậy OD = 7,5 cm.

=== "Lỗi thường gặp"

    ### 4.1. Đảo tỉ số

    Nếu \(\triangle ABC\sim\triangle DEF\) thì \(\dfrac{AB}{DE}=\dfrac{AC}{DF}\), không phải \(\dfrac{AB}{DE}=\dfrac{DF}{AC}\). Viết cùng chiều từ tam giác thứ nhất sang thứ hai.

    ### 4.2. Ghép sai đỉnh

    Trong \(\triangle ABC\sim\triangle MNP\), BC tương ứng NP, không phải MP. Đánh dấu các cặp đỉnh trước khi lập tỉ số.

    ### 4.3. Chỉ nhìn hình

    Hình vẽ không chứng minh được hai góc bằng nhau hoặc cạnh tỉ lệ. Cần dữ kiện, định lí song song hoặc trường hợp đồng dạng ở Bài 34.

<!-- Đối chiếu ảnh trang in SGK Toán 8 KNTT tập 2, 78–82; SBT tập 2, 50–52. Nguồn gốc Drive: https://drive.google.com/file/d/1tBOXapJdrcRgjokxzur8gCNII6MU-z48/view ; https://drive.google.com/file/d/1zu0mXBiBeQ_bXSCY7_wcHl2XJZBfxZfz/view. Ví dụ, hình minh họa tự biên soạn. -->
