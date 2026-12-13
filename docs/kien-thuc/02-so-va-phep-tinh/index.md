# Chuyên đề 02 – Số và phép tính { #chuyen-e-02-so-va-phep-tinh }

<span id="core-journey"></span>
<span id="1-ban-o-kien-thuc"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="4-kien-thuc-lien-quan"></span>
<span id="7-loi-sai-thuong-gap"></span>

Từ việc đếm đồ vật đến tính tiền, đo nhiệt độ hay đọc số liệu, ta luôn cần chọn đúng loại số và phép tính. Chuyên đề đi từ số tự nhiên lớp 6 đến số hữu tỉ và số thực lớp 7; đây cũng là nền tảng của đại số. Em có thể chọn trực tiếp mảng cần ôn.

## 1. Tập hợp và số tự nhiên

### 1.1. Ghi số và so sánh số tự nhiên

<span id="31-cac-tap-hop-so"></span>

Tập hợp số tự nhiên \(\mathbb N=\{0;1;2;3;\ldots\}\) dùng để đếm và sắp thứ tự. Có thể mô tả tập hợp bằng cách liệt kê phần tử hoặc nêu tính chất đặc trưng. Ví dụ, tập hợp các số tự nhiên nhỏ hơn 4 là \(A=\{0;1;2;3\}\). Ta viết \(2\in A\), \(4\notin A\).

Khi liệt kê, viết mỗi phần tử đúng một lần; đổi thứ tự các phần tử không làm thay đổi tập hợp. Tập hợp số tự nhiên khác 0 là \(\mathbb N^*=\{1;2;3;\ldots\}\). Chẳng hạn \(\{n\in\mathbb N^*\mid n\le3\}=\{1;2;3\}\); nếu dùng \(\mathbb N\) thay cho \(\mathbb N^*\) thì có thêm 0.

Trong hệ thập phân, giá trị của một chữ số phụ thuộc vào hàng của nó. Số 35 407 có chữ số 5 ở hàng nghìn nên chữ số này có giá trị 5 000. Mười đơn vị của một hàng bằng một đơn vị của hàng ngay bên trái. Chẳng hạn \(40\,306=4\cdot10\,000+3\cdot100+6\). Khi lập một số có nhiều chữ số, chữ số đầu tiên không được là 0. Với các chữ số 0, 2, 8 dùng mỗi chữ số một lần, số có ba chữ số nhỏ nhất là 208.

Số La Mã trong phạm vi 1–30 dùng I, V, X với giá trị 1, 5, 10; IV biểu diễn 4 và IX biểu diễn 9. Các số 1–10 lần lượt viết I, II, III, IV, V, VI, VII, VIII, IX, X. Thêm X hoặc XX trước cách ghi 1–10 để được 11–20 hoặc 21–30. Ví dụ XIX là 19, còn 27 viết XXVII.

Trên tia số, số bên trái nhỏ hơn số bên phải. Khi so sánh hai số tự nhiên, số có nhiều chữ số hơn lớn hơn; nếu cùng số chữ số, so sánh lần lượt từ hàng cao nhất.

**Ví dụ.** So sánh 58 203 và 58 230. Hai số bằng nhau ở các hàng chục nghìn, nghìn và trăm; tại hàng chục, \(0<3\), nên \(58\,203<58\,230\).

Số liền sau của \(a\) là \(a+1\); với \(a>0\), số liền trước là \(a-1\). Số 0 không có số tự nhiên liền trước. Nếu \(a<b\) và \(b<c\) thì \(a<c\) (tính chất bắc cầu). Dấu \(\le\) và \(\ge\) cho phép trường hợp bằng nhau: chẳng hạn \(4<n\le7\), với \(n\in\mathbb N\), cho ba số 5, 6, 7.

<div data-thcs-cd-application="NUM02MICRO_001">Vận dụng chưa tải.</div>

### 1.2. Phép tính, lũy thừa và thứ tự thực hiện

<span id="34-thu-tu-thuc-hien-phep-tinh"></span>
<span id="35-luy-thua"></span>
<span id="dang-1-thuc-hien-phep-tinh"></span>
<span id="dang-2-tinh-nhanh-tinh-hop-li"></span>
<span id="loi-1-sai-thu-tu-phep-tinh"></span>
<span id="loi-5-nham-22-voi-22"></span>

Trong tập số tự nhiên, cộng và nhân luôn cho số tự nhiên. Phép trừ \(a-b\) cần \(a\ge b\). Khi chia \(a\) cho \(b\ne0\), ta có \(a=bq+r\), với \(q,r\) là số tự nhiên và \(0\le r<b\); nếu \(r=0\) thì chia hết.

**Ví dụ.** Có 86 quyển sách, mỗi hộp chứa tối đa 12 quyển. Vì \(86=12\cdot7+2\), đóng được 7 hộp đầy và còn 2 quyển; cần ít nhất 8 hộp để chứa hết. Phân biệt câu hỏi số hộp đầy với số hộp tối thiểu.

> **TÍNH CHẤT — Giao hoán, kết hợp và phân phối**
>
> Cộng và nhân có tính giao hoán, kết hợp; phép nhân phân phối đối với phép cộng: \(a(b+c)=ab+ac\). Không đổi chỗ tùy ý trong phép trừ hoặc phép chia. Ta có \(a+0=a\), \(a\cdot1=a\), \(a\cdot0=0\). Nếu \(b\ge c\), tính thuận tiện bằng \(a(b-c)=ab-ac\), ví dụ \(19\cdot49=19(50-1)=950-19=931\).

**Ví dụ.** \(37\cdot25+63\cdot25=(37+63)\cdot25=2500\).

Lũy thừa \(a^n\) với \(n\) nguyên dương là tích của \(n\) thừa số bằng \(a\); \(a\) là cơ số, \(n\) là số mũ. Ta có \(a^1=a\); \(a^2\) gọi là bình phương, \(a^3\) gọi là lập phương. Các số 0, 1, 4, 9, 16, ... là số chính phương. Lũy thừa của 10 giúp viết gọn giá trị các chữ số, chẳng hạn \(52\,084=5\cdot10^4+2\cdot10^3+8\cdot10+4\). Với số mũ tự nhiên và các biểu thức xác định:

> **CÔNG THỨC — Các phép tính với lũy thừa**
>
> \(a^m a^n=a^{m+n}\), \((a^m)^n=a^{mn}\), \((ab)^n=a^nb^n\).
>
> Nếu \(a\ne0\), \(m\ge n\), thì \(a^m:a^n=a^{m-n}\); \(a^0=1\).

Khi tính biểu thức, thực hiện trong ngoặc trước, sau đó lũy thừa, nhân và chia, cuối cùng cộng và trừ. Các phép cùng mức thực hiện từ trái sang phải.

**Ví dụ.** \(24-3\cdot2^2+18:3=24-12+6=18\).

Nếu biểu thức có chứa chữ, thay đúng số đã cho rồi tính theo thứ tự trên. Ví dụ với \(a=6\), \(b=4\), ta có \(2(a+b)-3^2=2\cdot10-9=11\). Khi lập biểu thức từ đề thực tế, ghi từng đại lượng theo dữ kiện rồi ghép các phép tính; chẳng hạn mua 4 vở giá 7 000 đồng và 2 bút giá 5 000 đồng, đưa 50 000 đồng thì tiền thừa là \(50\,000-(4\cdot7\,000+2\cdot5\,000)=12\,000\) đồng.

