# Toán 12 · Ôn tập cuối năm · Sáu trạm kiến thức

<div class="thpt-r4-screen" data-thpt-r4><p class="thpt-r4-eyebrow">SGK KNTT TẬP HAI · TRANG IN 90–93 · TỰ HỌC THEO SÁU TRẠM</p><p class="thpt-r4-lead">Ôn từ bản chất, điều kiện và ví dụ giải có lý do trước khi thực hành 31 câu. Em có thể mở Đối chiếu sau khi làm Vận dụng. Khi làm bài Tự kiểm tra, lời giải chỉ hiện sau khi nộp toàn bài.</p><nav class="thpt-r4-lesson-tabs"><a href="../">Tổng quan</a><a href="../luyen-tap/">Core và Luyện tập →</a><a href="../tu-kiem-tra/">Tự kiểm tra cuối năm</a></nav></div>

<a id="tram-01"></a>

## Trạm 1 · Biến thiên, cực trị và tối ưu hàm số

<a id="vi-sao-can-on-lai"></a>
<a id="tien-e-can-co"></a>
<a id="ban-chat-truoc-cong-thuc"></a>
<a id="quy-tac-ieu-kien-va-khi-nao-dung"></a>
<a id="vi-sao-chon-cach-giai-nay-gioi-han-ap-dung"></a>

Khi cần tối ưu một đại lượng, chẳng hạn tìm mức chi phí thấp nhất, thử vài giá trị chỉ cho ta một phỏng đoán. Trước hết, em xác định khoảng giá trị được phép của biến. Sau đó, dấu của đạo hàm cho biết hàm tăng hay giảm trên từng khoảng: nếu đạo hàm đổi từ dương sang âm khi đi qua một điểm thì hàm đạt cực đại tại đó; đổi từ âm sang dương thì đạt cực tiểu.

Cực trị chỉ mô tả điều xảy ra **gần một điểm**. Để tìm giá trị lớn nhất và nhỏ nhất trên cả đoạn đóng $[a,b]$, với hàm liên tục, em so sánh giá trị tại hai đầu đoạn với giá trị tại các điểm trong đoạn nơi $f'(x)=0$ hoặc đạo hàm không tồn tại. Một điểm cực đại vẫn có thể thấp hơn giá trị ở đầu đoạn.

<a id="vi-du-co-suy-luan"></a>

### Ví dụ
$h(x)=x^3-6x$. $h\prime=3(x^2-2)$, dấu dương khi $|x|>\sqrt2$, âm khi $|x|<\sqrt2$. Suy ra cực đại địa phương tại $x=-\sqrt2$, cực tiểu tại $x=\sqrt2$; tính $h(-\sqrt2)=4\sqrt2$, $h(\sqrt2)=-4\sqrt2$. Phải kiểm biên nếu hỏi GTLN/GTNN trên một đoạn.

<a id="tu-thu-truoc-core"></a>

### Vận dụng
Hàm $x^2-4x+5$ đạt GTNN trên $[0,3]$ tại đâu?

<details class="question"><summary>Đối chiếu</summary>

$x=2$, giá trị nhỏ nhất là $1$. Đạo hàm $2x-4$ đổi từ âm sang dương tại $2$; kiểm biên $f(0)=5$, $f(3)=2$.

</details>

### Hình minh họa và cách đọc
<figure class="thpt-r4-plot g12-xp-original-figure g12-ye-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/Temp_FIG_G12_YE_R00_FUNCTION_VARIATION_20261104.png" alt="Hình tự tạo hỗ trợ trạm O01"/><figcaption>Hình tự tạo hỗ trợ trạm O01 · Hãy đọc hướng dẫn ngay dưới hình.</figcaption></figure>

