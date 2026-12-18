# Chuyên đề 09 – Hệ phương trình bậc nhất hai ẩn { #chuyen-e-09-he-phuong-trinh-bac-nhat-hai-an }

<span id="1-ban-o-kien-thuc"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="7-loi-sai-thuong-gap"></span>

Một cửa hàng biết tổng số món hàng và tổng số tiền nhưng chưa biết số lượng từng loại. Một phương trình thường chưa đủ để tìm hai đại lượng chưa biết. Hệ hai phương trình kết hợp hai quan hệ để tìm cặp số thỏa mãn đồng thời cả hai.

## 1. Phương trình hai ẩn và tập nghiệm

### 1.1. Phương trình bậc nhất hai ẩn

<span id="31-phuong-trinh-bac-nhat-hai-an"></span>

> **ĐỊNH NGHĨA — Phương trình bậc nhất hai ẩn**
>
> Phương trình có dạng \(ax+by=c\), với \(a,b,c\) là các số đã biết, \(a,b\) không đồng thời bằng 0. Cặp \((x_0;y_0)\) là nghiệm nếu \(ax_0+by_0=c\).

Ví dụ \(2x+y=5\) có nghiệm \((2;1)\) vì \(2\cdot2+1=5\). Cặp \((1;3)\) cũng là nghiệm. Thứ tự hai số trong cặp nghiệm có ý nghĩa: số thứ nhất ứng với \(x\), số thứ hai ứng với \(y\).

<div data-thcs-cd-application="SYS09MICRO_001">Vận dụng chưa tải.</div>

### 1.2. Nghiệm tổng quát và đường thẳng

> **TÍNH CHẤT — Nghiệm của một phương trình hai ẩn**
>
> Một phương trình bậc nhất hai ẩn có vô số nghiệm thực. Tập hợp các điểm biểu diễn nghiệm là một đường thẳng.

Nếu \(b\ne0\), viết \(y=\frac{c-ax}{b}\). Nghiệm tổng quát là \((t;\frac{c-at}{b})\) với \(t\) thực tùy ý. Nếu \(b=0\), thì \(a\ne0\), nghiệm là \((\frac ca;t)\). Nếu \(a=0\), nghiệm là \((t;\frac cb)\).

Chẳng hạn \(2x+y=5\) có nghiệm \((t;5-2t)\). Chọn \(t=0,2\) được hai điểm \((0;5),(2;1)\); nối hai điểm để vẽ đường thẳng. Phương trình \(x=3\) biểu diễn đường thẳng đứng, \(y=2\) biểu diễn đường ngang. Nếu đường thẳng đi qua gốc tọa độ, phải chọn thêm một điểm khác gốc.

**Điền bảng nghiệm theo hai chiều.** Với \(2x-3y=6\), khi x=0 thì y=-2; khi y=2 thì x=6. Khi biết y, có thể biểu diễn \(x=(6+3y)/2\). Hai điểm (0;-2), (6;2) dùng được để vẽ đường thẳng. Phương trình \(0x+4y=8\) biểu diễn đường ngang y=2; \(3x+0y=9\) biểu diễn đường đứng x=3. Hệ thức \(0x+0y=0\) không phải phương trình bậc nhất hai ẩn dù mọi cặp số đều thỏa.

## 2. Hệ phương trình và ý nghĩa hình học

### 2.1. Nghiệm chung

<span id="32-he-hai-phuong-trinh-bac-nhat-hai-an"></span>
<span id="loi-1-chi-kiem-tra-mot-phuong-trinh"></span>
<span id="loi-5-quen-ket-luan-cap-nghiem"></span>

> **ĐỊNH NGHĨA — Hệ hai phương trình bậc nhất hai ẩn**
>
> Hệ gồm hai phương trình bậc nhất hai ẩn. Nghiệm của hệ là cặp số thỏa mãn đồng thời cả hai phương trình.

Xét hệ \(\begin{cases}x+y=5\\x-y=1\end{cases}\). Cặp \((3;2)\) là nghiệm vì \(3+2=5\) và \(3-2=1\). Cặp \((4;1)\) chỉ thỏa phương trình đầu nên không phải nghiệm của hệ.

<div data-thcs-cd-application="SYS09MICRO_002">Vận dụng chưa tải.</div>

### 2.2. Số nghiệm nhìn từ đồ thị

<span id="33-y-nghia-hinh-hoc"></span>
<span id="truc-quan-so-nghiem-cua-he"></span>
<span id="vi-du-sau-nhin-nghiem-he-tren-o-thi-roi-kiem-tra-lai-bang-ai-so"></span>
<span id="35-so-nghiem-cua-he"></span>
<span id="mot-nghiem"></span>
<span id="vo-nghiem"></span>
<span id="vo-so-nghiem"></span>

