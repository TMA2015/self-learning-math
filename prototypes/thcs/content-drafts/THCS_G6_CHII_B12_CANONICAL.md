# Toán 6 · Bài 12. Bội chung. Bội chung nhỏ nhất

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG II · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Hai chu kì gặp nhau

    Hai đèn nháy cùng lúc. Đèn A nháy mỗi 8 giây, đèn B mỗi 12 giây. Tính từ lúc đầu, các thời điểm nháy của A là \(0;8;16;24;32;\ldots\), của B là \(0;12;24;36;\ldots\). Lần gặp lại sớm nhất là sau 24 giây.

    Thời điểm chung phải là bội của cả hai chu kì. Lần gặp lại đầu tiên là bội chung dương nhỏ nhất, gọi là bội chung nhỏ nhất (BCNN).

    ### 1.2. Vì sao chọn số mũ lớn nhất?

    \(20=2^2\cdot5\) và \(28=2^2\cdot7\). Một bội chung phải chứa đủ hai thừa số 2, một thừa số 5 và một thừa số 7. Số nhỏ nhất đáp ứng đủ là \(2^2\cdot5\cdot7=140\).

    **Vận dụng trên giấy.** Một loại hộp chứa 6 bút, loại khác chứa 10 bút. Muốn lấy cùng số bút từ hai loại hộp nguyên, ít nhất mỗi loại phải có bao nhiêu bút?

    ??? question "Đối chiếu"

        \(\text{BCNN}(6,10)=30\), tương ứng 5 hộp loại 6 và 3 hộp loại 10.

    ### 1.3. Quy đồng mẫu số

    Muốn cộng \(\frac16+\frac14\), cần hai phân số cùng mẫu. Mẫu chung có thể là 24 nhưng mẫu chung nhỏ nhất là 12. Ta đổi thành \(\frac2{12}+\frac3{12}\), được \(\frac5{12}\).

=== "Kiến thức SGK"

    ### 2.1. Bội chung và BCNN

    Xét các số tự nhiên khác 0.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Bội chung là số thuộc tập bội của tất cả số đã cho. Bội chung nhỏ nhất là bội chung nhỏ nhất khác 0.</div>

    Kí hiệu \(\text{BC}(a,b)\) là tập bội chung, \(\text{BCNN}(a,b)\) là bội chung nhỏ nhất khác 0.

    Nếu số lớn nhất là bội của mọi số còn lại, nó là BCNN. \(\text{BCNN}(a,1)=a\) và thêm số 1 không làm thay đổi BCNN của các số dương.

    ### 2.2. Tìm BCNN qua thừa số nguyên tố

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy trình:</strong> Phân tích các số lớn hơn 1 ra thừa số nguyên tố; lấy tất cả các thừa số nguyên tố xuất hiện (chung hoặc riêng); mỗi thừa số lấy với số mũ lớn nhất rồi nhân lại.</div>

    Tập bội chung là tập bội của BCNN, bao gồm 0. Muốn tìm bội chung trong một khoảng, liệt kê các bội của BCNN và lọc theo điều kiện.

    ### 2.3. Quy đồng, cộng và trừ phân số

    Với các mẫu dương, chọn BCNN của các mẫu làm mẫu chung. Chia mẫu chung cho từng mẫu cũ, rồi nhân cả tử và mẫu tương ứng với thương vừa tìm. Sau khi cùng mẫu, cộng hoặc trừ các tử, giữ mẫu; rút gọn kết quả nếu cần. Trong phạm vi số tự nhiên ở bài này, chọn phép trừ có kết quả không âm.

    ### 2.4. Chọn ƯCLN hay BCNN?

    | Dấu hiệu của bài toán | Công cụ |
    | --- | --- |
    | Chia hết thành phần giống nhau, số phần nhiều nhất | ƯCLN |
    | Tìm số nhỏ nhất khác 0 cùng chia hết cho các số đã cho | BCNN |
    | Tìm mẫu chung nhỏ nhất | BCNN của các mẫu |

    Không chọn công cụ chỉ dựa vào chữ “lớn nhất” hoặc “nhỏ nhất”; hãy viết điều kiện ước hay bội trước.

=== "Ví dụ"

    ### 3.1. Tìm BCNN và BC

    **Đề bài.** Tìm các bội chung của 18 và 24 nhỏ hơn 180.

    **Lời giải.** \(18=2\cdot3^2,\ 24=2^3\cdot3\). BCNN bằng \(2^3\cdot3^2=72\). Các bội chung nhỏ hơn 180 là \(0;72;144\).

    ### 3.2. BCNN của ba số

    **Đề bài.** Tìm \(\text{BCNN}(12,15,28)\).

    **Lời giải.** \(12=2^2\cdot3,\ 15=3\cdot5,\ 28=2^2\cdot7\). Lấy tất cả thừa số và số mũ lớn nhất, được \(2^2\cdot3\cdot5\cdot7=420\).

    ### 3.3. Tìm số thỏa khoảng

    **Đề bài.** Một đội có số thành viên từ 40 đến 65, xếp thành hàng 6 hoặc hàng 10 đều vừa đủ. Tìm số thành viên.

    **Lời giải.** Số cần tìm là bội chung của 6 và 10. BCNN bằng 30; các bội của 30 trong đoạn từ 40 đến 65 chỉ có 60. Đội có 60 thành viên.

    ### 3.4. Quy đồng và cộng trừ

    **Đề bài.** Tính \(\frac5{18}+\frac7{12}\) và \(\frac78-\frac5{12}\).

    **Lời giải.** BCNN của 18 và 12 bằng 36, nên tổng là \(\frac{10}{36}+\frac{21}{36}=\frac{31}{36}\). BCNN của 8 và 12 bằng 24, nên hiệu là \(\frac{21}{24}-\frac{10}{24}=\frac{11}{24}\).

    ### 3.5. Quy đồng ba phân số

    **Đề bài.** Quy đồng \(\frac25,\frac3{10},\frac16\).

    **Lời giải.** BCNN của 5, 10 và 6 bằng 30. Ba phân số lần lượt là \(\frac{12}{30},\frac9{30},\frac5{30}\).

=== "Lỗi thường gặp"

    ### 4.1. Lấy 0 làm BCNN

    0 là bội chung nhưng không được chọn làm BCNN. BCNN của 4 và 10 bằng 20.

    ### 4.2. Chỉ giữ thừa số chung hoặc chọn số mũ nhỏ nhất

    BCNN của 12 và 20 phải có cả 3 và 5, nên bằng \(2^2\cdot3\cdot5=60\).

    ### 4.3. Quy đồng chỉ đổi mẫu

    \(\frac38\) đổi sang mẫu 24 phải bằng \(\frac9{24}\), không phải \(\frac3{24}\).

    ### 4.4. Cộng cả tử lẫn mẫu

    \(\frac12+\frac13=\frac36+\frac26=\frac56\), không phải \(\frac25\).

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 12.*

<!-- AUTHORING SOURCE: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 49–53; đọc trực tiếp 06/12/2026. Ví dụ và vận dụng trên giấy tự biên soạn; chưa tích hợp. -->
