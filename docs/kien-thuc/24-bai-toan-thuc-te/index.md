# Chuyên đề 24 – Bài toán thực tế và mô hình hóa { #chuyen-e-24-bai-toan-thuc-te-va-mo-hinh-hoa }

Từ một tình huống thực tế, em chuyển dữ kiện thành quan hệ toán học, giải, kiểm tra điều kiện rồi trả lời bằng lời. Mô hình có giả định; đáp số trong mô hình có thể chỉ là xấp xỉ ngoài đời.

## 1. Từ tình huống đến mô hình

### 1.1. Đọc đề và xác định đại lượng

<span id="31-mo-hinh-hoa-toan-hoc"></span>
<span id="32-oc-e-theo-ai-luong"></span>

Mô hình hóa là quá trình biến một tình huống thực tế thành ngôn ngữ toán học.

Một lời giải đầy đủ thường có 4 lớp:

1. **Tình huống thực tế**
2. **Mô hình toán học**
3. **Giải mô hình**
4. **Diễn giải kết quả**

Với đề nhiều chữ, hãy lập bảng:

| Đại lượng | Đã biết | Chưa biết | Đơn vị |
|---|---:|---:|---|
| Quãng đường | ... | ... | km |
| Vận tốc | ... | ... | km/h |
| Thời gian | ... | ... | h |

Cách này giúp tránh bỏ sót dữ kiện.

> **QUY TẮC — Đọc đề**
>
> Tách đại lượng đã biết, cần tìm, đơn vị và quan hệ; lập bảng nếu có nhiều dữ kiện.

<div data-thcs-cd-application="MOD24MICRO_001">Vận dụng chưa tải.</div>

### 1.2. Đặt ẩn, giả định và đổi đơn vị

<span id="31a-gia-inh-va-gioi-han-cua-mo-hinh"></span>
<span id="33-at-an"></span>

Mô hình toán học thường **đơn giản hóa thực tế**. Trước khi lập công thức hoặc phương trình, nên xác định các giả định đang dùng, chẳng hạn:

- vận tốc được coi là không đổi trên một chặng;
- năng suất được coi là không đổi;
- vật thể được coi là hình khối lý tưởng;
- tỉ lệ, giá hoặc lãi suất được coi là không đổi trong khoảng đang xét.

Nếu giả định thay đổi thì kết quả có thể thay đổi. Vì vậy cần phân biệt:

- **kết quả chính xác trong mô hình**;
- **giá trị xấp xỉ trong thực tế** sau đo đạc, làm tròn hoặc đơn giản hóa.

> Không nên làm tròn quá sớm ở các bước trung gian; giữ đủ chữ số rồi làm tròn ở kết quả cuối theo yêu cầu của đề.

Một cách đặt ẩn tốt cần có:
- đại lượng rõ ràng;
- đơn vị;
- điều kiện.

Ví dụ:

`Gọi x (km/h) là vận tốc của xe, x > 0.`

90 phút=1,5 giờ; 72 km/h=20 m/s. Với số lượng người hoặc sản phẩm, ẩn là số nguyên không âm; thời gian thường dương. Không dùng một điều kiện cố định cho mọi ẩn.

<div data-thcs-cd-application="MOD24MICRO_004">Vận dụng chưa tải.</div>

<div data-thcs-cd-application="MOD24MICRO_006">Vận dụng chưa tải.</div>

## 2. Tỉ lệ và phần trăm

### 2.1. Tỉ lệ thuận, nghịch và giá trị gốc

<span id="36-bai-toan-phan-tram"></span>

Nếu tăng `p%`:

`giá mới = giá cũ × (1 + p%)`

Nếu giảm `p%`:

`giá mới = giá cũ × (1 - p%)`

Cần đặc biệt chú ý **giá trị gốc** mà phần trăm được tính trên đó.

> **CÔNG THỨC — Hệ số thay đổi**
>
> Tăng p%: nhân với 1+p/100; giảm p%: nhân với 1−p/100.

Với 800 000 đồng giảm 15%, trả 680 000 đồng. Nếu sau giảm 20% còn 960 000 đồng, giá ban đầu 960 000/0,8=1 200 000 đồng. Khi giá một đơn vị cố định, tổng tiền tỉ lệ thuận số lượng; với quãng đường cố định và vận tốc dương, thời gian tỉ lệ nghịch vận tốc.

