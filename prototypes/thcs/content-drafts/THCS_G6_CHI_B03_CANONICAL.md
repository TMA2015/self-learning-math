# Toán 6 · Bài 3. Thứ tự trong tập hợp các số tự nhiên

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG I · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Xếp các số trên tia số

    Hãy tưởng tượng một đường đi có các cột mốc cách nhau đúng một mét. Mốc xuất phát ghi 0; cứ đi thêm một mét, ta gặp mốc tiếp theo: 1, 2, 3, ... . Ta có thể biểu diễn thứ tự các số tự nhiên bằng **tia số**.

    <svg viewBox="0 0 340 84" role="img" aria-label="Tia số từ gốc O tại 0 đến 8, các vạch cách đều, chiều tăng sang phải" style="display:block;width:100%;max-width:460px;height:auto;margin:12px auto" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 40H324 M324 40l-9-5 M324 40l-9 5" fill="none" stroke="currentColor" stroke-width="1.7"/>
      <path d="M20 34V46 M55 34V46 M90 34V46 M125 34V46 M160 34V46 M195 34V46 M230 34V46 M265 34V46 M300 34V46" stroke="currentColor" stroke-width="1.5"/>
      <g fill="currentColor" font-size="12" text-anchor="middle"><text x="20" y="23">O</text><text x="20" y="64">0</text><text x="55" y="64">1</text><text x="90" y="64">2</text><text x="125" y="64">3</text><text x="160" y="64">4</text><text x="195" y="64">5</text><text x="230" y="64">6</text><text x="265" y="64">7</text><text x="300" y="64">8</text></g>
    </svg>

    Điểm 3 nằm bên trái điểm 6 nên \(3<6\). Mỗi điểm có một điểm ngay bên phải, chẳng hạn 7 là số liền sau của 6. Ngược lại, 6 là số liền trước của 7. Riêng điểm 0 ở đầu tia số, không có số tự nhiên liền trước.

    **Vận dụng trên giấy.** Tìm số liền trước và liền sau của 12. Trong ba số đó, số nào nằm xa gốc O nhất?

    ??? question "Đối chiếu"

        Hai số là 11 và 13. Vì \(11<12<13\), điểm 13 xa gốc O nhất.

    ### 1.2. So sánh mà không cần vẽ tia số dài

    Khi so sánh \(8\ 700\) và \(12\ 005\), số thứ hai có nhiều chữ số hơn nên lớn hơn. Khi số chữ số bằng nhau, chẳng hạn \(56\ 204\) và \(56\ 240\), so sánh từ trái sang phải. Ba chữ số đầu giống nhau; ở hàng chục, 0 nhỏ hơn 4, nên \(56\ 204<56\ 240\).

    Nếu ba bạn có số điểm \(a<b\) và \(b<c\), ta cũng biết \(a<c\) mà không cần biết số điểm cụ thể. Đó là tính chất bắc cầu.

    ### 1.3. Khi được phép bằng nhau

    Một trò chơi yêu cầu người tham gia ít nhất 10 tuổi. Điều kiện là tuổi \(x\ge10\), tức là 10 cũng được tham gia. Nếu một phòng có sức chứa không quá 20 người, điều kiện là \(x\le20\); đúng 20 người vẫn được phép. Dấu bằng dưới dấu so sánh giúp ta giữ đúng giá trị ở ranh giới.

    **Vận dụng trên giấy.** Liệt kê \(A=\{n\in\mathbb N\mid 3\le n<7\}\).

    ??? question "Đối chiếu"

        \(A=\{3;4;5;6\}\). Số 3 được lấy, số 7 không được lấy.