Số nghiệm của hệ bằng số giao điểm chung.

<div class="grid" aria-label="Ba trường hợp hình học của hệ phương trình" data-slm-graph-panels="09-04-y-nghia-hinh-hoc-he">
<div><svg xmlns="http://www.w3.org/2000/svg" width="360" height="236" viewBox="0 42 360 236" overflow="hidden" role="img" aria-label="Cắt nhau → 1 nghiệm"><image href="../../assets/infographics/09/09-04-y-nghia-hinh-hoc-he.svg" x="0" y="0" width="360" height="807"/></svg></div>
<div><svg xmlns="http://www.w3.org/2000/svg" width="360" height="236" viewBox="0 278 360 236" overflow="hidden" role="img" aria-label="Song song → vô nghiệm"><image href="../../assets/infographics/09/09-04-y-nghia-hinh-hoc-he.svg" x="0" y="0" width="360" height="807"/></svg></div>
<div><svg xmlns="http://www.w3.org/2000/svg" width="360" height="241" viewBox="0 514 360 241" overflow="hidden" role="img" aria-label="Trùng nhau → vô số nghiệm"><image href="../../assets/infographics/09/09-04-y-nghia-hinh-hoc-he.svg" x="0" y="0" width="360" height="807"/></svg></div>
</div>

Nghiệm (x; y) của hệ là tọa độ điểm nằm trên cả hai đường thẳng.

Mỗi phương trình biểu diễn một đường thẳng. Nghiệm chung ứng với điểm chung của hai đường thẳng: cắt nhau tại một điểm thì có một nghiệm; song song phân biệt thì vô nghiệm; trùng nhau thì vô số nghiệm.

Xét hệ \(\begin{cases}x+y=4\\x-y=0\end{cases}\). Viết lại \(y=4-x\) và \(y=x\).

| Đường thẳng | Điểm thứ nhất | Điểm thứ hai |
| --- | --- | --- |
| \(y=4-x\) | \((0;4)\) | \((4;0)\) |
| \(y=x\) | \((0;0)\) | \((3;3)\) |

Vẽ trên cùng hệ trục, hai đường cắt tại \((2;2)\). Kiểm \(2+2=4,\ 2-2=0\). Đó là cùng một nghiệm nhìn theo hai cách, không phải hai loại nghiệm khác nhau.

<div data-thcs-cd-application="SYS09MICRO_003">Vận dụng chưa tải.</div>

### 2.3. Nhận biết hệ vô nghiệm hoặc vô số nghiệm

Với hệ \(\begin{cases}x+y=2\\2x+2y=5\end{cases}\), lấy phương trình thứ hai trừ hai lần phương trình thứ nhất được \(0=1\), nên vô nghiệm.

Nếu vế phải của phương trình thứ hai là 4 thì phép trừ cho \(0=0\). Hai phương trình tương đương; mọi nghiệm của \(x+y=2\) đều là nghiệm của hệ, viết \((t;2-t)\) với \(t\) thực tùy ý.

<div data-thcs-cd-application="SYS09MICRO_016">Vận dụng chưa tải.</div>

### 2.4. Kiểm tra số nghiệm theo hệ số (mở rộng)

<span id="mo-rong-kiem-tra-nhanh-so-nghiem-ma-khong-can-chia-he-so"></span>

Với hai phương trình \(a_1x+b_1y=c_1,\ a_2x+b_2y=c_2\), trong đó mỗi phương trình thực sự là bậc nhất hai ẩn, đặt \(D=a_1b_2-a_2b_1\).

- \(D\ne0\): một nghiệm.
- \(D=0\) và cả \(a_1c_2-a_2c_1=0,\ b_1c_2-b_2c_1=0\): vô số nghiệm.
- \(D=0\) nhưng ít nhất một trong hai biểu thức sau khác 0: vô nghiệm.

Cách này tránh chia cho hệ số có thể bằng 0. Với tham số, phải xét riêng các giá trị làm một phương trình không còn bậc nhất; không áp dụng máy móc các kết luận hình học. Đây là phần kiểm tra mở rộng, không thay phương pháp thế hoặc cộng đại số.

## 3. Phương pháp thế và cộng đại số

### 3.1. Phép biến đổi tương đương

<span id="33a-cac-phep-bien-oi-tuong-uong-cua-he"></span>
<span id="34-hai-phuong-phap-giai-co-ban"></span>
<span id="loi-3-nhan-mot-phuong-trinh-nhung-khong-nhan-toan-bo-hai-ve"></span>

> **QUY TẮC — Biến đổi tương đương của hệ**
>
> Đổi thứ tự hai phương trình; nhân cả hai vế của một phương trình với số khác 0; hoặc thay một phương trình bằng chính nó cộng một bội của phương trình còn lại, đồng thời giữ phương trình còn lại. Các thao tác đó giữ nguyên tập nghiệm của hệ.