**Lỗi thường gặp.** \(8+2\cdot3=14\), không phải 30. \((-2)^4=16\), còn \(-2^4=-16\), vì dấu trừ ở ngoài lũy thừa.

<div data-thcs-cd-application="NUM02MICRO_002">Vận dụng chưa tải.</div>

## 2. Chia hết

### 2.1. Quan hệ chia hết và dấu hiệu

<span id="36-dau-hieu-chia-het-co-ban"></span>
<span id="dang-3-bai-toan-chia-het"></span>

Với hai số tự nhiên \(a,b\), \(b\ne0\), nếu có số tự nhiên \(q\) sao cho \(a=bq\), ta nói \(a\) chia hết cho \(b\). Khi đó \(b\) là ước của \(a\), \(a\) là bội của \(b\).

Kí hiệu \(\text{Ư}(a)\) là tập các ước của \(a\), \(\text{B}(b)\) là tập các bội của \(b\). Với \(a>0\), tìm ước bằng cách thử các số từ 1 đến \(a\), hoặc ghép cặp thừa số. Ví dụ \(18=1\cdot18=2\cdot9=3\cdot6\), nên \(\text{Ư}(18)=\{1;2;3;6;9;18\}\). Với \(b>0\), tìm bội bằng cách nhân \(b\) lần lượt với \(0,1,2,\ldots\); chẳng hạn các bội của 7 nhỏ hơn 25 là 0, 7, 14, 21. Số 1 là ước của mọi số tự nhiên; 0 là bội của mọi số tự nhiên khác 0, nhưng không dùng 0 làm số chia.

Nếu đề cho tổng hoặc hiệu chứa số chưa biết, dùng tính chất chia hết để chuyển thành điều kiện của số đó. Ví dụ tìm \(n\in\mathbb N,\ n\le15\), sao cho \(60-n\) chia hết cho 6. Vì 60 chia hết cho 6, \(n\) phải là bội của 6, nên \(n\in\{0;6;12\}\).

> **TÍNH CHẤT — Chia hết của tổng và hiệu**
>
> Nếu hai số đều chia hết cho cùng một số khác 0 thì tổng của chúng cũng chia hết cho số đó. Hiệu không âm của hai số ấy cũng chia hết cho số đó.
>
> Nếu đúng một số hạng không chia hết cho số đang xét, còn tất cả số hạng khác đều chia hết, thì tổng không chia hết; tính chất tương tự áp dụng cho hiệu không âm. Một tích có ít nhất một thừa số chia hết cho một số khác 0 thì tích chia hết cho số đó.

**Ví dụ.** \(42+14-9\) không chia hết cho 7 vì 42 và 14 chia hết cho 7, nhưng 9 không chia hết cho 7. Không suy rằng tổng hai số cùng không chia hết thì không chia hết: 3 và 4 không chia hết cho 7, nhưng \(3+4=7\) chia hết cho 7.

| Chia hết cho | Dấu hiệu |
|---|---|
| 2 | Chữ số tận cùng chẵn |
| 5 | Chữ số tận cùng là 0 hoặc 5 |
| 10 | Chữ số tận cùng là 0 |
| 3 | Tổng các chữ số chia hết cho 3 |
| 9 | Tổng các chữ số chia hết cho 9 |

**Ví dụ.** Số có ba chữ số \(\overline{35a}\) chia hết cho 3 khi \(3+5+a=8+a\) chia hết cho 3. Các chữ số phù hợp là 1, 4, 7. Khi đề yêu cầu lập số từ một bộ chữ số, xét chữ số đầu khác 0, chữ số cuối theo điều kiện chia hết cho 2 hoặc 5 và tổng chữ số theo điều kiện chia hết cho 3 hoặc 9. Ví dụ, dùng mỗi chữ số 0, 2, 7 đúng một lần để lập số có ba chữ số chia hết cho 5: chữ số cuối phải là 0, nên được 270 và 720.

<div data-thcs-cd-application="NUM02MICRO_004">Vận dụng chưa tải.</div>

### 2.2. Số nguyên tố và phân tích thừa số

<span id="37-so-nguyen-to-va-phan-tich-ra-thua-so-nguyen-to"></span>

> **ĐỊNH NGHĨA — Số nguyên tố và hợp số**
>
> Số nguyên tố là số tự nhiên lớn hơn 1 có đúng hai ước dương: 1 và chính nó. Hợp số là số tự nhiên lớn hơn 1 có nhiều hơn hai ước dương. Số 0 và số 1 không phải số nguyên tố, cũng không phải hợp số.

Phân tích một số tự nhiên lớn hơn 1 ra thừa số nguyên tố là viết số đó dưới dạng tích các thừa số nguyên tố. Chẳng hạn, \(60=2^2\cdot3\cdot5\), \(84=2^2\cdot3\cdot7\). Một số nguyên tố được phân tích thành chính nó. Muốn chứng minh một số là hợp số, chỉ cần tìm một ước khác 1 và chính số đó; chẳng hạn \(91=7\cdot13\).

Có hai cách phân tích: theo sơ đồ cây (tách thành tích, tiếp tục tách các thừa số còn là hợp số) hoặc theo sơ đồ cột (chia liên tiếp cho các số nguyên tố đến khi thương bằng 1). Chẳng hạn, tách \(72=8\cdot9=(2\cdot2\cdot2)(3\cdot3)=2^3\cdot3^2\). Theo cách chia liên tiếp, các thương là 36, 18, 9, 3, 1 khi chia lần lượt cho 2, 2, 2, 3, 3. Cả hai cách cho cùng kết quả; kiểm lại bằng phép nhân. Không dừng ở thừa số 9 vì 9 chưa phải số nguyên tố.

<div data-thcs-cd-application="NUM02MICRO_005">Vận dụng chưa tải.</div>

### 2.3. Ước chung lớn nhất và bội chung nhỏ nhất

<span id="38-ucln-va-bcnn"></span>
<span id="38a-chon-ucln-hay-bcnn-hieu-qua-cung-hai-so"></span>
<span id="dang-4-ucln-bcnn-va-bai-toan-thuc-te"></span>

Ước chung của hai hay nhiều số tự nhiên khác 0 là ước của tất cả các số ấy; ước chung lớn nhất (ƯCLN) là số lớn nhất trong tập ước chung. Bội chung của các số ấy là bội của tất cả các số; bội chung nhỏ nhất (BCNN) là bội chung dương nhỏ nhất.

Kí hiệu \(\text{ƯC}(a,b)\), \(\text{BC}(a,b)\) chỉ các tập hợp; \(\text{ƯCLN}(a,b)\), \(\text{BCNN}(a,b)\) chỉ các số. Hai số có ƯCLN bằng 1 gọi là nguyên tố cùng nhau, không nhất thiết là hai số nguyên tố; ví dụ 8 và 9.

Nếu số nhỏ nhất là ước của tất cả các số còn lại thì ƯCLN là số nhỏ nhất. Nếu số lớn nhất là bội của tất cả các số còn lại thì BCNN là số lớn nhất. Với \(a>0\), \(\text{ƯCLN}(a,1)=1\), \(\text{BCNN}(a,1)=a\).

