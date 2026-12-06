# Toán 6 · Bài 1. Tập hợp

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG I · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Nhóm những đối tượng có cùng tiêu chí

    Trong một hộp dụng cụ học tập có thước, bút chì, tẩy và kéo. Nếu cô giáo yêu cầu lấy các dụng cụ dùng để viết, em phải biết tiêu chí chọn là gì. Nếu yêu cầu lấy tất cả dụng cụ trong hộp, em lại chọn một nhóm khác. Trong toán học, ta gọi một nhóm đối tượng được xác định như vậy là một **tập hợp**. Mỗi đối tượng trong nhóm là một **phần tử** của tập hợp.

    Chẳng hạn, gọi \(A\) là tập hợp các số ghi trên ba tấm thẻ sau:

    | Thẻ thứ nhất | Thẻ thứ hai | Thẻ thứ ba |
    | :---: | :---: | :---: |
    | 2 | 5 | 8 |

    Ta nói số 5 thuộc tập hợp \(A\), viết \(5\in A\). Số 6 không có trên tấm thẻ nào, nên \(6\notin A\). Dấu \(\in\) cho biết một đối tượng là phần tử của một tập hợp; dấu \(\notin\) cho biết điều ngược lại.

    **Vận dụng trên giấy.** Gọi \(B\) là tập hợp tên các hình gồm hình tròn, hình tam giác và hình vuông. Hãy nêu một phần tử thuộc \(B\) và một hình không thuộc \(B\).

    ??? question "Đối chiếu"

        Chẳng hạn, hình tam giác thuộc \(B\), còn hình ngũ giác không thuộc \(B\).

    ### 1.2. Viết tập hợp bằng hai cách

    Với ba số trên các thẻ, em có thể viết \(A=\{2;5;8\}\). Các số nằm trong cặp ngoặc nhọn; dấu chấm phẩy ngăn cách các phần tử.

    Nếu xáo trộn thứ tự các thẻ, tập hợp vẫn như cũ: \(\{8;2;5\}\) gồm đúng các phần tử đã có trong \(A\). Nếu xuất hiện thêm một tấm thẻ ghi số 5, tập hợp **các số** trên thẻ vẫn chỉ có 2, 5 và 8. Hai tấm thẻ là hai vật khác nhau, nhưng số ghi trên chúng có thể giống nhau. Vì vậy khi liệt kê các số, ta chỉ ghi mỗi số một lần.

    Liệt kê không phải lúc nào cũng tiện. Hãy xét nhóm các số tự nhiên nhỏ hơn 40: thay vì viết dài từ 0 đến 39, em có thể mô tả bằng điều kiện “là số tự nhiên và nhỏ hơn 40”. Ta viết

    \[
    C=\{n\in\mathbb N\mid n<40\}.
    \]

    Kí hiệu \(\mathbb N\) chỉ tập hợp các số tự nhiên, gồm 0, 1, 2, 3, ... . Dấu đứng \(\mid\) có thể đọc là “sao cho”. Nếu cần các số tự nhiên khác 0, ta dùng \(\mathbb N^*\). Chẳng hạn \(0\in\mathbb N\) nhưng \(0\notin\mathbb N^*\).

    **Vận dụng trên giấy.** Liệt kê các phần tử của hai tập hợp \(D=\{n\in\mathbb N\mid n<3\}\) và \(E=\{n\in\mathbb N^*\mid n<3\}\). Chúng khác nhau ở phần tử nào?

    ??? question "Đối chiếu"

        \(D=\{0;1;2\}\), còn \(E=\{1;2\}\). Số 0 chỉ thuộc \(D\).

