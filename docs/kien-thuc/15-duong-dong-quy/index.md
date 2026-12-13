# Chuyên đề 15 – Các đường đồng quy trong tam giác { #chuyen-e-15-cac-uong-ong-quy-trong-tam-giac }

Trong một tam giác, mỗi đỉnh hoặc cạnh có thể xác định một đường đặc biệt. Bốn họ đường khác nhau dẫn đến bốn tâm G, H, I, O. Biết đường nào đi qua điểm nào và có tính chất gì giúp em chọn đúng cách chứng minh.

## 1. Trung tuyến và trọng tâm { #1-trung-tuyen-va-trong-tam }

### 1.1. Nhận dạng trung tuyến
<span id="31-trung-tuyen-va-trong-tam"></span>

> **ĐỊNH NGHĨA — Trung tuyến**
>
> Đường trung tuyến của tam giác là đoạn nối một đỉnh với trung điểm cạnh đối diện.

![Ba đường trung tuyến và trọng tâm](../../assets/geometry/15/15-trong-tam-v1.svg)

Nếu M là trung điểm BC, AM là trung tuyến từ A. Chỉ biết AM đi qua A chưa đủ; phải xác nhận M thuộc BC và BM=CM. Mỗi tam giác có ba trung tuyến.

<div data-thcs-cd-application="GEO15MICRO_001">Vận dụng chưa tải.</div>

### 1.2. Định lí trọng tâm

> **TÍNH CHẤT — Ba trung tuyến đồng quy**
>
> Ba trung tuyến đồng quy tại trọng tâm G nằm trong tam giác. Trên trung tuyến AM, \(AG=\frac23 AM=2GM,\ GM=\frac13 AM\).

Ví dụ AM=12 cm thì AG=8 cm, GM=4 cm. Nếu biết GM=5 cm thì AG=10 cm, AM=15 cm. Tỉ số 2:1 tính từ đỉnh, không đảo lại. Khi hai trung tuyến cắt nhau tại G, trung tuyến thứ ba cũng đi qua G. Có thể dựng G bằng giao hai trung tuyến hoặc lấy điểm cách A đúng 2/3 AM trên một trung tuyến. Chẳng hạn AG=14 cm thì AM=21 cm, GM=7 cm. Với hai trung tuyến BN,CP, \(BG/BN=CG/CP=2/3\) và \(BG/GN=CG/GP=2\).

**Ví dụ – Trung tuyến và tam giác cân.** Nếu ABC cân tại A, N,P lần lượt là trung điểm AC,AB, thì AN=AP và AB=AC. Hai tam giác ABN và ACP có góc tại A bằng nhau (c.g.c), nên BN=CP. Ngược lại, nếu BN=CP thì BG=CG theo tỉ số trọng tâm; tam giác BGC cân tại G, suy góc GBC=GCB. Lại có GN=GP và BG=CG; góc BGP và CGN bằng nhau (mỗi góc kề bù với góc BGC). Do đó \(\triangle BGP=\triangle CGN\) (c.g.c), suy BP=CN. Vì P,N là trung điểm AB,AC nên AB=AC.

**Vận dụng – Diện tích và cân bằng.** Tam giác ABC có diện tích 90 cm², M là trung điểm BC, G là trọng tâm. Tam giác GBC và ABC cùng đáy BC; chiều cao từ G bằng 1/3 chiều cao từ A (vì G nằm trên AM, GM=AM/3; hoặc chia diện tích GBM và ABM theo hai đáy GM, AM trên cùng đường thẳng). Do đó diện tích GBC=30 cm²; tương tự GCA=GAB=30 cm². Ba trung tuyến chia tam giác thành sáu tam giác có diện tích bằng nhau. Với miếng bìa tam giác đồng chất, có thể đặt trên đầu đỡ tại G để kiểm tra cân bằng.

<div data-thcs-cd-application="GEO15MICRO_003">Vận dụng chưa tải.</div>

## 2. Đường cao và trực tâm { #2-uong-cao-va-truc-tam }

### 2.1. Đường cao và chân đường cao
<span id="32-uong-cao-va-truc-tam"></span>

> **ĐỊNH NGHĨA — Đường cao**
>
> Đường cao từ A vuông góc với đường thẳng chứa cạnh BC tại chân đường cao. Chân có thể nằm trên cạnh hoặc trên phần kéo dài của cạnh.

![Ba đường cao và trực tâm](../../assets/geometry/15/15-truc-tam-v1.svg)

Chiều cao là độ dài đoạn vuông góc. Chẳng hạn nếu K thuộc đường thẳng BC và AK vuông góc BC thì AK là đường cao, không cần BK=KC.

<div data-thcs-cd-application="GEO15MICRO_004">Vận dụng chưa tải.</div>

### 2.2. Vị trí trực tâm