> **QUY TẮC — Tìm ƯCLN và BCNN**
>
> Sau khi phân tích các số ra thừa số nguyên tố, tìm ƯCLN bằng cách lấy các thừa số chung với số mũ nhỏ nhất; tìm BCNN bằng cách lấy tất cả các thừa số xuất hiện với số mũ lớn nhất.

Với \(60=2^2\cdot3\cdot5\), \(84=2^2\cdot3\cdot7\), ta có \(\operatorname{ƯCLN}(60,84)=12\), \(\operatorname{BCNN}(60,84)=420\).

Tìm tất cả ước chung bằng cách tìm các ước của ƯCLN; tìm tất cả bội chung bằng cách tìm các bội của BCNN (kể cả 0). Ví dụ \(\text{ƯC}(60,84)=\{1;2;3;4;6;12\}\), còn \(\text{BC}(60,84)=\{0;420;840;\ldots\}\).

Với hai số nguyên dương, \(\text{ƯCLN}(a,b)\cdot\text{BCNN}(a,b)=ab\). Ví dụ nếu ƯCLN là 6, BCNN là 72 và một số là 18 thì số kia bằng \(6\cdot72:18=24\). Kiểm lại ƯCLN và BCNN của 18 và 24. Không áp dụng công thức tích này cho ba số.

Cùng xét hai số 24 và 36. Nếu cần chia 24 bút xanh và 36 bút đỏ thành nhiều túi giống nhau nhất thì số túi là \(\operatorname{ƯCLN}(24,36)=12\). Mỗi túi có 2 bút xanh và 3 bút đỏ. Nếu hai đèn vừa nháy cùng lúc, rồi nháy theo chu kì 24 và 36 giây, thời gian ngắn nhất để chúng lại cùng nháy là \(\operatorname{BCNN}(24,36)=72\) giây.

**Ví dụ – Liệt kê cách chia.** Có 48 học sinh xếp thành các hàng ngang bằng nhau, mỗi hàng từ 5 đến 10 bạn. Số bạn mỗi hàng phải là ước của 48 trong khoảng đã cho, nên có hai cách: 6 bạn/hàng (8 hàng), 8 bạn/hàng (6 hàng). Không chỉ tìm ƯCLN nếu đề hỏi tất cả các khả năng.

**Ví dụ – Bội chung trong khoảng.** Một nhóm có từ 50 đến 80 người, xếp hàng 6 hoặc 8 đều vừa đủ. BCNN của 6 và 8 là 24; chỉ có bội 72 nằm trong khoảng đó. Nếu cả hai cách xếp đều dư 2 người thì xét số người bớt 2: các khả năng trong khoảng là 50 và 74; cần thêm điều kiện nếu đề đòi một đáp số duy nhất.

**Lỗi thường gặp.** Không chọn ƯCLN hay BCNN chỉ dựa vào từ khóa. Hãy xác định đại lượng đang tìm là ước chung hay bội chung. Với bài chu kì, sau khi tính thời gian chờ, cộng vào mốc xuất phát nếu đề hỏi thời điểm trên đồng hồ.

<div data-thcs-cd-application="NUM02MICRO_018">Vận dụng chưa tải.</div>

## 3. Số nguyên

### 3.1. Trục số, số đối và giá trị tuyệt đối

<span id="32-so-oi-va-gia-tri-tuyet-oi"></span>
<span id="dang-9-gia-tri-tuyet-oi"></span>

**Kết nối lớp 7 – Tìm số từ giá trị tuyệt đối.** Ví dụ, \(|x|=5\) có hai nghiệm \(x=5\) và \(x=-5\), vì cả hai điểm đều cách 0 đúng 5 đơn vị. Đây là dạng học chính thức ở lớp 7; không đưa vào Core lớp 6 chỉ vì cùng chuyên đề.


Số nguyên gồm số nguyên âm, số 0 và số nguyên dương; tập hợp các số nguyên kí hiệu \(\mathbb Z=\{\ldots;-2;-1;0;1;2;\ldots\}\). Số 0 không âm, không dương. Số nguyên dương có thể viết thêm dấu cộng.

Dùng dấu âm và dấu dương để chỉ hai hướng hoặc hai trạng thái đối lập so với mốc đã chọn: chẳng hạn độ cao 12 m dưới mực nước biển là \(-12\) m; tiền nhận 50 000 đồng ghi \(+50\,000\), tiền chi 20 000 đồng ghi \(-20\,000\).

Trục số có gốc 0, đơn vị độ dài và chiều dương. Trên trục nằm ngang, chiều dương thường hướng sang phải; trên trục thẳng đứng, hướng lên trên. Số đứng trước theo chiều dương nhỏ hơn số đứng sau. Ví dụ, \(-5<-2\). Khi liệt kê số nguyên theo điều kiện, chú ý lấy cả số âm, 0 và số dương nếu thỏa mãn: \(\{x\in\mathbb Z\mid -2<x\le2\}=\{-1;0;1;2\}\).

Hai số có tổng bằng 0 gọi là hai số đối nhau; số đối của \(a\) là \(-a\), số đối của 0 là 0. Lấy số đối hai lần trở lại số ban đầu: \(-(-a)=a\).

> **ĐỊNH NGHĨA — Giá trị tuyệt đối**
>
> Giá trị tuyệt đối của số \(a\), kí hiệu \(|a|\), là khoảng cách từ điểm biểu diễn \(a\) đến 0 trên trục số.

![Trục số minh họa hai số đối −5 và 5 có cùng khoảng cách 5 đơn vị đến 0](../../assets/infographics/02/02-04-truc-so-gia-tri-tuyet-do.svg)

Vì \(-5\) và \(5\) đều cách 0 đúng 5 đơn vị, \(|-5|=|5|=5\). Nếu \(a\ge0\) thì \(|a|=a\); nếu \(a<0\) thì \(|a|=-a\).

<div data-thcs-cd-application="NUM02MICRO_019">Vận dụng chưa tải.</div>

### 3.2. Phép tính với số nguyên

<span id="33-quy-tac-dau-voi-so-nguyen"></span>
<span id="loi-2-nham-dau-khi-nhan-so-am"></span>

Cộng hai số nguyên cùng dấu bằng cách cộng hai giá trị tuyệt đối rồi giữ dấu chung. Khi cộng hai số khác dấu, lấy giá trị tuyệt đối lớn trừ giá trị tuyệt đối nhỏ và giữ dấu của số có giá trị tuyệt đối lớn hơn; nếu hai giá trị tuyệt đối bằng nhau, tổng bằng 0.

Ví dụ: \((-4)+(-7)=-11\); \(8+(-13)=-5\).

Phép cộng số nguyên có tính giao hoán, kết hợp. Khi tính tổng nhiều số hạng, ghép các số đối nhau hoặc các số có tổng tròn chục. Chẳng hạn tổng các số nguyên từ \(-4\) đến 4 bằng 0 vì ghép \(-4\) với 4, \(-3\) với 3, \(-2\) với 2, \(-1\) với 1, còn 0.

