# Toán 6 · Bài 6. Lũy thừa với số mũ tự nhiên

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG I · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Viết gọn phép nhân lặp lại

    Một tờ giấy được gấp đôi liên tiếp. Nếu ban đầu có một lớp, sau mỗi lần gấp số lớp tăng gấp đôi.

    | Số lần gấp | Cách tính số lớp | Số lớp |
    | ---: | --- | ---: |
    | 1 | \(2\) | 2 |
    | 2 | \(2\cdot2\) | 4 |
    | 3 | \(2\cdot2\cdot2\) | 8 |
    | 4 | \(2\cdot2\cdot2\cdot2\) | 16 |

    Ta viết gọn \(2\cdot2\cdot2\cdot2=2^4\). Số 2 là **cơ số**, còn số 4 là **số mũ**, cho biết có bao nhiêu thừa số 2 trong tích. Không phải \(2^4=2\cdot4\).

    Lũy thừa bậc hai được gọi là bình phương: một hình vuông cạnh 3 đơn vị có diện tích \(3^2=9\) đơn vị vuông. Lũy thừa bậc ba được gọi là lập phương: một khối lập phương cạnh 2 đơn vị có thể tích \(2^3=8\) đơn vị khối.

    **Vận dụng trên giấy.** Viết tích \(4\cdot4\cdot4\) dưới dạng lũy thừa và tính giá trị.

    ??? question "Đối chiếu"

        \(4^3=4\cdot4\cdot4=64\). Cơ số 4, số mũ 3.

    ### 1.2. Nhân các lũy thừa cùng cơ số

    Nếu có \(3^2\cdot3^4\), nhóm đầu gồm hai thừa số 3, nhóm sau gồm bốn thừa số 3. Ghép hai tích lại thành sáu thừa số 3, tức là \(3^{2+4}=3^6\). Quy tắc cộng số mũ xuất phát từ việc đếm số thừa số giống nhau.

    ### 1.3. Chia các lũy thừa cùng cơ số

    Vì \(5^5=5^2\cdot5^3\), ta có \(5^5:5^2=5^3\). Khi chia, số mũ giảm đi đúng số thừa số đã tách ra. Nếu chia một lũy thừa khác 0 cho chính nó thì kết quả bằng 1. Điều đó phù hợp với quy ước \(5^0=1\).

    Quy tắc này chỉ áp dụng cho phép chia hai lũy thừa cùng cơ số khác 0, số mũ của số bị chia không nhỏ hơn số mũ của số chia trong phạm vi bài học.

    **Vận dụng trên giấy.** Viết \(7^6\cdot7^2\) và \(9^5:9^3\) thành một lũy thừa.

    ??? question "Đối chiếu"

        \(7^{6+2}=7^8\) và \(9^{5-3}=9^2\).

=== "Kiến thức SGK"

    ### 2.1. Lũy thừa với số mũ tự nhiên

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định nghĩa — Lũy thừa:</strong> Với \(a\in\mathbb N\), \(n\in\mathbb N^*\), \(a^n\) là tích của \(n\) thừa số đều bằng \(a\).</div>

    \[
    a^n=\underbrace{a\cdot a\cdots a}_{n\ \text{thừa số}}.
    \]

    Đọc \(a^n\) là a mũ n hoặc lũy thừa bậc n của a; \(a\) là cơ số, \(n\) là số mũ. Phép tính tạo ra lũy thừa gọi là phép nâng lên lũy thừa.

    Ta có \(a^1=a\), \(a^2\) gọi là bình phương của a, \(a^3\) gọi là lập phương của a. Các số 0, 1, 4, 9, 16, ... là những số chính phương, tức bình phương của số tự nhiên.

    | \(a\) | 0 | 1 | 2 | 3 | 4 | 5 |
    | --- | ---: | ---: | ---: | ---: | ---: | ---: |
    | \(a^2\) | 0 | 1 | 4 | 9 | 16 | 25 |
    | \(a^3\) | 0 | 1 | 8 | 27 | 64 | 125 |

    Lũy thừa của 10 giúp viết gọn dạng thập phân: \(100=10^2\), \(1\ 000=10^3\). Chẳng hạn \(42\ 305=4\cdot10^4+2\cdot10^3+3\cdot10^2+5\).

    ### 2.2. Nhân và chia hai lũy thừa cùng cơ số

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức nhân:</strong> \(a^m\cdot a^n=a^{m+n}\). Giữ cơ số, cộng các số mũ.</div>

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức chia:</strong> \(a^m:a^n=a^{m-n}\), với \(a\ne0\) và \(m\ge n\). Giữ cơ số, lấy số mũ của số bị chia trừ số mũ của số chia.</div>

    Các số mũ \(m,n\) là số tự nhiên; nếu có số mũ 0 thì phải tuân theo quy ước sau:

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy ước:</strong> \(a^0=1\) khi \(a\ne0\). Không áp dụng quy ước cho \(0^0\).</div>