> **TÍNH CHẤT — Ba đường cao đồng quy**
>
> Ba đường thẳng chứa đường cao của một tam giác đồng quy tại trực tâm H.

Trong tam giác nhọn, H nằm bên trong. Trong tam giác vuông tại A, AB và AC là hai đường cao, giao tại A, nên H=A. Trong tam giác tù, H ở ngoài; khi đó có thể phải kéo dài cạnh và đường cao để tìm giao điểm.

**Ví dụ – Đổi tam giác khi có trực tâm.** ABC không vuông, H là trực tâm. Vì HA vuông góc BC, BA vuông góc CH và CA vuông góc BH, nên A là trực tâm tam giác HBC (hai đường cao từ B,C gặp tại A). Tương tự B là trực tâm HCA và C là trực tâm HAB. Phải kiểm tra các tam giác không suy biến.

**Ví dụ – Dựng ngược.** Cho hai đường b,c không vuông góc, cắt tại A, điểm H không thuộc b,c. Muốn ABC có B thuộc b, C thuộc c và trực tâm H, kẻ qua H đường vuông góc c cắt b tại B, qua H đường vuông góc b cắt c tại C. Nếu hai giao điểm B,C khác A, tam giác ABC tồn tại; hai đường cao đã đi qua H, nên AH cũng vuông góc BC. Nếu H nằm trên đường qua A vuông góc với c hoặc với b thì một giao điểm trùng A, tam giác suy biến; khi đó không có nghiệm theo yêu cầu.

<div data-thcs-cd-application="GEO15MICRO_006">Vận dụng chưa tải.</div>

### 2.3. Phân biệt đường cao và trung trực
<span id="phan-biet-uong-cao-va-uong-trung-truc-cung-vuong-goc-nhung-khac-iem-i-qua"></span>

| Điều kiện | Đường cao từ A | Trung trực BC |
| --- | --- | --- |
| Vuông góc | Đường thẳng BC | Đường thẳng BC |
| Đi qua | Đỉnh A | Trung điểm BC |

Ví dụ BC=8 cm, chân đường cao K thuộc BC, BK=3 cm, KC=5 cm. AK là đường cao, nhưng không phải trung trực vì K không là trung điểm. Trung trực phải đi qua M với BM=MC=4 cm. Hai đường chỉ trùng khi đường cao đi qua trung điểm cạnh đối diện.

## 3. Phân giác và tâm nội tiếp { #3-phan-giac-va-tam-noi-tiep }

### 3.1. Đường phân giác trong
<span id="33-phan-giac-va-tam-noi-tiep"></span>
<span id="dau-hieu-qua-khoang-cach-en-hai-canh-cua-mot-goc"></span>

> **ĐỊNH NGHĨA — Phân giác trong**
>
> Đường phân giác từ một đỉnh nối đỉnh đó với giao điểm của tia phân giác trong và cạnh đối diện.

Nếu AD là phân giác của góc A và D thuộc BC, thì góc BAD bằng góc DAC. Điểm nằm trên phân giác trong cách đều hai đường thẳng chứa hai cạnh góc; ngược lại, điểm trong góc và cách đều hai đường ấy thuộc tia phân giác trong. Khoảng cách được đo bằng đoạn vuông góc, không phải khoảng cách đến hai đỉnh. Chứng minh chiều đảo: M nằm trong góc xOy, H,K là chân vuông góc đến hai đường chứa Ox,Oy. Nếu MH=MK, hai tam giác vuông OHM,OKM có cạnh huyền OM chung và cạnh góc vuông bằng nhau nên bằng nhau. Khi hai chân nằm trên hai tia, suy ngay góc HOM=KOM. Với góc tù, nếu một chân nằm trên tia đối, góc tương ứng giữa OM và cạnh kia là góc tù trong khi góc với tia còn lại nhọn, không thể có khoảng cách bằng nhau (hai góc phụ với góc vuông của hai tam giác bằng nhau phải bằng nhau, suy tổng hai góc trong xOy là góc bẹt). Nếu một chân trùng O thì khoảng cách bằng OM; chân kia cũng phải trùng O để khoảng cách bằng nhau, điều không thể với hai cạnh không thẳng hàng. Vậy hai chân nằm trên hai tia, OM là phân giác trong.

<div data-thcs-cd-application="GEO15MICRO_007">Vận dụng chưa tải.</div>

### 3.2. Tâm nội tiếp

> **TÍNH CHẤT — Ba phân giác trong đồng quy**
>
> Ba phân giác trong đồng quy tại I nằm trong tam giác và cách đều ba cạnh: \(d(I,AB)=d(I,BC)=d(I,CA)\).

![Tâm nội tiếp và ba phân giác](../../assets/geometry/15/15-tam-noi-tiep-v1.svg)