Không được bỏ cả hai phương trình để chỉ giữ một phương trình tổng. Nếu hệ có ngoặc, bỏ ngoặc và thu gọn; nếu có hệ số phân số, nhân hai vế của từng phương trình với mẫu chung là số khác 0. Ví dụ \(\frac x2+\frac y3=2\) tương đương \(3x+2y=12\). Nếu mẫu chứa biến, cần điều kiện và không mặc nhiên coi là hệ bậc nhất.

<div data-thcs-cd-application="SYS09MICRO_009">Vận dụng chưa tải.</div>

### 3.2. Phương pháp thế

<span id="phuong-phap-the"></span>
<span id="loi-2-sai-dau-khi-the"></span>

> **QUY TẮC — Giải hệ bằng thế**
>
> Biểu diễn một ẩn theo ẩn kia từ một phương trình, thế vào phương trình còn lại, giải phương trình một ẩn rồi tìm ẩn kia. Kiểm tra và kết luận nghiệm của hệ.

Xét \(\begin{cases}x+y=5\\2x-y=4\end{cases}\). Từ phương trình đầu, \(y=5-x\). Thế vào phương trình sau được \(2x-(5-x)=4\), tức \(3x=9\), \(x=3\). Thế lại được \(y=2\). Kiểm \(3+2=5,\ 6-2=4\), kết luận \((x;y)=(3;2)\).

Nên chọn ẩn có hệ số 1 hoặc \(-1\) nếu thuận tiện. Giữ ngoặc khi thế một biểu thức sau dấu trừ.

<div data-thcs-cd-application="SYS09MICRO_006">Vận dụng chưa tải.</div>

### 3.3. Phương pháp cộng đại số

<span id="phuong-phap-cong-ai-so"></span>
<span id="loi-4-cong-ai-so-nhung-khu-sai-an"></span>

> **QUY TẮC — Giải hệ bằng cộng đại số**
>
> Nếu cần, nhân hai vế của các phương trình với các số khác 0 để hệ số của cùng một ẩn đối nhau hoặc bằng nhau. Cộng hoặc trừ từng vế để khử ẩn, giải phương trình một ẩn và tìm ẩn còn lại.

Giải lại hệ \(\begin{cases}x+y=5\\2x-y=4\end{cases}\) bằng cộng đại số. Cộng hai phương trình được \(3x=9\), tức \(x=3\); thế vào phương trình đầu được \(y=2\). Nghiệm vẫn là \((3;2)\).

Khi hệ số chưa đối nhau, chẳng hạn \(\begin{cases}2x+y=5\\3x+2y=8\end{cases}\), lấy phương trình thứ hai trừ hai lần phương trình đầu được \(-x=-2\), nên \(x=2,y=1\). Kiểm \(4+1=5,\ 6+2=8\).

<div data-thcs-cd-application="SYS09MICRO_008">Vận dụng chưa tải.</div>

### 3.4. Chọn phương pháp và kiểm nghiệm

<span id="chon-phuong-phap-nhanh"></span>
<span id="34a-cung-mot-he-so-sanh-phuong-phap-the-va-cong-ai-so"></span>
<span id="loi-7-khong-kiem-tra-lai"></span>

<div class="grid" aria-label="So sánh phương pháp thế và cộng đại số">
<div class="card">
<p><strong>Phương pháp thế</strong></p>
<ol>
<li>Rút một ẩn từ một phương trình.</li>
<li>Thế vào phương trình còn lại.</li>
<li>Giải phương trình một ẩn.</li>
<li>Tìm ẩn còn lại.</li>
<li>Kết luận và kiểm tra nghiệm.</li>
</ol>
<p><strong>Nên dùng khi:</strong></p>
<ul>
<li>Có hệ số 1 hoặc -1.</li>
<li>Rút ẩn nhanh, ít tạo phân số.</li>
</ul>
</div>
<div class="card">
<p><strong>Phương pháp cộng đại số</strong></p>
<ol>
<li>Chọn ẩn cần khử.</li>
<li>Tạo hệ số đối nhau nếu cần.</li>
<li>Cộng hoặc trừ hai phương trình.</li>
<li>Giải ẩn còn lại.</li>
<li>Thế ngược để tìm ẩn thứ hai.</li>
</ol>
<p><strong>Nên dùng khi:</strong></p>
<ul>
<li>Hệ số đã đối nhau / bằng nhau.</li>
<li>Chỉ cần nhân với số nhỏ để khử.</li>
</ul>
</div>
</div>

**Chọn phương pháp**

