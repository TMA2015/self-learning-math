# Toán 9 · Bài 6. Bất phương trình bậc nhất một ẩn

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 9 · CHƯƠNG II · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Từ giới hạn đến bất phương trình

    Bạn có 120 nghìn đồng để mua một hộp bút giá 24 nghìn đồng và x quyển vở giá 8 nghìn đồng/quyển. Tổng tiền không vượt quá 120 nghìn đồng, nên \(8x+24\le120\). Đây là bất phương trình với ẩn x.

    Thử x=10, tổng tiền 104 nghìn đồng, phù hợp. Thử x=13, tổng tiền 128 nghìn đồng, không phù hợp. Thử một số chỉ cho biết số ấy có phải nghiệm hay không. Muốn tìm mọi khả năng, giải bất phương trình: trừ 24 ở hai vế rồi chia cho 8 dương, được x≤12. Trong bài toán, x là số nguyên không âm nên mua nhiều nhất 12 quyển.

    ### 1.2. Giải bằng tính chất bất đẳng thức

    Xét \(-4x+8>0\). Trừ 8 hai vế được −4x>−8. Chia cho −4 là chia cho số âm, phải đổi chiều: x<2. Thử x=1 được 4>0; x=2 cho 0>0 sai. Mọi số nhỏ hơn 2 là nghiệm, không chỉ số nguyên.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 184" width="340" role="img" aria-label="Bốn trục số: x nhỏ hơn 2 và x nhỏ hơn hoặc bằng 2 tô về trái; x lớn hơn 2 và x lớn hơn hoặc bằng 2 tô về phải; đầu mút rỗng cho dấu nghiêm ngặt, đặc cho dấu có bằng"><title>Bốn kiểu tập nghiệm trên trục số</title><text x="13" y="28" fill="currentColor" font-size="13">x &lt; 2</text><path d="M96 24H325l-6 -4m6 4l-6 4" fill="none" stroke="currentColor"/><path d="M100 24H210" stroke="#25845c" stroke-width="4"/><path d="M107 19L100 24L107 29" stroke="#25845c" stroke-width="2" fill="none"/><circle cx="210" cy="24" r="4.5" stroke="#25845c" stroke-width="2" fill="white"/><text x="210" y="40" text-anchor="middle" fill="currentColor" font-size="12">2</text><text x="13" y="73" fill="currentColor" font-size="13">x ≤ 2</text><path d="M96 69H325l-6 -4m6 4l-6 4" fill="none" stroke="currentColor"/><path d="M100 69H210" stroke="#25845c" stroke-width="4"/><path d="M107 64L100 69L107 74" stroke="#25845c" stroke-width="2" fill="none"/><circle cx="210" cy="69" r="4.5" stroke="#25845c" stroke-width="2" fill="#25845c"/><text x="210" y="85" text-anchor="middle" fill="currentColor" font-size="12">2</text><text x="13" y="118" fill="currentColor" font-size="13">x &gt; 2</text><path d="M96 114H325l-6 -4m6 4l-6 4" fill="none" stroke="currentColor"/><path d="M210 114H321" stroke="#25845c" stroke-width="4"/><path d="M315 109L322 114L315 119" stroke="#25845c" stroke-width="2" fill="none"/><circle cx="210" cy="114" r="4.5" stroke="#25845c" stroke-width="2" fill="white"/><text x="210" y="130" text-anchor="middle" fill="currentColor" font-size="12">2</text><text x="13" y="163" fill="currentColor" font-size="13">x ≥ 2</text><path d="M96 159H325l-6 -4m6 4l-6 4" fill="none" stroke="currentColor"/><path d="M210 159H321" stroke="#25845c" stroke-width="4"/><path d="M315 154L322 159L315 164" stroke="#25845c" stroke-width="2" fill="none"/><circle cx="210" cy="159" r="4.5" stroke="#25845c" stroke-width="2" fill="#25845c"/><text x="210" y="175" text-anchor="middle" fill="currentColor" font-size="12">2</text></svg>

    Mũi tên tô cho biết hướng của miền nghiệm. Điểm rỗng nghĩa là không nhận giá trị ở đầu mút, điểm đặc nghĩa là nhận đầu mút.

    **Vận dụng.** Giải \(5-2x\le1\) và mô tả nghiệm trên trục số.

    ??? question "Đối chiếu"

        −2x≤−4, chia cho −2 và đổi chiều được x≥2. Điểm 2 đặc, tô về bên phải.