**Hướng dẫn đọc hình, nhãn, điều kiện:** Trục ngang là $x$, trục đứng là $y$. Đường cong có hai điểm đánh dấu $(-1,10)$ và $(3,-22)$ của ví dụ Written W01; đỉnh cao là cực đại **địa phương**, không phải GTLN toàn trục. Các nhánh cho thấy một điểm cực tiểu có thể mang giá trị âm.

<details class="g12-xp-help"><summary>Khi gặp khó khăn · Hướng dẫn D6</summary>

**Khi mắc lỗi:** Nhầm cực trị và GTLN.
**Chẩn đoán → trở về tiền đề → kiểm bằng ví dụ → vận dụng:** Quay lại D1 dấu đạo hàm; đánh dấu nghiệm và biên đoạn; làm bài Vận dụng của trạm; làm lại câu trắc nghiệm 2, rồi W02; nếu không liên tục trên đoạn, sửa miền trước.

</details>

[Làm Core, Luyện tập, Vận dụng và Tự luận theo thẻ](luyen-tap.md)

<a id="tram-02"></a>

## Trạm 2 · Nguyên hàm và tích phân xác định

<a id="vi-sao-can-on-lai_1"></a>
<a id="tien-e-can-co_1"></a>
<a id="ban-chat-truoc-cong-thuc_1"></a>
<a id="quy-tac-ieu-kien-va-khi-nao-dung_1"></a>
<a id="vi-sao-chon-cach-giai-nay-gioi-han-ap-dung_1"></a>

Nguyên hàm đi ngược phép lấy đạo hàm. Nếu $F'(x)=f(x)$ trên một khoảng thì mọi hàm $F(x)+C$ cũng có đạo hàm là $f(x)$. Vì thế, khi tìm nguyên hàm, em cần viết hằng số $C$; còn khi tính tích phân xác định, hằng số này triệt tiêu khi lấy hiệu.

<div class="thpt-r4-knowledge-conclusion thpt-r4-rule-card" role="note" markdown="1">
**Công thức Newton–Leibniz.** Nếu $f$ liên tục trên $[a,b]$ và $F$ là một nguyên hàm của $f$ thì $\int_a^b f(x)\,dx=F(b)-F(a)$.
</div>

Trước khi dùng công thức, em kiểm tra miền xác định. Tích phân cộng diện tích có dấu: phần dưới trục hoành đóng góp âm. Nếu đề hỏi diện tích hình phẳng, ta cần cộng các độ lớn, tức là tính tích phân của $|f(x)|$.

<a id="vi-du-co-suy-luan_1"></a>

### Ví dụ
$f(x)=2x+1$, $F(x)=x^2+x$ nên $\int_0^2(2x+1)dx=F(2)-F(0)=6$. Kiểm $F\prime=2x+1$ để tránh thiếu hằng.

<a id="tu-thu-truoc-core_1"></a>

### Vận dụng
Tính $\int_0^1 4x^3dx$ và nêu có cần $+C$ trong đáp số không.

<details class="question"><summary>Đối chiếu</summary>

$[x^4]_0^1=1$. Tích phân xác định là một số nên không ghi $+C$.

</details>

### Hình minh họa và cách đọc
<figure class="thpt-r4-plot g12-xp-original-figure g12-ye-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/g12-on-tap-tich-phan-co-dau.svg" alt="Hình tự tạo hỗ trợ trạm O02"/><figcaption>Hình tự tạo hỗ trợ trạm O02 · Hãy đọc hướng dẫn ngay dưới hình.</figcaption></figure>

**Hướng dẫn đọc hình, nhãn, điều kiện:** Đường $y=x-1$ cắt $Ox$ ở $x=1$. Phần dưới trục trên $[0,1]$ đóng góp diện tích $1/2$ **dương**, phần trên trên $[1,3]$ là $2$; tổng diện tích $5/2$, khác tích phân có dấu.

<details class="g12-xp-help"><summary>Khi gặp khó khăn · Hướng dẫn D6</summary>

