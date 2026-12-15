# Chuyên đề 12 – Phương trình bậc hai & Viète – chuẩn bị THPT { #chuyen-e-12-phuong-trinh-bac-hai-viete-chuan-bi-thpt }

<span id="1-ban-o-kien-thuc"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="7-loi-sai-thuong-gap"></span>

Một mảnh vườn hình chữ nhật rộng \(x\) mét, dài \(x+3\) mét, có diện tích 40 m². Điều kiện \(x>0\) và phương trình \(x(x+3)=40\) dẫn đến \(x^2+3x-40=0\). Khác với phương trình bậc nhất, phương trình bậc hai có thể có hai nghiệm, một nghiệm hoặc không có nghiệm thực. Định lí Viète giúp khai thác quan hệ giữa nghiệm và hệ số mà không cần luôn tính riêng từng nghiệm.

## 1. Nhận dạng và giải dạng đặc biệt

### 1.1. Phương trình bậc hai một ẩn

<span id="31-phuong-trinh-bac-hai-mot-an"></span>
<span id="loi-1-xac-inh-sai-he-so"></span>
<span id="loi-7-quen-kiem-tra-phuong-trinh-con-bac-hai"></span>

> **ĐỊNH NGHĨA — Phương trình bậc hai**
>
> Phương trình bậc hai một ẩn có dạng \(ax^2+bx+c=0\), với \(a,b,c\) là các số đã biết và \(a\ne0\).

Thu gọn về một vế rồi đọc hệ số. Ví dụ \(2x^2+1=3x\) trở thành \(2x^2-3x+1=0\), có \(a=2,b=-3,c=1\). Nếu hệ số của \(x^2\) triệt tiêu, phương trình không còn bậc hai. Với tham số, phải xét điều kiện \(a\ne0\) trước khi dùng công thức bậc hai.

<div data-thcs-cd-application="QUA12MICRO_002">Vận dụng chưa tải.</div>

### 1.2. Phương trình khuyết hệ số

Nếu \(c=0\), đưa về \(x(ax+b)=0\). Ví dụ \(3x^2-6x=0\) cho \(x=0\) hoặc \(x=2\). Không chia cả hai vế cho \(x\) vì mất nghiệm 0.

Nếu \(b=0\), đưa về \(x^2=-\frac ca\). Vế phải dương thì có hai nghiệm đối nhau; bằng 0 thì có nghiệm duy nhất 0; âm thì vô nghiệm thực. Ví dụ \(2x^2-18=0\) cho \(x=\pm3\).

<div data-thcs-cd-application="QUA12MICRO_009">Vận dụng chưa tải.</div>

### 1.3. Hoàn thành bình phương và phân tích nhân tử

Từ hằng đẳng thức, \(x^2+px=(x+\frac p2)^2-\frac{p^2}4\). Ví dụ \(x^2-6x+5=0\) tương đương \((x-3)^2=4\), nên \(x=1\) hoặc \(x=5\).

Nếu nhận ra ngay nhân tử, có thể dùng phương trình tích: \(x^2-5x+6=(x-2)(x-3)\). Khi cấu trúc khó nhận ra, dùng công thức nghiệm ở mảng tiếp theo.

## 2. Biệt thức và công thức nghiệm

### 2.1. Vì sao biệt thức quyết định số nghiệm?

<span id="32-biet-thuc"></span>
<span id="loi-2-tinh-sai"></span>

> **CÔNG THỨC — Biệt thức**
>
> Với \(a\ne0\), đặt \(\Delta=b^2-4ac\). Phương trình có hai nghiệm thực phân biệt nếu \(\Delta>0\), nghiệm kép nếu \(\Delta=0\), vô nghiệm thực nếu \(\Delta<0\).

Nhân phương trình với \(4a\) (khác 0), rồi chuyển và cộng \(b^2\), ta được \((2ax+b)^2=b^2-4ac=\Delta\). Bình phương không thể âm, bằng 0 chỉ khi biểu thức bằng 0, và bằng số dương khi biểu thức bằng một trong hai căn đối nhau. Đây là lý do có ba trường hợp.

Nếu \(a,c\) trái dấu, \(ac<0\) nên \(\Delta=b^2-4ac>0\). Ví dụ \(x^2+2x-8=0\) có \(\Delta=36\).