=== "Kiến thức SGK"

    ### 2.1. Tập hợp và phần tử

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm — Tập hợp:</strong> Một tập hợp là một nhóm các đối tượng được xác định rõ. Mỗi đối tượng của nhóm là một phần tử. Ta thường đặt tên tập hợp bằng chữ cái in hoa.</div>

    | Kí hiệu | Cách hiểu |
    | --- | --- |
    | \(x\in A\) | \(x\) là phần tử của \(A\) |
    | \(x\notin A\) | \(x\) không phải phần tử của \(A\) |

    Ví dụ, nếu \(M=\{4;7;9\}\), ta có \(7\in M\) và \(8\notin M\).

    ### 2.2. Mô tả tập hợp

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc — Hai cách mô tả:</strong> Có thể viết các phần tử trong cặp ngoặc nhọn, ngăn cách bằng dấu chấm phẩy và không lặp phần tử; hoặc chỉ ra điều kiện đặc trưng mà đúng các phần tử của tập hợp thỏa mãn. Thứ tự liệt kê không làm thay đổi tập hợp.</div>

    Tập hợp \(P\) gồm các số tự nhiên nhỏ hơn 5 có thể viết bằng hai cách:

    \[
    P=\{0;1;2;3;4\}
    \]

    hoặc

    \[
    P=\{n\in\mathbb N\mid n<5\}.
    \]

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Kiến thức cần nhớ — Các tập số:</strong> \(\mathbb N=\{0;1;2;3;\ldots\}\) là tập hợp số tự nhiên; \(\mathbb N^*=\{1;2;3;\ldots\}\) gồm các số tự nhiên khác 0.</div>

    Khi dùng cách mô tả bằng điều kiện, cần xác định miền đối tượng và điều kiện chọn; chẳng hạn \(n\in\mathbb N\) cho biết \(n\) chỉ được nhận giá trị là số tự nhiên.

    **Đọc thêm.** Tập hợp có số lượng phần tử hữu hạn, như \(P\), được gọi là tập hữu hạn; \(\mathbb N\) là một tập vô hạn. Nếu \(A=\{1;3;5\}\) và \(B=\{3;5;7\}\), tập hợp các phần tử chung là \(\{3;5\}\), gọi là giao của \(A\) và \(B\), kí hiệu \(A\cap B\).

=== "Ví dụ"

    ### 3.1. Kiểm tra một phần tử có thuộc tập hợp không

    **Đề bài.** Cho \(A=\{3;6;11;14\}\). Điền dấu \(\in\) hoặc \(\notin\) vào \(6\ \square\ A\), \(10\ \square\ A\).

    **Lời giải.** Trong danh sách của \(A\) có số 6 và không có số 10. Do đó \(6\in A\), \(10\notin A\).

    ### 3.2. Liệt kê không lặp

    **Đề bài.** Viết tập hợp \(B\) các chữ cái xuất hiện trong từ BANANA.

    **Lời giải.** Từ này có các chữ cái B, A, N; dù A và N xuất hiện nhiều lần, mỗi chữ cái chỉ là một phần tử của tập hợp.

    \[
    B=\{\mathrm B;\mathrm A;\mathrm N\}.
    \]

    ### 3.3. Chuyển giữa hai cách mô tả

    **Đề bài.** Mô tả bằng hai cách tập hợp \(C\) các số tự nhiên khác 0 nhỏ hơn 6.

    **Lời giải.** Điều kiện khác 0 loại số 0; điều kiện nhỏ hơn 6 loại số 6 và các số lớn hơn. Do đó

    \[
    C=\{1;2;3;4;5\}
    \]

    và \(C=\{n\in\mathbb N^*\mid n<6\}\).

    **Kiểm lại.** Số 5 thỏa cả hai điều kiện; số 0 và số 6 đều không thỏa.

=== "Lỗi thường gặp"

    ### 4.1. Lặp một phần tử hoặc nhầm thứ tự

    Viết \(\{3;5;3\}\) để liệt kê hai số 3 và 5 là thừa phần tử 3. Viết \(\{3;5\}\) là đủ. Đổi thứ tự thành \(\{5;3\}\) vẫn là cùng tập hợp.

    ### 4.2. Nhầm kí hiệu thuộc và không thuộc

    Với \(K=\{2;4;6\}\), viết \(5\in K\) là sai vì 5 không xuất hiện trong danh sách. Phải viết \(5\notin K\). Hãy đọc thành câu “5 không thuộc K” để kiểm lại ý nghĩa của kí hiệu.

    ### 4.3. Bỏ sót số 0 hoặc đưa sai điểm biên vào tập

    Nếu \(L=\{n\in\mathbb N\mid n<4\}\), kết quả \(\{1;2;3;4\}\) mắc hai lỗi: bỏ số 0 và đưa số 4 vào dù không thỏa điều kiện. Kết quả đúng là \(\{0;1;2;3\}\).

    Trước khi liệt kê, xác định miền \(\mathbb N\) hay \(\mathbb N^*\), rồi thử từng phần tử ở hai đầu phạm vi.

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 1.*

<!-- AUTHORING SOURCE: NXB GDVN, bản điện tử https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 5–8, đã đọc trực tiếp 06/12/2026. Ví dụ, Vận dụng trên giấy tự biên soạn; không item ID/điểm giả. Bản thảo tự kiểm, chưa CONTENT_READY, chưa tích hợp. -->
