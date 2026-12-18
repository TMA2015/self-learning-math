# Chuyên đề 17 – Định lý Thales và tam giác đồng dạng { #chuyen-e-17-inh-ly-thales-va-tam-giac-ong-dang }

Từ một đường song song trong tam giác, ta có thể tìm được các đoạn tỉ lệ mà không đo trực tiếp. Từ tỉ lệ và góc, ta còn nhận ra những tam giác có cùng hình dạng dù kích thước khác nhau.

## 1. Định lí Thales

### 1.1. Tỉ số và Thales thuận
<span id="31-inh-ly-thales-thuan"></span>
<span id="1-inh-ly-thales-trong-tam-giac"></span>

Tỉ số hai đoạn thẳng là tỉ số độ dài khi đã đổi về cùng đơn vị. Chẳng hạn 3 cm và 60 mm có tỉ số 1:2. Hai cặp đoạn thẳng tỉ lệ khi tỉ số của cặp thứ nhất bằng tỉ số của cặp thứ hai, chẳng hạn \(6/9=10/15=2/3\). Cần giữ thứ tự tương ứng; không lấy tỉ số đoạn này với một đoạn không tương ứng ở cặp kia.

![Định lí Thales trong tam giác](../../assets/geometry/17/17-thales-v1.svg)

> **TÍNH CHẤT — Thales thuận**
>
> Trong tam giác ABC, D nằm trong cạnh AB, E nằm trong cạnh AC và \(DE\parallel BC\), thì
> \[
> \frac{AD}{AB}=\frac{AE}{AC},\quad \frac{AD}{DB}=\frac{AE}{EC},\quad \frac{DB}{AB}=\frac{EC}{AC}.
> \]

Ví dụ AD=3 cm, AB=5 cm, AC=10 cm. Từ song song suy ra \(AE/10=3/5\), nên AE=6 cm, EC=4 cm. Kiểm \(AD/DB=3/2=AE/EC\). Có thể đảo cả hai phân số, nhưng không đảo chỉ một vế.

**Đo gián tiếp.** Bố trí tam giác CAB với D thuộc CA, E thuộc CB và DE song song AB; có thể xác nhận song song bằng hai đường cùng vuông góc với một đường thẳng. Nếu CD=18 m, CA=45 m, CE=20 m thì \(CE/CB=CD/CA=2/5\), suy ra CB=50 m, EB=30 m mà không cần đo trực tiếp EB. Khi bố trí thực địa phải bảo đảm đo được ba đoạn đã cho và đúng các quan hệ thẳng hàng, song song.

<div data-thcs-cd-application="GEO17MICRO_003">Vận dụng chưa tải.</div>

### 1.2. Thales đảo
<span id="32-inh-ly-thales-ao"></span>

> **QUY TẮC — Nhận biết song song**
>
> Với D,E nằm trong hai cạnh AB,AC của tam giác, nếu \(AD/AB=AE/AC\) hoặc \(AD/DB=AE/EC\) thì \(DE\parallel BC\).

Ví dụ AD=2, DB=3, AE=4, EC=6 (cùng đơn vị). Hai tỉ số đều bằng 2/3, suy ra DE song song BC. Tỉ số phải đúng các đoạn tương ứng và các mẫu khác 0. Đây là chiều đảo, không cần biết trước song song.

**Hai đường song song qua một điểm.** P nằm giữa B, C. Qua P kẻ PD song song AC (D thuộc AB), PE song song AB (E thuộc AC). Từ tam giác BAC và tam giác CAB suy ra

$$
\frac{AD}{AB}=\frac{CP}{BC},\qquad
\frac{AE}{AC}=\frac{BP}{BC}.
$$

Cộng hai đẳng thức, được \(AD/AB+AE/AC=1\). Ví dụ AB=20, AC=25, BC=30, BP=12 thì AD=12, AE=10. Tứ giác ADPE là hình bình hành vì có hai cặp cạnh đối song song.

<div data-thcs-cd-application="GEO17MICRO_002">Vận dụng chưa tải.</div>

## 2. Trung bình và phân giác

### 2.1. Đường trung bình
<span id="33-uong-trung-binh-cua-tam-giac"></span>
<span id="2-uong-trung-binh-trong-tam-giac"></span>