Nếu đơn giá thay đổi theo từng bậc, hãy chia số lượng thành các phần theo đúng giới hạn của từng bậc, tính tiền mỗi phần rồi cộng lại. Không lấy toàn bộ số lượng nhân với đơn giá của bậc cuối.

**Ví dụ.** Một bảng giá nước giả định tính 10 m³ đầu tiên với giá 6 000 đồng/m³, 10 m³ tiếp theo với giá 8 000 đồng/m³ và phần vượt 20 m³ với giá 10 000 đồng/m³. Với 23 m³, tiền nước (chưa tính phụ phí) là

$$
10\cdot6\,000+10\cdot8\,000+3\cdot10\,000=170\,000
$$

đồng. Kiểm tra \(10+10+3=23\) m³.

<div data-thcs-cd-application="MOD24MICRO_007">Vận dụng chưa tải.</div>

<div data-thcs-cd-application="MOD24MICRO_009">Vận dụng chưa tải.</div>

### 2.2. Thay đổi liên tiếp

<span id="36a-thay-oi-phan-tram-lien-tiep"></span>

Khi một đại lượng thay đổi nhiều lần, phải nhân các **hệ số thay đổi** theo thứ tự, không cộng/trừ các phần trăm một cách máy móc.

Ví dụ tăng `10%` rồi giảm `10%`:

`giá cuối = giá đầu × 1,10 × 0,90 = 0,99 × giá đầu`

Vì vậy giá cuối thấp hơn giá đầu `1%`, không trở lại đúng giá ban đầu.

**Bài toán ngược.** Một sản phẩm giảm 20%, rồi giảm thêm 5% trên giá đã giảm, người mua trả 456 nghìn đồng. Gọi x là giá niêm yết (nghìn đồng, x>0): \(0{,}8\cdot0{,}95x=456\), suy x=600. Tổng mức giảm là 24%, không phải 25%.

**Hai khoản tiền có mức thay đổi khác nhau.** Hai khoản gửi giả định có tổng vốn 200 triệu đồng, lãi đơn trong một năm lần lượt 4% và 6%, tổng lãi 10,4 triệu. Gọi x triệu đồng là khoản hưởng 6%, \(0\le x\le200\), khoản còn lại 200−x. Lập \(0{,}06x+0{,}04(200-x)=10{,}4\), suy x=120. Kiểm lãi hai khoản: 7,2+3,2=10,4. Bài hai mặt hàng có mức giảm khác nhau cũng lập tương tự, nhưng dùng hệ số giá sau giảm, không dùng hệ số lãi.

**Lãi kép và khoản gửi thêm (mô hình giả định).** Gửi 100 triệu đồng, sau một năm nhập lãi rồi gửi thêm 50 triệu, cuối năm thứ hai có 176 triệu. Giả sử cùng lãi suất dương mỗi năm và không có phí, đặt \(t=1+r>1\), r là lãi suất viết dạng thập phân. Phương trình \((100t+50)t=176\) có nghiệm 1,1 và −1,6. Lấy t=1,1, tức 10%/năm. Kiểm: năm đầu 110 triệu, thêm 50 triệu, năm sau 176 triệu. Không lấy 150 triệu nhân cùng một hệ số hai năm vì khoản gửi thêm chỉ hưởng lãi một năm.

**Ba mô hình thực tế**

- **Chuyển động:** \(S=vt,\ v=S/t,\ t=S/v\). Dấu hiệu: quãng đường, vận tốc, thời gian. Đổi đơn vị trước khi lập phương trình.
- **Năng suất:** Công việc = năng suất × thời gian. Có thể quy ước toàn bộ công việc bằng 1; làm một mình hết \(a\) giờ thì năng suất mỗi giờ là \(1/a\). Chỉ dùng mô hình này khi giả thiết năng suất không đổi.
- **Phần trăm:** Tăng \(p\%\): giá mới = giá cũ × \((1+p\%)\). Giảm \(p\%\): giá mới = giá cũ × \((1-p\%)\). Xác định phần trăm tính trên giá trị gốc nào. Giảm 20% rồi giảm tiếp 10% không bằng giảm trực tiếp 30%.