=== "Ví dụ"

    ### 3.1. Đọc, viết và tính lũy thừa

    **Đề bài.** Viết tích \(6\cdot6\cdot6\cdot6\) dưới dạng lũy thừa; chỉ rõ cơ số, số mũ và tính giá trị.

    **Lời giải.** Có bốn thừa số 6 nên tích là \(6^4\), cơ số 6, số mũ 4. Tính \(6^2=36\), rồi \(36\cdot36=1\ 296\).

    ### 3.2. Viết gọn bằng công thức

    **Đề bài.** Viết \(2^3\cdot2^5\) và \(8^7:8^4\) dưới dạng lũy thừa cùng cơ số.

    **Lời giải.** \(2^3\cdot2^5=2^8\). Do \(8\ne0,\ 7\ge4\), ta có \(8^7:8^4=8^3\).

    Nếu cần tính giá trị: \(2^8=256,\ 8^3=512\).

    ### 3.3. Trường hợp số mũ bằng nhau

    **Đề bài.** Tính \(11^4:11^4\).

    **Lời giải.** Cơ số 11 khác 0 nên \(11^4:11^4=11^0=1\). Đây cũng là kết quả khi chia một số khác 0 cho chính nó.

    ### 3.4. Biểu diễn số bằng lũy thừa của 10

    **Đề bài.** Viết \(208\ 041\) dưới dạng tổng giá trị các chữ số, sử dụng lũy thừa của 10 khi thích hợp.

    **Lời giải.** Hàng trăm nghìn là 2, hàng nghìn là 8, hàng chục là 4, hàng đơn vị là 1. Do đó

    \[
    208\ 041=2\cdot10^5+8\cdot10^3+4\cdot10+1.
    \]

    ### 3.5. Vận dụng vào một quy luật tăng gấp ba

    **Đề bài.** Một thiết bị tạo ra 3 bản sao của mỗi tệp trong mỗi vòng; chỉ tính các bản sao mới và dùng chúng làm đầu vào cho vòng sau. Bắt đầu với 1 tệp, sau vòng thứ tư có bao nhiêu bản sao mới?

    **Lời giải.** Số bản sao mới ở các vòng lần lượt là 3, 9, 27 và \(3^4=81\).

=== "Lỗi thường gặp"

    ### 4.1. Nhân cơ số với số mũ

    \(5^3=5\cdot5\cdot5=125\), không phải \(5\cdot3=15\). Đếm đúng số thừa số.

    ### 4.2. Nhân hoặc chia cả cơ số

    \(4^2\cdot4^3=4^5\), không phải \(16^5\). Khi cùng cơ số, giữ nguyên cơ số. Không dùng quy tắc cộng số mũ cho \(4^2\cdot3^3\).

    ### 4.3. Nhầm phép cộng với phép nhân

    \(2^2+2^3=4+8=12\), không phải \(2^5\). Công thức cộng số mũ chỉ áp dụng cho phép nhân các lũy thừa cùng cơ số.

    ### 4.4. Bỏ qua điều kiện phép chia

    \(0^5:0^2\) không thực hiện được vì số chia bằng 0. \(3^2:3^5\) không thuộc phép chia hết trong \(\mathbb N\); không dùng số mũ âm trong bài này. \(6^0=1\), nhưng không suy ra \(0^0=1\).

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 6.*

<!-- AUTHORING SOURCE: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 22–24, đọc trực tiếp 06/12/2026. Ví dụ và Vận dụng trên giấy tự biên soạn; không item ID/điểm giả. Bản thảo, chưa tích hợp. -->
