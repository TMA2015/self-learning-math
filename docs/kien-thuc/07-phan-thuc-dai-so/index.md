# Chuyên đề 07 – Phân thức đại số { #chuyen-e-07-phan-thuc-ai-so }

<span id="1-ban-o-kien-thuc"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="7-loi-sai-thuong-gap"></span>

Từ phân số, ta mở rộng sang phép chia hai đa thức. Phân thức cho phép viết các mối quan hệ như vận tốc bằng quãng đường chia thời gian. Mẫu chứa biến có thể bằng 0 tại một số giá trị, vì vậy điều kiện xác định phải đi cùng mọi phép tính.

## 1. Phân thức và điều kiện xác định

### 1.1. Tử thức, mẫu thức và giá trị

<span id="31-phan-thuc-ai-so-la-gi"></span>
<span id="32-ieu-kien-xac-inh"></span>
<span id="loi-1-quen-ieu-kien-xac-inh"></span>

> **ĐỊNH NGHĨA — Phân thức đại số**
>
> Phân thức đại số có dạng \(\frac AB\), với \(A,B\) là đa thức và \(B\) khác đa thức 0. \(A\) là tử thức, \(B\) là mẫu thức.

Mỗi đa thức cũng là phân thức có mẫu 1; chẳng hạn \(2x+1=\frac{2x+1}{1}\). Số 0 và 1 đều là phân thức. Với đa thức B khác đa thức 0, \(0/B=0\), \(B/B=1\) (khi xét giá trị, B phải khác 0). Mẫu được xét sau khi thu gọn: \(\frac{x+1}{2x-2x}\) không phải phân thức vì mẫu là đa thức 0. Hai mẫu \(6x-12\) và \(6(x-2)\) là cùng một đa thức. Biểu thức \(\frac{2-x}{1+1/x}\) không có dạng phân thức như đang viết; với \(x\ne0,-1\), biến đổi được \(\frac{x(2-x)}{x+1}\).

> **QUY TẮC — Điều kiện xác định**
>
> Khi tính giá trị, chỉ nhận những giá trị biến làm mẫu khác 0. Tìm điều kiện trước khi biến đổi hoặc thay số.

Với \(P=\frac{x+2}{x^2-9}\), mẫu là \((x-3)(x+3)\), nên \(x\ne3,\ x\ne-3\). Tại \(x=0\), \(P=-\frac29\). Tại \(x=3\), phân thức không xác định. Với \(\frac{x+y}{xy}\), cần \(x\ne0,\ y\ne0\). Mẫu \(x^2+1\) luôn khác 0 với mọi \(x\) thực.

<div data-thcs-cd-application="RAT07MICRO_002">Vận dụng chưa tải.</div>

### 1.2. Hai phân thức bằng nhau

<span id="33-hai-phan-thuc-bang-nhau"></span>

> **TÍNH CHẤT — Đẳng thức phân thức**
>
> Với \(B,D\) khác đa thức 0, \(\frac AB=\frac CD\) khi và chỉ khi \(AD=BC\) là đẳng thức đa thức.

Ví dụ \(\frac{x+1}{x-2}=\frac{2x+2}{2x-4}\) vì \((x+1)(2x-4)=(2x+2)(x-2)\). Khi xét giá trị, đẳng thức đúng trên miền chung \(x\ne2\). Hai phân thức bằng nhau không có nghĩa là hai biểu thức nhất thiết có cùng miền xác định.

**Ví dụ – Tìm hệ số.** Tìm a sao cho \(\frac{a x(x-2)}{4-x^2}=\frac{3x}{x+2}\) là đẳng thức phân thức. Phân tích \(4-x^2=-(x-2)(x+2)\); vế trái rút gọn thành \(-ax/(x+2)\). So tử hoặc dùng tích chéo, được \(-a=3\), vậy a=-3. Khi xét giá trị, giữ x khác 2 và -2; không chọn một giá trị x=0 để kết luận a tùy ý. Đẳng thức phải đúng với mọi giá trị chung, không chỉ tại một điểm.

<div data-thcs-cd-application="RAT07MICRO_016">Vận dụng chưa tải.</div>

## 2. Tính chất, rút gọn và quy đồng