> **QUY TẮC — Trừ số nguyên và bỏ ngoặc**
>
> Muốn trừ một số nguyên, cộng với số đối của nó: \(a-b=a+(-b)\). Khi bỏ ngoặc có dấu cộng ở trước, giữ nguyên dấu từng số hạng; khi bỏ ngoặc có dấu trừ ở trước, đổi dấu từng số hạng trong ngoặc. Khi đặt ngoặc có dấu trừ ở trước, cũng phải đổi dấu tất cả số hạng được đưa vào ngoặc. Khi đổi chỗ, chuyển cả số hạng cùng dấu của nó.

Ví dụ: \(6-(-9)=15\); \(8-(3-5)=10\). Tính hợp lí \(137-48-37+18=(137-37)-(48-18)=100-30=70\).

Độ chênh lệch nhiệt độ hoặc khoảng cách giữa hai vị trí trên trục số không mang dấu âm. Chẳng hạn nhiệt độ tăng từ \(-7^\circ\text{C}\) lên \(5^\circ\text{C}\) thì tăng \(5-(-7)=12^\circ\text{C}\); hai điểm có tọa độ \(-7\) và 5 cũng cách nhau 12 đơn vị.

Khi nhân hoặc chia hai số nguyên khác 0 (với phép chia cho kết quả nguyên), cùng dấu cho kết quả dương, khác dấu cho kết quả âm. Tích với 0 bằng 0, không chia cho 0. Ví dụ: \((-3)(-4)=12\), \((-24):6=-4\). Với nhiều thừa số khác 0, đếm số thừa số âm: chẵn thì tích dương, lẻ thì tích âm. Có thừa số 0 thì tích bằng 0.

Phép nhân số nguyên có tính giao hoán, kết hợp và phân phối đối với phép cộng, phép trừ. Ví dụ \((-6)\cdot42+(-6)\cdot58=(-6)\cdot100=-600\). Trong bài tính điểm hoặc thu chi, nhân số lần với mức điểm hoặc mức tiền có dấu tương ứng. Ví dụ đúng 8 câu được 5 điểm/câu, sai 3 câu bị trừ 2 điểm/câu thì tổng điểm là \(8\cdot5+3\cdot(-2)=34\).

Trong tập số nguyên, \(b\ne0\) là ước của \(a\) nếu \(a=bq\) với \(q\) nguyên; khi đó \(a\) là bội của \(b\). Chẳng hạn \(3\) là ước của \(-12\) vì \(-12=3(-4)\). Nếu một số là ước thì số đối của nó cũng là ước; tìm ước của một số khác 0 bằng cách tìm ước dương của phần số tự nhiên rồi thêm các số đối. Ví dụ \(\text{Ư}(-12)=\{-12;-6;-4;-3;-2;-1;1;2;3;4;6;12\}\). Ước chung của \(-12\) và 8 là \(\{-4;-2;-1;1;2;4\}\).

Tìm bội bằng cách nhân với mọi số nguyên, kể cả 0. Các bội của \(-3\) thỏa \(-7<x\le6\) là \(-6;-3;0;3;6\). Số 0 là bội của mọi số nguyên khác 0, có mọi số nguyên khác 0 là ước, nhưng không là ước của bất kì số nào. Tổng và hiệu hai bội của cùng một số khác 0 vẫn là bội của số đó: \(bm\pm bn=b(m\pm n)\).

<div data-thcs-cd-application="NUM02MICRO_009">Vận dụng chưa tải.</div>

## 4. Phân số và số thập phân

### 4.1. Phân số, rút gọn và so sánh

<span id="39-phan-so"></span>
<span id="rut-gon"></span>
<span id="dang-5-rut-gon-va-so-sanh-phan-so"></span>
<span id="loi-6-quen-rut-gon-ket-qua"></span>

Phân số có dạng \(\frac ab\), với \(a,b\) là số nguyên, \(b\ne0\); \(a\) là tử số, \(b\) là mẫu số. Phân số biểu diễn thương \(a:b\). Mọi số nguyên \(a\) viết được thành \(\frac a1\). Chẳng hạn \((-8):3=\frac{-8}{3}\); \(\frac35\) và \(\frac0{-7}\) là phân số, nhưng \(\frac30\) không phải phân số. Đổi dấu cả tử và mẫu không làm thay đổi giá trị, chẳng hạn \(\frac4{-7}=\frac{-4}7\).

> **TÍNH CHẤT — Phân số bằng nhau**
>
> Hai phân số \(\frac ab,\frac cd\) bằng nhau khi và chỉ khi \(ad=bc\), với \(b,d\ne0\). Nhân cả tử và mẫu với cùng một số nguyên khác 0, hoặc chia cả tử và mẫu cho một ước chung khác 0, ta được phân số bằng phân số ban đầu.

Ví dụ: \(\frac{18}{24}=\frac34\) vì chia cả tử và mẫu cho \(\text{ƯCLN}(18,24)=6\). Muốn tìm tử hoặc mẫu chưa biết, có thể dùng tích chéo: \(\frac{-6}{x}=\frac35\) nên \(3x=-30\), \(x=-10\) (thỏa \(x\ne0\)). Khi đổi đơn vị thành phân số, xác định đúng toàn thể: 45 phút bằng \(\frac{45}{60}=\frac34\) giờ. Phân số tối giản có giá trị tuyệt đối của tử và mẫu nguyên tố cùng nhau; riêng phân số có tử 0 rút về \(0/1\).

Khi quy đồng, đưa các mẫu về số dương rồi lấy BCNN của các mẫu làm mẫu chung nhỏ nhất. Chia mẫu chung cho từng mẫu cũ để tìm thừa số phụ, nhân cả tử và mẫu tương ứng với thừa số đó. Ví dụ quy đồng \(\frac34,\frac56,\frac7{10}\): BCNN của 4, 6, 10 là 60, nên được \(\frac{45}{60},\frac{50}{60},\frac{42}{60}\). Để so sánh các phân số, sau khi cùng mẫu dương chỉ cần so sánh các tử số.

Khi so sánh, có thể dùng số trung gian 0 hoặc 1 để tránh quy đồng không cần thiết. Ví dụ \(\frac{-5}{7}<0<\frac38\), \(\frac{11}{10}>1>\frac79\). Nếu cần tìm tử nguyên thỏa điều kiện, quy đồng hai đầu về mẫu dương đã cho: \(\frac{-1}3<\frac{x}{12}\le\frac14\) tương đương \(-4<x\le3\), nên \(x\in\{-3;-2;-1;0;1;2;3\}\).

**Hỗn số dương.** Phần nguyên là số nguyên dương, phần phân số dương nhỏ hơn 1. Chia tử cho mẫu: \(23=5\cdot4+3\) nên \(\frac{23}{5}=4\frac35\). Ngược lại \(2\frac13=2+\frac13=\frac{2\cdot3+1}{3}=\frac73\). Nếu chia hết thì viết số nguyên, không cần hỗn số. Để so sánh hỗn số, có thể đổi về phân số.

**Ví dụ – So sánh đơn giá.** Một hộp 6 bút giá 42 nghìn đồng, hộp 8 bút cùng loại giá 52 nghìn đồng. So sánh giá một bút: \(\frac{42}{6}=7\) và \(\frac{52}{8}=\frac{13}2=6{,}5\) nghìn đồng. Hộp 8 bút có đơn giá thấp hơn dù giá cả hộp cao hơn.

<div data-thcs-cd-application="NUM02MICRO_020">Vận dụng chưa tải.</div>