- Có hệ số 1 hoặc -1? → Ưu tiên thế.
- Hệ số một ẩn đối nhau / bằng nhau? → Ưu tiên cộng đại số.
- Cần nhân 2, 3,... để tạo hệ số đối? → Cộng đại số.
- Rút ẩn tạo phân số phức tạp? → Tránh thế nếu có cách gọn hơn.

Mục tiêu: đúng, rõ, gọn — không giải máy móc.

**Kiểm tra nghiệm**

Sau khi tìm được (x; y), thay ngược vào **cả hai phương trình**. Nếu chỉ kiểm tra một phương trình, chưa đủ để kết luận là nghiệm của hệ.

Mẹo: với bài dài, kiểm tra nhanh giúp phát hiện sai dấu hoặc sai phép tính. Nghiệm của hệ = cặp số thỏa mãn đồng thời hai phương trình.

Với hệ \(x+y=5,\ 2x-y=4\), cả hai phương pháp đều đúng, nhưng cộng trực tiếp ít bước hơn. Nếu một phương trình đã viết \(y=2x+1\), thế thường gọn hơn.

Nếu sau khi khử một ẩn được đẳng thức sai thì vô nghiệm; nếu được \(0=0\) thì dùng phương trình còn lại biểu diễn nghiệm tổng quát. Khi có một cặp nghiệm, thay vào cả hai phương trình ban đầu. Máy tính cầm tay nếu được phép có thể dùng để kiểm tra hệ đã lập, không thay việc lập hệ và hiểu phương pháp. Đọc đúng cả hai giá trị x, y và kiểm lại bằng đại số. Khi dùng máy tính có chế độ giải hệ tuyến tính hai ẩn, đưa từng phương trình về dạng \(ax+by=c\), chọn đúng số ẩn rồi nhập ba hệ số của từng hàng, kể cả hệ số 0. Chẳng hạn \(2x-y+3=0,\ x+2y-4=0\) có hai hàng (2;-1;-3), (1;2;4). Kết quả x=-2/5, y=11/5; thay lại cả hai phương trình. Nếu máy báo vô nghiệm hoặc vô số nghiệm, giải thích bằng phép biến đổi đại số; với vô số nghiệm, viết nghiệm tổng quát. Tên phím và trình đơn tùy mẫu máy.

**Ví dụ – Hệ có hệ số thập phân.** Giải \(0{,}3x+0{,}2y=1{,}8,\ 0{,}5x-0{,}4y=0{,}8\). Nhân mỗi phương trình với 10 được \(3x+2y=18,\ 5x-4y=8\). Nhân phương trình đầu với 2 rồi cộng phương trình sau: \(11x=44\), x=4; y=3. Kiểm 1,2+0,6=1,8 và 2−1,2=0,8.

<div data-thcs-cd-application="SYS09MICRO_010">Vận dụng chưa tải.</div>

## 4. Lập hệ từ bài toán

### 4.1. Chọn ẩn và lập quan hệ

<span id="loi-6-lap-he-nhung-quen-ieu-kien-cua-an"></span>

> **QUY TẮC — Giải bài toán bằng lập hệ**
>
> Chọn hai ẩn, đơn vị và điều kiện; lập hai phương trình từ hai quan hệ độc lập; giải hệ; kiểm tra với điều kiện và dữ kiện thực tế; kết luận đúng đại lượng đề hỏi.

Một câu lạc bộ mua 28 quyển sổ và bút chì, sổ giá 15 000 đồng, bút chì 5 000 đồng; tổng tiền 300 000 đồng. Gọi \(x,y\) là số sổ, bút chì, nguyên không âm.

| Đại lượng | Sổ | Bút chì | Tổng |
| --- | ---: | ---: | ---: |
| Số lượng | \(x\) | \(y\) | 28 |
| Đơn giá (đồng) | 15 000 | 5 000 | |
| Thành tiền (đồng) | \(15000x\) | \(5000y\) | 300 000 |

Từ hai quan hệ được \(x+y=28,\ 15000x+5000y=300000\). Chia phương trình tiền cho 5000, được \(3x+y=60\). Trừ phương trình số lượng, \(2x=32\), nên \(x=16,y=12\). Kiểm tổng 28 và \(16\cdot15000+12\cdot5000=300000\). Vậy mua 16 sổ và 12 bút chì. Không viết phương trình tiền bằng 28 vì hai vế khác đơn vị.

<div data-thcs-cd-application="SYS09MICRO_013">Vận dụng chưa tải.</div>

### 4.2. Mô hình số, chuyển động và năng suất