Lập bảng đại lượng → chọn ẩn → ghi điều kiện → lập quan hệ.

## 3. Chuyển động và năng suất

### 3.1. Chuyển động đều

<span id="34-bai-toan-chuyen-ong"></span>

Trong **chuyển động đều**, hoặc khi `v` là vận tốc trung bình phù hợp trên toàn quãng đường đang xét, dùng:

`S = v × t`

`v = S/t`

`t = S/v`

Luôn đổi đơn vị trước khi lập phương trình.

> Không lấy trung bình cộng các vận tốc một cách máy móc. Nếu đi các chặng với vận tốc khác nhau, hãy tính **tổng quãng đường / tổng thời gian** để tìm vận tốc trung bình, trừ khi đề có điều kiện đặc biệt cho phép cách khác.

![Quãng đường, vận tốc, thời gian](../../assets/modeling/24/24-quang-duong-van-toc-thoi-gian.svg)

Hai xe đi ngược chiều, gặp nhau: tổng quãng đường bằng khoảng cách ban đầu. Đi cùng chiều, đuổi kịp: hiệu quãng đường bằng khoảng cách ban đầu.

**Ví dụ – Xuất phát lệch giờ.** Xe A chạy 36 km/h, xuất phát trước xe B 30 phút. Xe B xuất phát cùng nơi, cùng hướng, chạy 54 km/h. Gọi t là số giờ tính từ lúc B xuất phát. Khi đuổi kịp, \(54t=36(t+0{,}5)\), nên t=1 giờ; hai xe đi được 54 km. Nếu chọn thời gian kể từ A xuất phát thì phải đổi thời gian của B thành t−0,5 và yêu cầu t≥0,5.

**Ví dụ – Đến nơi lệch giờ.** Hai xe đi cùng quãng đường, cùng xuất phát; xe nhanh đi 2 giờ, xe chậm đi 2,5 giờ; vận tốc chênh 10 km/h. Gọi v>0 là vận tốc xe chậm. Lập \(2(v+10)=2{,}5v\), suy v=40 km/h, xe nhanh 50 km/h, quãng đường 100 km.

Với xuôi/ngược dòng, vận tốc thực là vận tốc riêng cộng/trừ vận tốc dòng, cần vận tốc riêng lớn hơn vận tốc dòng để đi ngược. Nếu nghỉ dọc đường, thời gian hành trình gồm cả thời gian nghỉ. Chẳng hạn cách nhau 120 km, đi về phía nhau với 40 và 60 km/h, cùng xuất phát, gặp sau 120/(40+60)=1,2 giờ.

**Tìm vận tốc qua thời gian đi và về.** Ca nô đi 48 km xuôi dòng rồi về 48 km ngược dòng, dòng chảy 2 km/h, tổng thời gian chạy 7 giờ. Gọi v là vận tốc riêng (km/h), \(v>2\). Lập \(48/(v+2)+48/(v-2)=7\); khử mẫu được \(7v^2-96v-28=0\). Nghiệm 14 và \(-2/7\); lấy 14. Kiểm thời gian 3+4=7 giờ. Nếu tổng thời gian gồm cả nghỉ thì trừ thời gian nghỉ trước khi lập phương trình.

### 3.2. Năng suất và công việc

<span id="35-bai-toan-nang-suat"></span>

Trong mô hình năng suất **không đổi**, ta dùng:

`Công việc = năng suất × thời gian`

Nếu hoàn thành toàn bộ công việc thì có thể quy ước:

`Công việc = 1`

Ví dụ, nếu một người làm việc với năng suất không đổi và một mình hoàn thành công việc trong `a` giờ (`a > 0`) thì năng suất mỗi giờ là:

`1/a`

> **CÔNG THỨC — Năng suất chung**
>
> Khi hai người làm đồng thời, không cản trở nhau và năng suất không đổi, cộng các năng suất theo cùng đơn vị.

Một người làm xong trong 6 giờ, người kia 3 giờ: mỗi giờ cùng làm 1/6+1/3=1/2 công việc, xong sau 2 giờ. Không cộng hai thời gian hoàn thành riêng.