![Đường trung bình](../../assets/geometry/17/17-duong-trung-binh-v1.svg)

> **TÍNH CHẤT — Đường trung bình tam giác**
>
> Nếu M,N là trung điểm AB,AC thì MN song song BC và \(MN=BC/2\).

Thales đảo cho song song vì hai tỉ số đều bằng 1/2. Lấy P là trung điểm BC; NP song song AB, nên BMNP là hình bình hành, MN=BP=BC/2. Nếu BC=14 cm thì MN=7 cm.

Ngược lại, qua trung điểm M của AB kẻ đường song song BC, cắt AC tại N. Thales thuận cho AN/AC=AM/AB=1/2, nên N là trung điểm AC.

Nối ba trung điểm của một tam giác tạo thành tam giác có các cạnh bằng một nửa ba cạnh ban đầu; chu vi cũng bằng một nửa. Trong hình thang ABCD với AB song song CD, nối trung điểm M của AD và N của BC, gọi K là trung điểm AC. Áp dụng đường trung bình trong ADC và ABC: MK song song CD, KN song song AB, nên M, K, N thẳng hàng. K nằm giữa M và N, do đó \(MN=(AB+CD)/2\). Đây là cách suy ra tính chất đường trung bình hình thang.

**Kết hợp trọng tâm.** G là trọng tâm tam giác ABC, M là trung điểm BC. Qua G kẻ đường song song AB cắt MB tại P. Trong tam giác MAB, \(MP/MB=MG/MA=1/3\), nên \(BP=2MB/3=BC/3\).

**Kết hợp đường cao.** Tam giác ABC vuông tại A, H là chân đường cao từ A xuống BC, I và K là trung điểm AH và HB. IK là đường trung bình tam giác AHB nên IK song song AB, suy ra IK vuông góc AC. Trong tam giác AKC, AH vuông góc KC và KI vuông góc AC; I là giao hai đường cao. Vì vậy CI vuông góc AK.

<div data-thcs-cd-application="GEO17MICRO_004">Vận dụng chưa tải.</div>

### 2.2. Đường phân giác trong
<span id="33a-tinh-chat-uong-phan-giac-trong-tam-giac"></span>

> **TÍNH CHẤT — Phân giác chia cạnh đối diện**
>
> Với D nằm trong cạnh BC, AD là phân giác trong góc A khi và chỉ khi \(\frac{BD}{DC}=\frac{AB}{AC}\).

Ví dụ AB=6 cm, AC=9 cm, BC=10 cm. Vì AD là phân giác, BD:DC=2:3; lại có BD+DC=10 cm, nên BD=4 cm, DC=6 cm.

Giải thích chiều thuận: qua C kẻ đường song song AD, cắt tia BA tại E (A nằm giữa B,E). Góc ACE bằng CAD và góc CEA bằng DAB. Do AD là phân giác, hai góc ấy bằng nhau, nên tam giác ACE cân tại A, AE=AC. Thales trong tam giác BCE cho BD/DC=BA/AE=BA/AC. Chiều đảo: phân giác trong thực sự cắt BC tại một điểm có đúng tỉ số đó; điểm chia trong với tỉ số dương cho trước là duy nhất. Không áp dụng máy móc cho phân giác ngoài.

**Tỉ số diện tích.** Hai tam giác ABD và ACD có cùng chiều cao hạ từ A xuống BC. Nếu AD là phân giác trong thì \(S_{ABD}/S_{ACD}=BD/DC=AB/AC\). Ví dụ AB=12, AC=18, BC=20, ta có BD:DC=2:3; BD=8, DC=12. Nếu diện tích ABC là 75 thì diện tích ABD là 30, ACD là 45.

**Phối hợp Thales đảo.** M thuộc phần trong cạnh BC. Trong tam giác AMB và AMC, lần lượt kẻ phân giác MD, ME của các góc tại M, D thuộc AB, E thuộc AC. Khi đó \(AD/DB=AM/MB\) và \(AE/EC=AM/MC\). Nếu MB=MC, hai tỉ số bằng nhau, suy ra DE song song BC theo Thales đảo. Ngược lại, nếu DE song song BC, Thales thuận cho hai tỉ số bằng nhau, suy ra MB=MC.

<div data-thcs-cd-application="GEO17MICRO_005">Vận dụng chưa tải.</div>