### 4.2. Phép tính và hai bài toán về phân số

<span id="cong-tru"></span>
<span id="nhan-chia"></span>
<span id="dang-6-bieu-thuc-phan-so-nhieu-buoc"></span>
<span id="loi-3-cong-ca-tu-va-mau"></span>
<span id="loi-4-chia-phan-so-nhung-khong-nghich-ao-so-chia"></span>

> **CÔNG THỨC — Cộng, trừ, nhân, chia phân số**
>
> \(\frac am\pm\frac bm=\frac{a\pm b}{m}\).
>
> \(\frac ab\cdot\frac cd=\frac{ac}{bd}\), \(\frac ab:\frac cd=\frac ab\cdot\frac dc\).
>
> Các mẫu khác 0; khi chia còn cần \(c\ne0\).

Số đối của \(\frac ab\) là \(-\frac ab=\frac{-a}{b}=\frac a{-b}\). Hai số đối có tổng bằng 0; trừ một phân số là cộng với số đối của nó. Khi cộng hoặc trừ hai phân số khác mẫu, quy đồng trước. Ví dụ: \(\frac12+\frac13=\frac36+\frac26=\frac56\), không phải \(\frac25\). Khi nhân, có thể rút gọn trước để tính nhanh: \(\frac{14}{15}\cdot\frac{25}{28}=\frac12\cdot\frac53=\frac56\).

Tính giao hoán, kết hợp của phép cộng và phép nhân, quy tắc dấu ngoặc và tính phân phối vẫn dùng được cho phân số. Chẳng hạn
\[
-\frac27+\frac58+\frac27-\frac18=\frac12,\qquad
\frac{-3}{5}\cdot\frac27+\frac{-3}{5}\cdot\frac57=-\frac35.
\]
Nhóm các số đối, cùng mẫu, hoặc đặt thừa số chung để giảm số bước tính.

Hai phân số có tích bằng 1 là nghịch đảo của nhau. Với \(a,b\ne0\), nghịch đảo của \(\frac ab\) là \(\frac ba\); số 0 không có nghịch đảo. Ví dụ nghịch đảo của \(-\frac35\) là \(-\frac53\). Khi chia chỉ đảo số chia: \(\frac{-2}{3}:\frac49=\frac{-2}{3}\cdot\frac94=-\frac32\). Kiểm lại bằng phép nhân thương với số chia. Tìm số chưa biết bằng phép toán ngược, chẳng hạn \(x\cdot\frac35=\frac9{10}\) thì \(x=\frac9{10}:\frac35=\frac32\).

Hai bài toán về phân số cần phân biệt: muốn tìm \(\frac mn\) của số \(b\), tính \(b\cdot\frac mn\); muốn tìm số ban đầu khi \(\frac mn\) của nó bằng \(a\), tính \(a:\frac mn\) (phân số khác 0). Trong hai bài toán ở lớp 6, \(m,n\) là số tự nhiên, \(n>0\); bài tìm số ban đầu còn cần \(m>0\).

**Ví dụ.** \(\frac35\) của 40 bằng 24. Nếu \(\frac34\) số cây theo kế hoạch bằng 18 cây thì số cây theo kế hoạch bằng \(18:\frac34=24\) cây.

**Ví dụ – Xác định toàn thể.** Một bình có 80 lít nước. Nếu dùng \(\frac14\) lượng ban đầu rồi dùng \(\frac25\) lượng còn lại, lần đầu dùng 20 lít, lần sau dùng \(60\cdot\frac25=24\) lít, còn 36 lít. Không cộng trực tiếp \(\frac14+\frac25\) vì hai phân số tính trên hai lượng khác nhau. Nếu chỉ biết cuối cùng còn 36 lít, phần còn lại so với ban đầu là \(\frac34\cdot\frac35=\frac9{20}\), nên ban đầu có \(36:\frac9{20}=80\) lít.

**Ví dụ – Nhiều đại lượng liên hệ.** Một công thức cần lượng bột bằng \(\frac32\) lượng sữa và lượng đường bằng \(\frac15\) lượng sữa (đều tính theo khối lượng). Nếu dùng 450 g bột thì sữa là \(450:\frac32=300\) g; đường là \(300\cdot\frac15=60\) g. Cần tìm đúng đại lượng gốc trước khi tính tiếp.

**Ví dụ – Tìm phần chưa biết.** Hai hộp có cùng loại gạo. Hộp A nặng 1 kg gạo; hộp B chứa \(\frac35\) lượng gạo đó. Lấy toàn thể A là 1, phần chênh lệch là \(1-\frac35=\frac25\), tương ứng 400 g. Với bài cân thăng bằng, nếu chênh lệch giữa một vật và \(\frac35\) vật là 400 g thì khối lượng vật là \(400:\frac25=1000\) g.

<div data-thcs-cd-application="NUM02MICRO_049">Vận dụng chưa tải.</div>

### 4.3. Số thập phân và phần trăm

<span id="311-phan-tram"></span>
<span id="dang-7-phan-tram"></span>
<span id="loi-7-nham-phan-tram-voi-iem-phan-tram"></span>

Phân số thập phân có tử nguyên và mẫu là \(10,100,1000,\ldots\). Viết phân số thập phân thành số thập phân bằng cách đặt dấu phẩy để có đúng số chữ số sau dấu phẩy tương ứng với mẫu; ngược lại, bỏ dấu phẩy rồi dùng mẫu tương ứng. Ví dụ \(0{,}25=\frac{25}{100}=\frac14\), \(\frac{-7}{1000}=-0{,}007\).

Trong số \(-12{,}305\), bên trái dấu phẩy là phần số nguyên viết \(-12\), bên phải là phần thập phân gồm 3 phần mười, 0 phần trăm, 5 phần nghìn. Số đối là \(12{,}305\). Thêm chữ số 0 ở tận cùng phần thập phân không đổi giá trị: \(2{,}7=2{,}70\).

Khi so sánh hai số thập phân dương, so sánh phần nguyên rồi lần lượt từng hàng thập phân. Số âm nhỏ hơn 0 và mọi số dương. Với hai số âm, số có độ lớn lớn hơn lại nhỏ hơn: \(-2{,}7<-2{,}09\) vì \(2{,}70>2{,}09\).

Khi cộng hoặc trừ số thập phân, đặt dấu phẩy thẳng cột. Khi nhân, tính như số tự nhiên rồi đặt dấu phẩy theo tổng số chữ số ở phần thập phân. Khi chia cho số thập phân khác 0, dịch dấu phẩy của cả số bị chia và số chia cùng số chữ số để số chia trở thành số nguyên; xử lí dấu âm theo quy tắc số nguyên.

Ví dụ: \(3{,}70-1{,}85=1{,}85\); \(1{,}2\cdot0{,}5=0{,}6\); \(4{,}2:0{,}6=42:6=7\). Với số âm, chẳng hạn \((-4{,}8)+2{,}35=-2{,}45\), \((-0{,}24):(-0{,}06)=4\). Nhân với \(0{,}1;0{,}01;0{,}001\) dịch dấu phẩy sang trái tương ứng 1, 2, 3 hàng; chia cho các số đó dịch sang phải. Ví dụ \((-3{,}25):0{,}01=-325\).