**Ví dụ – Sớm hạn và vượt kế hoạch.** Một tổ dự kiến làm trong 20 ngày với x sản phẩm/ngày; thực tế mỗi ngày làm thêm 3 sản phẩm, hoàn thành sau 18 ngày và vượt kế hoạch 12 sản phẩm. Lập \(18(x+3)=20x+12\), suy x=21. Kế hoạch 420 sản phẩm; thực tế 432. Không dùng phương trình 18(x+3)=20x nếu đề nói vượt kế hoạch.

**Cùng tổng khối lượng, thay đổi số đơn vị.** Dự kiến dùng n xe chở đều 96 tấn hàng. Bớt hai xe thì mỗi xe còn lại phải chở thêm 4 tấn, giả sử đủ tải. Điều kiện n nguyên, n>2. Lập \(96/(n-2)-96/n=4\), được \(n^2-2n-48=0\); nghiệm 8 và −6, chỉ nhận 8 xe. Kiểm: trước 12 tấn/xe, sau 16 tấn/xe. Bài năng suất cố định tổng số sản phẩm cũng dùng hai thương tương tự.

**Hai người cùng làm, biết chênh thời gian riêng.** Người thứ nhất làm riêng nhanh hơn người thứ hai 3 giờ; cùng làm xong trong 2 giờ. Gọi x>0 là thời gian riêng của người thứ nhất, thời gian thứ hai x+3. Lập \(1/x+1/(x+3)=1/2\), được \(x^2-x-6=0\), nghiệm 3 và −2. Lấy 3 giờ và 6 giờ, kiểm \(1/3+1/6=1/2\).

## 4. Phương trình và hệ phương trình

### 4.1. Một ẩn và ràng buộc

<span id="37-bai-toan-lap-phuong-trinh-he"></span>

Dùng phương trình khi có thể chọn một ẩn chính và thiết lập được một quan hệ đủ để xác định ẩn đó.

Dùng hệ phương trình khi cần dùng từ hai ẩn trở lên và có đủ các quan hệ độc lập để xác định các ẩn. Số đại lượng chưa biết tự nó **không quyết định** phải dùng phương trình hay hệ phương trình; điều quan trọng là cách chọn ẩn và số quan hệ độc lập có thể lập được.

Quy trình:
1. đặt ẩn;
2. lập quan hệ;
3. giải;
4. kiểm tra điều kiện;
5. kết luận.

Với bài toán lớp 6 có thể tìm trực tiếp bằng phép tính ngược, không cần lập phương trình. Ví dụ, một quầy bán vé đồng giá 25 000 đồng/vé. Buổi sáng bán được 40 vé, cả ngày thu 1 750 000 đồng. Cả ngày bán \(1\,750\,000:25\,000=70\) vé; buổi chiều bán \(70-40=30\) vé. Kiểm tra \((40+30)\cdot25\,000=1\,750\,000\) đồng.

Một số cộng 7 bằng 25: x+7=25, x=18.

**Pha trộn và bảo toàn lượng chất.** Trộn dung dịch muối 10% và 25% để có 300 g dung dịch 16%. Gọi x là số gam loại 25%, \(0<x<300\), lượng loại 10% là 300−x. Tổng lượng muối không đổi: \(0{,}25x+0{,}10(300-x)=0{,}16\cdot300\). Giải x=120 g, còn 180 g loại 10%. Kiểm 30+18=48 g. Nếu thêm nước vào 200 g dung dịch 15%, lượng muối vẫn 30 g; muốn nồng độ 10% thì \(30=0{,}10(200+x)\), x=100 g nước. Phải dùng khối lượng sau khi thêm, không lấy trung bình cộng nồng độ.

**Chi phí và điểm hòa vốn.** Gói A có phí cố định 40 nghìn đồng và 2 nghìn đồng mỗi phút; gói B có phí 16 nghìn đồng và 3 nghìn đồng mỗi phút. Với x phút không âm, \(40+2x=16+3x\) cho x=24; cả hai giá 88 nghìn đồng. Đây là điểm hai mô hình chi phí bằng nhau. Nếu yêu cầu chọn gói rẻ hơn, xét hiệu hai chi phí hoặc so sánh đồ thị trong miền thực tế.