## 3. Hai tam giác đồng dạng

### 3.1. Định nghĩa và thứ tự
<span id="34-tam-giac-ong-dang"></span>
<span id="3-tam-giac-ong-dang"></span>

![Hai tam giác đồng dạng](../../assets/geometry/17/17-tam-giac-dong-dang-v1.svg)

> **ĐỊNH NGHĨA — Tam giác đồng dạng**
>
> Hai tam giác đồng dạng khi các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ. Viết \(\triangle ABC\sim\triangle DEF\) nghĩa là A ứng D, B ứng E, C ứng F, và \(AB/DE=BC/EF=CA/FD=k>0\).

Đổi thứ tự hai tam giác thì tỉ số là 1/k. Hai tam giác bằng nhau đồng dạng với k=1. Đồng dạng có tính bắc cầu, tỉ số nhân với nhau. Nếu k=2/3 và BC=8 cm thì EF=12 cm.

<div data-thcs-cd-application="GEO17MICRO_008">Vận dụng chưa tải.</div>

### 3.2. Đường song song tạo tam giác đồng dạng
<span id="moi-lien-he-giua-thales-va-ong-dang"></span>

Nếu D,E nằm trong AB,AC và DE song song BC, các góc tương ứng của ADE và ABC bằng nhau. Kẻ qua E đường song song AB cắt BC tại P. BDEP là hình bình hành, DE=BP. Theo Thales, \(CP/CB=CE/CA\); suy ra \(DE/BC=BP/BC=1-CE/CA=AE/AC=AD/AB\). Vậy \(\triangle ADE\sim\triangle ABC\) theo định nghĩa và

$$
AD/AB=AE/AC=DE/BC.
$$

Kết luận đồng dạng còn đúng nếu đường song song cắt hai tia kéo dài tương ứng hoặc hai tia đối qua A, miễn tạo thành tam giác không suy biến. Không dùng tỉ số đoạn chia trong khi điểm nằm ngoài cạnh.

<div data-thcs-cd-application="GEO17MICRO_001">Vận dụng chưa tải.</div>

### 3.3. Ba trường hợp đồng dạng
<span id="35-ba-truong-hop-ong-dang"></span>
<span id="ba-truong-hop-ong-dang-can-nho"></span>

> **QUY TẮC — Ba tiêu chuẩn**
>
> c.c.c: ba cặp cạnh tương ứng tỉ lệ. c.g.c: hai cặp cạnh tương ứng tỉ lệ và góc xen giữa bằng nhau. g.g: hai cặp góc tương ứng bằng nhau.

Ví dụ hai tam giác có cạnh 3,4,5 và 6,8,10 đồng dạng c.c.c với tỉ số 1/2. Nếu AB/DE=AC/DF và góc BAC bằng EDF, dùng c.g.c. Nếu góc A bằng D và góc B bằng E, dùng g.g; góc thứ ba tự bằng nhau. Không dùng hai cạnh và một góc không xen giữa như tiêu chuẩn chung.

**Tìm cạnh còn thiếu trước khi chứng minh.** Tam giác ABC có chu vi 24 cm, AB=6 cm, BC=8 cm; tam giác DEF có chu vi 36 cm, DE=9 cm, EF=12 cm. Tính AC=10 cm, DF=15 cm; ba tỉ số tương ứng đều bằng 2/3 nên hai tam giác đồng dạng theo c.c.c.

**Hai tam giác có cạnh tương ứng đổi thứ tự.** D thuộc AB, E thuộc AC; nếu AD/AC=AE/AB thì góc DAE bằng góc CAB, suy ra \(\triangle ADE\sim\triangle ACB\) theo c.g.c. Không mặc định D tương ứng B chỉ vì D nằm trên AB.

<div data-thcs-cd-application="GEO17MICRO_010">Vận dụng chưa tải.</div>

<div data-thcs-cd-application="GEO17MICRO_011">Vận dụng chưa tải.</div>

<div data-thcs-cd-application="GEO17MICRO_012">Vận dụng chưa tải.</div>

### 3.4. Tam giác vuông đồng dạng