### 2.1. Tính chất cơ bản và đổi dấu

<span id="34-tinh-chat-co-ban-cua-phan-thuc"></span>
<span id="35-quy-tac-oi-dau"></span>
<span id="loi-4-quen-oi-dau"></span>

> **TÍNH CHẤT — Nhân hoặc chia cả tử và mẫu**
>
> \(\frac AB=\frac{AM}{BM}\) với \(M\) khác đa thức 0. Nếu \(N\) là nhân tử chung khác đa thức 0 của tử và mẫu, \(\frac{AN}{BN}=\frac AB\).

Khi xét giá trị, mọi mẫu đang sử dụng phải khác 0. Nhân thêm \(M\) có thể làm xuất hiện giá trị bị loại mới; rút gọn không được lấy lại giá trị bị loại từ biểu thức ban đầu.

Đổi dấu cả tử và mẫu không đổi phân thức: \(\frac AB=\frac{-A}{-B}\). Chỉ đổi một dấu thì đổi dấu phân thức: \(\frac A{-B}=-\frac AB\). Chẳng hạn \(\frac1{2-x}=-\frac1{x-2}\), với \(x\ne2\).

<div data-thcs-cd-application="RAT07MICRO_006">Vận dụng chưa tải.</div>

### 2.2. Rút gọn và tính giá trị

<span id="loi-2-rut-gon-cac-hang-tu-thay-vi-nhan-tu"></span>
<span id="loi-3-rut-gon-qua-dau-cong-hoac-tru"></span>
<span id="loi-8-thay-so-truoc-khi-rut-gon"></span>

> **QUY TẮC — Rút gọn phân thức**
>
> Ghi điều kiện xác định, phân tích tử và mẫu thành nhân tử, chia cả tử và mẫu cho nhân tử chung, giữ điều kiện ban đầu.

**Điều kiện xác định và rút gọn**

- Phân thức \(A/B\) xác định khi \(B\ne0\). Ví dụ \(\frac{x+2}{x^2-9}\): vì \(x^2-9=(x-3)(x+3)\), nên \(x\ne3\) và \(x\ne-3\).
- Tìm điều kiện xác định trước khi biến đổi. Sau khi rút gọn vẫn giữ điều kiện ban đầu; giá trị đã loại không được nhận lại.
- Phân tích tử và mẫu thành tích trước. Ví dụ \(\frac{x^2-9}{x^2-3x}=\frac{(x-3)(x+3)}{x(x-3)}=\frac{x+3}{x}\), với \(x\ne0,\ x\ne3\).
- Chỉ rút nhân tử chung: \(\frac{x(x+1)}{x}=x+1\) với \(x\ne0\); không được “rút x” trong \(\frac{x+1}{x}\).
- Đổi dấu: \(a-x=-(x-a)\), \(\frac1{a-x}=-\frac1{x-a}\) khi các mẫu khác 0.

Ghi điều kiện → phân tích nhân tử → rút gọn → giữ điều kiện ban đầu.

Ví dụ:

$$
P=\frac{x^2-9}{x^2-3x}
=\frac{(x-3)(x+3)}{x(x-3)}
=\frac{x+3}{x},\quad x\ne0,\ x\ne3.
$$

Tại \(x=6\), \(P=\frac32\); không được tính tại 3 dù biểu thức rút gọn có nghĩa tại 3. Chỉ khử nhân tử chung của toàn bộ tử và mẫu. \(\frac{x^2+x}{x}=x+1\) với \(x\ne0\) nhờ đặt \(x\) chung; không thể khử \(x\) với riêng hạng tử \(x\) trong \(\frac{x+2}{x}\).

<div data-thcs-cd-application="RAT07MICRO_018">Vận dụng chưa tải.</div>

### 2.3. Quy đồng mẫu thức

<span id="loi-5-quy-ong-sai-mau-thuc-chung"></span>

> **QUY TẮC — Quy đồng**
>
> Phân tích các mẫu thành nhân tử, chọn mẫu chung chia hết cho từng mẫu; lấy mẫu chung chia cho từng mẫu để tìm nhân tử phụ. Nhân cả tử và mẫu với nhân tử phụ tương ứng.