**Khi mắc lỗi:** Quên +C, dùng tích phân có dấu làm diện tích.
**Chẩn đoán → trở về tiền đề → kiểm bằng ví dụ → vận dụng:** Xác định nguyên hàm hay tích phân xác định trước; xem hình FIG-O02 và ví dụ Newton–Leibniz; chia miền theo nghiệm dấu; làm M05, M07 rồi W04.

</details>

[Làm Core, Luyện tập, Vận dụng và Tự luận theo thẻ](luyen-tap.md)

<a id="tram-03"></a>

## Trạm 3 · Ứng dụng tích phân: chuyển động, diện tích, khối tròn xoay

<a id="vi-sao-can-on-lai_2"></a>
<a id="tien-e-can-co_2"></a>
<a id="ban-chat-truoc-cong-thuc_2"></a>
<a id="quy-tac-ieu-kien-va-khi-nao-dung_2"></a>
<a id="vi-sao-chon-cach-giai-nay-gioi-han-ap-dung_2"></a>

Khi vận tốc thay đổi, ta có thể hình dung quãng đường được cộng từ nhiều đoạn chuyển động rất ngắn. Hướng chuyển động cho biết dấu của $v(t)$, nhưng quãng đường không âm, nên phải cộng $|v(t)|$. Tương tự, để tính diện tích giữa hai đồ thị, mỗi dải dọc có chiều cao $|f(x)-g(x)|$. Nếu hai đồ thị cắt nhau, tách tại giao điểm là cách thuận tiện để xác định đường nào nằm trên.

Khi một miền quay quanh $Ox$ và các lát cắt vuông góc với trục là các đĩa bán kính $r(x)$, ta cộng **diện tích từng đĩa**, không cộng bán kính rồi bình phương. Thể tích là $\pi\int_a^b r(x)^2\,dx$. Kiểm tra cận, bán kính và đơn vị trước khi tính: nếu bán kính đo bằng mét thì thể tích có đơn vị mét khối.

Ta dùng lại đồ thị của trạm trước để thấy vì sao tích phân có dấu khác diện tích. Nếu đọc trục ngang là thời gian và trục đứng là vận tốc, phần dưới trục tương ứng với chuyển động ngược chiều: khi tính độ dời thì trừ, nhưng khi tính quãng đường thì cộng độ lớn.

<a id="hinhbang-va-hinh-dung-thay-the"></a>

<figure class="thpt-r4-plot g12-xp-original-figure g12-ye-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/g12-on-tap-tich-phan-co-dau.svg" alt="Đường thẳng y bằng x trừ một; vùng từ 0 đến 1 nằm dưới trục hoành, vùng từ 1 đến 3 nằm trên trục hoành"><figcaption>Hai miền trái dấu: cộng có dấu khi tính tích phân; cộng độ lớn khi tính diện tích.</figcaption></figure>

<a id="vi-du-co-suy-luan_2"></a>

### Ví dụ
Quay miền dưới $y=\sqrt{x}$, $0\le x\le2$ quanh $Ox$: đĩa có $r^2=x$, nên $V=\pi\int_0^2x\,dx=2\pi$ đơn vị thể tích. Không dùng $\int\sqrt{x}dx$ để tính thể tích.

<a id="tu-thu-truoc-core_2"></a>

### Vận dụng
Một vật chạy $v(t)=-2$ m/s trong 3 s: độ dời và quãng đường bằng bao nhiêu?

<details class="question"><summary>Đối chiếu</summary>

Độ dời $-6$ m; quãng đường $6$ m vì tích phân $|v|$.

</details>

<details class="g12-xp-help"><summary>Khi gặp khó khăn · Hướng dẫn D6</summary>

**Khi mắc lỗi:** Nhầm độ dời/quãng đường hoặc thiếu bình phương bán kính.
**Chẩn đoán → trở về tiền đề → kiểm bằng ví dụ → vận dụng:** Viết đại lượng với đơn vị, chọn |v| nếu cần quãng đường, chọn πr² cho thể tích; tự thử v=-2 rồi làm M08, W05, W07.