<div data-thcs-cd-application="QUA12MICRO_004">Vận dụng chưa tải.</div>

### 2.2. Công thức nghiệm

<span id="33-cong-thuc-nghiem"></span>
<span id="vi-du"></span>
<span id="loi-3-quen-mau-2a"></span>

> **CÔNG THỨC — Nghiệm của phương trình bậc hai**
>
> Nếu \(\Delta>0\), \(x_1=\frac{-b+\sqrt\Delta}{2a},\ x_2=\frac{-b-\sqrt\Delta}{2a}\).
>
> Nếu \(\Delta=0\), \(x_1=x_2=-\frac b{2a}\). Nếu \(\Delta<0\), không có nghiệm thực.

Ví dụ \(x^2-5x+6=0\). Tính \(\Delta=25-24=1\), nên \(x_1=3,\ x_2=2\). Tập nghiệm \(S=\{2,3\}\). Kiểm lại bằng thay số hoặc nhân hai nhân tử.

Với \(x^2+4x+4=0\), \(\Delta=0\), nghiệm kép \(-2\); tập nghiệm chỉ có một phần tử. Với \(x^2+1=0\), \(\Delta=-4\), vô nghiệm thực. Khi dùng máy tính cầm tay để kiểm tra, nhập đúng các hệ số có dấu; không lấy số phức làm nghiệm thực.

<div data-thcs-cd-application="QUA12MICRO_008">Vận dụng chưa tải.</div>

### 2.3. Công thức nghiệm thu gọn

<span id="34-cong-thuc-nghiem-thu-gon"></span>

