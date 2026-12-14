# Chuyên đề 18 – Hệ thức lượng trong tam giác vuông { #chuyen-e-18-he-thuc-luong-trong-tam-giac-vuong }

Muốn đo chiều cao một tòa nhà mà không leo lên đỉnh, ta có thể đo góc nhìn và khoảng cách ngang. Những hệ thức trong tam giác vuông kết nối độ dài với góc, giúp giải cả bài hình học và đo đạc thực tế.

## 1. Tam giác vuông và Pythagore

### 1.1. Cạnh và định lí thuận
<span id="31-inh-ly-pythagore"></span>

> **CÔNG THỨC — Pythagore**
>
> Nếu tam giác ABC vuông tại A thì \(BC^2=AB^2+AC^2\). BC đối diện góc vuông là cạnh huyền, dài nhất.

Ví dụ AB=6 cm, AC=8 cm thì BC=\(\sqrt{36+64}=10\) cm. Nếu biết BC=13 cm, AB=5 cm thì AC=\(\sqrt{169-25}=12\) cm. Độ dài lấy căn số học dương.

**Đọc vị trí góc vuông trước khi lập hệ thức.** Nếu AB=5, AC=7 và tam giác ABC vuông tại B, cạnh huyền là AC, nên BC=\(\sqrt{49-25}=\sqrt{24}\) cm; nếu vuông tại A thì BC=\(\sqrt{25+49}=\sqrt{74}\) cm. Không dùng tổng bình phương hai cạnh đã biết trong mọi trường hợp.

**Vận dụng.** Tam giác cân có đáy 12 cm, chiều cao ứng với đáy 8 cm. Đường cao chia đáy thành hai đoạn 6 cm; mỗi cạnh bên bằng \(\sqrt{6^2+8^2}=10\) cm. Hình chữ nhật có chiều rộng 8 m, đường chéo 17 m thì chiều dài là 15 m, diện tích 120 m². Trên lưới ô vuông cạnh 1 cm, hai điểm cách nhau 6 ô theo phương ngang và 8 ô theo phương dọc thì khoảng cách thẳng là 10 cm. Nếu đường đi đổi hướng, cộng độ dời theo từng phương (có xét chiều) rồi áp dụng Pythagore, không cộng độ dài cả lộ trình để tìm khoảng cách thẳng.

<div data-thcs-cd-application="GEO18MICRO_001">Vận dụng chưa tải.</div>

### 1.2. Định lí đảo

Nếu ABC là tam giác và \(BC^2=AB^2+AC^2\), thì ABC vuông tại A. Kiểm 5,12,13 là ba cạnh tam giác và \(25+144=169\), nên tam giác vuông. Chọn cạnh dài nhất làm cạnh huyền dự kiến. Không dùng định lí thuận nếu chưa biết vuông. Với hai tam giác đã biết vuông, nếu cạnh huyền và một cạnh góc vuông lần lượt bằng nhau thì cạnh góc vuông còn lại cũng bằng nhau theo Pythagore; suy ra hai tam giác bằng nhau theo c.c.c. Đây là cách chứng minh trường hợp cạnh huyền – cạnh góc vuông.

**So sánh đường xiên.** AH vuông góc đường thẳng chứa B và C. Nếu HB<HC thì \(AB^2=AH^2+HB^2<AH^2+HC^2=AC^2\), nên AB<AC. Với cùng đường cao, hình chiếu dài hơn cho đường xiên dài hơn.

<div data-thcs-cd-application="GEO18MICRO_003">Vận dụng chưa tải.</div>

## 2. Đường cao xuống cạnh huyền

### 2.1. Hình chiếu và đồng dạng
<span id="1-uong-cao-trong-tam-giac-vuong"></span>
<span id="32-he-thuc-voi-uong-cao-xuong-canh-huyen"></span>

![Tam giác vuông và đường cao](../../assets/geometry/18/18-duong-cao-canh-huyen-v1.svg)

Với ABC vuông tại A, AH vuông góc BC, H nằm trong BC. Theo g.g, \(\triangle ABC\sim\triangle HBA\), \(\triangle ABC\sim\triangle HAC\), \(\triangle AHB\sim\triangle CHA\).