</details>

[Làm Core, Luyện tập, Vận dụng và Tự luận theo thẻ](luyen-tap.md)

<a id="tram-04"></a>

## Trạm 4 · Vectơ, hình học Oxyz và kiểm mô hình hình chiếu

<a id="vi-sao-can-on-lai_3"></a>
<a id="tien-e-can-co_3"></a>
<a id="ban-chat-truoc-cong-thuc_3"></a>
<a id="quy-tac-ieu-kien-va-khi-nao-dung_3"></a>
<a id="vi-sao-chon-cach-giai-nay-gioi-han-ap-dung_3"></a>

Trong không gian, em mô tả đường thẳng bằng một điểm và vectơ chỉ phương $\vec u$, còn mặt phẳng $P:ax+by+cz+d=0$ có vectơ pháp tuyến $\vec n=(a,b,c)$. Góc giữa đường thẳng và mặt phẳng là góc phụ của góc không tù giữa đường thẳng và phương pháp tuyến, nên $\sin\angle(d,P)=|\vec u\cdot\vec n|/(\|\vec u\|\|\vec n\|)$. Với điểm $X(x_0,y_0,z_0)$, khoảng cách đến mặt phẳng là $|ax_0+by_0+cz_0+d|/\sqrt{a^2+b^2+c^2}$.

Muốn tìm bóng của một điểm trên một mặt phẳng, em tìm giao của tia chiếu với mặt phẳng. Nếu $\vec u\cdot\vec n\ne0$, đường thẳng chứa tia cắt mặt phẳng tại một điểm duy nhất; vẫn cần kiểm tra điểm đó có nằm **trên tia** hay chỉ nằm trên phần kéo dài ngược chiều. Hai nét trông như cắt nhau trên hình chiếu chưa đủ để kết luận chúng gặp nhau trong không gian.

<a id="vi-du-co-suy-luan_3"></a>

### Ví dụ
Mặt phẳng đi qua $M(1,0,1)$ có pháp tuyến $(1,-2,2)$: $(x-1)-2y+2(z-1)=0$, tức $x-2y+2z-3=0$. Thế $M$ vào để kiểm, vì đúng pháp tuyến thôi chưa đủ.

<a id="tu-thu-truoc-core_3"></a>

### Vận dụng
Tính tích vô hướng của $u=(1,-1,2)$ và $v=(2,2,0)$; suy ra quan hệ góc.

<details class="question"><summary>Đối chiếu</summary>

$u\cdot v=2-2+0=0$, hai vectơ khác $0$ nên vuông góc.

</details>

### Hình minh họa và cách đọc
<figure class="thpt-r4-plot g12-xp-original-figure g12-ye-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/Temp_FIG_G12_YE_R00_OXYZ_TETRA_20261104.png" alt="Hình tự tạo hỗ trợ trạm O04"/><figcaption>Hình tự tạo hỗ trợ trạm O04 · Hãy đọc hướng dẫn ngay dưới hình.</figcaption></figure>

**Hướng dẫn đọc hình, nhãn, điều kiện:** Điểm $A$ ở gốc, $B,C,D$ lần lượt nằm trên ba trục tại hoành 2, tung 3, cao 4. Mặt nghiêng qua $B,C,D$ có phương trình $6x+4y+3z=12$; thể tích tứ diện $ABCD=4$. Không lấy độ dài của cạnh nghiêng làm chiều cao từ gốc đến mặt.

<details class="g12-xp-help"><summary>Khi gặp khó khăn · Hướng dẫn D6</summary>

**Khi mắc lỗi:** Nhầm vectơ chỉ phương và pháp tuyến, suy từ hình chiếu ra giao 3D.
**Chẩn đoán → trở về tiền đề → kiểm bằng ví dụ → vận dụng:** Định danh đường = điểm+hướng, mặt = điểm+pháp tuyến; kiểm dot trước khi tìm giao; xem FIG-O04; làm M11/M12 rồi W09/W12.

