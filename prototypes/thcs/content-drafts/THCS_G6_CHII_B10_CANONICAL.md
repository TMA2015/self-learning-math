# Toán 6 · Bài 10. Số nguyên tố

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG II · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Vì sao có số khó chia thành nhóm?

    Với 13 chiếc bánh, ngoài cách một nhóm 13 chiếc hoặc 13 nhóm mỗi nhóm một chiếc, không còn cách chia đều thành nhóm khác. Với 14 chiếc bánh, còn có cách chia thành 2 nhóm mỗi nhóm 7 chiếc. Sự khác biệt nằm ở số lượng ước.

    **Vận dụng trên giấy.** Liệt kê ước của 19 và 21. Số nào chỉ có hai ước?

    ??? question "Đối chiếu"

        \(\text{Ư}(19)=\{1;19\}\), còn \(\text{Ư}(21)=\{1;3;7;21\}\). Chỉ 19 có hai ước.

    ### 1.2. Tách một số thành các thừa số nguyên tố

    Từ \(84=4\cdot21\), tách tiếp 4 thành \(2\cdot2\) và 21 thành \(3\cdot7\). Khi mọi thừa số đều nguyên tố, ta dừng. Sơ đồ cây giúp em theo dõi những số còn cần tách:

    <svg viewBox="0 0 280 174" role="img" aria-label="Sơ đồ cây: 84 tách thành 4 và 21; 4 tách thành 2 và 2; 21 tách thành 3 và 7" style="display:block;width:100%;max-width:280px;height:auto;margin:12px auto" xmlns="http://www.w3.org/2000/svg"><g font-family="Arial,Helvetica,sans-serif" font-size="13" text-anchor="middle" fill="currentColor"><path d="M140 35L70 69M140 35L210 69M70 96L38 128M70 96L102 128M210 96L178 128M210 96L242 128" fill="none" stroke="currentColor" stroke-width="1.2"/><g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="140" cy="21" r="14"/><circle cx="70" cy="82" r="14"/><circle cx="210" cy="82" r="14"/></g><g fill="#3b82f6" fill-opacity=".13" stroke="currentColor" stroke-width="1.4"><circle cx="38" cy="142" r="14"/><circle cx="102" cy="142" r="14"/><circle cx="178" cy="142" r="14"/><circle cx="242" cy="142" r="14"/></g><text x="140" y="26">84</text><text x="70" y="87">4</text><text x="210" y="87">21</text><text x="38" y="147">2</text><text x="102" y="147">2</text><text x="178" y="147">3</text><text x="242" y="147">7</text></g></svg>

    Các số trong vòng tròn tô nhạt là số nguyên tố, không cần tách tiếp.

    \[
    84=2^2\cdot3\cdot7.
    \]

    Có thể bắt đầu bằng \(84=2\cdot42\) nhưng sau khi tách hết vẫn nhận được cùng các thừa số nguyên tố, kể cả số lần lặp.

=== "Kiến thức SGK"

    ### 2.1. Số nguyên tố và hợp số

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Một số tự nhiên lớn hơn 1 là số nguyên tố khi tập ước của nó chỉ có 1 và chính nó; nếu có thêm ước khác thì là hợp số.</div>

    0 và 1 không thuộc hai loại trên. Số 2 là số nguyên tố chẵn duy nhất. Muốn chứng minh một số là hợp số, chỉ cần tìm được một ước khác 1 và chính số đó.

    ### 2.2. Phân tích ra thừa số nguyên tố

    Ước nguyên tố của một số là ước của số đó đồng thời là số nguyên tố. Ví dụ 2 và 3 là các ước nguyên tố của 12. Mọi hợp số đều viết được dưới dạng tích những số nguyên tố. Phân tích một số nguyên tố cho kết quả là chính số đó. Viết các thừa số theo thứ tự tăng dần, gộp thừa số trùng bằng lũy thừa. Kết quả không phụ thuộc cách tách.

    ### 2.3. Hai phương pháp phân tích

    **Sơ đồ cây:** tách số thành hai thừa số lớn hơn 1; tiếp tục tách những nhánh còn là hợp số. Các lá nguyên tố tạo thành tích cần tìm.

    **Sơ đồ cột:** liên tiếp chia cho một ước nguyên tố (thường chọn nhỏ nhất), dừng ở thương 1.

    | Số đang xét | Ước nguyên tố chọn |
    | --- | --- |
    | 126 | 2 |
    | 63 | 3 |
    | 21 | 3 |
    | 7 | 7 |
    | 1 | Dừng |

    Do đó \(126=2\cdot3^2\cdot7\). Kiểm lại bằng phép nhân.

=== "Ví dụ"

    ### 3.1. Nhận biết số nguyên tố

    **Đề bài.** 23 và 77 là số nguyên tố hay hợp số?

    **Lời giải.** 23 không chia hết cho 2, 3 hoặc 4 (lần lượt dư 1, 2, 3). Nếu hai thừa số đều từ 5 trở lên thì tích ít nhất 25. Vì vậy không có cặp thừa số nào của 23 mà cả hai đều lớn hơn 1. Vậy 23 nguyên tố. \(77=7\cdot11\) nên là hợp số.

    ### 3.2. Phân tích bằng cách tách nhánh

    **Đề bài.** Phân tích 180 ra thừa số nguyên tố.

    **Lời giải.** Tách \(180=18\cdot10=(2\cdot3\cdot3)(2\cdot5)=2^2\cdot3^2\cdot5\). Mọi thừa số đã nguyên tố, tích kiểm tra bằng 180.

    ### 3.3. Phân tích bằng sơ đồ cột

    **Đề bài.** Phân tích 132 ra thừa số nguyên tố.

    **Lời giải.** Chia lần lượt \(132:2=66,\ 66:2=33,\ 33:3=11,\ 11:11=1\). Kết quả \(132=2^2\cdot3\cdot11\).

    ### 3.4. Phân tích một số viết dưới dạng lũy thừa

    **Đề bài.** Phân tích \(6^2\cdot15\).

    **Lời giải.** \(6^2\cdot15=(2\cdot3)^2\cdot3\cdot5=2^2\cdot3^3\cdot5\).

=== "Lỗi thường gặp"

    ### 4.1. Xem 1 là số nguyên tố

    1 chỉ có một ước, không thỏa điều kiện có đúng hai ước.

    ### 4.2. Dừng khi còn hợp số

    \(72=8\cdot9\) chưa phải phân tích ra thừa số nguyên tố. Phải tách tiếp \(72=2^3\cdot3^2\).

    ### 4.3. Mất số lần lặp

    \(108=2\cdot2\cdot3\cdot3\cdot3=2^2\cdot3^3\), không phải \(2\cdot3\).

    ### 4.4. Cho rằng mọi số lẻ đều nguyên tố

    35 lẻ nhưng bằng \(5\cdot7\), nên là hợp số.

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 10.*

<!-- AUTHORING SOURCE: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 38–42; đọc trực tiếp 06/12/2026. Ví dụ và vận dụng trên giấy tự biên soạn; chưa tích hợp. -->