Với hệ số nguyên, thường chọn BCNN các trị tuyệt đối hệ số và số mũ lớn nhất của mỗi nhân tử. Chẳng hạn \(6x^2,4x^3\) có thể chọn mẫu chung \(12x^3\).

Quy đồng \(\frac1{x(x-1)}\) và \(\frac1{x(x+1)}\) trên miền \(x\ne0,1,-1\). Mẫu chung \(x(x-1)(x+1)\), nhân tử phụ lần lượt \(x+1,x-1\). Hai phân thức mới có tử lần lượt \(x+1,x-1\). Không cần lấy tích nguyên xi của mọi mẫu.

**Ví dụ – Quy đồng ba mẫu có đổi dấu và lũy thừa.** Quy đồng \(\frac{2}{3x(x-1)^2},\ \frac{1}{2x^2(x-1)},\ \frac{5}{1-x}\) với \(x\ne0,1\). Đổi phân thức cuối thành \(-5/(x-1)\). Chọn mẫu chung \(6x^2(x-1)^2\). Nhân tử phụ lần lượt \(2x,\ 3(x-1),\ 6x^2(x-1)\); ba tử mới là \(4x,\ 3(x-1),\ -30x^2(x-1)\). Nếu đề cho phân thức có nhân tử chung ở tử và mẫu, có thể rút gọn trước để mẫu chung gọn hơn, nhưng giữ điều kiện xác định ban đầu.

<div data-thcs-cd-application="RAT07MICRO_009">Vận dụng chưa tải.</div>

## 3. Cộng và trừ phân thức

### 3.1. Cùng mẫu

> **QUY TẮC — Cộng, trừ cùng mẫu**
>
> \(\frac AM\pm\frac BM=\frac{A\pm B}{M}\), với \(M\) khác đa thức 0; khi thay số, \(M\ne0\).

Ví dụ \(\frac{3x+2}{x+1}-\frac{x-1}{x+1}=\frac{3x+2-(x-1)}{x+1}=\frac{2x+3}{x+1}\) với \(x\ne-1\). Đặt cả tử bị trừ trong ngoặc để không quên đổi dấu.

<div data-thcs-cd-application="RAT07MICRO_011">Vận dụng chưa tải.</div>

### 3.2. Khác mẫu và nhiều phân thức

Quy đồng trước, cộng hoặc trừ tử thức rồi rút gọn:

$$
\frac1x+\frac1{x+1}=\frac{2x+1}{x(x+1)},\quad x\ne0,-1.
$$

Phép trừ là cộng với phân thức đối. Chẳng hạn \(\frac1{x-2}+\frac1{2-x}=0\) với \(x\ne2\). Phép cộng giao hoán, kết hợp; có thể nhóm các phân thức thuận tiện sau khi xử lý dấu.

**Ví dụ – Triệt tiêu nhiều hạng tử.** Với \(x,y,z\ne0\), 

$$
\frac{x-y}{xy}+\frac{y-z}{yz}+\frac{z-x}{zx}
=\left(\frac1y-\frac1x\right)+\left(\frac1z-\frac1y\right)+\left(\frac1x-\frac1z\right)=0.
$$

Với \(x\ne0,-2\), biểu thức \(\frac{4}{x}-[\frac{3}{x+2}-(\frac1x+\frac{3}{x+2})]\) bằng \(5/x\). Bỏ ngoặc từ ngoài vào trong và đổi dấu tất cả hạng tử trong ngoặc có dấu trừ đứng trước.

**Ví dụ – Tổng rút gọn liên tiếp.** Từ \(\frac1u-\frac1{u+1}=\frac1{u(u+1)}\), suy ra

$$
\frac1{x(x+1)}+\frac1{(x+1)(x+2)}+\frac1{(x+2)(x+3)}
=\frac1x-\frac1{x+3}=\frac3{x(x+3)}
$$

với \(x\ne0,-1,-2,-3\). Các hạng tử ở giữa triệt tiêu; tại x=2, tổng bằng 3/10. Với n nguyên dương, tổng từ \(1/[1\cdot2]\) đến \(1/[n(n+1)]\) bằng \(1-1/(n+1)\). Đây là ứng dụng tổng nhiều phân thức trong phần luyện tập chung.

