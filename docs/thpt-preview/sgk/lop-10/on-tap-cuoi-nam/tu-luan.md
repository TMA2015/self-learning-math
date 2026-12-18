# Toán 10 · Bài toán tổng hợp cuối năm

<div class="thpt-r4-screen" data-thpt-r4>
<nav class="thpt-r4-lesson-tabs" aria-label="Điều hướng ôn tập"><a href="../">Ôn tập cuối năm</a><a href="../../bo-sung/">Thực hành trải nghiệm</a></nav>
</div>

Chọn bài em cần luyện. Phần lời giải cho biết các bước để em tự đối chiếu.

## Quỹ tích qua tổng vectơ

Tam giác ABC có trọng tâm G. Tìm và mô tả tất cả điểm M thỏa mãn \(\left\|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}\right\|=12\). Điều gì thay đổi nếu vế phải bằng 0?

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** Tách mỗi vectơ qua G; tổng ba vectơ đi từ G đến các đỉnh bằng \(\vec 0\), nên tổng bằng \(3\overrightarrow{MG}\). Quỹ tích với vế phải 12 là đường tròn tâm G bán kính 4, không chỉ có ba điểm cách đều các đỉnh. Với vế phải 0 chỉ có G.

    **Tự chấm /4:** Tách qua G (1), dùng hệ thức trọng tâm để thu tổng (1), xác định đúng tâm/bán kính và tính đầy đủ của quỹ tích (1), trường hợp 0 (1).

## Liên hệ diện tích và bán kính nội tiếp

Cho tam giác không suy biến với độ dài các cạnh \(a,b,c\), nửa chu vi \(s\) và bán kính nội tiếp \(r\). Từ công thức Heron và cách chia tam giác bằng tâm nội tiếp, chứng minh \(sr^2=(s-a)(s-b)(s-c)\), rồi tính \(r\) với ba cạnh 5, 5 và 6.

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** Ba tam giác con có cùng chiều cao r ứng với các đáy a, b, c, nên tổng diện tích là \(rs\). Heron cho \(S^2=s(s-a)(s-b)(s-c)\). So sánh và chia cho s dương. Với \(s=8\), vế phải là 18 nên \(r^2=18/8=9/4\), lấy \(r=3/2\).

    **Tự chấm /4:** Lập \(S=rs\) có lý do (1), dùng Heron đúng (1), biến đổi và nêu s dương (1), kết quả chính xác (1).

## Cùng vị trí có cần cùng thời điểm?

Hai điểm chuyển động bắt đầu cùng lúc. Tại thời điểm \(t\ge0\) chúng ở \(P(t)=(1+2t;3+t)\) và \(Q(t)=(5-t;1+2t)\). Chúng có gặp nhau không? Hai đường đi có giao nhau không? Giải thích vì sao hai câu hỏi có thể có đáp án khác nhau.

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** Nếu cùng thời điểm, trùng hoành độ cần \(t=4/3\), trùng tung độ cần \(t=2\), nên không gặp. Với thời điểm riêng u và v, hệ \(2u+v=4,\ u-2v=-2\) cho \(u=6/5,v=8/5\). Hai đường đi giao tại \((17/5;21/5)\) nhưng đi qua ở hai thời điểm khác nhau.

    **Tự chấm /4:** Dùng chung t khi xét gặp (1), kiểm cả hai tọa độ (1), lập và giải hệ hai thời điểm khi xét đường đi (1), kết luận đúng (1).

## Đếm theo tính chẵn lẻ

Chọn ngẫu nhiên một nhóm ba thẻ từ 12 thẻ phân biệt ghi các số 1 đến 12, mọi nhóm có cùng khả năng được chọn. Tính xác suất tổng các số trên ba thẻ là số lẻ, nêu đủ các trường hợp.

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** Tổng lẻ khi chọn đúng một hoặc cả ba thẻ lẻ. Có sáu thẻ mỗi loại; số nhóm thuận lợi là \(6\binom62+\binom63=90+20=110\). Tổng số nhóm \(\binom{12}3=220\), xác suất là \(1/2\).

    **Tự chấm /4:** Nhận ra hai trường hợp rời nhau (1), đếm đúng từng trường hợp (2), dùng cùng mô hình chọn nhóm ở tử và mẫu (1).

## Chiều suy ra, tương đương và bao hàm