Từ I hạ các đường vuông góc đến các cạnh; ba độ dài bằng nhau là bán kính đường tròn nội tiếp. Nếu khoảng cách từ I đến AB bằng 3 cm, bán kính nội tiếp bằng 3 cm. Nếu điểm P nằm trong tam giác và cách đều ba cạnh thì P thuộc các phân giác trong, nên P=I. Chỉ cách đều ba đường thẳng mà không có điều kiện nằm trong tam giác chưa đủ.

**Chứng minh đồng quy.** Lấy giao I của hai phân giác trong từ A và B. Vì I nằm trong tam giác, \(d(I,AB)=d(I,AC)\) và \(d(I,AB)=d(I,BC)\). Suy khoảng cách đến AC,BC bằng nhau, nên I nằm trên phân giác trong của C. Đây là cách chứng minh bằng tính chất cách đều, không phải chỉ nhìn hình.

**Ví dụ – Tính góc tại I.** ABC có góc A bằng \(80^\circ\), I là giao phân giác trong. Trong tam giác BIC, \(\angle IBC+\angle ICB=(180^\circ-80^\circ)/2=50^\circ\); vì vậy \(\angle BIC=130^\circ=90^\circ+\angle A/2\).

<div data-thcs-cd-application="GEO15MICRO_009">Vận dụng chưa tải.</div>

## 4. Trung trực và tâm ngoại tiếp { #4-trung-truc-va-tam-ngoai-tiep }

### 4.1. Đường trung trực
<span id="34-trung-truc-va-tam-ngoai-tiep"></span>
<span id="dau-hieu-qua-khoang-cach-en-hai-au-oan-thang"></span>

> **ĐỊNH NGHĨA — Trung trực của một cạnh**
>
> Trung trực của đoạn AB đi qua trung điểm AB và vuông góc AB. Một điểm nằm trên trung trực khi và chỉ khi cách đều A,B.

Một điểm P có PA=PB thì thuộc trung trực AB. P không nhất thiết nằm trên AB. Từ đó có thể dựng trung trực bằng hai cung tròn có cùng bán kính lớn hơn AB/2, lấy đường qua hai giao điểm.

<div data-thcs-cd-application="GEO15MICRO_010">Vận dụng chưa tải.</div>

### 4.2. Tâm ngoại tiếp

> **TÍNH CHẤT — Ba trung trực đồng quy**
>
> Ba trung trực của các cạnh đồng quy tại O, với \(OA=OB=OC\). O là tâm đường tròn ngoại tiếp.

![Tâm ngoại tiếp và các đường trung trực](../../assets/geometry/15/15-tam-ngoai-tiep-v1.svg)

Nếu hai trung trực AB, AC gặp nhau tại O thì OA=OB và OA=OC; suy ra OB=OC, nên O cũng thuộc trung trực BC. Nếu điểm P cách đều ba đỉnh thì P chính là O.

**Vận dụng – Dựng điểm cách đều.** Ba nhà A,B,C không thẳng hàng; dựng trung trực AB và AC, giao là vị trí O cách đều cả ba nhà. Nếu cần tìm tâm của một mảnh đĩa tròn bị vỡ, chọn ba điểm không thẳng hàng còn nằm trên cùng cung tròn, dựng trung trực của hai dây nối chúng. Giao hai trung trực là tâm cần tìm; bán kính bằng khoảng cách từ tâm tới một điểm đã chọn. Với ba điểm thẳng hàng phân biệt, không có điểm cách đều cả ba.

Trong tam giác nhọn, O ở trong; trong tam giác vuông, O là trung điểm cạnh huyền; trong tam giác tù, O ở ngoài. Ví dụ tam giác vuông có cạnh huyền 10 cm, bán kính đường tròn ngoại tiếp bằng 5 cm.

<div data-thcs-cd-application="GEO15MICRO_012">Vận dụng chưa tải.</div>

## 5. Phân biệt bốn tâm

### 5.1. Chọn đúng tính chất
<span id="bang-phan-biet-bon-tam-quan-trong"></span>
<span id="meo-ghi-nho"></span>
<span id="35-cach-chon-ung-tinh-chat"></span>

| Họ đường | Điểm đồng quy | Tính chất |
| --- | --- | --- |
| Trung tuyến | G | Tỉ số 2:1 từ đỉnh |
| Đường cao | H | Vuông góc cạnh đối diện |
| Phân giác trong | I | Cách đều ba cạnh |
| Trung trực | O | Cách đều ba đỉnh |

G,I luôn trong tam giác. H,O phụ thuộc loại tam giác. Đề cho một điểm cách đều hai đầu đoạn thẳng thì nghĩ tới trung trực; cho khoảng cách đến các cạnh bằng nhau và điểm trong góc thì nghĩ tới phân giác.