**Vận dụng thời gian.** Tàu đi 24 km xuôi dòng rồi 24 km ngược dòng. Vận tốc riêng 10 km/h, vận tốc dòng nước v km/h, \(0\le v<10\). Tổng thời gian chạy là \(24/(10+v)+24/(10-v)=480/(100-v^2)\) giờ. Khi v=2, thời gian là 5 giờ. Nếu có thời gian dừng nghỉ, phải cộng riêng sau khi đổi phút về giờ.

Tự luyện: [Rút gọn tổng có các hạng tử triệt tiêu](bai-tap/?mode=remediation&focus=tong-phan-thuc-triet-tieu) hoặc [Tìm phân thức còn thiếu](bai-tap/?mode=remediation&focus=tim-phan-thuc-con-thieu). Nếu muốn trình bày lời giải, thử [quy đồng và rút gọn một tổng](../../hoc-theo-lop/lop-8/chuong-vi/tu-luan/?pilotItem=THCS-G8-CHVI-B23-W01#thcs-g8-chvi-b23-w01) hoặc [lập và cộng các phân thức năng suất](../../hoc-theo-lop/lop-8/chuong-vi/tu-luan/?pilotItem=THCS-G8-CHVI-B24-W02#thcs-g8-chvi-b24-w02).

<div data-thcs-cd-application="RAT07MICRO_012">Vận dụng chưa tải.</div>

## 4. Nhân, chia và phối hợp

### 4.1. Nhân phân thức

> **QUY TẮC — Nhân hai phân thức**
>
> \(\frac AB\cdot\frac CD=\frac{AC}{BD}\), với \(B,D\) khác đa thức 0.

Phân tích thành nhân tử và rút gọn trước khi khai triển:

$$
\frac{x^2-4}{x^2-x-2}\cdot\frac{x-2}{x+2}
=\frac{(x-2)(x+2)}{(x-2)(x+1)}\cdot\frac{x-2}{x+2}
=\frac{x-2}{x+1},
$$

với \(x\ne2,-1,-2\). Phép nhân giao hoán, kết hợp và phân phối đối với cộng, trừ trên miền xác định chung.

<div data-thcs-cd-application="RAT07MICRO_013">Vận dụng chưa tải.</div>

### 4.2. Chia phân thức

<span id="loi-6-chia-nhung-quen-nghich-ao"></span>
<span id="loi-7-bo-quen-ieu-kien-cua-so-chia"></span>

> **QUY TẮC — Chia cho phân thức khác 0**
>
> \(\frac AB:\frac CD=\frac AB\cdot\frac DC=\frac{AD}{BC}\), với \(B,C,D\) khác đa thức 0. Khi tính giá trị, cần đồng thời \(B\ne0,\ D\ne0,\ C\ne0\).

Ví dụ \(\frac{x^2-1}{x}:\frac{x+1}{2x}=2(x-1)\) với \(x\ne0,-1\). Điều kiện \(x\ne-1\) đến từ số chia phải khác 0. Đảo phân thức thứ hai, không đảo phân thức thứ nhất. Phép chia không giao hoán, không kết hợp nói chung. Chẳng hạn \((8:4):2=1\) nhưng \(8:(4:2)=4\).

**Ví dụ – Tìm phân thức chưa biết.** Nếu \(P+\frac1{x+1}=\frac{2x+1}{x(x+1)}\) thì \(P=\frac{2x+1-x}{x(x+1)}=\frac1x\) trên \(x\ne0,-1\). Nếu \(Q\cdot\frac{x-2}{x+1}=\frac{x-2}{x^2-1}\), chia cho phân thức nhân (khác 0) để được \(Q=1/(x-1)\) với \(x\ne-1,1,2\). Nếu \(Q:\frac{x+1}{x-2}=\frac2{x+1}\), nhân với số chia được \(Q=2/(x-2)\), giữ \(x\ne-1,2\). Kiểm bằng thay lại vào đẳng thức; khi tìm đẳng thức phân thức, có thể dùng tích chéo, không đồng nhất miền xác định riêng của Q với miền phép biến đổi.

<div data-thcs-cd-application="RAT07MICRO_015">Vận dụng chưa tải.</div>

### 4.3. Biểu thức nhiều phép tính

Đọc toàn bộ biểu thức ban đầu để tìm điều kiện: mọi mẫu khác 0, mọi số chia xác định và khác 0. Tính trong ngoặc trước, nhân chia rồi cộng trừ; ưu tiên rút gọn cục bộ khi hợp lệ.

Ví dụ \(\left(\frac1x+\frac1{x+1}\right)\cdot\frac{x(x+1)}{2x+1}=1\) với \(x\ne0,-1,-\frac12\). Điều kiện vẫn giữ dù kết quả chỉ là số 1.

**Vận dụng lập mô hình.** Một xưởng dự kiến làm 720 sản phẩm trong t ngày, thực tế làm 750 sản phẩm trong t−2 ngày. Với t>2, năng suất kế hoạch và thực tế lần lượt \(720/t,\ 750/(t-2)\) sản phẩm/ngày; chênh lệch là \((30t+1440)/[t(t-2)]\). Nếu t=12 thì năng suất tăng từ 60 lên 75, tức tăng 15 sản phẩm/ngày.

Trong mô hình vay trả góp đơn giản giả định, số gốc K triệu đồng chia đều cho n tháng, tiền lãi mỗi tháng tính theo số gốc ban đầu và lãi suất năm r (dạng số thập phân). Số tiền trả mỗi tháng \(m=K/n+Kr/12\), từ đó \(r=12(m-K/n)/K\). Ví dụ K=240, n=24, m=11 thì r=0,05=5%/năm. Điều kiện K,n>0; m≥K/n nếu lãi suất không âm. Đây là bài toán về mô hình được giả định, không phải công thức cho mọi hợp đồng vay thực tế (lãi có thể tính trên dư nợ giảm dần).

**Vận dụng giá trị nguyên (SGK lớp 8, cuối Chương VI).** Với \(x\) nguyên, muốn \(2+\frac3{x-1}\) nguyên thì \(x-1\) phải là ước nguyên của 3. Từ \(x-1\in\{-3,-1,1,3\}\) suy ra \(x\in\{-2,0,2,4\}\). Với phân thức chưa tách phần nguyên, chẳng hạn \((3x+5)/(x+2)=3-1/(x+2)\), điều kiện x khác -2; giá trị nguyên khi x+2 là ước của -1, tức x=-3 hoặc -1. Kiểm cả ước âm và ước dương. Đây là dạng vận dụng chia hết, không phải yêu cầu cơ bản của mọi bài phân thức.

**Ôn lại:**

<span id="4-kien-thuc-lien-quan"></span>
<span id="kien-thuc-can-nam-truoc"></span>
<span id="kien-thuc-se-su-dung-tiep"></span>
<span id="8-luyen-tap-tiep-theo"></span>
<span id="9-tu-kiem-tra-muc-o-san-sang"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>
<span id="tiep-tuc-hoc"></span>

[CĐ04 – Biểu thức](../04-bieu-thuc-dai-so/index.md) · [CĐ05 – Hằng đẳng thức](../05-7-hang-dang-thuc/index.md) · [CĐ06 – Phân tích nhân tử](../06-phan-tich-da-thuc/index.md) · [CĐ08 – Phương trình](../08-phuong-trinh-bat-phuong-trinh/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

**Infographic 4 – Dạng bài trọng tâm và lỗi sai**

![Infographic dạng bài và lỗi sai Chuyên đề 07](../../assets/infographics/07/07-04-dang-bai-loi-sai.svg)

### Dạng 1 – Tìm điều kiện xác định { #dang-1-tim-ieu-kien-xac-inh }

**Dấu hiệu:** mẫu thức có chứa biến.

**Cách làm:**

1. Cho từng mẫu thức khác `0`.
2. Phân tích mẫu thành nhân tử nếu cần.
3. Loại các giá trị làm mẫu bằng `0`.

**Ví dụ:**

Tìm điều kiện xác định của:

`A = (x + 2)/(x² - 5x + 6)`

Ta có:

`x² - 5x + 6 = (x - 2)(x - 3)`

Vậy:

`x ≠ 2`, `x ≠ 3`.

---

### Dạng 2 – Rút gọn phân thức { #dang-2-rut-gon-phan-thuc }

**Dấu hiệu:** tử và mẫu có thể phân tích thành nhân tử chung.

**Quy trình:**

`phân tích tử, mẫu → nhận nhân tử chung → rút gọn → giữ nguyên điều kiện xác định ban đầu`

**Ví dụ:**

`A = (x² - 9)/(x² - 3x)`

Điều kiện:

`x ≠ 0`, `x ≠ 3`.

Phân tích:

`x² - 9 = (x - 3)(x + 3)`

`x² - 3x = x(x - 3)`

Suy ra:

`A = [(x - 3)(x + 3)]/[x(x - 3)] = (x + 3)/x`

với **điều kiện ban đầu**:

`x ≠ 0`, `x ≠ 3`.

!!! danger "Không được làm mất điều kiện"
    Sau khi rút gọn, mẫu mới chỉ còn `x`, nhưng giá trị `x = 3` vẫn phải loại vì phân thức ban đầu không xác định tại đó.

---

### Dạng 3 – Đổi dấu để tạo mẫu giống nhau { #dang-3-oi-dau-e-tao-mau-giong-nhau }

Ví dụ:

`A = 1/(x - 2) + 1/(2 - x)`

Vì:

`2 - x = -(x - 2)`

nên:

`1/(2 - x) = -1/(x - 2)`

Do đó:

`A = 0`

với `x ≠ 2`.

---

### Dạng 4 – Quy đồng mẫu thức { #dang-4-quy-ong-mau-thuc }

**Quy trình chuẩn:**

1. Phân tích các mẫu thành nhân tử.
2. Chọn mẫu thức chung.
3. Xác định nhân tử phụ của từng mẫu.
4. Nhân cả tử và mẫu với nhân tử phụ tương ứng.

**Ví dụ:**

Quy đồng:

`1/[x(x - 1)]` và `1/[x(x + 1)]`.

Mẫu thức chung:

`x(x - 1)(x + 1)`.

Ta được:

`1/[x(x - 1)] = (x + 1)/[x(x - 1)(x + 1)]`

`1/[x(x + 1)] = (x - 1)/[x(x - 1)(x + 1)]`.

---

### Dạng 5 – Cộng, trừ phân thức { #dang-5-cong-tru-phan-thuc }

#### Cùng mẫu { #cung-mau }

`A/M + B/M = (A + B)/M`

`A/M - B/M = (A - B)/M`

#### Khác mẫu { #khac-mau }

Phải quy đồng trước.

**Ví dụ:**

`A = 1/x + 1/(x + 1)`

Điều kiện:

`x ≠ 0`, `x ≠ -1`.

Quy đồng:

`A = (x + 1)/[x(x + 1)] + x/[x(x + 1)]`

`= (2x + 1)/[x(x + 1)]`.

---

### Dạng 6 – Nhân phân thức { #dang-6-nhan-phan-thuc }

Quy tắc:

`A/B · C/D = (A·C)/(B·D)`.

Nên **phân tích thành nhân tử và rút gọn trước khi nhân khai triển**.

**Ví dụ:**

`A = (x² - 4)/(x² - x - 2) · (x - 2)/(x + 2)`

Điều kiện xác định:

`x ≠ 2`, `x ≠ -1`, `x ≠ -2`.

Phân tích:

`x² - 4 = (x - 2)(x + 2)`

`x² - x - 2 = (x - 2)(x + 1)`

Do đó:

`A = [(x - 2)(x + 2)]/[(x - 2)(x + 1)] · (x - 2)/(x + 2)`

`= (x - 2)/(x + 1)`

với điều kiện ban đầu `x ≠ 2`, `x ≠ -1`, `x ≠ -2`.

Ví dụ này cho thấy nên phân tích và rút gọn nhân tử trước khi nghĩ đến khai triển.

---

### Dạng 7 – Chia phân thức { #dang-7-chia-phan-thuc }

Quy tắc:

`A/B : C/D = A/B · D/C`

Ngoài điều kiện các mẫu thức `B`, `D` khác `0`, **phân thức chia `C/D` cũng phải khác `0`** (nghĩa là `C ≠ 0`).

Ví dụ:

`A/B : C/D`

cần:

- `B ≠ 0`
- `D ≠ 0`
- `C ≠ 0`

vì `C/D` không được bằng `0`.

---

### Dạng 8 – Biểu thức nhiều phép tính { #dang-8-bieu-thuc-nhieu-phep-tinh }

**Thứ tự ưu tiên:**

1. Điều kiện xác định.
2. Ngoặc.
3. Nhân – chia.
4. Cộng – trừ.
5. Rút gọn cuối cùng.

Không nên quy đồng toàn bộ biểu thức quá sớm nếu có thể rút gọn từng cụm trước.

**Chiến lược tốt:**

`phân tích → rút gọn cục bộ → thực hiện phép tính → rút gọn toàn biểu thức`

---

### Dạng 9 – Tính giá trị biểu thức sau khi rút gọn { #dang-9-tinh-gia-tri-bieu-thuc-sau-khi-rut-gon }

**Quy trình:**

1. Tìm điều kiện xác định.
2. Rút gọn biểu thức.
3. Kiểm tra giá trị cần thay có thỏa điều kiện không.
4. Thay số vào biểu thức đã rút gọn.

Ví dụ:

`A = (x² - 4)/(x - 2)` với `x ≠ 2`.

Rút gọn:

`A = x + 2` với `x ≠ 2`.

Tại `x = 5`:

`A = 7`.

Không được tính tại `x = 2`, dù biểu thức rút gọn `x + 2` có nghĩa tại `2`.

---

### Dạng 10 – Tìm giá trị nguyên của biểu thức { #dang-10-tim-gia-tri-nguyen-cua-bieu-thuc }

> **Mức vận dụng:** dạng này có trong bài tập cuối Chương VI SGK lớp 8, kết nối phân thức với tính chia hết; giữ phân tầng luyện tập hiện hành, không tự chuyển thành Core Readiness.

Một hướng xử lý là biến đổi biểu thức về dạng:

`A = k + m/(x - a)`

Muốn `A` nguyên, cần phân tích điều kiện để `x - a` là ước của `m`.

Ví dụ dạng:

`A = 2 + 3/(x - 1)`.

Nếu `x` nguyên và `A` nguyên thì `x - 1` phải là ước nguyên của `3`.

Đây là dạng vận dụng tốt để kết nối đại số với tính chia hết.

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Trong bài toán tổng hợp, kiến thức phân thức đại số có thể được dùng trong **rút gọn biểu thức**, **tính giá trị**, **tìm điều kiện xác định** hoặc làm nền cho **phương trình chứa ẩn ở mẫu**.

| Nhóm kỹ năng | Mức ưu tiên Roadmap |
|---|:---:|
| Tìm điều kiện xác định | ⭐⭐⭐⭐⭐ |
| Phân tích mẫu thành nhân tử | ⭐⭐⭐⭐⭐ |
| Rút gọn biểu thức hữu tỉ | ⭐⭐⭐⭐⭐ |
| Quy đồng và cộng – trừ | ⭐⭐⭐⭐⭐ |
| Nhân – chia phân thức | ⭐⭐⭐⭐ |
| Tính giá trị sau rút gọn | ⭐⭐⭐⭐⭐ |
| Biểu thức nhiều bước | ⭐⭐⭐⭐⭐ |
| Tìm giá trị nguyên / tham số | ⭐⭐⭐⭐ |
| Chuẩn bị phương trình chứa ẩn ở mẫu | ⭐⭐⭐⭐⭐ |

### Mẫu tư duy cần hình thành { #mau-tu-duy-can-hinh-thanh }

Khi gặp biểu thức hữu tỉ phức tạp, không nên bắt đầu tính ngay. Hãy hỏi:

1. **Điều kiện xác định là gì?**
2. **Có thể phân tích tử hoặc mẫu thành nhân tử không?**
3. **Có nhân tử nào triệt tiêu được không?**
4. **Có cần đổi dấu để tạo cùng mẫu không?**
5. **Nên rút gọn trước hay quy đồng trước?**

---

Tham chiếu vị trí bài luyện: giữ mapping CT07 trong hooks/entrance10_links_r20.py (9 dòng; WX07-RAT-001, WX07-RAT-002, WX07-ENT-001 và liên kết CT08). Kiểm nội dung thực và đích mở đúng role ở bước coverage, không suy mức sao thành tần suất đề thi.