**Tìm ngược đơn giá theo bậc.** Giả định 50 đơn vị đầu tính giá p đồng/đơn vị, 30 đơn vị tiếp theo giá p+200; dùng 80 đơn vị, tổng hóa đơn sau thuế giả định 10% là 182 600 đồng. Phương trình \(1{,}1[50p+30(p+200)]=182600\), suy \(80p+6000=166000\), p=2000 đồng. Đây chỉ là số liệu mô hình bài toán, không phải biểu giá thực tế. Kiểm hóa đơn bằng cách tính từng bậc. Bài giới hạn ngân sách: có 100 000 đồng, mỗi quyển 12 000 đồng, số quyển n nguyên không âm thỏa 12 000n≤100 000; mua nhiều nhất 8 quyển. Kiểm 9 quyển vượt ngân sách.

<div data-thcs-cd-application="MOD24MICRO_010">Vận dụng chưa tải.</div>

### 4.2. Hai ẩn và hai quan hệ

Bán 120 vé gồm x vé người lớn giá 80 000 đồng, y vé trẻ em giá 50 000 đồng, doanh thu 8 100 000 đồng. x,y nguyên không âm. Lập x+y=120 và 80000x+50000y=8100000. Trừ 50 000 lần phương trình đầu khỏi phương trình tiền: 30000x=2100000, x=70,y=50. Kiểm tổng và doanh thu.

<div data-thcs-cd-application="MOD24MICRO_012">Vận dụng chưa tải.</div>

## 5. Hình học và dữ liệu

### 5.1. Đo lường và lượng giác

<span id="38-bai-toan-hinh-hoc-thuc-te"></span>

Các công cụ thường dùng:
- diện tích;
- thể tích;
- Pythagore;
- lượng giác;
- đồng dạng.

Ví dụ tính chiều cao:

`h = d × tan α`

Một tháp cách điểm quan sát 30 m, góc nâng 45°, mắt cao 1,6 m. Giả sử mặt đất ngang, chiều cao 30·tan45°+1,6=31,6 m. Với vật ghép, cộng thể tích các phần không chồng lấn, không tính mặt chung bên trong khi tính diện tích ngoài. Ôn [CĐ18](../18-he-thuc-luong/index.md) và [CĐ20](../20-hinh-hoc-tong-hop/index.md).

### 5.2. Thống kê và xác suất

<span id="39-bai-toan-du-lieu"></span>

Có thể cần:
- đọc bảng / biểu đồ;
- tính trung bình;
- tính phần trăm;
- so sánh dữ liệu;
- đưa ra nhận xét.

Muốn tìm trung bình theo thời gian của nhiều giai đoạn, tính tổng lượng ở tất cả giai đoạn rồi chia cho tổng thời gian. Nếu chỉ biết trung bình của mỗi giai đoạn, nhân trung bình đó với thời gian tương ứng để tìm tổng lượng.

**Ví dụ.** Trong 3 tháng đầu, một cửa hàng bán trung bình 120 quyển vở/tháng; trong 2 tháng tiếp theo, trung bình 170 quyển/tháng. Trung bình cả 5 tháng là \((3\cdot120+2\cdot170):5=140\) quyển/tháng, không phải \((120+170):2=145\), vì hai giai đoạn dài khác nhau.

Khảo sát 40 bạn, 16 chọn cầu lông: tỉ lệ 40%. Không suy kết quả của cả trường nếu lớp không đại diện. Hộp có 4 thẻ đỏ,6 xanh, trộn đều, rút một thẻ: xác suất đỏ 4/10=2/5; nếu thử 20 lần có 9 đỏ, tần số thực nghiệm 9/20. Phân biệt mô hình và quan sát.

## 6. Kiểm nghiệm và kết luận

### 6.1. Kiểm điều kiện thực tế

<span id="310-kiem-tra-ket-qua"></span>
<span id="310a-vi-du-kiem-tra-nghiem-theo-ieu-kien-thuc-te"></span>

Sau khi có đáp số, cần kiểm tra:
- có đúng đơn vị không;
- có thỏa điều kiện của ẩn không;
- có hợp lý về độ lớn không;
- có cần làm tròn không;
- câu trả lời có đúng đại lượng đề hỏi không.