> **CÔNG THỨC — Hệ thức hình chiếu**
>
> \(AB^2=BH\cdot BC,\quad AC^2=CH\cdot BC,\quad AH^2=BH\cdot CH,\quad BH+CH=BC.\)

Từ cặp đầu, AB/BC=BH/AB, suy ra hệ thức thứ nhất. Từ cặp cuối, AH/CH=BH/AH, suy ra hệ thức đường cao. Ví dụ BH=4 cm, CH=9 cm, BC=13 cm, AH=6 cm, AB=\(\sqrt{52}\) cm, AC=\(\sqrt{117}\) cm. Kiểm bình phương hai cạnh góc vuông có tổng 169.

**Tính ngược và kiểm góc vuông.** Tam giác ABC vuông tại A, AB=5 cm, AH=4 cm. Từ tam giác AHB vuông tại H, BH=3 cm; dùng \(AH^2=BH\cdot CH\), được CH=16/3 cm và BC=25/3 cm. Suy ra AC=20/3 cm. Kiểm \(AB^2+AC^2=BC^2\). Ngược lại, nếu AH vuông góc BC, H nằm giữa B,C và \(AH^2=BH\cdot CH\), có thể dùng Pythagore trong AHB, AHC để suy ra \(AB^2+AC^2=(BH+CH)^2=BC^2\), rồi kết luận ABC vuông tại A theo định lí đảo.

![Đường cao bình phương bằng tích hai hình chiếu](../../assets/geometry/18/18-he-thuc-duong-cao-pq-v1.svg)

### 2.2. Diện tích và đường cao
<span id="32a-hieu-va-suy-ra-he-thuc-uong-cao-mo-rong"></span>

> **CÔNG THỨC — Hai cách tính diện tích**
>
> \(AB\cdot AC=AH\cdot BC\), suy ra \(AH=AB\cdot AC/BC\).

Nếu AB=6, AC=8, BC=10 cm, AH=4,8 cm. Có thể suy thêm (mở rộng)

$$
\frac1{AH^2}=\frac{BC^2}{AB^2AC^2}=\frac1{AB^2}+\frac1{AC^2}.
$$

Kiểm \(1/4{,}8^2=25/576=1/36+1/64\). Chỉ dùng các hệ thức này trong đúng cấu hình tam giác vuông, đường cao xuống cạnh huyền; không coi công thức nghịch đảo là yêu cầu Core mới.

## 3. Tỉ số lượng giác

### 3.1. Sin và cos
<span id="2-ti-so-luong-giac-cua-goc-nhon"></span>
<span id="33-ti-so-luong-giac-cua-goc-nhon"></span>

![Cạnh đối, kề và huyền](../../assets/geometry/18/18-tam-giac-vuong-doi-ke-huyen-v1.svg)

> **ĐỊNH NGHĨA — Sin và cos**
>
> Với góc nhọn \(\alpha\) trong tam giác vuông, \(\sin\alpha=\text{đối}/\text{huyền}\), \(\cos\alpha=\text{kề}/\text{huyền}\).

Trong ABC vuông A, xét góc C, AB là đối, AC là kề, BC là huyền. Đổi sang góc B thì đối và kề đổi vai, cạnh huyền vẫn là BC. Các tỉ số chỉ phụ thuộc góc nhờ đồng dạng. Nếu cạnh kề 12 cm, huyền 13 cm thì cos bằng 12/13. Sin và cos của góc nhọn nằm giữa 0 và 1.

<div data-thcs-cd-application="GEO18MICRO_006">Vận dụng chưa tải.</div>

### 3.2. Tan và cot

> **ĐỊNH NGHĨA — Tan và cot**
>
> \(\tan\alpha=\text{đối}/\text{kề}\), \(\cot\alpha=\text{kề}/\text{đối}\) với góc nhọn \(\alpha\).

Cả hai tỉ số dương và không dùng cạnh huyền. Nếu đối=3, kề=4 thì tan=3/4, cot=4/3.

<div data-thcs-cd-application="GEO18MICRO_009">Vận dụng chưa tải.</div>

### 3.3. Góc phụ nhau và hệ thức
<span id="34-quan-he-giua-cac-ti-so"></span>