</details>

[Làm Core, Luyện tập, Vận dụng và Tự luận theo thẻ](luyen-tap.md)

<a id="tram-05"></a>

## Trạm 5 · Thống kê mẫu số liệu ghép nhóm

<a id="vi-sao-can-on-lai_4"></a>
<a id="tien-e-can-co_4"></a>
<a id="ban-chat-truoc-cong-thuc_4"></a>
<a id="quy-tac-ieu-kien-va-khi-nao-dung_4"></a>
<a id="vi-sao-chon-cach-giai-nay-gioi-han-ap-dung_4"></a>

Khi số liệu chỉ còn được ghi theo từng khoảng, ta không biết từng giá trị ban đầu. Để tính gần đúng, em dùng trung điểm $m_i$ của mỗi lớp làm đại diện cho $n_i$ quan sát thuộc lớp đó. Với $N=\sum n_i$, trung bình được ước lượng bằng $\bar x\approx\sum n_im_i/N$. Lớp có nhiều quan sát hơn ảnh hưởng nhiều hơn đến kết quả.

Cũng từ các giá trị đại diện đó, với quy ước chia cho $N$, phương sai được ước lượng bằng $s^2\approx\sum n_im_i^2/N-\bar x^2$ và độ lệch chuẩn là $s=\sqrt{s^2}$. Em kiểm tra lại trung điểm và tần số trước khi tính. Dù tính đúng, kết quả vẫn là ước lượng từ bảng ghép nhóm chứ không khôi phục được số liệu gốc.

<a id="vi-du-co-suy-luan_4"></a>

### Ví dụ
Hai lớp $[0,2)$ và $[2,4)$ có tần số $2,1$, trung điểm $1,3$. Trung bình xấp xỉ $(2\cdot1+1\cdot3)/3=5/3$. Nếu chưa có dữ liệu đơn lẻ, không được khẳng định trung bình này là chính xác.

<a id="tu-thu-truoc-core_4"></a>

### Vận dụng
Các lớp $[2,4)$, $[4,6)$ có tần số $1,3$. Trung bình xấp xỉ bằng bao nhiêu?

<details class="question"><summary>Đối chiếu</summary>

Trung điểm $3,5$, nên $\bar x\approx(3+3\cdot5)/4=4.5$.

</details>

### Hình minh họa và cách đọc
<figure class="thpt-r4-plot g12-xp-original-figure g12-ye-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/Temp_FIG_G12_YE_R00_GROUPED_DATA_20261104.png" alt="Hình tự tạo hỗ trợ trạm O05"/><figcaption>Hình tự tạo hỗ trợ trạm O05 · Hãy đọc hướng dẫn ngay dưới hình.</figcaption></figure>

**Hướng dẫn đọc hình, nhãn, điều kiện:** Bốn cột là bốn khoảng $[0,2)$, $[2,4)$, $[4,6)$, $[6,8)$; chiều cao lần lượt 2,6,8,4. Khi tính trung bình, thay lớp bởi trung điểm 1,3,5,7; phân biệt tần số và giá trị giữa lớp.

<details class="g12-xp-help"><summary>Khi gặp khó khăn · Hướng dẫn D6</summary>

**Khi mắc lỗi:** Lấy tần số thay trung điểm lớp, quên giới hạn xấp xỉ.
**Chẩn đoán → trở về tiền đề → kiểm bằng ví dụ → vận dụng:** Tạo cột midpoint m_i trước; tổng số N; tính Σn_i m_i, Σn_i m_i²; xem FIG-O05, làm M13 rồi W14; luôn ghi đang dùng xấp xỉ.

</details>

[Làm Core, Luyện tập, Vận dụng và Tự luận theo thẻ](luyen-tap.md)

<a id="tram-06"></a>

## Trạm 6 · Xác suất có điều kiện và Bayes