Hai tam giác vuông đồng dạng khi có một cặp góc nhọn bằng nhau (g.g), hoặc hai cặp cạnh góc vuông tỉ lệ (c.g.c). Nếu cạnh huyền và một cạnh góc vuông tương ứng tỉ lệ k, theo Pythagore, cạnh góc vuông còn lại cũng tỉ lệ k, nên đồng dạng. Ví dụ hai tam giác vuông có cạnh huyền 5,10 và cạnh góc vuông tương ứng 3,6 thì đồng dạng. Phải xác nhận cả hai đều vuông.

## 4. Hệ quả và ứng dụng

### 4.1. Tỉ số chu vi, diện tích
<span id="35a-ti-so-ong-dang-va-cac-he-qua-o-luong"></span>

> **CÔNG THỨC — Tỉ số đo lường**
>
> Hai tam giác đồng dạng theo k có tỉ số chu vi, đường cao, trung tuyến và phân giác tương ứng bằng k; tỉ số diện tích bằng \(k^2\).

Chu vi là tổng các cạnh. Để chứng minh tỉ số trung tuyến, lấy M, N lần lượt là trung điểm BC, EF trong hai tam giác ABC và DEF đồng dạng theo k. Khi đó BM/EN=BC/EF=k và AB/DE=k, góc ABM bằng góc DEN. Theo c.g.c, ABM đồng dạng DEN, suy ra AM/DN=k. Với phân giác, hai góc ở đỉnh tương ứng bằng nhau nên các nửa góc cũng bằng nhau; dùng g.g cho hai tam giác nhỏ chứa phân giác. Với đường cao, hai tam giác vuông tạo bởi các đường cao tương ứng đồng dạng vì có thêm một cặp góc nhọn bằng nhau (chẳng hạn khi chân đường cao nằm trong cạnh). Diện tích là nửa tích đáy và chiều cao, cả hai độ dài cùng thay đổi theo k. Ví dụ k=2/3, diện tích tam giác thứ hai 45 cm² thì diện tích tam giác thứ nhất là 20 cm².

<div data-thcs-cd-application="GEO17MICRO_013">Vận dụng chưa tải.</div>

### 4.2. Hình đồng dạng và tỉ lệ bản vẽ

Hình đồng dạng phối cảnh qua tâm O với tỉ số k>0 được tạo bằng cách lấy M' trên tia OM sao cho OM'=kOM, điểm O giữ nguyên. k>1 là phóng to, 0<k<1 là thu nhỏ. Hai hình đồng dạng nếu một hình bằng một hình đồng dạng phối cảnh của hình kia; có thể quay, dịch chuyển hoặc lật mà vẫn giữ hình dạng. Mọi hình vuông đều đồng dạng với nhau; hai hình chữ nhật chỉ đồng dạng khi tỉ số hai kích thước tương ứng bằng nhau.

Bản vẽ tỉ lệ 1:100, đoạn 3 cm biểu diễn 300 cm=3 m thực tế. Kéo dãn một chiều không bảo toàn hình dạng. Muốn kiểm tra đồng dạng phối cảnh, nối các điểm tương ứng, tìm tâm chung O và kiểm tra cùng tỉ số dương OM'/OM trên các tia tương ứng. Hai tam giác đều bất kì đồng dạng, nhưng nếu đặt lệch hướng thì không nhất thiết đồng dạng phối cảnh theo vị trí đang cho.

<div data-thcs-cd-application="GEO17MICRO_014">Vận dụng chưa tải.</div>

<div data-thcs-cd-application="GEO17MICRO_015">Vận dụng chưa tải.</div>

### 4.3. Chọn công cụ
<span id="36-quy-trinh-chon-cong-cu"></span>
<span id="meo-giai-bai"></span>

Có song song thì xét Thales hoặc đồng dạng; có tỉ lệ đúng thì xét Thales đảo; có trung điểm thì xét đường trung bình; có hai góc tương ứng bằng nhau thì xét g.g. Muốn chứng minh tích, đưa về tỉ số với mẫu dương rồi tìm đúng tam giác. Ví dụ ADE đồng dạng ABC cho AD/AB=AE/AC, suy ra AD·AC=AE·AB. Không suy tỉ số từ hình vẽ.

