# Toán 9 · Bài 4. Phương trình quy về phương trình bậc nhất một ẩn

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 9 · CHƯƠNG II · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Từ tích bằng không đến các phương trình đơn giản

    Khi nhân hai số thực, tích bằng 0 nghĩa là ít nhất một trong hai số bằng 0. Chẳng hạn, nếu \((x-4)(2x+1)=0\), ta không cần khai triển thành đa thức bậc hai. Chỉ cần xét x−4=0 hoặc 2x+1=0. Hai khả năng cho x=4 và x=−1/2.

    Nhiều phương trình chưa có dạng tích ngay từ đầu. Ví dụ \(x^2+3x=0\). Nhận ra nhân tử chung x, ta viết \(x(x+3)=0\), nên x=0 hoặc x=−3. Không chia hai vế cho x, vì x=0 cũng là một nghiệm.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" role="img" aria-label="Khu đất vuông cạnh 12 m, lối đi rộng đều x m bao quanh phía trong, phần giữa cạnh 12 trừ 2x"><title>Khu đất vuông và lối đi rộng x</title><rect x="85" y="35" width="156" height="156" fill="#d6a24c55" stroke="currentColor" stroke-width="1.8"/><rect x="111" y="61" width="104" height="104" fill="#479a6955" stroke="#25845c" stroke-width="1.8"/><g fill="none" stroke="currentColor" stroke-width="1"><path d="M85 28V18 M241 28V18 M85 23H241 M85 23l5 -3m-5 3l5 3 M241 23l-5 -3m5 3l-5 3 M215 113H241 M215 113l4 -3m-4 3l4 3 M241 113l-4 -3m4 3l-4 3"/></g><g fill="currentColor" font-size="13" text-anchor="middle"><text x="163" y="15">12 m</text><text x="228" y="107">x</text><text x="163" y="110">Phần đất</text><text x="163" y="128">12 − 2x</text><text x="163" y="208">Lối đi rộng đều x m</text></g></svg>

    Một khu đất vuông cạnh 12 m có lối đi rộng đều x m sát bốn mép phía trong. Phần đất còn lại có cạnh 12−2x (m). Nếu diện tích phần đất còn lại là 64 m², phương trình là \((12-2x)^2=64\). Hiệu hai bình phương giúp đưa về \((4-2x)(20-2x)=0\). Tìm được x=2 hoặc x=10, nhưng vì \(0<x<6\) nên chỉ x=2 m phù hợp.

    ### 1.2. Phương trình chứa ẩn ở mẫu

    Xét \(\dfrac{x+2}{x-1}=\dfrac3{x-1}\). Khi x=1, hai mẫu bằng 0 nên phương trình không có nghĩa. Trước hết loại x=1 khỏi các giá trị được phép xét.

    Với x khác 1, nhân cả hai vế với x−1 được x+2=3, suy ra x=1. Giá trị này lại bị loại từ đầu. Vậy phương trình vô nghiệm. Điều kiện xác định không phải bước phụ: nó quyết định giá trị nào được chấp nhận sau khi khử mẫu.

    **Vận dụng.** Giải \(\dfrac{2x+3}{x+2}=\dfrac5{x+2}\).

    ??? question "Đối chiếu"

        ĐKXĐ x khác −2. Nhân hai vế với x+2, được 2x+3=5, x=1. Giá trị 1 thỏa ĐKXĐ và thay vào hai vế đều được 5/3. Vậy nghiệm x=1.

=== "Kiến thức SGK"

    ### 2.1. Phương trình tích

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc:</strong> Để giải \((ax+b)(cx+d)=0\), giải hai phương trình \(ax+b=0\) và \(cx+d=0\), rồi lấy tất cả các nghiệm của chúng. Một tích bằng 0 khi và chỉ khi ít nhất một thừa số bằng 0.</div>

    Khi hai thừa số đều bậc nhất (a,c khác 0), các nghiệm là x=−b/a hoặc x=−d/c. Nếu chúng trùng nhau chỉ ghi một lần. Khi gặp phương trình chưa ở dạng tích:

    1. Chuyển tất cả các hạng tử về một vế, thu gọn.
    2. Phân tích vế đó thành nhân tử (nhân tử chung, nhóm hạng tử hoặc hằng đẳng thức).
    3. Cho từng nhân tử bằng 0, giải và kết luận tất cả nghiệm.

    ### 2.2. Điều kiện xác định của phương trình chứa ẩn ở mẫu

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Điều kiện xác định (ĐKXĐ) là điều kiện để tất cả mẫu thức trong phương trình ban đầu khác 0.</div>

    Ví dụ mẫu x²−9=(x−3)(x+3) khác 0 khi x khác 3 và x khác −3. Nếu một mẫu không bao giờ bằng 0 (chẳng hạn x²+1), nó không đặt thêm điều kiện.

    ### 2.3. Cách giải phương trình chứa ẩn ở mẫu

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc:</strong> Tìm ĐKXĐ → quy đồng mẫu hai vế và khử mẫu → giải phương trình thu được → đối chiếu từng giá trị với ĐKXĐ và kết luận.</div>

    Khi nhân với mẫu chung, mẫu chung phải khác 0 trong miền xác định. Nếu phương trình sau khử mẫu là phương trình tích, áp dụng mục 2.1. Nếu sau thu gọn được đẳng thức đúng 0=0 thì mọi giá trị thỏa ĐKXĐ đều là nghiệm; nếu được 0=k với k khác 0 thì vô nghiệm. Kí hiệu S là tập nghiệm; S=∅ khi vô nghiệm.