> **CÔNG THỨC — Biệt thức thu gọn**
>
> Nếu \(b=2b'\), đặt \(\Delta'=b'^2-ac=\Delta/4\). Khi \(\Delta'>0\), \(x_{1,2}=\frac{-b'\pm\sqrt{\Delta'}}a\); khi \(\Delta'=0\), \(x_1=x_2=-\frac{b'}a\); khi \(\Delta'<0\), vô nghiệm thực.

Ví dụ \(2x^2-8x+6=0\), \(b'=-4\), \(\Delta'=16-12=4\), nên \(x_1=(4+2)/2=3,\ x_2=(4-2)/2=1\). Kiểm bằng tích \(2(x-1)(x-3)\). Không trộn mẫu \(2a\) của công thức đầy đủ với tử thu gọn.

<div data-thcs-cd-application="QUA12MICRO_006">Vận dụng chưa tải.</div>

### 2.4. Cầu nối với đồ thị

<span id="truc-quan-vi-sao-dau-cua-quyet-inh-so-nghiem"></span>

Nghiệm của phương trình bậc hai là hoành độ giao điểm của đồ thị với trục Ox.

<div class="grid" aria-label="Ba trường hợp biệt thức qua giao điểm parabol với trục hoành" data-slm-graph-panels="12-05-delta-va-giao-ox">
<div><svg xmlns="http://www.w3.org/2000/svg" width="360" height="244" viewBox="0 78 360 244" overflow="hidden" role="img" aria-label="Δ &gt; 0 → 2 nghiệm"><image href="../../assets/infographics/12/12-05-delta-va-giao-ox.svg" x="0" y="0" width="360" height="821"/></svg></div>
<div><svg xmlns="http://www.w3.org/2000/svg" width="360" height="244" viewBox="0 322 360 244" overflow="hidden" role="img" aria-label="Δ = 0 → nghiệm kép"><image href="../../assets/infographics/12/12-05-delta-va-giao-ox.svg" x="0" y="0" width="360" height="821"/></svg></div>
<div><svg xmlns="http://www.w3.org/2000/svg" width="360" height="247" viewBox="0 566 360 247" overflow="hidden" role="img" aria-label="Δ &lt; 0 → vô nghiệm thực"><image href="../../assets/infographics/12/12-05-delta-va-giao-ox.svg" x="0" y="0" width="360" height="821"/></svg></div>
</div>

Nghiệm của \(ax^2+bx+c=0\) là hoành độ các giao điểm của đồ thị \(y=ax^2+bx+c\) với trục hoành. Hai giao điểm ứng với hai nghiệm; tiếp xúc ứng với nghiệm kép; không giao ứng với vô nghiệm thực. Đây là cầu nối mở rộng sang hàm số bậc hai THPT, không thay công thức nghiệm.

## 3. Định lí Viète và nhẩm nghiệm

### 3.1. Tổng và tích hai nghiệm

<span id="loi-4-dung-viete-khi-chua-bao-am-co-nghiem"></span>
<span id="loi-5-nham-dau-trong-viete"></span>

> **TÍNH CHẤT — Định lí Viète**
>
> Nếu \(x_1,x_2\) là hai nghiệm thực (có thể trùng nhau) của \(ax^2+bx+c=0,\ a\ne0\), thì \(x_1+x_2=-\frac ba,\ x_1x_2=\frac ca\).

Đặt \(S=x_1+x_2,\ P=x_1x_2\). Cộng hai công thức nghiệm được \(S=-b/a\); nhân hai công thức được \(P=(b^2-\Delta)/(4a^2)=c/a\). Vì vậy định lí đúng cả với nghiệm kép. Không áp dụng cho hai nghiệm thực nếu \(\Delta<0\).

Ví dụ \(x^2-7x+10=0\) có \(\Delta=9>0\); tổng nghiệm 7 và tích 10. Nếu cần, có thể kiểm bằng hai nghiệm 2 và 5. Khi có nghiệm thực, \(ax^2+bx+c=a(x-x_1)(x-x_2)\), kiểm được bằng khai triển.

<div data-thcs-cd-application="QUA12MICRO_013">Vận dụng chưa tải.</div>

### 3.2. Nhẩm nghiệm theo cấu trúc

> **QUY TẮC — Nhẩm nghiệm đặc biệt**
>
> Nếu \(a+b+c=0\), hai nghiệm là \(1,c/a\). Nếu \(a-b+c=0\), hai nghiệm là \(-1,-c/a\), với \(a\ne0\).

Thay \(x=1\) hoặc \(-1\) để kiểm nghiệm đầu, rồi dùng Viète tìm nghiệm còn lại. Ví dụ \(2x^2-5x+3=0\), có \(2-5+3=0\), nên một nghiệm là 1, nghiệm kia là \(3/2\).

Nếu biết một nghiệm \(u\), nghiệm còn lại bằng \(-b/a-u\); chỉ dùng \(c/(au)\) khi \(u\ne0\). Với \(x^2+x-6=0\), tìm hai số có tổng \(-1\) và tích \(-6\), được 2 và \(-3\).

<div data-thcs-cd-application="QUA12MICRO_012">Vận dụng chưa tải.</div>

### 3.3. Tìm hai số và lập phương trình

> **QUY TẮC — Biết tổng và tích**
>
> Hai số thực có tổng \(S\) và tích \(P\) là nghiệm của \(x^2-Sx+P=0\). Chúng tồn tại khi \(S^2-4P\ge0\).

Ví dụ tổng 7, tích 12 cho \(x^2-7x+12=0\), hai số là 3 và 4. Ngược lại, nếu biết hai nghiệm 2 và \(-3\), tổng \(-1\), tích \(-6\), phương trình hệ số đầu 1 là \(x^2+x-6=0\).

<div data-thcs-cd-application="QUA12MICRO_015">Vận dụng chưa tải.</div>

## 4. Biểu thức theo nghiệm và điều kiện

### 4.1. Biểu thức đối xứng

> **CÔNG THỨC — Dùng tổng và tích**
>
> Với \(S=x_1+x_2,\ P=x_1x_2\) của hai nghiệm thực:
>
> \(x_1^2+x_2^2=S^2-2P\).
>
> \((x_1-x_2)^2=S^2-4P\).
>
> \(x_1^3+x_2^3=S^3-3PS\).

Các công thức suy ra bằng khai triển. Ví dụ \(x^2-5x+3=0\) có \(\Delta=13>0,\ S=5,P=3\), nên \(x_1^2+x_2^2=19\). Nếu cần \(|x_1-x_2|\), lấy căn bậc hai số học của \(S^2-4P\). Không tự chọn dấu của \(x_1-x_2\) khi chưa quy định thứ tự nghiệm.

<div data-thcs-cd-application="QUA12MICRO_016">Vận dụng chưa tải.</div>

### 4.2. Nghịch đảo và biến đổi nghiệm

Khi \(P\ne0\), cả hai nghiệm đều khác 0 và \(\frac1{x_1}+\frac1{x_2}=\frac SP\). Ví dụ \(x^2-4x+2=0\) có \(\Delta=8>0,\ S=4,P=2\), nên tổng nghịch đảo bằng 2.

Nếu \(P=0\), ít nhất một nghiệm bằng 0. Ví dụ \(x^2-5x=0\) có nghiệm 0 và 5; tổng nghịch đảo không xác định, không phải một số vô cực.

<div data-thcs-cd-application="QUA12MICRO_018">Vận dụng chưa tải.</div>

Mở rộng: nếu nghiệm mới \(y_i=x_i+1\), tổng mới là \(S+2\), tích mới \(P+S+1\); dùng chúng để lập phương trình hệ số đầu 1. Phải kiểm điều kiện nếu phép biến đổi nghiệm có mẫu hoặc căn.

### 4.3. Dấu nghiệm và tham số (mở rộng)

<span id="loi-6-ket-luan-dau-nghiem-chi-tu-tich"></span>

Trước khi xét dấu hai nghiệm, bảo đảm \(a\ne0\) và có nghiệm thực. Nếu \(P<0\), hai nghiệm thực phân biệt trái dấu. Nếu \(\Delta\ge0,\ P>0\), hai nghiệm cùng dấu: \(S>0\) cho hai nghiệm dương, \(S<0\) cho hai nghiệm âm. Nếu đề yêu cầu phân biệt, cần \(\Delta>0\). Nếu \(P=0\), một nghiệm 0 và nghiệm còn lại \(S\).

Ví dụ \(x^2-2x+m=0\), \(\Delta=4(1-m)\). Hai nghiệm phân biệt khi \(m<1\), nghiệm kép khi \(m=1\), vô nghiệm thực khi \(m>1\). Với \(x^2-(m+1)x+m=0\), nếu tổng nghiệm bằng 5 thì \(m=4\); kiểm phương trình \(x^2-5x+4=0\) có hai nghiệm 1 và 4. Biện luận tham số là mở rộng, không gán thêm yêu cầu Core readiness.

## 5. Lập phương trình từ bài toán

### 5.1. Chọn ẩn và kiểm điều kiện

Quay lại mảnh vườn đầu bài: gọi chiều rộng \(x\) mét, \(x>0\); chiều dài \(x+3\) mét. Diện tích 40 m² cho phương trình \(x^2+3x-40=0\). Phân tích \((x-5)(x+8)=0\), thu được 5 và \(-8\). Loại \(-8\) vì chiều rộng phải dương. Kiểm \(5\cdot8=40\). Vậy chiều rộng 5 m, chiều dài 8 m.

**Vận dụng các kiểu mô hình bậc hai.**

- Hình chữ nhật 20 m × 12 m, làm lối đi rộng đều x m phía trong bốn cạnh, phần còn lại 128 m². Điều kiện \(0<x<6\). Lập \((20-2x)(12-2x)=128\), suy \(x^2-16x+28=0\), nghiệm 2 và 14; chỉ lấy 2 m.
- Cắt bốn góc hình vuông cạnh 2 cm từ một tấm bìa vuông cạnh a cm rồi gấp thành hộp không nắp. Nếu thể tích 200 cm³, lập \(2(a-4)^2=200\), \(a>4\). Hai nghiệm 14 và −6, chỉ nhận 14 cm.
- Giá bán là \(80-x\) nghìn đồng cho mỗi sản phẩm khi bán x sản phẩm (\(x\) nguyên, \(0<x<80\)). Doanh thu 1200 nghìn đồng dẫn đến \(x(80-x)=1200\), nghiệm 20 và 60; cả hai đều hợp lệ. Không mặc nhiên loại nghiệm lớn.
- Độ cao vật theo mô hình \(h=-5t^2+30t\) trong \(0\le t\le6\). Khi \(h=25\), giải \(t^2-6t+5=0\), được 1 và 5 giây (lúc đi lên và đi xuống). Vì \(h=45-5(t-3)^2\le45\), vật không đạt 50 m.

Với bài toán chuyển động hoặc năng suất, thống nhất đơn vị, tìm điều kiện mẫu trước khi khử mẫu. Sau khi giải, xét điều kiện dương, số nguyên hoặc các giới hạn thực tế. Không lấy mọi nghiệm đại số làm đáp số. Xem các mô hình tại [CĐ24](../24-bai-toan-thuc-te/index.md).

**Ôn lại:**

<span id="4-kien-thuc-lien-quan"></span>
<span id="kien-thuc-can-on-truoc"></span>
<span id="kien-thuc-su-dung-tiep"></span>
<span id="8-luyen-tap-tiep-theo"></span>
<span id="9-tu-kiem-tra-muc-o-san-sang"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>
<span id="tiep-tuc-hoc"></span>

[CĐ08 – Phương trình](../08-phuong-trinh-bat-phuong-trinh/index.md) · [CĐ10 – Hàm số](../10-ham-so-do-thi/index.md) · [CĐ11 – Căn thức](../11-can-thuc/index.md) · [CĐ25 – Tổng hợp ôn thi](../25-tong-hop-on-thi-10/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

### Dạng 1 – Giải phương trình bậc hai bằng công thức nghiệm { #dang-1-giai-phuong-trinh-bac-hai-bang-cong-thuc-nghiem }

**Dấu hiệu:** phương trình đã ở dạng `ax² + bx + c = 0` và khó phân tích nhanh thành nhân tử.

**Quy trình:**

1. Xác định `a, b, c`.
2. Tính `Δ`.
3. Kết luận số nghiệm.
4. Tính nghiệm nếu có.

Ví dụ:

`2x² + x - 3 = 0`

`Δ = 1 + 24 = 25`

`x₁ = 1`, `x₂ = -3/2`.

---

### Dạng 2 – Nhẩm nghiệm { #dang-2-nham-nghiem }

Một số trường hợp có thể nhận ra nhanh.

Nếu:

`a + b + c = 0`

thì `x = 1` là một nghiệm và nghiệm còn lại là `c/a`.

Nếu:

`a - b + c = 0`

thì `x = -1` là một nghiệm và nghiệm còn lại là `-c/a`.

Ví dụ:

`2x² - 5x + 3 = 0`

Có `2 - 5 + 3 = 0`, nên `x = 1` là một nghiệm.

Nghiệm còn lại:

`x = c/a = 3/2`.

---

### Dạng 3 – Xét số nghiệm theo tham số { #dang-3-xet-so-nghiem-theo-tham-so }

Ví dụ:

`x² - 2x + m = 0`

Ta có:

`Δ = 4 - 4m = 4(1 - m)`.

- Hai nghiệm phân biệt khi `m < 1`.
- Nghiệm kép khi `m = 1`.
- Vô nghiệm thực khi `m > 1`.

> ⚠️ Với phương trình chứa tham số ở hệ số `x²`, phải kiểm tra thêm điều kiện để phương trình thực sự là bậc hai.

---

**Infographic 3 – Viète và biểu thức theo nghiệm**

![Infographic Viète và biểu thức theo nghiệm Chuyên đề 12](../../assets/infographics/12/12-03-viete-bieu-thuc-nghiem.svg)

> Dùng infographic này khi bài toán hỏi **tổng – tích nghiệm, biểu thức đối xứng hoặc lập phương trình mới** mà không cần tính riêng từng nghiệm.

### Dạng 4 – Hệ thức Viète { #dang-4-he-thuc-viete }

Nếu phương trình:

`ax² + bx + c = 0`, `a ≠ 0`

có các nghiệm thực `x₁, x₂` (có thể trùng nhau), thì:

`x₁ + x₂ = -b/a`

`x₁x₂ = c/a`

Đặt:

`S = x₁ + x₂`

`P = x₁x₂`

thì:

`S = -b/a`, `P = c/a`.

---

### Dạng 5 – Tính biểu thức theo hai nghiệm mà không giải phương trình { #dang-5-tinh-bieu-thuc-theo-hai-nghiem-ma-khong-giai-phuong-trinh }

Với `S = x₁ + x₂`, `P = x₁x₂`:

`x₁² + x₂² = S² - 2P`

`(x₁ - x₂)² = S² - 4P`

`1/x₁ + 1/x₂ = S/P` với `P ≠ 0`.

`x₁³ + x₂³ = S³ - 3PS`.

Ví dụ:

Cho `x² - 5x + 3 = 0` có hai nghiệm `x₁, x₂`.

Theo Viète:

`S = 5`, `P = 3`.

Do đó:

`x₁² + x₂² = 25 - 6 = 19`.

Không cần tính riêng từng nghiệm.

---

### Dạng 5A – Vì sao phải có \(P\ne0\) khi lấy nghịch đảo nghiệm? { #dang-5a-vi-sao-phai-co-pne0-khi-lay-nghich-ao-nghiem }

Trong công thức \(\dfrac1{x_1}+\dfrac1{x_2}=\dfrac{S}{P}\), với \(S=x_1+x_2\), \(P=x_1x_2\), **\(P\ne0\) nghĩa là cả hai nghiệm đều khác 0**. Nếu \(P=0\), ít nhất một nghiệm bằng 0 nên biểu thức nghịch đảo không có nghĩa.

**Phản ví dụ:** Phương trình \(x^2-5x=0\) có hai nghiệm \(x_1=0\), \(x_2=5\).

- Theo Viète: **\(S=5\), \(P=0\)**.
- Biểu thức \(\dfrac1{x_1}+\dfrac1{x_2}\) **không xác định**, vì \(1/x_1=1/0\).
- Viết \(S/P=5/0\) **không cho một số hợp lệ**; không thể kết luận “bằng vô cực”.

**Cách tự kiểm tra:** Khi đề yêu cầu biểu thức chứa \(1/x_i\), trước hết kiểm tra phương trình **có các nghiệm thực theo yêu cầu** và \(P\ne0\). Nếu không, phải dừng hoặc xét riêng trường hợp đó.

### Dạng 6 – Tìm tham số từ điều kiện về nghiệm { #dang-6-tim-tham-so-tu-ieu-kien-ve-nghiem }

Ví dụ:

`x² - (m + 1)x + m = 0`

Có hai nghiệm `x₁, x₂` thỏa:

`x₁ + x₂ = 5`.

Theo Viète:

`m + 1 = 5`

nên `m = 4`.

Sau đó phải kiểm tra phương trình ứng với `m = 4` có nghiệm phù hợp với yêu cầu đề bài.

---

**Infographic 4 – Tham số, dấu nghiệm và lỗi sai**

![Infographic tham số, dấu nghiệm và lỗi sai Chuyên đề 12](../../assets/infographics/12/12-04-tham-so-dau-nghiem-loi-sai.svg)

> Dùng infographic này cho các bài **tham số, điều kiện hai nghiệm và lựa chọn nhanh giữa Δ – công thức nghiệm – Viète**, đồng thời kiểm tra các lỗi dễ mắc trước khi kết luận.

### Dạng 7 – Xét dấu của hai nghiệm { #dang-7-xet-dau-cua-hai-nghiem }

Với phương trình bậc hai thực sự (`a ≠ 0`), đặt `S = x₁ + x₂`, `P = x₁x₂`.

Các điều kiện thường dùng:

| Yêu cầu về nghiệm | Điều kiện |
|---|---|
| Hai nghiệm thực cùng dương | `Δ ≥ 0`, `P > 0`, `S > 0` |
| Hai nghiệm thực cùng âm | `Δ ≥ 0`, `P > 0`, `S < 0` |
| Hai nghiệm trái dấu | `P < 0` (khi đó tự động có hai nghiệm thực phân biệt) |
| Có một nghiệm bằng `0` | `P = 0` |

Nếu đề yêu cầu **hai nghiệm phân biệt**, phải thay `Δ ≥ 0` bằng `Δ > 0` ở các trường hợp cùng dấu.

Khi `P = 0`, không được xếp vào “hai nghiệm dương” hoặc “hai nghiệm âm”: một nghiệm bằng `0`, nghiệm còn lại bằng `S` (có thể cũng bằng `0` nếu là nghiệm kép).

> Đây là bộ điều kiện đầy đủ hơn cho bài tham số. Không nên chỉ nhìn `P` rồi kết luận dấu của từng nghiệm.

---

### Dạng 8 – Lập phương trình khi biết hai nghiệm { #dang-8-lap-phuong-trinh-khi-biet-hai-nghiem }

Nếu muốn lập phương trình có hai nghiệm `x₁, x₂`, đặt:

`S = x₁ + x₂`, `P = x₁x₂`.

Phương trình đơn giản nhất là:

`x² - Sx + P = 0`.

Ví dụ: hai nghiệm là `2` và `-3`.

`S = -1`, `P = -6`.

Phương trình:

`x² + x - 6 = 0`.

---

### Dạng 9 – Biến đổi nghiệm { #dang-9-bien-oi-nghiem }

Nếu `x₁, x₂` là nghiệm của một phương trình và cần lập phương trình có nghiệm mới, hãy tính tổng và tích của nghiệm mới.

Ví dụ, nghiệm mới là:

`y₁ = x₁ + 1`, `y₂ = x₂ + 1`.

Ta có:

`y₁ + y₂ = S + 2`

`y₁y₂ = P + S + 1`.

Sau đó lập:

`y² - (y₁ + y₂)y + y₁y₂ = 0`.

---

### Dạng 10 – Mở rộng / cầu nối với đồ thị { #dang-10-mo-rong-cau-noi-voi-o-thi }

> Phần này dùng để kết nối sang tư duy hàm số bậc hai; không xem là trọng tâm cốt lõi ngang với công thức nghiệm và hệ thức Viète ở THCS.

Phương trình:

`ax² + bx + c = 0`

có thể được hiểu là bài toán tìm hoành độ giao điểm của đồ thị:

`y = ax² + bx + c`

với trục `Ox`.

- `Δ > 0`: parabol cắt `Ox` tại hai điểm.
- `Δ = 0`: parabol tiếp xúc `Ox`.
- `Δ < 0`: parabol không cắt `Ox`.

Đây là cầu nối quan trọng từ Đại số sang tư duy hàm số.

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

| Nhóm dạng | Mức ưu tiên Roadmap |
|---|:---:|
| Giải phương trình bậc hai | ⭐⭐⭐⭐⭐ |
| Tính số nghiệm theo tham số | ⭐⭐⭐⭐⭐ |
| Viète – tính biểu thức theo nghiệm | ⭐⭐⭐⭐⭐ |
| Viète – tìm tham số | ⭐⭐⭐⭐⭐ |
| Điều kiện hai nghiệm dương/âm/trái dấu | ⭐⭐⭐⭐⭐ |
| Lập phương trình từ tổng và tích nghiệm | ⭐⭐⭐⭐ |
| Biến đổi nghiệm | ⭐⭐⭐⭐ |
| Liên hệ đồ thị bậc hai (mở rộng) | ⭐⭐⭐⭐ |

### Chiến lược làm bài { #chien-luoc-lam-bai }

1. Chuẩn hóa phương trình về dạng `ax² + bx + c = 0`.
2. Kiểm tra điều kiện `a ≠ 0` nếu có tham số.
3. Nếu chỉ cần tổng/tích nghiệm, ưu tiên Viète thay vì giải nghiệm cụ thể.
4. Nếu đề hỏi số nghiệm, tập trung vào `Δ`.
5. Nếu đề hỏi dấu nghiệm, kết hợp `Δ`, `S`, `P`.
6. Kiểm tra điều kiện cuối cùng trước khi kết luận tham số.

---

Dạng Viète – tìm tham số có [Bài mẫu tiêu biểu A25-007 – Tham số, biệt thức và Viète](../25-tong-hop-on-thi-10/anchor-25-007.md) để học phương pháp, cùng [bài tự luyện Viète – tìm tham số](bai-tap/?mode=remediation&focus=viete-tim-tham-so). Dạng [biến đổi nghiệm và lập phương trình mới](bai-tap/?mode=remediation&focus=bien-doi-nghiem-moi) có nhóm luyện riêng. Dạng liên hệ đồ thị có [bài luyện tương tác](bai-tap/?mode=remediation&focus=lien-he-do-thi) và [Bài mẫu A25-011](../25-tong-hop-on-thi-10/anchor-25-011.md). Mức sao là ưu tiên Roadmap, không phải tần suất đề thi.