> **TÍNH CHẤT — Quan hệ lượng giác**
>
> Với hai góc nhọn \(\alpha+\beta=90^\circ\), \(\sin\alpha=\cos\beta,\ \cos\alpha=\sin\beta,\ \tan\alpha=\cot\beta,\ \cot\alpha=\tan\beta\).

Từ Pythagore chia cho bình phương cạnh huyền, suy \(\sin^2\alpha+\cos^2\alpha=1\). Chia sin cho cos, suy \(\tan\alpha=\sin\alpha/\cos\alpha\); đổi vai được cot=cos/sin và tan·cot=1. Vì góc nhọn, các mẫu dương. Ví dụ sin 72°=cos 18°. Vì \(\tan25^\circ=\cot65^\circ\) và \(\tan34^\circ\cot34^\circ=1\), biểu thức \(\dfrac{\tan25^\circ}{\cot65^\circ}-\tan34^\circ\cot34^\circ=0\). Nếu biết \(\sin\alpha=5/13\), dùng hệ thức bình phương và \(\cos\alpha>0\) được \(\cos\alpha=12/13,\ \tan\alpha=5/12,\ \cot\alpha=12/5\).

### 3.4. Góc đặc biệt
<span id="34a-gia-tri-luong-giac-cua-cac-goc-ac-biet"></span>

| Góc | Sin | Cos | Tan | Cot |
| --- | --- | --- | --- | --- |
| 30° | 1/2 | \(\sqrt3/2\) | \(\sqrt3/3\) | \(\sqrt3\) |
| 45° | \(\sqrt2/2\) | \(\sqrt2/2\) | 1 | 1 |
| 60° | \(\sqrt3/2\) | 1/2 | \(\sqrt3\) | \(\sqrt3/3\) |

Tam giác vuông cân cho hàng 45°. Chia tam giác đều cạnh 2 bằng đường cao tạo tam giác vuông có cạnh 1, \(\sqrt3\), 2 và góc 30°,60°, cho hai hàng còn lại. Kiểm bằng góc phụ nhau.

<div data-thcs-cd-application="GEO18MICRO_010">Vận dụng chưa tải.</div>

## 4. Giải tam giác vuông

### 4.1. Hệ thức giữa cạnh và góc

> **CÔNG THỨC — Tìm cạnh góc vuông**
>
> Một cạnh góc vuông bằng cạnh huyền nhân sin góc đối hoặc cos góc kề; cũng bằng cạnh góc vuông kia nhân tan góc đối hoặc cot góc kề.

Với ABC vuông A, đặt a=BC, b=AC, c=AB:

$$
b=a\sin B=a\cos C=c\tan B=c\cot C,\qquad
c=a\sin C=a\cos B=b\tan C=b\cot B.
$$

Ví dụ c=20 cm và tan B=3/4 thì b=15 cm, a=25 cm. Các công thức suy trực tiếp từ định nghĩa, không cần học thuộc nhiều công thức rời.

<div data-thcs-cd-application="GEO18MICRO_012">Vận dụng chưa tải.</div>

### 4.2. Tìm góc và dùng máy tính

Biết hai cạnh, chọn tỉ số chứa hai cạnh ấy. Ví dụ b=3, c=4, tan B=3/4; ở chế độ DEG, \(B=\tan^{-1}(3/4)\approx36{,}87^\circ\), \(C\approx53{,}13^\circ\). Phím lượng giác ngược tìm góc, không phải phép lấy nghịch đảo. Nếu cot B=k>0 thì B=tan⁻¹(1/k). \(1^\circ=60'\), \(1'=60''\); 24°18'=24,3°. Giữ chính xác trung gian, làm tròn cuối. Ví dụ \(\cos47^\circ18'\approx0{,}678\); nếu \(\cot\alpha=2\) thì \(\alpha\approx26{,}565051^\circ=26^\circ33'54''\), làm tròn đến phút là \(26^\circ34'\). Nếu số phút làm tròn thành 60, tăng số độ thêm 1.

<div data-thcs-cd-application="GEO18MICRO_011">Vận dụng chưa tải.</div>

### 4.3. Chọn trình tự
<span id="36-bang-chon-cong-cu"></span>
<span id="bang-chon-cong-cu-nhanh"></span>

