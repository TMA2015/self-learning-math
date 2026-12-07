# Toán 6 · Bài 11. Ước chung. Ước chung lớn nhất

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG II · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Tìm số nhóm nhiều nhất

    Một người có 30 quả cam và 42 quả quýt, muốn chia hết vào các túi giống nhau, mỗi túi có số cam như nhau và số quýt như nhau. Số túi phải là ước của cả 30 và 42.

    Các ước chung là \(1;2;3;6\). Muốn nhiều túi nhất, chọn 6. Số 6 được gọi là ước chung lớn nhất (ƯCLN) của 30 và 42. Mỗi túi có \(30:6=5\) quả cam và \(42:6=7\) quả quýt.

    ### 1.2. Vì sao chọn số mũ nhỏ nhất?

    \(40=2^3\cdot5\), \(60=2^2\cdot3\cdot5\). Một ước chung không thể chứa nhiều hơn hai thừa số 2, vì nếu chứa \(2^3\) thì không còn là ước của 60. Thừa số 3 không được chọn vì 40 không chia hết cho 3. Ước chung lớn nhất là \(2^2\cdot5=20\).

    **Vận dụng trên giấy.** Tìm số nhóm nhiều nhất khi chia đều 24 thẻ xanh và 36 thẻ đỏ, không thừa thẻ.

    ??? question "Đối chiếu"

        \(\text{ƯCLN}(24,36)=12\). Mỗi nhóm có 2 thẻ xanh, 3 thẻ đỏ.

    ### 1.3. Rút gọn một lần đến tối giản

    Với phân số \(\frac{24}{40}\), ta có thể chia tử và mẫu cho 2 nhiều lần, nhưng tìm ƯCLN trước sẽ nhanh hơn. Vì ƯCLN bằng 8, chia cả tử và mẫu cho 8 được \(\frac35\), không thể rút gọn thêm.

=== "Kiến thức SGK"

    ### 2.1. Ước chung và ƯCLN

    Trong bài này xét các số tự nhiên khác 0.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Ước chung là số nằm trong tập ước của từng số đã cho. Ước chung lớn nhất là số lớn nhất trong các ước chung.</div>

    Kí hiệu \(\text{ƯC}(a,b)\) chỉ tập các ước chung, \(\text{ƯCLN}(a,b)\) chỉ số lớn nhất trong tập đó. Với ba số, yêu cầu ước của cả ba.

    Nếu số nhỏ nhất là ước của tất cả số còn lại, nó chính là ƯCLN. Khi có số 1, ƯCLN bằng 1.

    ### 2.2. Tìm ƯCLN qua thừa số nguyên tố

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy trình:</strong> Phân tích các số lớn hơn 1 ra thừa số nguyên tố; giữ các thừa số xuất hiện trong tất cả các phân tích; lấy số mũ nhỏ nhất của từng thừa số đó rồi nhân lại. Nếu không có thừa số nguyên tố chung, ƯCLN bằng 1.</div>

    Tập ước chung bằng tập ước của ƯCLN. Hai số có ƯCLN bằng 1 được gọi là hai số nguyên tố cùng nhau.

    ### 2.3. Phân số tối giản

    Với phân số dương \(\frac ab\), \(a,b>0\), chia cả tử và mẫu cho cùng một ước chung lớn hơn 1 để rút gọn. Nếu chia cả hai cho \(\text{ƯCLN}(a,b)\), nhận được phân số tối giản. Phân số tối giản có tử và mẫu nguyên tố cùng nhau.

    Riêng phân số có tử bằng 0, mẫu khác 0, rút về \(\frac01\).

=== "Ví dụ"

    ### 3.1. Tìm ƯC từ ƯCLN

    **Đề bài.** Tìm ƯC và ƯCLN của 48 và 80.

    **Lời giải.** \(48=2^4\cdot3,\ 80=2^4\cdot5\). Thừa số chung là 2, số mũ nhỏ nhất 4. Vậy ƯCLN bằng 16 và \(\text{ƯC}(48,80)=\{1;2;4;8;16\}\).

    ### 3.2. Tìm ƯCLN của ba số

    **Đề bài.** Tìm \(\text{ƯCLN}(60,84,108)\).

    **Lời giải.** \(60=2^2\cdot3\cdot5,\ 84=2^2\cdot3\cdot7,\ 108=2^2\cdot3^3\). Chọn \(2^2\) và \(3^1\), được \(12\).

    ### 3.3. Bài toán cắt đoạn

    **Đề bài.** Hai dây dài 72 cm và 90 cm. Cắt hết thành các đoạn bằng nhau, độ dài tính bằng số nguyên xentimét và dài nhất có thể. Mỗi đoạn dài bao nhiêu?

    **Lời giải.** Độ dài nguyên (cm) cần là ước chung lớn nhất của 72 và 90. Vì \(72=2^3\cdot3^2,\ 90=2\cdot3^2\cdot5\), ƯCLN bằng 18. Mỗi đoạn dài 18 cm.

    ### 3.4. Rút gọn đến tối giản

    **Đề bài.** Rút gọn \(\frac{54}{90}\).

    **Lời giải.** \(\text{ƯCLN}(54,90)=18\). Vì vậy \(\frac{54}{90}=\frac{54:18}{90:18}=\frac35\). Tử 3 và mẫu 5 có ƯCLN bằng 1.

=== "Lỗi thường gặp"

    ### 4.1. Chọn số mũ lớn nhất

    Với 12 và 18, chọn \(2^2\cdot3^2=36\) sẽ cho BCNN, không phải ƯCLN. ƯCLN bằng \(2\cdot3=6\).

    ### 4.2. Chọn cả thừa số riêng

    ƯCLN của 20 và 30 bằng 10, không phải 30. Thừa số 3 chỉ xuất hiện ở 30.

    ### 4.3. Nhầm nguyên tố cùng nhau với hai số nguyên tố

    8 và 9 đều là hợp số nhưng ƯCLN bằng 1 nên nguyên tố cùng nhau.

    ### 4.4. Rút gọn chưa tối giản hoặc chỉ chia một phần

    \(\frac{36}{60}=\frac{18}{30}\) chưa tối giản. Chia cả tử và mẫu ban đầu cho 12 được \(\frac35\). Không chỉ chia tử hoặc chỉ chia mẫu.

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 11.*

<!-- AUTHORING SOURCE: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 44–48; đọc trực tiếp 06/12/2026. Ví dụ và vận dụng trên giấy tự biên soạn; chưa tích hợp. -->