=== "Kiến thức SGK"

    ### 2.1. Thứ tự trên tia số

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Mỗi số tự nhiên có một điểm biểu diễn trên tia số gốc O. Nếu \(a&lt;b\), điểm biểu diễn \(a\) đứng trước điểm biểu diễn \(b\) theo chiều tăng của tia số.</div>

    Trong hai số tự nhiên khác nhau, đúng một số nhỏ hơn số còn lại. Viết \(a<b\) hoặc tương đương \(b>a\).

    Số liền sau của \(a\) là \(a+1\); với \(a>0\), số liền trước là \(a-1\). Hai số như vậy gọi là hai số tự nhiên liên tiếp. Số 0 nhỏ nhất và không có số tự nhiên liền trước; không có số tự nhiên lớn nhất.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Tính chất bắc cầu:</strong> Nếu \(a&lt;b\) và \(b&lt;c\) thì \(a&lt;c\).</div>

    ### 2.2. So sánh trong hệ thập phân

    - Số có nhiều chữ số hơn thì lớn hơn (viết theo quy ước thông thường, không có số 0 đứng đầu).
    - Nếu có cùng số chữ số, so từ hàng cao nhất; tại hàng đầu tiên khác nhau, chữ số lớn hơn thuộc về số lớn hơn. Nếu mọi chữ số đều giống nhau, hai số bằng nhau.

    ### 2.3. Các kí hiệu không nghiêm ngặt

    | Kí hiệu | Điều kiện |
    | --- | --- |
    | \(a\le b\) | \(a<b\) hoặc \(a=b\) |
    | \(a\ge b\) | \(a>b\) hoặc \(a=b\) |

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Tính chất:</strong> Nếu \(a\le b\) và \(b\le c\) thì \(a\le c\). Khi liệt kê tập hợp theo điều kiện, cần kiểm tra cả các điểm biên.</div>

=== "Ví dụ"

    ### 3.1. So sánh và sắp xếp

    **Đề bài.** Sắp xếp \(9\ 805;\ 10\ 002;\ 9\ 850\) theo thứ tự tăng dần.

    **Lời giải.** \(10\ 002\) có năm chữ số, lớn hơn hai số có bốn chữ số. Hai số còn lại cùng có hàng nghìn là 9, hàng trăm là 8; ở hàng chục, 0 nhỏ hơn 5. Vậy \(9\ 805<9\ 850<10\ 002\).

    ### 3.2. Số liên tiếp

    **Đề bài.** Viết ba số tự nhiên liên tiếp có số giữa là 2 000.

    **Lời giải.** Số liền trước là \(2\ 000-1=1\ 999\), số liền sau là \(2\ 000+1=2\ 001\). Ba số là 1 999, 2 000, 2 001.

    ### 3.3. Liệt kê theo khoảng

    **Đề bài.** Viết \(B=\{n\in\mathbb N^*\mid n\le4\}\).

    **Lời giải.** Miền \(\mathbb N^*\) không có 0; dấu \(\le\) cho phép lấy 4. Vậy \(B=\{1;2;3;4\}\).

    ### 3.4. Suy luận bắc cầu

    **Đề bài.** Lan có nhiều tem hơn Minh, Minh có nhiều tem hơn An. Ai có ít tem nhất?

    **Lời giải.** Gọi số tem lần lượt là \(l,m,a\). Từ \(a<m\) và \(m<l\), suy ra \(a<m<l\). An có ít tem nhất.

=== "Lỗi thường gặp"

    ### 4.1. Nhìn chữ số đầu tiên mà quên số chữ số

    \(9\ 999\) không lớn hơn \(10\ 000\) dù 9 lớn hơn 1. So sánh số chữ số trước khi so từng hàng.

    ### 4.2. Cho rằng 0 có số tự nhiên liền trước

    Không có số tự nhiên nhỏ hơn 0. Mỗi số có số liền sau, nhưng chỉ số tự nhiên khác 0 mới có số liền trước trong \(\mathbb N\).

    ### 4.3. Bỏ mất dấu bằng

    Điều kiện \(n\le5\) có chứa \(n=5\). Nếu chỉ lấy các số nhỏ hơn 5, em đã làm mất một giá trị hợp lệ. Thử thay giá trị biên vào điều kiện trước khi chốt danh sách.

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 3.*

<!-- AUTHORING SOURCE: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 13–14, đọc trực tiếp 06/12/2026. Ví dụ và Vận dụng trên giấy tự biên soạn; không item ID/điểm giả. Bản thảo, chưa tích hợp. -->