<a id="vi-sao-can-on-lai_5"></a>
<a id="tien-e-can-co_5"></a>
<a id="ban-chat-truoc-cong-thuc_5"></a>
<a id="quy-tac-ieu-kien-va-khi-nao-dung_5"></a>
<a id="vi-sao-chon-cach-giai-nay-gioi-han-ap-dung_5"></a>

Khi đề nói **đã biết $B$ xảy ra**, em chỉ còn xét những kết quả thuộc $B$. Trong phần đó, trường hợp thuận lợi cho $A$ là $A\cap B$.

<div class="thpt-r4-knowledge-conclusion thpt-r4-concept-card" role="note" markdown="1">
**Xác suất có điều kiện.** Khi $P(B)>0$, xác suất của $A$ với điều kiện $B$ đã xảy ra là $P(A\mid B)=P(A\cap B)/P(B)$.
</div>

Chẳng hạn, khi lấy vật không hoàn lại, kết quả lần đầu có thể làm thay đổi các lựa chọn còn lại ở lần sau.

Nếu biết $P(B|A)$ nhưng cần tính $P(A|B)$, hãy viết cùng xác suất giao theo hai cách. Từ đó có công thức Bayes $P(A|B)=P(B|A)P(A)/P(B)$. Khi chưa biết mẫu số, em có thể chia thành các trường hợp loại trừ nhau và bao quát mọi khả năng để tính $P(B)$ theo công thức xác suất toàn phần. Viết điều kiện rõ ràng trước khi thay số giúp tránh đảo hai xác suất có điều kiện.

Đọc cây từ trái sang phải: chọn xưởng trước, xét sản phẩm lỗi hay tốt sau. Để biết một sản phẩm lỗi đến từ xưởng A với xác suất bao nhiêu, chỉ nhìn hai lá “Lỗi”, rồi lấy phần của xưởng A chia cho tổng của hai lá đó.

<a id="hinhbang-va-hinh-dung-thay-the_1"></a>

<figure class="thpt-r4-plot thpt-r4-probability-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/G12_B19_TREE_AUTHORING_20261124.svg" alt="Cây xác suất hai xưởng; hai nhánh kết thúc ở sản phẩm lỗi cho xác suất 0,010 và 0,015"><figcaption>Cây xác suất ở Bài 19: nhân dọc mỗi nhánh trước rồi cộng những lá cùng kết quả.</figcaption></figure>

<a id="vi-du-co-suy-luan_5"></a>

### Ví dụ
Chọn nhóm $A$ với xác suất $1/3$, nhóm $B$ với $2/3$. Một tín hiệu xuất hiện với xác suất $3/4$ ở $A$ và $1/2$ ở $B$. Khi thấy tín hiệu, $P(A|E)=((1/3)(3/4))/((1/3)(3/4)+(2/3)(1/2))=(1/4)/(7/12)=3/7$.

<a id="tu-thu-truoc-core_5"></a>

### Vận dụng
Nếu trong 12 người có 8 người chọn món A và 5 người chọn cả A lẫn B, biết người được chọn thuộc A, xác suất họ cũng chọn B là gì?

<details class="question"><summary>Đối chiếu</summary>

$5/8$ (điều kiện A có 8 người).

</details>

<details class="g12-xp-help"><summary>Khi gặp khó khăn · Hướng dẫn D6</summary>

**Khi mắc lỗi:** Đảo sai điều kiện hoặc coi rút không hoàn lại là độc lập.
**Chẩn đoán → trở về tiền đề → kiểm bằng ví dụ → vận dụng:** Đặt điều kiện ở mẫu, vẽ hai nhánh P(A),P(B); dùng xác suất toàn phần; làm M14–M15 rồi W15–W16; so sánh P(A|B) với P(B|A).

</details>

[Làm Core, Luyện tập, Vận dụng và Tự luận theo thẻ](luyen-tap.md)