Tính giao hoán, kết hợp, phân phối và quy tắc dấu ngoặc cũng áp dụng cho số thập phân. Ví dụ \(2{,}4\cdot1{,}7+2{,}4\cdot0{,}3=2{,}4\cdot2=4{,}8\). Khi thay số vào biểu thức, đặt số âm trong ngoặc, chẳng hạn với \(x=-1{,}5\), \(2x+0{,}4=2\cdot(-1{,}5)+0{,}4=-2{,}6\).

> **CÔNG THỨC — Tính phần trăm**
>
> \(p\%=\frac p{100}\). Tìm \(p\%\) của \(A\): \(A\cdot\frac p{100}\).
>
> Tăng \(p\%\): \(A_{\text{mới}}=A(1+\frac p{100})\); giảm \(p\%\): \(A_{\text{mới}}=A(1-\frac p{100})\).

Ví dụ: giá 800 000 đồng giảm 15% thì số tiền giảm là 120 000 đồng, giá mới là 680 000 đồng. Tăng 20% rồi giảm 20% không trở về giá ban đầu; kết quả bằng \(1{,}2\cdot0{,}8=0{,}96\) lần giá cũ. Từ 20% lên 25% là tăng 5 điểm phần trăm, hay tăng tương đối 25%.

<div data-thcs-cd-application="NUM02MICRO_015">Vận dụng chưa tải.</div>

## 5. Số hữu tỉ và số thực

### 5.1. Số hữu tỉ và các phép tính

<span id="310-so-huu-ti"></span>
<span id="dang-8-tim-so-chua-biet"></span>

> **ĐỊNH NGHĨA — Số hữu tỉ**
>
> Số hữu tỉ là số viết được dưới dạng \(\frac ab\), với \(a,b\in\mathbb Z\), \(b\ne0\). Tập hợp số hữu tỉ kí hiệu \(\mathbb Q\).

Mọi số tự nhiên, số nguyên, hỗn số và số thập phân hữu hạn đều là số hữu tỉ. Ta có \(\mathbb N\subset\mathbb Z\subset\mathbb Q\). Chẳng hạn \(2\frac15=\frac{11}{5}\), \(-1{,}25=-\frac54\); cả hai thuộc \(\mathbb Q\). Các phân số bằng nhau biểu diễn cùng một số hữu tỉ, không phải các số khác nhau.

**Biểu diễn và thứ tự trên trục số.** Đưa phân số về mẫu dương \(b\), chia đoạn từ 0 đến 1 thành \(b\) phần bằng nhau. Đi từ 0 sang phải \(a\) phần nếu \(a>0\), sang trái \(-a\) phần nếu \(a<0\); \(a=0\) ở gốc. Ví dụ biểu diễn \(-\frac34,\,0{,}5,\,1\frac14\) trên cùng trục: dùng đơn vị nhỏ \(\frac14\), các điểm lần lượt cách 0 ba vạch về trái, hai vạch và năm vạch về phải. Để đọc ngược tọa độ, xác định giá trị mỗi vạch từ hai mốc đã biết rồi đếm có dấu. Hai số đối khác 0 có điểm biểu diễn ở hai phía và cách đều 0. Với mọi \(a,b\in\mathbb Q\), đúng một trong ba quan hệ \(a<b,\,a=b,\,a>b\); dùng quy đồng hoặc số trung gian để so sánh. Chẳng hạn \(-\frac1{10\,000}<-\frac1{20\,000}\) vì số thứ nhất có độ lớn lớn hơn. Số thập phân hữu hạn và số thập phân vô hạn tuần hoàn cũng là số hữu tỉ; chẳng hạn \(0{,}25=\frac14\) và \(0{,}(3)=\frac13\).

**Chu kì thập phân.** Chia tử cho mẫu, tiếp tục chia phần dư. Nếu dư bằng 0 thì được số thập phân hữu hạn; nếu số dư khác 0 lặp lại thì các chữ số sau đó lặp lại. Nhóm chữ số lặp ngắn nhất gọi là chu kì, viết trong ngoặc: \(\frac{5}{11}=0{,}4545\ldots=0{,}(45)\); \(\frac16=0{,}1666\ldots=0{,}1(6)\). Ví dụ chữ số thập phân thứ 8 của \(2{,}1(35)\): bỏ chữ số 1 đầu tiên, còn 7 vị trí trong chu kì hai chữ số; vị trí 7 là chữ số đầu chu kì, tức 3. Việc nhận dạng tuần hoàn cần biết quy luật lặp vô hạn, không chỉ thấy một đoạn hữu hạn giống nhau.

**Mở rộng theo SGK.** Sau khi rút gọn về mẫu dương, phân số có biểu diễn thập phân hữu hạn khi mẫu chỉ có thừa số nguyên tố 2, 5 (kể cả mẫu 1); nếu còn thừa số nguyên tố khác thì biểu diễn vô hạn tuần hoàn. Ví dụ \(\frac{6}{24}=\frac14=0{,}25\), còn \(\frac7{12}\) có mẫu tối giản chứa 3 nên vô hạn tuần hoàn. Có thể viết \(\frac19=0{,}(1)\), \(\frac1{99}=0{,}(01)\), \(\frac1{999}=0{,}(001)\).

Các phép tính hữu tỉ dùng quy tắc phân số và quy tắc dấu ở mục 3–4; nếu cả hai số là thập phân hữu hạn, có thể tính trực tiếp. Chẳng hạn, \(-\frac34+\frac56=\frac{-9+10}{12}=\frac1{12}\), \((-\frac23):\frac49=-\frac32\). Khi gặp nhiều cách viết, chọn dạng thuận tiện trước khi tính: \(1{,}25\cdot\frac37+1\frac34\cdot\frac37=(1{,}25+1{,}75)\cdot\frac37=\frac97\). Với ngoặc lồng, tính từ trong ra ngoài hoặc bỏ ngoặc đúng dấu: \(\frac56-[\frac13-(\frac12-\frac16)]=\frac56\).

**Lũy thừa của số hữu tỉ.** Các quy tắc mục 1.2 áp dụng cho cơ số hữu tỉ khi biểu thức xác định. Nếu cơ số âm, mũ chẵn cho kết quả dương, mũ lẻ cho kết quả âm; \(0^n=0\) với \(n>0\), không dùng \(0^0\). Với \(y\ne0\), \((x/y)^n=x^n/y^n\) (nếu \(n=0\) còn cần \(x\ne0\)). Ví dụ:

- \((-\frac23)^3=-\frac8{27}\).
- \((\frac35)^4\cdot5^4=3^4=81\); \((-18)^2:6^2=(-3)^2=9\).
- \(9^3\cdot3^2=(3^2)^3\cdot3^2=3^8\).
- \((-\frac12)^5:(-\frac12)^2=(-\frac12)^3=-\frac18\).

Nếu đã biết \((-2)^7=-128\), suy \((-2)^8=(-128)(-2)=256\), không cần tính lại từ đầu. Muốn tính tổng có thừa số lũy thừa chung, đặt nhân tử chung: \(\frac{3^5+3^7}{1+3^2}=3^5=243\). Với dãy mà mỗi lũy thừa là tích hai lũy thừa trước đó, cộng hai số mũ tương ứng: bắt đầu \(2^0,2^1\) thì các số mũ tiếp theo là 1, 2, 3, 5.

