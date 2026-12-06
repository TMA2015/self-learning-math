# Toán 6 · Bài 7. Thứ tự thực hiện các phép tính

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG I · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Cùng một biểu thức phải có cùng kết quả

    Một quầy hàng bán 4 túi bút, mỗi túi 6 chiếc; ngoài ra có 5 chiếc bán lẻ. Tổng số bút được biểu diễn bằng \(5+4\cdot6\). Nếu cộng 5 với 4 trước thì ta đang gộp số bút rời với số túi, rồi nhân cả nhóm ấy với 6, không đúng tình huống. Phải tính \(4\cdot6=24\) trước, rồi cộng 5, được 29.

    Để mọi người hiểu biểu thức giống nhau, toán học dùng quy ước về thứ tự thực hiện phép tính. Lũy thừa được tính trước; tiếp theo là nhân và chia; cuối cùng là cộng và trừ. Các phép cùng mức được làm từ trái sang phải.

    Ví dụ, \(48:6\cdot2=8\cdot2=16\). Không nhân 6 với 2 trước chỉ vì thấy phép nhân.

    **Vận dụng trên giấy.** Tính \(30-4\cdot2^2+12:3\).

    ??? question "Đối chiếu"

        \(2^2=4\), \(4\cdot4=16\), \(12:3=4\). Từ trái sang phải, \(30-16+4=18\).

    ### 1.2. Dấu ngoặc thay đổi thứ tự

    Nếu 5 bạn và 4 bạn mỗi người mua 6 chiếc bút, biểu thức đúng lại là \((5+4)\cdot6\). Dấu ngoặc buộc ta tính tổng số bạn trước. Kết quả là 54 chiếc, khác với 29 ở tình huống trước.

    Khi có nhiều ngoặc lồng nhau, giải quyết phần sâu nhất trước. Chẳng hạn:

    \[
    \begin{aligned}
    \{18+[10-(6-2)]\}:4
    &=\{18+[10-4]\}:4\\
    &=(18+6):4\\
    &=24:4=6.
    \end{aligned}
    \]

    **Vận dụng trên giấy.** Tính \(36:[2+(8-4)]\).

    ??? question "Đối chiếu"

        \(36:[2+4]=36:6=6\).

    ### 1.3. Biểu thức chứa chữ

    Một hộp có \(a\) bút đỏ và 3 bút xanh. Nếu mua 4 hộp như vậy, số bút là \(4(a+3)\). Chưa biết \(a\) thì chưa có một kết quả số cụ thể. Khi biết \(a=5\), thay đúng giá trị vào biểu thức, rồi tính \(4(5+3)=32\).

=== "Kiến thức SGK"

    ### 2.1. Biểu thức và giá trị của biểu thức

    Một dãy số và dấu phép tính được viết theo quy ước, có thể chứa dấu ngoặc hoặc chữ, là một biểu thức. Kết quả tính được sau khi thực hiện các phép tính hợp lệ là giá trị của biểu thức.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc — Không có dấu ngoặc:</strong> Lũy thừa trước, nhân và chia tiếp theo, cộng và trừ sau cùng. Trong mỗi mức ưu tiên, tính từ trái sang phải.</div>

    | Mức ưu tiên | Phép tính | Ví dụ |
    | --- | --- | --- |
    | 1 | Nâng lên lũy thừa | \(3^2=9\) |
    | 2 | Nhân, chia | \(24:3\cdot2=16\) |
    | 3 | Cộng, trừ | \(16-7+3=12\) |

    ### 2.2. Biểu thức có dấu ngoặc

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc — Dấu ngoặc:</strong> Tính trong ngoặc trước, ngoài ngoặc sau. Với dạng ngoặc lồng nhau theo quy cách SGK, thực hiện ngoặc tròn \((\,)\), rồi ngoặc vuông \([\,]\), rồi ngoặc nhọn \(\{\,\}\).</div>

    Trong từng ngoặc, vẫn tuân theo quy tắc ưu tiên phép tính. Nếu có nhiều ngoặc độc lập, có thể tính từng ngoặc riêng; nếu lồng nhau, tính ngoặc trong cùng trước.

    ### 2.3. Thay giá trị của chữ

    Khi biết giá trị của các chữ trong biểu thức, thay từng chữ bằng số đã cho, giữ các phép tính và ngoặc, rồi thực hiện phép tính theo quy tắc.

    Trong phạm vi số tự nhiên, cần kiểm tra các phép trừ có số bị trừ không nhỏ hơn số trừ, số chia khác 0 và phép chia cho kết quả là số tự nhiên khi tiếp tục tính biểu thức số tự nhiên.