<div data-thcs-cd-application="GEO15MICRO_013">Vận dụng chưa tải.</div>

### 5.2. Đồng quy và trường hợp đặc biệt
<span id="36a-bon-inh-li-ong-quy-hieu-ung"></span>

Có bốn định lí đồng quy cho bốn họ ba đường, không phải mười hai đường luôn đồng quy một điểm. Trong tam giác cân, trung tuyến từ đỉnh cân cũng là đường cao, phân giác và nằm trên trung trực đáy; bốn tâm cùng thuộc đường thẳng này nhưng không nhất thiết trùng nhau. Trong tam giác đều, bốn tâm G,H,I,O trùng nhau. Chứng minh: áp dụng tính chất tam giác cân tại từng đỉnh, mỗi trung tuyến cũng là phân giác, đường cao và đường trung trực tương ứng; các họ đường trùng nhau, nên các điểm đồng quy trùng nhau. Vì G=I=O, trọng tâm tam giác đều cách đều ba cạnh và cũng cách đều ba đỉnh, nhưng khoảng cách đến cạnh không bằng khoảng cách đến đỉnh nói chung.

Ví dụ muốn chứng minh ba đường cao cùng đi qua một điểm P, chỉ cần xác định P là giao của hai đường cao; định lí đồng quy cho đường cao còn lại đi qua P. Không dùng hình vẽ như căn cứ.

<div data-thcs-cd-application="GEO15MICRO_015">Vận dụng chưa tải.</div>

**Ôn lại:**

<span id="1-ban-o-kien-thuc"></span>
<span id="minh-hoa-truc-quan"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="4-kien-thuc-lien-quan"></span>
<span id="7-loi-sai-thuong-gap"></span>
<span id="8-luyen-tap-tiep-theo"></span>
<span id="9-tu-kiem-tra-muc-o-san-sang"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>

[CĐ14 – Tam giác](../14-tam-giac/index.md) · [CĐ17 – Thales](../17-thales-dong-dang/index.md) · [CĐ19 – Đường tròn](../19-duong-tron/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

**Infographic 4 – Nhận dạng, dạng bài và lỗi sai**

![Infographic nhận dạng, dạng bài và lỗi sai Chuyên đề 15](../../assets/infographics/15/15-04-nhan-dang-dang-bai-loi-sai.svg)

### Dạng 1. Nhận dạng đường đặc biệt và tâm { #dang-1-nhan-dang-uong-ac-biet-va-tam }

### Dạng 2. Tính độ dài bằng tính chất trọng tâm { #dang-2-tinh-o-dai-bang-tinh-chat-trong-tam }

Ví dụ: biết `AM = 12 cm`, `G` là trọng tâm:

`AG = 8 cm`, `GM = 4 cm`.

### Dạng 3. Chứng minh một điểm là tâm nội tiếp { #dang-3-chung-minh-mot-iem-la-tam-noi-tiep }

Có thể chứng minh điểm đó là giao của hai đường phân giác trong. Nếu dùng tính chất cách đều, cần biết điểm **nằm trong tam giác** và cách đều ba cạnh; khi đó điểm nằm trên các phân giác trong và là tâm nội tiếp.

### Dạng 4. Chứng minh một điểm là tâm ngoại tiếp { #dang-4-chung-minh-mot-iem-la-tam-ngoai-tiep }

Chứng minh `OA = OB = OC` hoặc điểm nằm trên hai đường trung trực.

### Dạng 5. Xác định vị trí trực tâm / tâm ngoại tiếp { #dang-5-xac-inh-vi-tri-truc-tam-tam-ngoai-tiep }

Dựa vào loại tam giác: nhọn, vuông, tù.

### Dạng 6. Bài tổng hợp nhiều đường đặc biệt { #dang-6-bai-tong-hop-nhieu-uong-ac-biet }

Kết hợp trung điểm, vuông góc, phân giác, đường tròn hoặc đồng dạng.

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Trong Roadmap ôn thi vào lớp 10, chuyên đề này được xem là **kiến thức nền của nhiều bài hình học tổng hợp**.

Các kỹ năng cần chắc:
1. Nhận ra trung điểm → trung tuyến.
2. Nhận ra vuông góc → đường cao.
3. Dùng tính chất cách đều để nhận biết tâm nội tiếp / ngoại tiếp.
4. Kết hợp tâm ngoại tiếp với đường tròn.
5. Kết hợp đường đặc biệt với tam giác đồng dạng.

Mức ưu tiên ôn thi: **⭐⭐⭐⭐**.

---

Tham chiếu vị trí bài luyện: giữ mapping CT15 hiện hữu trong hooks/entrance10_links_r20.py; kiểm nội dung thực, bài đại diện còn thiếu và đích mở ở bước coverage. Mức ưu tiên là Roadmap, không suy thành tần suất đề thi.