| Đã biết | Cách tìm phần còn lại |
| --- | --- |
| Hai cạnh góc vuông | Pythagore, tan |
| Cạnh huyền và cạnh góc vuông | Pythagore, sin hoặc cos |
| Cạnh huyền và góc nhọn | Sin, cos |
| Một cạnh góc vuông và góc nhọn | Tan/cot, sin/cos |
 
Góc nhọn còn lại bằng 90° trừ góc đã biết. Kiểm cạnh huyền dài nhất và hai góc nhọn phụ nhau. Nếu biết góc B=30° và cạnh đối b=6 cm, tìm \(a=b/\sin30^\circ=12\) cm, \(c=b/\tan30^\circ=6\sqrt3\) cm; C=60°. Có thể giải không dùng Pythagore bằng cách tìm góc từ hai cạnh rồi dùng sin hoặc cos. Hình thoi có hai đường chéo dài \(6\) và \(2\sqrt3\) cm: nửa đường chéo tạo tam giác vuông có hai cạnh \(3,\sqrt3\). Góc giữa đường chéo dài và cạnh là 30°, nên các góc hình thoi là 60° và 120°.

## 5. Đo chiều cao và khoảng cách

### 5.1. Góc nâng và góc hạ
<span id="3-goc-nang-va-goc-ha"></span>
<span id="35-goc-nang-va-goc-ha"></span>

![Góc nâng và góc hạ so với phương ngang](../../assets/geometry/18/18-goc-nang-goc-ha-v1.svg)

Góc nâng đo từ phương ngang lên tia nhìn; góc hạ đo từ phương ngang xuống tia nhìn. Với độ chênh cao h và khoảng cách ngang d, \(\tan\alpha=h/d\). Nếu biết chiều dài tia nhìn l, \(h=l\sin\alpha,\ d=l\cos\alpha\).

<div data-thcs-cd-application="GEO18MICRO_013">Vận dụng chưa tải.</div>

### 5.2. Mô hình thực tế
<span id="meo-giai-bai"></span>

Người đứng cách chân tháp 30 m trên mặt đất ngang, góc nâng đến đỉnh 45°, mắt cao 1,6 m. Độ chênh cao so với mắt là \(30\tan45^\circ=30\) m, chiều cao tháp 31,6 m. Nếu quan sát từ hai vị trí, vẽ hai tam giác chung độ chênh cao rồi lập hệ thức; không lấy khoảng cách nghiêng thay khoảng cách ngang. Với góc hạ, độ chênh cao là phần giảm độ cao so với điểm quan sát.

**Ví dụ — hai vị trí quan sát.** Hai điểm N,M,A thẳng hàng theo thứ tự đó, A là chân tháp, NM=12 m; góc nâng tại M là 60°, tại N là 45°, máy ngắm cao 1,5 m. Đặt MA=x; độ chênh cao \(h=x\sqrt3=x+12\), suy ra \(x=12/(\sqrt3-1)\approx16{,}39\) m. Chiều cao là \(h+1{,}5\approx29{,}9\) m.

**Ví dụ — dốc, chiều dài nghiêng và vận tốc.** Dốc dài 5 m, nâng cao 0,4 m: \(\sin\alpha=0{,}4/5\), nên \(\alpha\approx4{,}59^\circ\); nếu yêu cầu góc nhỏ hơn 6° thì đạt. Một vật chuyển động thẳng đều 300 km/h theo hướng nghiêng 30° lên trên trong 2 phút đi được 10 km; độ tăng cao là \(10\sin30^\circ=5\) km. Ngược lại, biết cần tăng cao 3 km, quãng đường nghiêng là \(3/\sin30^\circ=6\) km, thời gian 1,2 phút.

**Ví dụ — đưa hình không vuông về tam giác vuông.** Tam giác ABC có BC=12 cm, B=45°, C=30°. Hạ AH xuống BC, đặt AH=h. Khi đó BH=h, CH=\(h\sqrt3\), nên \(h=12/(1+\sqrt3)=6(\sqrt3-1)\) cm. Nếu C tù, chân H nằm ngoài đoạn BC: chẳng hạn CA=10 cm, BC=12 cm, C=120°, H nằm trên tia đối của CB, CH=\(10\cos60^\circ=5\), AH=\(5\sqrt3\); BH=17, nên AB=\(\sqrt{17^2+75}=\sqrt{364}\) cm.