=== "Ví dụ"

    ### 3.1. Tính biểu thức không có dấu ngoặc

    **Đề bài.** Tính \(17+54:9\cdot4-2^3\).

    **Lời giải.** Tính \(2^3=8\); tính chia rồi nhân từ trái sang phải: \(54:9\cdot4=6\cdot4=24\).

    \[
    17+24-8=41-8=33.
    \]

    ### 3.2. Tính biểu thức nhiều ngoặc

    **Đề bài.** Tính \(2\cdot\{9+[24:(2+4)]\}-5\).

    **Lời giải.**

    \[
    \begin{aligned}
    2\cdot\{9+[24:(2+4)]\}-5
    &=2\cdot\{9+[24:6]\}-5\\
    &=2\cdot(9+4)-5\\
    &=26-5=21.
    \end{aligned}
    \]

    ### 3.3. Tính giá trị biểu thức chứa chữ

    **Đề bài.** Tính \(A=3(a+b)-2^2\) khi \(a=8,\ b=6\).

    **Lời giải.** Thay \(a=8,b=6\):

    \[
    A=3(8+6)-2^2=3\cdot14-4=42-4=38.
    \]

    ### 3.4. Lập biểu thức từ một tình huống

    **Đề bài.** Một nhóm học sinh mua 6 quyển vở giá 8 000 đồng/quyển và 3 chiếc bút giá 5 000 đồng/chiếc. Nhóm đưa 100 000 đồng. Lập biểu thức tính tiền còn lại và tính kết quả.

    **Lời giải.** Tổng tiền mua là \(6\cdot8\ 000+3\cdot5\ 000\). Số tiền còn:

    \[
    100\ 000-(6\cdot8\ 000+3\cdot5\ 000)
    =100\ 000-63\ 000=37\ 000
    \]

    đồng.

=== "Lỗi thường gặp"

    ### 4.1. Tính từ trái sang phải bất kể ưu tiên

    \(9+2\cdot5=19\), không phải \(11\cdot5=55\). Chỉ tính từ trái sang phải giữa các phép cùng mức ưu tiên.

    ### 4.2. Cho rằng nhân luôn đứng trước chia

    \(72:8\cdot3=9\cdot3=27\), không phải \(72:(8\cdot3)=3\). Nhân và chia cùng mức; giữ thứ tự viết.

    ### 4.3. Bỏ dấu ngoặc khi thay chữ

    Với \(x=4,y=3\), \(5(x+y)=5(4+3)=35\), không phải \(5\cdot4+3=23\). Thay chữ nhưng giữ cấu trúc biểu thức.

    ### 4.4. Quên lũy thừa trong ngoặc

    Trong \(2(7-2^2)\), dù đang tính trong ngoặc vẫn phải tính \(2^2=4\) trước. Kết quả đúng là \(2(7-4)=6\), không phải \(2(7-2)^2\).

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 7.*

<!-- AUTHORING SOURCE: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 25–26, đọc trực tiếp 06/12/2026. Ví dụ và Vận dụng trên giấy tự biên soạn; không item ID/điểm giả. Bản thảo, chưa tích hợp. -->