Số có hai chữ số \(10x+y\), với \(x\) nguyên từ 1 đến 9 và \(y\) nguyên từ 0 đến 9. Số đổi chỗ là \(10y+x\), nếu cũng có hai chữ số thì \(y\ne0\). **Ví dụ – Chèn chữ số và đổi thứ tự.** Gọi x,y là chữ số hàng chục, hàng đơn vị của số N, x,y nguyên từ 1 đến 9 (để số đảo cũng có hai chữ số). Chèn chữ số 4 vào giữa được \(100x+40+y\). Nếu số mới lớn hơn 2N đúng 519 và N lớn hơn số đảo 45 thì \(80x-y=479,\ 9(x-y)=45\). Thế y=x−5, được 79x=474, x=6,y=1, N=61. Kiểm 641−122=519, 61−16=45.

Với phép chia có dư, số bị chia bằng số chia nhân thương cộng dư, với \(0\le r<\) số chia.

**Ví dụ – Hai số và phép chia có dư.** Hai số tự nhiên có tổng 127; số lớn chia số bé được thương 3 dư 7. Gọi x là số bé, y là số lớn, x>7, y>x, cả hai nguyên. Hệ \(x+y=127,\ y=3x+7\) cho 4x=120, x=30, y=97. Kiểm 97=3·30+7 và 7<30.

Chuyển động đều: quãng đường bằng vận tốc nhân thời gian; đi về phía nhau và gặp nhau thì tổng quãng đường bằng khoảng cách ban đầu, đuổi kịp cùng chiều thì hiệu quãng đường bằng khoảng cách ban đầu. Tính đúng thời gian thực mỗi vật.

**Ví dụ – Lệch thời điểm xuất phát.** Hai xe đi về phía nhau từ hai nơi cách 160 km. Xe A chạy trước một giờ, xe B chạy sau; sau một giờ kể từ lúc B xuất phát, hai xe gặp nhau. A chạy nhanh hơn B 5 km/h. Gọi x,y>0 là vận tốc A,B (km/h). Hệ \(2x+y=160,\ x-y=5\) cho x=55, y=50. Kiểm 110+50=160.

**Ví dụ – Chuyển động tròn.** Hai vật cùng xuất phát từ một điểm trên đường tròn chu vi 120 m, chạy đều. Nếu đi ngược chiều thì lần gặp tiếp theo sau 6 giây, nếu cùng chiều thì sau 30 giây. Gọi x>y>0 là tốc độ (m/s). Khi ngược chiều tổng quãng đường bằng một vòng, khi cùng chiều hiệu quãng đường bằng một vòng. Hệ \(6(x+y)=120,\ 30(x-y)=120\) cho x=12, y=8. Kiểm tổng tốc độ 20, hiệu 4. Nếu chỉ cho đường kính, tính chu vi trước và giữ \(\pi\) đến bước cuối.

Năng suất: hai đội làm riêng với năng suất \(u,v\) sản phẩm/giờ. Cùng làm 3 giờ được 180 sản phẩm, đội thứ nhất làm 1 giờ và đội thứ hai làm 2 giờ được 100 sản phẩm. Ta có \(3u+3v=180,\ u+2v=100\); suy ra \(u=20,v=40\), thỏa cả hai dữ kiện. Nếu chọn thời gian làm riêng thay năng suất, mô hình có thể cần ẩn phụ. Chẳng hạn hai người cùng làm xong việc trong 10 giờ; nếu A làm 2 giờ và B làm 4 giờ thì hoàn thành 30% việc. Đặt u,v là phần công việc mỗi người làm trong một giờ, u,v>0. Hệ \(u+v=1/10,\ 2u+4v=3/10\) cho u=v=1/20, mỗi người làm riêng 20 giờ. Nếu đặt x,y là thời gian làm riêng, dùng u=1/x, v=1/y và đổi ngược sau khi giải.

**Ví dụ – Hai phương án gieo trồng.** Một vườn có x luống, mỗi luống y cây (x,y nguyên dương, x>2, y>2); tổng số cây là xy. Thay đổi thành (x+4) luống, mỗi luống ít hơn 2 cây, số cây tăng 12: \((x+4)(y-2)-xy=12\), rút gọn \(-2x+4y=20\). Nếu giảm 2 luống, tăng 3 cây mỗi luống và số cây tăng 24 thì \((x-2)(y+3)-xy=24\), được \(3x-2y=30\). Giải hệ cho x=20, y=15. Kiểm 24·13−300=12 và 18·18−300=24. Tích xy triệt tiêu, không cần giải hệ bậc hai.

**Ví dụ – Khối lượng và thể tích hỗn hợp.** Một hợp kim gồm hai chất có khối lượng riêng lần lượt 8 và 5 g/cm³; khối lượng tổng 104 g, thể tích 16 cm³, giả sử thể tích cộng được. Gọi x,y là thể tích từng chất (cm³, x,y>0). Hệ \(x+y=16,\ 8x+5y=104\) cho x=8, y=8. Khối lượng từng chất 64 g và 40 g. Nếu đặt ẩn là khối lượng thì dùng thể tích bằng khối lượng chia khối lượng riêng.