**Đo chiều cao và khoảng cách bằng đồng dạng.** Một cọc thẳng đứng cao 1,5 m có bóng 2 m, cùng lúc bóng cây thẳng đứng trên nền ngang dài 8 m. Hai tam giác vuông có tia sáng song song nên đồng dạng, chiều cao cây là 1,5 × 8/2 = 6 m. Nếu đo bằng đường ngắm, phải lấy chênh lệch chiều cao so với mắt: mắt cao 1,5 m, cọc cao 2 m cách mắt theo phương ngang 1 m, cây cách mắt 12 m; đỉnh cọc và đỉnh cây cùng trên tia ngắm. Từ đồng dạng, phần chiều cao cây trên tầm mắt là (2−1,5)×12/1=6 m, cây cao 7,5 m.

**Hai dây chéo giữa hai cột.** Hai cột cao 4 m và 6 m đặt trên cùng mặt đất ngang, nối đỉnh mỗi cột với chân cột kia. Gọi giao điểm hai dây là I, chân đường vuông góc từ I xuống đất là H, khoảng cách hai chân cột là L. Gọi h=IH; đồng dạng theo g.g cho hai đoạn từ H đến hai chân cột có độ dài lần lượt hL/6 và hL/4. Tổng bằng L nên h/6+h/4=1, suy ra h=12/5 m. Cần xác định đúng hai tam giác vuông có chung chiều cao h.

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

Tự luận theo SGK: [kết hợp phân giác và đường song song để tính độ dài, chứng minh tỉ số](../../hoc-theo-lop/lop-8/chuong-iv/tu-luan/?pilotItem=THCS-G8-CHIV-B17-W02#thcs-g8-chiv-b17-w02).

[CĐ14 – Tam giác](../14-tam-giac/index.md) · [CĐ16 – Tứ giác](../16-tu-giac/index.md) · [CĐ18 – Hệ thức lượng](../18-he-thuc-luong/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

**Infographic – Dạng bài, hệ thức và lỗi sai**

![Dạng bài trọng tâm, hệ thức tích và lỗi sai Chuyên đề 17](../../assets/infographics/17/17-04-dang-bai-he-thuc-loi-sai.svg)

### Dạng 1. Tính độ dài bằng định lý Thales { #dang-1-tinh-o-dai-bang-inh-ly-thales }

Lập đúng tỉ lệ giữa các đoạn tương ứng rồi giải phương trình.

### Dạng 2. Chứng minh hai đường thẳng song song { #dang-2-chung-minh-hai-uong-thang-song-song }

Dùng Thales đảo sau khi chứng minh được các tỉ số cần thiết.

### Dạng 3. Đường trung bình { #dang-3-uong-trung-binh }

Khai thác trung điểm để suy ra song song và độ dài bằng nửa cạnh thứ ba.

### Dạng 4. Chứng minh hai tam giác đồng dạng { #dang-4-chung-minh-hai-tam-giac-ong-dang }

Chọn một trong ba tiêu chuẩn `g-g`, `c-g-c`, `c-c-c`.

### Dạng 5. Tính độ dài bằng đồng dạng { #dang-5-tinh-o-dai-bang-ong-dang }

Sau khi có đồng dạng, viết đúng tỉ số các cạnh tương ứng.

### Dạng 6. Chứng minh hệ thức tích { #dang-6-chung-minh-he-thuc-tich }

Biến hệ thức tích thành tỉ số, sau đó tìm hai tam giác đồng dạng thích hợp.

### Dạng 7. Bài tổng hợp { #dang-7-bai-tong-hop }

Kết hợp song song → góc bằng nhau → đồng dạng → tỉ lệ → kết luận.

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Trong Roadmap ôn thi vào lớp 10, đây là một chuyên đề nền tảng có mức ưu tiên rất cao.

Các kỹ năng cần chắc:
1. Chứng minh hai tam giác đồng dạng.
2. Tính hoặc chứng minh tỉ số đoạn thẳng.
3. Chứng minh một hệ thức tích.
4. Chứng minh song song bằng Thales đảo.
5. Dùng đồng dạng làm bước trung gian trong bài đường tròn.

Mức ưu tiên ôn thi: **⭐⭐⭐⭐⭐**.

---

Tham chiếu vị trí bài luyện: giữ mapping CT17 hiện hữu trong hooks/entrance10_links_r20.py; kiểm nội dung thực, dạng thiếu đại diện và đích mở ở bước coverage. Mức ưu tiên là Roadmap, không suy thành tần suất đề thi.