**Viết và so sánh số lớn.** \(4\,200\,000=4{,}2\cdot10^6\). Khi so sánh các số dương dạng \(a\cdot10^n\) với \(1\le a<10\), trước hết so số mũ, nếu bằng thì so hệ số. Chẳng hạn \(8{,}1\cdot10^5<2{,}4\cdot10^6\). Tỉ số hai độ dài cùng đơn vị \(6\cdot10^8:1{,}5\cdot10^8=4\). Số mũ âm là kiến thức mở rộng, không cần dùng để giải ví dụ này.

Đẳng thức \(a=b\) có vế trái \(a\), vế phải \(b\); nếu \(a=b\) thì \(b=a\) và \(a+c=b+c\). Trong một đẳng thức, khi chuyển một số hạng từ vế này sang vế kia, ta đổi dấu số hạng đó. Quy tắc này là hệ quả của việc cộng cùng một số vào hai vế. Chỉ chuyển số hạng, không tự đổi dấu thừa số. Với \(2x+\frac14=\frac34\), chuyển \(\frac14\) được \(2x=\frac12\); chia cả hai vế cho 2 được \(x=\frac14\).

**Ví dụ.** \(x+\frac35=\frac7{10}\) nên \(x=\frac7{10}-\frac35=\frac1{10}\). Thay lại cho \(\frac1{10}+\frac6{10}=\frac7{10}\). Nếu ẩn có dấu trừ, chẳng hạn \(\frac58-x=-\frac38\), chuyển \(-x\) và \(-\frac38\) để có \(x=\frac58+\frac38=1\). Kiểm lại \(\frac58-1=-\frac38\).

**Ví dụ – Chọn thứ tự hoặc đặt ngoặc.** Tính phân số có cả tử và mẫu là biểu thức: \(\frac{1+\frac12}{1-\frac14}=\frac32:\frac34=2\), mẫu khác 0. Nếu đề yêu cầu thêm một cặp ngoặc để \(2-5+1+4\) bằng 0, xét dấu của các số hạng: \(2-(5+1)+4=0\); dấu trừ trước ngoặc làm đổi dấu số 1. Với biểu thức chưa có giá trị yêu cầu, luôn tính lại sau đặt ngoặc.

<div data-thcs-cd-application="NUM02MICRO_055">Vận dụng chưa tải.</div>

### 5.2. Số vô tỉ, số thực và căn bậc hai số học

<span id="so-vo-ti-va-so-thuc"></span>
<span id="312-can-bac-hai-muc-nen-tang"></span>
<span id="loi-8-viet-25-5"></span>

Số vô tỉ không viết được dưới dạng phân số với tử và mẫu nguyên, mẫu khác 0; biểu diễn thập phân của nó là vô hạn không tuần hoàn. Ví dụ: \(\sqrt2,\sqrt3,\pi\). Tập số thực \(\mathbb R\) gồm tất cả số hữu tỉ và số vô tỉ; \(\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R\). Mỗi số thực tương ứng với đúng một điểm trên trục số, và mỗi điểm trên trục số biểu diễn một số thực. Tập hợp số vô tỉ kí hiệu \(\mathbb I\), không có phần tử chung với \(\mathbb Q\).

Một số thập phân vô hạn không tuần hoàn như \(0{,}1010010001\ldots\) (số chữ số 0 giữa các chữ số 1 tăng dần) là số vô tỉ. Mọi số thực đều có số đối; các quy tắc phép tính, tính chất và thứ tự của số hữu tỉ áp dụng tương tự cho số thực. Ví dụ \(-1{,}(8)>-1{,}89\) vì \(1{,}888\ldots<1{,}89\). Trên trục số, \(-\sqrt2<-1<0<\sqrt2<2\). Để biểu diễn \(\sqrt2\), dựng hình vuông cạnh 1 có một đỉnh ở O, một cạnh theo chiều dương; đường chéo từ O dài \(\sqrt2\). Dùng compa tâm O, bán kính đường chéo, đánh dấu giao với tia dương; điểm đối xứng qua O biểu diễn \(-\sqrt2\).

> **ĐỊNH NGHĨA — Căn bậc hai số học**
>
> Với \(a\ge0\), căn bậc hai số học của \(a\) là số không âm có bình phương bằng \(a\), kí hiệu \(\sqrt a\).

Ví dụ: \(\sqrt{25}=5\), \(\sqrt{49}=7\), \(\sqrt{0}=0\). Không viết \(\sqrt{25}=\pm5\); phương trình \(x^2=25\) mới có hai nghiệm \(x=\pm5\). Không phải mọi số chứa dấu căn đều vô tỉ. Căn bậc hai số học của một số tự nhiên không chính phương là số vô tỉ. Với \(a\ge0\), \((\sqrt a)^2=a\); với \(b\ge0\), \(\sqrt{b^2}=b\). Trong tập số thực, không lấy căn bậc hai của số âm.

**Tính chính xác hoặc gần đúng.** Phân tích \(3600=2^4\cdot3^2\cdot5^2=(2^2\cdot3\cdot5)^2\), nên \(\sqrt{3600}=60\). Với số không chính phương, dùng phím căn bậc hai trên máy tính rồi làm tròn theo yêu cầu: \(\sqrt{37}\approx6{,}08\) với độ chính xác 0,005. Màn hình chỉ có hữu hạn chữ số; không dùng dấu bằng cho kết quả đã làm tròn.

**So sánh và vận dụng.** Nếu \(0\le a<b\) thì \(\sqrt a<\sqrt b\). Ví dụ \(3{,}2^2=10{,}24>10\) nên \(\sqrt{10}<3{,}2\); \(-\sqrt{10}>-3{,}2\). Sân vuông diện tích 225 m² có cạnh \(\sqrt{225}=15\) m, chu vi 60 m. Nếu biết bình phương độ dài đường chéo hình chữ nhật cạnh 4 dm và 7 dm bằng \(4^2+7^2=65\), đường chéo dài \(\sqrt{65}\approx8{,}1\) dm đến hàng phần mười.

**Giá trị tuyệt đối của số thực.** Quy tắc mục 3.1 dùng cho mọi số thực: \(|-\sqrt7|=\sqrt7\), \(|-2{,}(3)|=2{,}(3)\), \(|0|=0\). Với hai số âm, số có giá trị tuyệt đối lớn hơn nhỏ hơn. Nếu \(|x|=2{,}5\), hai số thực phù hợp là \(2{,}5\) và \(-2{,}5\). Nếu \(|x|=0\), chỉ có \(x=0\). Đề yêu cầu liệt kê các số nguyên \(|x|<3\) thì có \(-2,-1,0,1,2\); không lấy hai đầu \(\pm3\).

<div data-thcs-cd-application="NUM02MICRO_057">Vận dụng chưa tải.</div>

### 5.3. Làm tròn và kiểm tra kết quả

<span id="lam-tron-va-gia-tri-gan-ung"></span>
<span id="dang-10-uoc-luong-va-kiem-tra-ket-qua"></span>