**Ví dụ – Tính hai sản lượng theo mức tăng.** Hai đội thu hoạch tổng 200 tấn năm trước; năm nay đội A tăng 10%, B tăng 20%, tổng 232 tấn. Gọi x,y là sản lượng năm trước (tấn, x,y>0); \(x+y=200,\ 1{,}1x+1{,}2y=232\). Lấy phương trình sau trừ 1,1 lần phương trình trước: \(0{,}1y=12\), y=120,x=80. Năm nay hai đội thu 88 và 144 tấn. Nếu đề hỏi sản lượng năm nay phải tính thêm bước này. Với bài diện tích canh tác, sản lượng mỗi loại bằng diện tích nhân năng suất, lập hệ theo hai năng suất. Với hai loại hàng chịu thuế khác nhau, tổng tiền sau thuế dùng hệ số \(1+p/100\) ứng với từng loại.

**Ví dụ – Hai ô khuyết của bảng điểm.** Trong 40 lượt, có 10 lượt đạt 10 điểm, 12 lượt đạt 9 điểm, x lượt đạt 8 điểm, y lượt đạt 7 điểm; trung bình 8,6. Hệ \(x+y=18,\ 100+108+8x+7y=344\) cho x=10, y=8. Kiểm tổng lượt 40, tổng điểm 344. Không lấy trung bình cộng các mức điểm. Với hỗn hợp, dùng bảo toàn lượng chất tan khi không thất thoát. Xem thêm [CĐ24](../24-bai-toan-thuc-te/index.md).