=== "Ví dụ"

    ### 3.1. Giải phương trình tích

    **Đề bài.** Giải \((3x+2)(x-5)=0\).

    **Lời giải.** 3x+2=0 hoặc x−5=0. Suy ra x=−2/3 hoặc x=5. Tập nghiệm \(S=\{-2/3;5\}\).

    ### 3.2. Đưa về tích bằng hằng đẳng thức

    **Đề bài.** Giải \((2x+3)^2-25=0\).

    **Lời giải.** Hiệu hai bình phương cho \((2x+3-5)(2x+3+5)=0\), tức \((2x-2)(2x+8)=0\). Vậy x=1 hoặc x=−4.

    ### 3.3. Đưa về tích bằng nhóm

    **Đề bài.** Giải \(x(x+4)=3(x+4)\).

    **Lời giải.** Chuyển vế: \((x-3)(x+4)=0\). Vậy x=3 hoặc x=−4.

    ### 3.4. Quy đồng và đối chiếu

    **Đề bài.** Giải \(\dfrac2{x-2}+\dfrac1{x+2}=\dfrac6{x^2-4}\).

    **Lời giải.** ĐKXĐ x khác ±2. Mẫu chung \((x-2)(x+2)\). Khử mẫu: \(2(x+2)+(x-2)=6\), nên 3x+2=6, x=4/3. Thỏa ĐKXĐ; \(S=\{4/3\}\).

    ### 3.5. Nghiệm bị loại và mẫu chung bậc ba

    **Đề bài.** Giải \(\dfrac{1}{x-1}+\dfrac{1}{x^2+x+1}=\dfrac{x+2}{x^3-1}\).

    **Lời giải.** \(x^3-1=(x-1)(x^2+x+1)\), với \(x^2+x+1=(x+1/2)^2+3/4>0\), nên ĐKXĐ x khác 1. Khử mẫu được \(x^2+x+1+x-1=x+2\), tức \(x^2+x-2=(x-1)(x+2)=0\). x=1 bị loại; x=−2 thỏa. Vậy nghiệm là x=−2.

    ### 3.6. Tính thời gian chuyển động

    **Đề bài.** Một xe chạy quãng đường 60 km với vận tốc không đổi x km/h. Nếu tăng vận tốc thêm 10 km/h, thời gian đi giảm 30 phút. Tìm vận tốc ban đầu.

    **Lời giải.** Điều kiện x>0. Thời gian đi ban đầu 60/x giờ; sau khi tăng là 60/(x+10) giờ. Lập \(\dfrac{60}{x}-\dfrac{60}{x+10}=\dfrac12\). Nhân với \(2x(x+10)\) được \(1200=x(x+10)\), tức \((x-30)(x+40)=0\). Nhận x=30, loại x=−40. Kiểm: 60/30−60/40=1/2 giờ. Vận tốc ban đầu 30 km/h.

=== "Lỗi thường gặp"

    ### 4.1. Chia cho biểu thức có thể bằng 0

    Từ \(x(x-2)=0\), chia ngay cho x làm mất nghiệm x=0. Cho từng nhân tử bằng 0.

    ### 4.2. Chỉ lấy một trong hai nghiệm

    Từ (x−1)(x+5)=0, phải xét cả x=1 lẫn x=−5.

    ### 4.3. Đặt ĐKXĐ sau khi rút gọn

    Rút gọn \((x-3)/(x-3)=1\) vẫn giữ x khác 3. Không được thêm x=3.

    ### 4.4. Nhân thiếu hạng tử khi khử mẫu

    Với phương trình \(1/x+2=3/x\), x khác 0; nhân cả hai vế với x được 1+2x=3, không phải 1+2=3.

    ### 4.5. Không đối chiếu điều kiện thực tế

    Trong bài toán lối đi, x=10 là nghiệm của phương trình đại số nhưng không phù hợp kích thước khu đất. Kiểm cả ĐKXĐ và điều kiện của đại lượng.

*Nguồn kiến thức: SGK Toán 9 KNTT tập một, Bài 4; dạng luyện tập tham khảo SBT. Ví dụ và hình tự biên soạn.*

<!-- SOURCE: SGK trang in 26–30, 36–37, 42–43, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT trang in 20–23, 28–29, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view ; đọc ảnh PDF gốc. -->