**Bài toán.** Một mảnh vườn hình chữ nhật có chu vi `40 m`, diện tích `64 m²`. Tìm chiều rộng và chiều dài, biết **chiều rộng nhỏ hơn chiều dài**.

1. **Đặt ẩn và điều kiện:** Gọi `x` (m) là chiều rộng. Vì nửa chu vi bằng `20 m`, chiều dài là `20 − x`. Điều kiện `x > 0` và `x < 20 − x`, hay **`0 < x < 10`**.
2. **Lập mô hình:** Diện tích `x(20 − x) = 64`, hay `x² − 20x + 64 = 0`.
3. **Giải phương trình:** `(x − 4)(x − 16) = 0`, nên `x = 4` hoặc `x = 16`.
4. **Đối chiếu ngữ cảnh:** `x = 4` thỏa `0 < x < 10`. **`x = 16` tuy dương nhưng phải loại**, vì khi ấy cạnh gọi là “chiều rộng” lại lớn hơn cạnh còn lại.
5. **Kết luận:** Chiều rộng `4 m`, chiều dài `16 m`; kiểm tra `2(4 + 16) = 40` và `4 × 16 = 64`.

**Bài học:** Điều kiện `x > 0` đôi khi **chưa đủ**. Điều kiện đúng phải được suy ra từ *đại lượng đang gọi là ẩn và quan hệ thực tế trong đề*; không tự áp một bảng điều kiện cố định cho mọi bài toán.

> **QUY TẮC — Kiểm nghiệm**
>
> Thay nghiệm vào quan hệ ban đầu, xét điều kiện đại lượng, đơn vị và độ lớn. Không làm tròn tùy tiện một nghiệm không phù hợp.

<div data-thcs-cd-application="MOD24MICRO_013">Vận dụng chưa tải.</div>

<div data-thcs-cd-application="MOD24MICRO_015">Vận dụng chưa tải.</div>

### 6.2. Chọn mô hình và tự kiểm

<span id="311-bang-chon-mo-hinh"></span>

| Dấu hiệu trong đề | Mô hình nên dùng |
|---|---|
| quãng đường – vận tốc – thời gian | `S = vt` |
| năng suất – thời gian | `A = nt` |
| tăng/giảm giá | phần trăm |
| một ẩn chính + một quan hệ đủ để xác định | phương trình |
| hai ẩn + hai quan hệ độc lập phù hợp | hệ phương trình |
| chiều cao – khoảng cách – góc | lượng giác |
| diện tích – thể tích | công thức hình học |
| bảng / biểu đồ / số liệu | thống kê |
| khả năng xảy ra | xác suất |

**Đọc dấu hiệu và chọn công cụ**

| Dấu hiệu trong đề | Công cụ ưu tiên |
| --- | --- |
| Quãng đường, vận tốc, thời gian | \(S=vt\); lập phương trình nếu cần. |
| Năng suất, thời gian, công việc | \(A=nt\); phương trình hoặc hệ. |
| Giá gốc, tăng/giảm, chiết khấu | Tỉ lệ và phần trăm. |
| Tuổi, số lượng, quan hệ đại lượng | Phương trình hoặc hệ phương trình. |
| Chiều cao, khoảng cách, góc | Pythagore, đồng dạng, lượng giác. |
| Bảng, biểu đồ, khả năng xảy ra | Thống kê, xác suất. |

Đặt ẩn rõ đại lượng, đơn vị và điều kiện. Chọn mô hình dựa vào các quan hệ có thể lập, không chỉ dựa vào số ẩn. Sau khi giải, luôn quay lại ngữ cảnh để kiểm tra và trả lời.


Với kết quả âm cho thời gian hoặc số sản phẩm, quay lại mô hình, không đổi dấu để có đáp số dương. Kết luận đúng đại lượng đề hỏi.

<div data-thcs-cd-application="MOD24MICRO_014">Vận dụng chưa tải.</div>

**Ôn lại:**