Tự luận theo SGK: [lập hệ từ chuyển động xuôi và ngược dòng](../../hoc-theo-lop/lop-9/chuong-i/tu-luan/?pilotItem=THCS-G9-CHI-B03-W01#thcs-g9-chi-b03-w01); [lập hệ từ phần công việc của mỗi người](../../hoc-theo-lop/lop-9/chuong-i/tu-luan/?pilotItem=THCS-G9-CHI-B03-W02#thcs-g9-chi-b03-w02).

<div data-thcs-cd-application="SYS09MICRO_015">Vận dụng chưa tải.</div>

### 4.3. Tham số và điều kiện của mô hình (mở rộng)

Để tìm hệ số chưa biết khi một cặp số là nghiệm, thay cặp số vào cả hai phương trình. Ví dụ với \(mx+y=5,\ x-y=1\), yêu cầu \((2;1)\) là nghiệm: phương trình thứ hai đúng, phương trình đầu cho \(2m+1=5\), suy ra \(m=2\).

**Tìm hai hệ số chưa biết.** Hệ \(ax+by=7,\ ax+(b-2)y=3\) nhận (1;2) làm nghiệm. Thay vào cho \(a+2b=7,\ a+2b-4=3\); hai điều kiện giống nhau nên không xác định duy nhất a,b. Nếu phương trình thứ hai là \(2ax-by=3\), ta được \(a+2b=7,\ 2a-2b=3\), cộng cho \(3a=10\), a=10/3, b=11/6. Kiểm lại từng điều kiện và mỗi phương trình phải thực sự là bậc nhất hai ẩn.

**Tìm đường thẳng qua hai điểm.** Với A(-2;1), B(2;9), lập \(-2a+b=1,\ 2a+b=9\) để tìm a=2,b=5, đường thẳng y=2x+5. Nếu hai điểm phân biệt có cùng hoành độ thì đường thẳng qua chúng là đường đứng, không viết được dưới dạng y=ax+b.

**Ứng dụng cân bằng phản ứng hóa học.** Ví dụ \(4Fe+xO_2\to yFe_2O_3\). Bảo toàn số nguyên tử Fe và O cho \(4=2y,\ 2x=3y\), suy y=2,x=3. Kiểm mỗi vế có 4 Fe và 6 O. Hệ số là số nguyên dương.

Biện luận đầy đủ theo tham số hoặc đặt ẩn phụ để đưa hệ không tuyến tính về hệ tuyến tính là phần mở rộng. Sau khi giải phải trở lại biến ban đầu và kiểm tra điều kiện, không gán thêm chuẩn Core readiness.

**Ôn lại:**

<span id="4-kien-thuc-lien-quan"></span>
<span id="6-lien-he-voi-thi-vao-lop-10"></span>
<span id="8-luyen-tap-tiep-theo"></span>
<span id="9-tu-kiem-tra"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>
<span id="tiep-tuc-hoc"></span>

[CĐ08 – Phương trình](../08-phuong-trinh-bat-phuong-trinh/index.md) · [CĐ10 – Hàm số và đồ thị](../10-ham-so-do-thi/index.md) · [CĐ24 – Mô hình hóa](../24-bai-toan-thuc-te/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

**Infographic – Bài toán thực tế và lỗi sai**

![Infographic bài toán thực tế và lỗi sai Chuyên đề 09](../../assets/infographics/09/09-03-bai-toan-thuc-te-loi-sai.svg)

### Dạng 1 – Kiểm tra một cặp số có là nghiệm không { #dang-1-kiem-tra-mot-cap-so-co-la-nghiem-khong }

Thay trực tiếp `(x;y)` vào từng phương trình.

Nếu thỏa mãn **cả hai** thì là nghiệm của hệ.

---

### Dạng 2 – Giải hệ bằng phương pháp thế { #dang-2-giai-he-bang-phuong-phap-the }

Ví dụ:

$$
\begin{cases}
x-2y=1\\
3x+y=11
\end{cases}
$$

Từ phương trình đầu:

$$
x=1+2y.
$$

Thế vào phương trình hai:

$$
3(1+2y)+y=11
$$

$$
7y=8 \Rightarrow y=\frac87.
$$

Suy ra:

$$
x=1+2\cdot\frac87=\frac{23}{7}.
$$

Vậy:

$$
(x;y)=\left(\frac{23}{7};\frac87\right).
$$

---

### Dạng 3 – Giải hệ bằng cộng đại số { #dang-3-giai-he-bang-cong-ai-so }

Ví dụ:

$$
\begin{cases}
2x+5y=1\\
3x-5y=14
\end{cases}
$$

Cộng hai phương trình:

$$
5x=15 \Rightarrow x=3.
$$

Thế `x=3` vào phương trình đầu:

$$
6+5y=1 \Rightarrow y=-1.
$$

Vậy:

$$
(x;y)=(3;-1).
$$

---

### Dạng 4 – Hệ cần biến đổi trước { #dang-4-he-can-bien-oi-truoc }

Ví dụ:

$$
\begin{cases}
2(x+y)-y=5\\
3x-(x-y)=7
\end{cases}
$$

Phải bỏ ngoặc và thu gọn trước:

$$
\begin{cases}
2x+y=5\\
2x+y=7
\end{cases}
$$

Suy ra hệ vô nghiệm.

---

### Dạng 5 – Hệ có hệ số phân số hoặc biểu thức cần khử mẫu { #dang-5-he-co-he-so-phan-so-hoac-bieu-thuc-can-khu-mau }

Với hệ bậc nhất hai ẩn có **hệ số phân số**, có thể:

1. Tìm mẫu chung của các hệ số.
2. Nhân hai vế của từng phương trình với một số khác `0` thích hợp để khử mẫu.
3. Thu gọn thành hệ quen thuộc.
4. Giải hệ.

> Nếu mẫu **chứa biến**, bài toán có thể không còn là hệ phương trình bậc nhất hai ẩn. Khi đó phải tìm điều kiện xác định và xem đây là nội dung kết nối/mở rộng, không áp dụng máy móc quy trình của hệ bậc nhất.

---

### Dạng 6 – Tham số nhẹ / hệ số chưa biết (Củng cố nền tảng) { #dang-6-tham-so-nhe-he-so-chua-biet-cung-co-nen-tang }

Ví dụ: tìm `m` để `(2;1)` là nghiệm của hệ.

Phương pháp:

- Thay `x=2`, `y=1` vào các phương trình.
- Giải điều kiện thu được đối với `m`.

> Dạng này giúp em củng cố khái niệm **nghiệm của hệ**. Chỉ cần biết thay dữ kiện và kiểm tra điều kiện đơn giản.

---

### Dạng 7 – Biện luận hệ theo tham số (Ôn thi vào 10) { #dang-7-bien-luan-he-theo-tham-so-on-thi-vao-10 }

> **Mức học:** Mở rộng để ôn thi vào 10. Không bắt buộc nếu em đang học phần nền tảng.
>
> **Mức vận dụng:** cần xét cẩn thận các giá trị tham số làm thay đổi hệ số hoặc làm một phương trình suy biến.

Cách làm phù hợp ở THCS:

1. Biến đổi hai phương trình về dạng đơn giản.
2. So sánh các hệ số hoặc đưa về hai phương trình tương đương/mâu thuẫn.
3. Xác định điều kiện của tham số.

Cần đặc biệt chú ý các giá trị tham số làm mất bậc hoặc làm hệ số trở thành 0.

---

### Dạng 8 – Bài toán bằng cách lập hệ phương trình { #dang-8-bai-toan-bang-cach-lap-he-phuong-trinh }

Quy trình 5 bước:

1. **Chọn hai ẩn** và ghi rõ đơn vị.
2. **Đặt điều kiện** cho ẩn.
3. Chuyển dữ kiện thành **hai phương trình độc lập**.
4. Giải hệ.
5. Đối chiếu điều kiện và trả lời bằng lời.

#### Ví dụ sâu – từ dữ kiện thực tế đến hai phương trình { #vi-du-sau-tu-du-kien-thuc-te-en-hai-phuong-trinh }

Một câu lạc bộ mua tổng cộng **28 quyển sổ và bút chì**. Mỗi quyển sổ giá **15 000 đồng**, mỗi bút chì giá **5 000 đồng**. Tổng số tiền là **300 000 đồng**. Hỏi câu lạc bộ mua bao nhiêu quyển sổ và bao nhiêu bút chì?

**Bước 1 – Chọn ẩn và điều kiện.**

Gọi:

- `x` là số quyển sổ;
- `y` là số bút chì.

Vì đây là số lượng đồ vật nên `x,y` là các số nguyên không âm.

**Bước 2 – Tổ chức dữ kiện.**

| Đại lượng | Sổ | Bút chì | Tổng |
|---|---:|---:|---:|
| Số lượng | `x` | `y` | `28` |
| Đơn giá (đồng) | `15 000` | `5 000` |  |
| Thành tiền (đồng) | `15 000x` | `5 000y` | `300 000` |

**Bước 3 – Lập hai quan hệ độc lập.**

Từ tổng số đồ vật:

$$
x+y=28.
$$

Từ tổng số tiền:

$$
15000x+5000y=300000.
$$

Chia phương trình hai cho `5000`:

$$
3x+y=60.
$$

Ta có hệ:

$$
\begin{cases}
x+y=28\\
3x+y=60
\end{cases}
$$

**Bước 4 – Giải hệ.**

Lấy phương trình hai trừ phương trình một:

$$
2x=32\Rightarrow x=16.
$$

Suy ra:

$$
y=28-16=12.
$$

**Bước 5 – Kiểm tra và kết luận.**

`x=16, y=12` thỏa điều kiện và:

$$
16\cdot15000+12\cdot5000=300000.
$$

Vậy câu lạc bộ mua **16 quyển sổ và 12 bút chì**.

!!! danger "Một mô hình sai dễ mắc"
    Viết `15000x+5000y=28` là sai vì hai vế đang khác đơn vị: vế trái là **đồng**, còn `28` là **số đồ vật**. Trước khi lập phương trình, hãy hỏi: *hai vế đang biểu diễn cùng một đại lượng chưa?*

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Khi ôn thi vào 10, em nên ưu tiên **hiểu cách lập và giải hệ**, thay vì cố nhớ thật nhiều mẫu đề.

### Nền tảng cần chắc: giải hệ bằng thế và cộng đại số { #nen-tang-can-chac-giai-he-bang-the-va-cong-ai-so }

Hai phương pháp này là công cụ chính để:
- giải hệ trực tiếp;
- xử lý các bài cần biến đổi;
- giải bài toán thực tế sau khi đã lập được hệ;
- kiểm tra và trình bày lời giải tự luận.

### Dạng rất đáng luyện: bài toán thực tế lập hệ hai ẩn { #dang-rat-ang-luyen-bai-toan-thuc-te-lap-he-hai-an }

Những bài kiểu **số lượng – giá trị**, **giá – giảm giá**, **chuyển động**, **năng suất**, **hỗn hợp** đều có chung một kỹ năng quan trọng:

1. chọn đúng hai ẩn;
2. xác định đơn vị và điều kiện;
3. tìm hai quan hệ độc lập;
4. lập hệ;
5. giải và kiểm tra kết quả trong bối cảnh bài toán.

### Dạng mở rộng: biến đổi rồi đưa về hệ tuyến tính { #dang-mo-rong-bien-oi-roi-ua-ve-he-tuyen-tinh }

Một số bài khó hơn không cho sẵn hệ ở dạng quen thuộc. Em có thể phải:

- nhận ra một biểu thức lặp lại;
- đặt ẩn phụ;
- đưa bài toán về hệ bậc nhất hai ẩn;
- giải hệ rồi quay lại biến ban đầu.

### Hệ có tham số { #he-co-tham-so }

- **Mức củng cố:** thay giá trị tham số hoặc tìm hệ số để một cặp số là nghiệm.
- **Mức ôn thi vào 10:** biện luận số nghiệm hoặc thêm điều kiện về nghiệm.

### Kết nối với hàm số { #ket-noi-voi-ham-so }

Nghiệm của hệ là giao điểm của hai đường thẳng. Hiểu mối liên hệ này sẽ giúp em học Chuyên đề 10 dễ hơn và nhìn rõ vì sao hệ có một nghiệm, vô nghiệm hoặc vô số nghiệm.

Tham chiếu vị trí bài luyện: giữ mapping CT09 trong hooks/entrance10_links_r20.py (5 dòng, WX09-SYS-001/002/007/008). Kiểm nội dung thực, role và đích mở ở bước coverage; không suy mức ưu tiên thành tần suất đề thi.