=== "Kiến thức SGK"

    ### 2.1. Khái niệm và nghiệm

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định nghĩa:</strong> Bất phương trình bậc nhất một ẩn x có một trong các dạng \(ax+b<0,\ ax+b>0,\ ax+b\le0,\ ax+b\ge0\), trong đó a,b là các số đã biết và \(a\ne0\).</div>

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Số \(x_0\) là nghiệm nếu thay x bằng \(x_0\) làm bất phương trình trở thành một khẳng định đúng. Giải bất phương trình là tìm tất cả nghiệm của nó.</div>

    Ví dụ x=0 là nghiệm của 2x−1<0, còn x=1 không là nghiệm.

    ### 2.2. Cách giải bất phương trình bậc nhất một ẩn

    Chuyển hằng số sang vế kia (tức cộng hoặc trừ cùng một số ở hai vế), rồi chia cho hệ số a. Với ax+b<0, ta có ax<−b.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc:</strong> Nếu a>0, nghiệm là \(x<-b/a\); nếu a<0, nghiệm là \(x>-b/a\). Với ba dấu còn lại, giải tương tự: chia cho số dương giữ chiều, chia cho số âm đổi chiều và giữ dấu bằng nếu có.</div>

    | Dạng | a>0 | a<0 |
    |---|---|---|
    | ax+b<0 | x<−b/a | x>−b/a |
    | ax+b≤0 | x≤−b/a | x≥−b/a |
    | ax+b>0 | x>−b/a | x<−b/a |
    | ax+b≥0 | x≥−b/a | x≤−b/a |

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 184" width="340" role="img" aria-label="Bốn trục số: x nhỏ hơn 2 và x nhỏ hơn hoặc bằng 2 tô về trái; x lớn hơn 2 và x lớn hơn hoặc bằng 2 tô về phải; đầu mút rỗng cho dấu nghiêm ngặt, đặc cho dấu có bằng"><title>Bốn kiểu tập nghiệm trên trục số</title><text x="13" y="28" fill="currentColor" font-size="13">x &lt; 2</text><path d="M96 24H325l-6 -4m6 4l-6 4" fill="none" stroke="currentColor"/><path d="M100 24H210" stroke="#25845c" stroke-width="4"/><path d="M107 19L100 24L107 29" stroke="#25845c" stroke-width="2" fill="none"/><circle cx="210" cy="24" r="4.5" stroke="#25845c" stroke-width="2" fill="white"/><text x="210" y="40" text-anchor="middle" fill="currentColor" font-size="12">2</text><text x="13" y="73" fill="currentColor" font-size="13">x ≤ 2</text><path d="M96 69H325l-6 -4m6 4l-6 4" fill="none" stroke="currentColor"/><path d="M100 69H210" stroke="#25845c" stroke-width="4"/><path d="M107 64L100 69L107 74" stroke="#25845c" stroke-width="2" fill="none"/><circle cx="210" cy="69" r="4.5" stroke="#25845c" stroke-width="2" fill="#25845c"/><text x="210" y="85" text-anchor="middle" fill="currentColor" font-size="12">2</text><text x="13" y="118" fill="currentColor" font-size="13">x &gt; 2</text><path d="M96 114H325l-6 -4m6 4l-6 4" fill="none" stroke="currentColor"/><path d="M210 114H321" stroke="#25845c" stroke-width="4"/><path d="M315 109L322 114L315 119" stroke="#25845c" stroke-width="2" fill="none"/><circle cx="210" cy="114" r="4.5" stroke="#25845c" stroke-width="2" fill="white"/><text x="210" y="130" text-anchor="middle" fill="currentColor" font-size="12">2</text><text x="13" y="163" fill="currentColor" font-size="13">x ≥ 2</text><path d="M96 159H325l-6 -4m6 4l-6 4" fill="none" stroke="currentColor"/><path d="M210 159H321" stroke="#25845c" stroke-width="4"/><path d="M315 154L322 159L315 164" stroke="#25845c" stroke-width="2" fill="none"/><circle cx="210" cy="159" r="4.5" stroke="#25845c" stroke-width="2" fill="#25845c"/><text x="210" y="175" text-anchor="middle" fill="currentColor" font-size="12">2</text></svg>

    ### 2.3. Quy về bất phương trình bậc nhất và bài toán thực tế

    Khai triển, khử mẫu số là hằng số khác 0, thu gọn các hạng tử ở hai vế, rồi đưa về dạng ax+b so với 0. Có thể gặp các hạng tử bậc hai triệt tiêu (SBT). Nếu hệ số x bằng 0 sau thu gọn, xét trực tiếp khẳng định còn lại: đúng thì mọi số thực là nghiệm, sai thì vô nghiệm.

    Đối với bài toán thực tế, chọn ẩn, điều kiện và đơn vị, lập bất phương trình, giải rồi lấy các giá trị thỏa điều kiện. Nếu x là số nguyên, x≤q nghĩa là lấy số nguyên lớn nhất không vượt q khi hỏi “nhiều nhất”; x≥q nghĩa là lấy số nguyên nhỏ nhất không dưới q khi hỏi “ít nhất”. Với dấu < hoặc >, không lấy giá trị bằng ngưỡng. Không làm tròn tùy ý.