<span id="1-ban-o-kien-thuc"></span>
<span id="minh-hoa-truc-quan"></span>
<span id="1-bai-toan-quang-uong-van-toc-thoi-gian"></span>
<span id="2-bai-toan-phan-tram-giam-gia"></span>
<span id="3-mo-hinh-hoa-chieu-cao-bang-luong-giac"></span>
<span id="mo-hinh-hoa-toan-hoc-la-gi"></span>
<span id="quy-trinh-giai-bai-toan-thuc-te"></span>
<span id="bang-chon-cong-cu-toan-hoc"></span>
<span id="ba-buoc-quan-trong-khi-at-an"></span>
<span id="kiem-tra-tinh-hop-ly-cua-ket-qua"></span>
<span id="meo-oc-e-dai"></span>
<span id="sai-lam-thuong-gap"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="4-kien-thuc-lien-quan"></span>
<span id="7-loi-sai-thuong-gap"></span>
<span id="8-luyen-tap"></span>
<span id="muc-1-nhan-biet"></span>
<span id="muc-2-thong-hieu"></span>
<span id="muc-3-van-dung"></span>
<span id="muc-4-tong-hop"></span>
<span id="9-tu-kiem-tra"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>

[CĐ03 – Tỉ lệ](../03-ti-le-ti-le-thuc/index.md) · [CĐ08 – Phương trình](../08-phuong-trinh-bat-phuong-trinh/index.md) · [CĐ09 – Hệ phương trình](../09-he-phuong-trinh/index.md) · [CĐ25 – Ôn thi](../25-tong-hop-on-thi-10/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

![Infographic kiểm tra, trình bày và lỗi sai](../../assets/infographics/24/24-04-kiem-tra-trinh-bay-loi-sai.svg)

### Dạng 1. Chuyển động { #dang-1-chuyen-ong }

Dùng `S = vt`, lập phương trình từ thời gian hoặc quãng đường.

### Dạng 2. Năng suất – công việc { #dang-2-nang-suat-cong-viec }

Dùng `công việc = năng suất × thời gian`.

### Dạng 3. Phần trăm – tăng giảm giá { #dang-3-phan-tram-tang-giam-gia }

Xác định đúng giá trị gốc rồi áp dụng tỉ lệ phần trăm. Với nhiều lần tăng/giảm liên tiếp, nhân các hệ số `(1 ± p%)` theo đúng thứ tự.

### Dạng 4. Tuổi – số lượng – quan hệ đại lượng { #dang-4-tuoi-so-luong-quan-he-ai-luong }

Đặt ẩn rồi lập phương trình hoặc hệ.

### Dạng 5. Hình học thực tế { #dang-5-hinh-hoc-thuc-te }

Tính chiều cao, khoảng cách, diện tích, thể tích bằng công thức phù hợp.

### Dạng 6. Dữ liệu thực tế { #dang-6-du-lieu-thuc-te }

Đọc bảng, biểu đồ, tính trung bình hoặc phần trăm và rút ra kết luận.

### Dạng 7. Xác suất thực tế { #dang-7-xac-suat-thuc-te }

Xác định phép thử, không gian mẫu và biến cố.

### Dạng 8. Bài tổng hợp nhiều bước { #dang-8-bai-tong-hop-nhieu-buoc }

Kết hợp nhiều chuyên đề, ví dụ:
- phần trăm + phương trình;
- lượng giác + hình học;
- thống kê + phần trăm.

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Trong Roadmap ôn thi vào lớp 10, đây là nhóm bài có mức ưu tiên rất cao vì yêu cầu học sinh chuyển đổi linh hoạt giữa ngữ cảnh thực tế và mô hình toán học.

Các kỹ năng cần chắc:
1. Đọc đề dài và tóm tắt dữ kiện.
2. Đặt ẩn có điều kiện.
3. Lập đúng phương trình hoặc hệ.
4. Chọn đúng công thức hình học / lượng giác.
5. Xử lý phần trăm và đơn vị.
6. Kiểm tra nghiệm và trả lời theo ngữ cảnh.

Mức ưu tiên ôn thi: **⭐⭐⭐⭐⭐**.

---

Luyện thêm [đọc đề và mô hình nhiều ràng buộc](bai-tap/?mode=remediation&focus=tom-tat-de-nhieu-rang-buoc) và [lãi kép có khoản gửi thêm](bai-tap/?mode=remediation&focus=lai-kep-gui-them). Mức ưu tiên Roadmap không phải tần suất đề thi.