Xét số nguyên n. Gọi P là “n chia hết cho 8”, Q là “n chia hết cho 4”, R là “n² chia hết cho 16”. Xét đúng sai của \(P\Rightarrow Q\), \(Q\Rightarrow P\) và \(Q\Leftrightarrow R\). Diễn đạt điều kiện cần, đủ giữa P và Q; mô tả quan hệ giữa ba tập nghiệm.

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** \(P\Rightarrow Q\) đúng, nhưng \(n=4\) bác bỏ chiều đảo. Nếu \(n=4k\) thì \(n^2=16k^2\). Nếu n không chia hết cho 4 thì n lẻ (n² lẻ), hoặc \(n=2k\) với k lẻ (n² là 4 lần số lẻ), đều không chia hết cho 16. Do vậy Q tương đương R. Q cần cho P, P đủ cho Q; tập nghiệm P là tập con thực sự của tập nghiệm Q, còn Q và R có cùng tập nghiệm.

    **Tự chấm /4:** Chiều thuận và phản ví dụ (1); hai chiều tương đương (2); cần/đủ và quan hệ tập nghiệm (1).

## Khôi phục hàm bậc hai từ đỉnh

Một parabol có đỉnh \((-1;-4)\) và đi qua \((1;4)\). Tìm biểu thức hàm số, phác đồ thị, tìm hai khoảng đơn điệu và giải \(f(x)\le0\).

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** Dạng đỉnh \(f(x)=a(x+1)^2-4\) cho \(4a-4=4\), nên \(a=2\). Đồ thị quay lên, trục \(x=-1\); giao trục tung tại \((0;-2)\), giao trục hoành có hoành độ \(-1\pm\sqrt2\). Giảm trên \((-\infty;-1)\) và tăng trên \((-1;+\infty)\). Điều kiện \((x+1)^2\le2\) cho đoạn \([-1-\sqrt2;-1+\sqrt2]\).

    **Tự chấm /4:** Dạng đỉnh và hệ số (1); phác đúng trục, hướng và các giao điểm (1); đơn điệu (1); đoạn nghiệm gồm hai đầu mút (1).

## Một điều kiện chữ số làm thay đổi cách đếm

Từ các chữ số 0 đến 6, lập bao nhiêu số nguyên **dương** có không quá ba chữ số, các chữ số đôi một khác nhau và chia hết cho 5?

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** Chữ số cuối là 0 hoặc 5. Một chữ số: chỉ có 5. Hai chữ số: tận cùng 0 có 6 cách chọn chữ số đầu; tận cùng 5 có 5 cách. Ba chữ số: tận cùng 0 có \(6\cdot5\) cách; tận cùng 5 có \(5\cdot5\) cách vì chữ số đầu khác 0, 5, còn chữ số giữa có thể là 0. Tổng \(1+6+5+30+25=67\).

    **Tự chấm /4:** Tách số chữ số và chữ số cuối (1); một và hai chữ số (1); hai trường hợp ba chữ số (1); tổng đúng, không đếm 0 hay số có 0 đứng đầu (1).

## Tìm bậc trước khi khai triển

Với số nguyên \(n\ge2\), biết \(n(n-1)+3\binom n2=30\). Tìm n rồi khai triển \((1-2x)^n\).

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** Vì \(\binom n2=n(n-1)/2\), suy ra \(n(n-1)=12\). Hai nghiệm đại số là 4 và −3; chỉ nhận 4. Khai triển được \(1-8x+24x^2-32x^3+16x^4\).

    **Tự chấm /4:** Viết tổ hợp đúng (1); giải và lọc n theo điều kiện (1); khai triển đúng hệ số (1) và dấu (1).

## Từ đường thẳng đến đường tròn tiếp xúc

Cho tam giác có \(A(0;5), B(0;0), C(4;3)\). Tìm phương trình đường thẳng BC, diện tích tam giác ABC và phương trình đường tròn tâm A tiếp xúc BC.

??? note "Lời giải và tiêu chí tự chấm"

    **Lời giải.** BC nhận \((4;3)\) làm vectơ chỉ phương và \((3;-4)\) làm pháp tuyến, nên \(3x-4y=0\). Dùng AB làm đáy: \(S=\frac12\cdot5\cdot4=10\). Bán kính là khoảng cách từ A đến BC, \(r=20/5=4\); đường tròn là \(x^2+(y-5)^2=16\).

    **Tự chấm /4:** Phương trình BC (1), chọn đúng đáy/chiều cao và diện tích (1), bán kính là khoảng cách từ tâm đến đường thẳng (1), phương trình đường tròn (1).