Khi làm tròn đến một hàng đã cho, xét chữ số ngay bên phải hàng đó. Với số không âm, nếu chữ số ấy nhỏ hơn 5 thì giữ nguyên; nếu từ 5 trở lên thì tăng chữ số hàng làm tròn thêm 1 (thực hiện nhớ sang hàng trước khi cần). Với số âm, làm tròn giá trị tuyệt đối rồi đặt lại dấu âm. Bỏ các chữ số sau hàng làm tròn ở phần thập phân, thay bằng 0 ở phần nguyên. Ví dụ \(12\,648\approx12\,600\) đến hàng trăm, \(-6{,}85\approx-6{,}9\) đến hàng phần mười. Giữ số 0 cuối nếu cần thể hiện độ chính xác: \(24{,}037\approx24{,}0\) đến hàng phần mười. Luôn làm tròn từ số ban đầu, không làm tròn nhiều lần: \(4{,}549\approx4{,}5\) đến hàng phần mười.

**Làm tròn với độ chính xác cho trước (lớp 7).** Nếu làm tròn đến hàng có đơn vị \(u\), chênh lệch giữa kết quả và số ban đầu không vượt quá \(u/2\).

| Hàng làm tròn | Độ chính xác |
| --- | ---: |
| Trăm | 50 |
| Chục | 5 |
| Đơn vị | 0,5 |
| Phần mười | 0,05 |
| Phần trăm | 0,005 |
| Phần nghìn | 0,0005 |

Ví dụ làm tròn \(8\,764{,}32\) với độ chính xác 50, chọn hàng trăm, được \(8\,800\); với độ chính xác 0,05, chọn hàng phần mười, được \(8\,764{,}3\). Với \(-2{,}1(6)\), độ chính xác 0,005 cho kết quả \(-2{,}17\). Khi so sánh phép đo với kết quả tính gần đúng, cần thống nhất độ chính xác và đơn vị. Chẳng hạn dây 10 m chia 3 đoạn bằng nhau, mỗi đoạn \(3{,}(3)\) m, làm tròn đến cm được 3,33 m; nhân 3 được 9,99 m, chênh 0,01 m do làm tròn.

Ví dụ: \(3{,}146\approx3{,}15\) khi làm tròn đến hàng phần trăm; \(7{,}84\approx7{,}8\) khi làm tròn đến hàng phần mười. Ước lượng \(49{,}8\cdot2{,}01\approx50\cdot2=100\) giúp phát hiện kết quả vô lí. Không nên làm tròn quá sớm trong bài nhiều bước.

Khi ước lượng để quyết định có đủ tiền hoặc có vượt giới hạn không, cần chọn cận phù hợp. Ví dụ có 100 000 đồng, mua 6 món giá 15 600 đồng/món: mỗi món dưới 16 000 đồng nên tổng dưới 96 000 đồng, chắc chắn đủ. Ngược lại xe và hàng nặng 12,48 tấn, giới hạn cầu là 12 tấn: tuy làm tròn đến hàng đơn vị được 12, vẫn không được kết luận xe đủ điều kiện; số chính xác vượt 0,48 tấn, tức 480 kg.

<div data-thcs-cd-application="NUM02MICRO_023">Vận dụng chưa tải.</div>

**Ôn lại:**

<span id="8-luyen-tap-tiep-theo"></span>
<span id="9-tu-kiem-tra-muc-o-san-sang"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>
<span id="tiep-tuc-hoc"></span>

 [Luyện tập](bai-tap.md) · [Tự kiểm tra mức độ sẵn sàng](tu-kiem-tra.md). Bài tự kiểm tra hiện có chỉ đo nền số học lớp 6; không phải đánh giá toàn bộ nội dung xuyên lớp. Có thể học tiếp [CĐ03](../03-ti-le-ti-le-thuc/index.md), [CĐ04](../04-bieu-thuc-dai-so/index.md) hoặc [CĐ11](../11-can-thuc/index.md) theo nhu cầu.

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

Chọn tên dạng để xem cách giải và ví dụ trong mảng kiến thức tương ứng.

| Dạng bài | Cách nhận dạng và giải |
|---|---|
| [Dạng 1 – Thực hiện phép tính](#dang-1-thuc-hien-phep-tinh) | Xử lý ngoặc, lũy thừa, nhân/chia, cộng/trừ; kiểm dấu và ước lượng. |
| [Dạng 2 – Tính nhanh, tính hợp lí](#dang-2-tinh-nhanh-tinh-hop-li) | Nhóm thừa số hoặc số hạng nhờ giao hoán, kết hợp, phân phối. |
| [Dạng 3 – Bài toán chia hết](#dang-3-bai-toan-chia-het) | Dùng dấu hiệu chia hết, quan hệ ước–bội; tìm chữ số, số dư hoặc chứng minh chia hết. |
| [Dạng 4 – ƯCLN, BCNN và bài toán thực tế](#dang-4-ucln-bcnn-va-bai-toan-thuc-te) | Tìm số nhóm giống nhau lớn nhất bằng ƯCLN; tìm thời điểm cùng lặp bằng BCNN. |
| [Dạng 5 – Rút gọn và so sánh phân số](#dang-5-rut-gon-va-so-sanh-phan-so) | Rút gọn, quy đồng mẫu dương rồi so sánh. |
| [Dạng 6 – Biểu thức phân số nhiều bước](#dang-6-bieu-thuc-phan-so-nhieu-buoc) | Chọn đúng thứ tự phép tính, rút gọn trước khi nhân. |
| [Dạng 7 – Phần trăm](#dang-7-phan-tram) | Phân biệt phần trăm của số gốc và giá trị sau tăng/giảm. |
| [Dạng 8 – Tìm số chưa biết](#dang-8-tim-so-chua-biet) | Dùng phép toán ngược hoặc biến đổi đẳng thức, thay lại nghiệm. |
| [Dạng 9 – Giá trị tuyệt đối](#dang-9-gia-tri-tuyet-oi) | Dùng khoảng cách đến 0; tìm số từ giá trị tuyệt đối ở lớp 7, không tính vào Core lớp 6. |
| [Dạng 10 – Ước lượng và kiểm tra kết quả](#dang-10-uoc-luong-va-kiem-tra-ket-qua) | Làm tròn để ước lượng độ lớn và phát hiện kết quả vô lí. |

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Chuyên đề số học thường không đứng riêng thành một câu lớn nhưng xuất hiện xuyên suốt trong mọi phần tính toán.

### Trọng tâm 1 – Tính chính xác biểu thức ⭐⭐⭐⭐⭐ { #trong-tam-1-tinh-chinh-xac-bieu-thuc }

Sai số học có thể làm sai toàn bộ bài đại số hoặc hình học sau đó.

### Trọng tâm 2 – Phân số, tỉ số, phần trăm ⭐⭐⭐⭐ { #trong-tam-2-phan-so-ti-so-phan-tram }

Thường xuất hiện trong bài toán thực tế, thống kê và mô hình hóa.

### Trọng tâm 3 – Giá trị tuyệt đối và căn bậc hai ⭐⭐⭐⭐ { #trong-tam-3-gia-tri-tuyet-oi-va-can-bac-hai }

Là nền cho số thực ở lớp 7 và căn thức ở lớp 9.

### Trọng tâm 4 – Chia hết, số nguyên ⭐⭐⭐ { #trong-tam-4-chia-het-so-nguyen }

Có thể xuất hiện trong các bài số học nâng cao hoặc bài chứng minh.