=== "Ví dụ"

    ### 3.1. Nhận diện và thử nghiệm

    **Đề bài.** Trong 3x−1>0, x²+1≥0, 0x+2<0, bất phương trình nào bậc nhất một ẩn? x=1/3 và x=2 có là nghiệm của bất phương trình đó không?

    **Lời giải.** Chỉ 3x−1>0 có hệ số x khác 0 và dạng bậc nhất. x=1/3 cho 0>0 sai, x=2 cho 5>0 đúng.

    ### 3.2. Chia cho số âm

    **Đề bài.** Giải −3x+6≥0.

    **Lời giải.** −3x≥−6. Chia cho −3 và đổi chiều được x≤2. Trên trục số, điểm 2 đặc, tô về trái.

    ### 3.3. Biến đổi nhiều bước

    **Đề bài.** Giải \(2(x-3)+1>4x+3\).

    **Lời giải.** 2x−5>4x+3, nên −2x>8. Chia −2: x<−4.

    ### 3.4. Triệt tiêu hạng tử bậc hai

    **Đề bài.** Giải \(2(x+1)(x-1)\le2x^2+3x+4\).

    **Lời giải.** 2x²−2≤2x²+3x+4. Trừ 2x², được −2≤3x+4, tức −6≤3x. Chia cho 3: x≥−2.

    ### 3.5. Số nguyên lớn nhất

    **Đề bài.** Một thang máy chở tối đa 650 kg. Hàng đã nặng 230 kg; mỗi kiện hàng thêm nặng 28 kg. Hỏi có thể chở thêm nhiều nhất bao nhiêu kiện, không tính người đi kèm và giả sử không còn tải khác?

    **Lời giải.** Gọi n nguyên không âm là số kiện. \(230+28n\le650\), suy n≤420/28=15. Vậy tối đa 15 kiện. Kiểm 230+28·15=650; thêm kiện thứ 16 vượt giới hạn.

    ### 3.6. Số nguyên nhỏ nhất

    **Đề bài.** Giả định gửi tiết kiệm một năm, lãi suất cố định 6%/năm, tiền lãi không nhập gốc. Cần nhận ít nhất 25 triệu đồng tiền lãi. Nếu số tiền gửi tính theo triệu đồng nguyên, cần gửi ít nhất bao nhiêu?

    **Lời giải.** Gọi x là số triệu đồng gửi, x nguyên dương. \(0{,}06x\ge25\), nên x≥416⅔. Số nguyên nhỏ nhất là 417. Kiểm 417·0,06=25,02 triệu đồng; 416·0,06=24,96 triệu đồng, không đủ.

    ### 3.7. Điểm số tối thiểu

    **Đề bài.** Một bài thi có 20 câu, mỗi câu đúng được 3 điểm, sai bị trừ 1 điểm, phải trả lời tất cả. Hỏi cần đúng ít nhất bao nhiêu câu để đạt 32 điểm?

    **Lời giải.** Gọi x nguyên, 0≤x≤20, là số câu đúng. Số câu sai 20−x. Điểm là 3x−(20−x)=4x−20. Điều kiện 4x−20≥32, tức x≥13. Vậy ít nhất 13 câu. Kiểm 13·3−7=32.

=== "Lỗi thường gặp"

    ### 4.1. Quên đổi chiều

    Từ −5x<10, chia cho −5 phải được x>−2, không phải x<−2.

    ### 4.2. Đổi sai dấu có bằng

    Từ −2x≥4 được x≤−2, không phải x<−2. Dấu ≥ đổi thành ≤.

    ### 4.3. Kết luận chỉ một nghiệm

    x>3 nghĩa là mọi số thực lớn hơn 3 đều là nghiệm, không phải chỉ x=4.

    ### 4.4. Nhầm đầu mút

    x<2 không nhận x=2; x≤2 nhận x=2. Chọn điểm rỗng hay đặc đúng dấu.

    ### 4.5. Làm tròn sai giới hạn

    Nếu x nguyên và x≤8,7 thì nhiều nhất 8, không làm tròn lên 9. Nếu x>8 thì ít nhất 9. Kiểm lại giá trị nguyên với bất phương trình gốc.

*Nguồn kiến thức: SGK Toán 9 KNTT tập một, Bài 6; dạng luyện tập tham khảo SBT. Ví dụ và hình tự biên soạn.*

<!-- SOURCE: SGK trang in 38–43, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT trang in 26–29, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view ; đọc ảnh PDF gốc. -->