**Ví dụ — phản chiếu, cây gãy và mặt cắt.** Trên đất ngang, gương đặt giữa người và cây; mắt cao 1,6 m, cách gương 2 m, gương cách cây 9 m. Hai tam giác vuông đồng dạng (góc tới bằng góc phản xạ), nên cây cao \(1{,}6\cdot9/2=7{,}2\) m. Cây gãy, ngọn chạm đất cách gốc 6 m, tạo góc 30° với đất: chiều cao ban đầu \(6\tan30^\circ+6/\cos30^\circ=6\sqrt3\) m. Mặt cắt đập hình thang có mặt trên rộng 4 m, cao 3 m, hai độ dốc tan lần lượt 1 và 1,5: hai phần nhô ngang là 3 và 2 m, đáy rộng 9 m; hai sườn dài \(3\sqrt2,\sqrt{13}\) m.

<div data-thcs-cd-application="GEO18MICRO_015">Vận dụng chưa tải.</div>

**Ôn lại:**

<span id="1-ban-o-kien-thuc"></span>
<span id="minh-hoa-truc-quan"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="4-kien-thuc-lien-quan"></span>
<span id="7-loi-sai-thuong-gap"></span>
<span id="8-luyen-tap"></span>
<span id="9-tu-kiem-tra"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>

[CĐ17 – Thales và đồng dạng](../17-thales-dong-dang/index.md) · [CĐ19 – Đường tròn](../19-duong-tron/index.md) · [CĐ24 – Bài toán thực tế](../24-bai-toan-thuc-te/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

**Infographic – Bài toán thực tế và lỗi sai**

![Bài toán thực tế và lỗi sai Chuyên đề 18](../../assets/infographics/18/18-04-bai-toan-thuc-te-loi-sai.svg)

### Dạng 1. Tính cạnh bằng Pythagore { #dang-1-tinh-canh-bang-pythagore }

### Dạng 2. Tính đoạn bằng hệ thức đường cao { #dang-2-tinh-oan-bang-he-thuc-uong-cao }

Nhận ra ngay cấu hình `AH ⟂ BC` trong tam giác vuông.

### Dạng 3. Tính cạnh bằng `sin`, `cos`, `tan` { #dang-3-tinh-canh-bang-sin-cos-tan }

Chọn tỉ số chứa đúng cạnh đã biết và cạnh cần tìm.

### Dạng 4. Tìm góc { #dang-4-tim-goc }

Lập tỉ số lượng giác phù hợp, sau đó dùng phím nghịch đảo tương ứng (`sin⁻¹`, `cos⁻¹` hoặc `tan⁻¹`) trên máy tính ở chế độ DEG.

> Ký hiệu `sin⁻¹`, `cos⁻¹`, `tan⁻¹` ở đây chỉ **hàm lượng giác ngược**, không phải nghịch đảo theo nghĩa `1/sin`, `1/cos`, `1/tan`.

### Dạng 5. Bài góc nâng – góc hạ { #dang-5-bai-goc-nang-goc-ha }

Vẽ lại tam giác vuông từ tình huống thực tế rồi mới thay số.

### Dạng 6. Bài tổng hợp { #dang-6-bai-tong-hop }

Kết hợp Pythagore, đồng dạng và lượng giác để tìm nhiều đại lượng liên tiếp.

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Trong Roadmap ôn thi vào lớp 10, đây là chuyên đề có mức ưu tiên rất cao cho cả hình học và các bài toán thực tế có mô hình tam giác vuông.

Các kỹ năng cần chắc:
1. Nhận diện đúng tam giác vuông và cạnh huyền.
2. Dùng hệ thức đường cao để tính đoạn.
3. Dùng lượng giác để tìm cạnh hoặc góc.
4. Giải bài chiều cao / khoảng cách.
5. Kết hợp lượng giác với đường tròn và hình học tổng hợp.

Mức ưu tiên ôn thi: **⭐⭐⭐⭐⭐**.

---

Tham chiếu vị trí bài luyện: giữ mapping CT18 hiện hữu trong hooks/entrance10_links_r20.py; kiểm nội dung thực, dạng thiếu đại diện và đích mở ở bước coverage. Mức ưu tiên là Roadmap, không suy thành tần suất đề thi.
