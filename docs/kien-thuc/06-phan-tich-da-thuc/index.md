# Chuyên đề 06 – Phân tích đa thức thành nhân tử { #chuyen-e-06-phan-tich-a-thuc-thanh-nhan-tu }

<span id="1-ban-o-kien-thuc"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="7-loi-sai-thuong-gap"></span>

Ở CĐ04 và CĐ05, em đã biết khai triển một tích thành tổng. Bây giờ ta đi theo chiều ngược lại: từ các hạng tử của một đa thức, tìm những thừa số tạo ra nó. Dạng tích giúp nhìn rõ cấu trúc, chuẩn bị cho rút gọn phân thức và giải phương trình.

## 1. Từ tổng sang tích

### 1.1. Ý nghĩa của phân tích thành nhân tử

<span id="tu-duy-cot-loi"></span>
<span id="31-phan-tich-a-thuc-thanh-nhan-tu-la-gi"></span>
<span id="32-vi-sao-can-dang-tich"></span>

> **ĐỊNH NGHĨA — Phân tích đa thức thành nhân tử**
>
> Phân tích đa thức thành nhân tử là biến đổi đa thức thành tích của các đa thức bằng các phép biến đổi không làm thay đổi giá trị.

Ví dụ \(6x^2-9x=3x(2x-3)\). Hai cách viết biểu diễn cùng một đa thức, nhưng ở dạng tích ta thấy ngay nhân tử \(3x\). Nhân trở lại sẽ thu được đúng đa thức ban đầu.

Trong bài toán có \(x^2-5x=0\), dạng tích \(x(x-5)=0\) giúp nhận ra \(x=0\) hoặc \(x=5\). Đây là ứng dụng kết nối sang [CĐ08](../08-phuong-trinh-bat-phuong-trinh/index.md), không phải yêu cầu tự kiểm tra Core của CĐ06. Dạng tích cũng hữu ích khi tính nhanh, chứng minh chia hết và rút gọn.

## 2. Đặt nhân tử chung

### 2.1. Nhân tử chung của các đơn thức

<span id="33-phuong-phap-1-at-nhan-tu-chung"></span>
<span id="cach-tim-nhan-tu-chung-hop-ly"></span>
<span id="loi-1-khong-lay-het-nhan-tu-chung"></span>

> **QUY TẮC — Đặt nhân tử chung**
>
> \(MA+MB=M(A+B)\). Chọn nhân tử chung khác đa thức 0, chia từng hạng tử cho nhân tử chung, rồi viết các thương vào ngoặc.

Nếu hệ số là các số nguyên, thường chọn ƯCLN các trị tuyệt đối của hệ số; với mỗi biến xuất hiện ở mọi hạng tử khác 0, lấy số mũ nhỏ nhất. Nếu một biến không xuất hiện ở một hạng tử, số mũ của biến ấy trong hạng tử đó là 0.

Ví dụ \(12x^3y^2-18x^2y^3\). ƯCLN của 12 và 18 là 6; số mũ nhỏ nhất của \(x,y\) đều bằng 2.

$$
12x^3y^2-18x^2y^3=6x^2y^2(2x-3y).
$$

Kiểm bằng nhân \(6x^2y^2\) trở lại từng hạng tử. Với \(12x^2-18x\), viết \(2x(6x-9)\) không sai nhưng còn nhân tử chung 3; dạng gọn hơn là \(6x(2x-3)\).

<div data-thcs-cd-application="FAC06MICRO_001">Vận dụng chưa tải.</div>

### 2.2. Đặt ngoặc chung và đổi dấu

<span id="oi-dau-e-tao-nhan-tu-chung"></span>
<span id="loi-6-sai-dau-khi-oi-thu-tu"></span>

Nhân tử chung không nhất thiết là một đơn thức. Hai hạng tử có thể cùng chứa một đa thức trong ngoặc. Nếu hai ngoặc đối nhau, dùng \(a-b=-(b-a)\) trước khi đặt chung.

Ví dụ:

$$
\begin{aligned}
x(a-b)+y(b-a)&=x(a-b)-y(a-b)\\
&=(a-b)(x-y).
\end{aligned}
$$

Dấu trừ xuất hiện do đổi thứ tự \(b-a\), không được tự bỏ đi. Với \(6x(x-3)+9(3-x)\), đổi dấu rồi đặt chung được \(3(x-3)(2x-3)\).

<div data-thcs-cd-application="FAC06MICRO_002">Vận dụng chưa tải.</div>

## 3. Hằng đẳng thức và nhóm

### 3.1. Nhận dạng bình phương

<span id="34-phuong-phap-2-dung-hang-ang-thuc"></span>
<span id="hieu-hai-binh-phuong"></span>
<span id="binh-phuong-mot-tong"></span>
<span id="binh-phuong-mot-hieu"></span>
<span id="loi-3-nham-hieu-hai-binh-phuong-voi-tong-hai-binh-phuong"></span>
<span id="loi-4-nhan-sai-binh-phuong-hoan-chinh"></span>

> **CÔNG THỨC — Đưa bình phương về tích**
>
> \(A^2-B^2=(A-B)(A+B)\).
>
> \(A^2+2AB+B^2=(A+B)^2\).
>
> \(A^2-2AB+B^2=(A-B)^2\).

Với \(9x^2-4y^2\), nhận ra \(A=3x,B=2y\), nên kết quả là \((3x-2y)(3x+2y)\). Tổng \(x^2+9\) không áp dụng được hiệu hai bình phương trong phạm vi số thực.

Với \(4x^2-12x+9\), hai bình phương là \((2x)^2,3^2\) và hạng tử giữa là \(-2\cdot2x\cdot3\), nên được \((2x-3)^2\). Không thể viết \(x^2+6x+8=(x+3)^2\), vì hạng tử tự do phải là 9.

<div data-thcs-cd-application="FAC06MICRO_004">Vận dụng chưa tải.</div>

### 3.2. Nhận dạng lập phương

<span id="tong-hai-lap-phuong"></span>
<span id="hieu-hai-lap-phuong"></span>

> **CÔNG THỨC — Tổng và hiệu hai lập phương**
>
> \(A^3+B^3=(A+B)(A^2-AB+B^2)\).
>
> \(A^3-B^3=(A-B)(A^2+AB+B^2)\).

Ví dụ \(x^3+8=(x+2)(x^2-2x+4)\) và \(8x^3-27=(2x-3)(4x^2+6x+9)\). Nhận đúng \(A,B\) rồi kiểm dấu của hạng tử giữa trong ngoặc thứ hai. Với bốn hạng tử, có thể nhận ra lập phương hoàn chỉnh, chẳng hạn \(x^3+3x^2+3x+1=(x+1)^3\). Xem đủ bảy công thức tại [CĐ05](../05-7-hang-dang-thuc/index.md).

<div data-thcs-cd-application="FAC06MICRO_006">Vận dụng chưa tải.</div>

### 3.3. Nhóm hạng tử

<span id="35-phuong-phap-3-nhom-hang-tu"></span>
<span id="co-the-can-oi-thu-tu-truoc-khi-nhom"></span>
<span id="loi-5-nhom-hang-tu-nhung-khong-tao-uoc-cung-nhan-tu"></span>

Khi toàn bộ đa thức chưa có nhân tử chung, thử nhóm một số hạng tử để các nhóm có chung một nhân tử. Có thể đổi thứ tự, nhưng giữ nguyên dấu từng hạng tử.

Ví dụ:

$$
\begin{aligned}
ax+ay+bx+by&=a(x+y)+b(x+y)\\
&=(a+b)(x+y).
\end{aligned}
$$

Với \(x^2+3x+2x+6\), nhóm \((x^2+3x)+(2x+6)\), được \(x(x+3)+2(x+3)=(x+2)(x+3)\). Nhóm chỉ hữu ích nếu tạo được chung một nhân tử hoặc hằng đẳng thức; không ép đặt chung hai ngoặc khác nhau. Có thể có nhiều cách nhóm: \(xy+2x+3y+6=x(y+2)+3(y+2)=(x+3)(y+2)\), hoặc \(y(x+3)+2(x+3)\) cho cùng kết quả. Nếu nhóm thứ hai có dấu trừ, chẳng hạn \(x^2-xy-3x+3y\), viết \(x(x-y)-3(x-y)=(x-3)(x-y)\).

<div data-thcs-cd-application="FAC06MICRO_008">Vận dụng chưa tải.</div>

## 4. Phối hợp phương pháp

### 4.1. Chọn phương pháp và kiểm tra

<span id="infographic-2-so-o-chon-phuong-phap"></span>
<span id="37-phuong-phap-4-phoi-hop-nhieu-phuong-phap"></span>
<span id="loi-2-dung-qua-som"></span>
<span id="loi-7-khong-kiem-tra-bang-phep-nhan-nguoc"></span>

![Sơ đồ chọn phương pháp phân tích đa thức](../../assets/infographics/06/06-02-so-do-chon-phuong-phap.svg)

Trước tiên tìm nhân tử chung. Sau đó xem có hằng đẳng thức hoặc cách nhóm phù hợp không. Kiểm tra từng nhân tử còn có thể phân tích bằng các phương pháp đã học hay không.

Ví dụ \(2x^3-18x=2x(x^2-9)=2x(x-3)(x+3)\). Nếu đề yêu cầu phân tích tiếp thì không dừng ở \(2x(x^2-9)\).

Với \(x^3+2x^2-9x-18\), nhóm được \(x^2(x+2)-9(x+2)=(x+2)(x^2-9)=(x+2)(x-3)(x+3)\). Nhân ngược để xác nhận kết quả. Không yêu cầu chứng minh bất khả quy trong phạm vi bài học này.

**Ví dụ – Tạo hằng đẳng thức trước khi nhóm.** \(x^2-6x+9-y^2=(x-3)^2-y^2=(x-3-y)(x-3+y)\). Trường hợp \(8x^3-27y^3-27y^2-9y-1\) có thể nhận bốn hạng tử cuối là \(-(3y+1)^3\); dùng hiệu lập phương được \((2x-3y-1)[4x^2+2x(3y+1)+(3y+1)^2]\). Với \(x^3-8y^3-2x+4y\), nhóm \((x^3-8y^3)-2(x-2y)\), được \((x-2y)(x^2+2xy+4y^2-2)\). Khi xuất hiện một ngoặc giống nhau sau biến đổi, tiếp tục đặt chung.

**Ví dụ – Hệ số chứa căn.** Trong phạm vi số thực, \(x^2-5=(x-\sqrt5)(x+\sqrt5)\) vì \(5=(\sqrt5)^2\). Nếu đề yêu cầu hệ số nguyên, không dùng các nhân tử chứa căn. Cần đọc đúng phạm vi yêu cầu, không áp đặt một cách phân tích duy nhất.

<div data-thcs-cd-application="FAC06MICRO_010">Vận dụng chưa tải.</div>

### 4.2. Tách hạng tử để tạo nhóm (mở rộng)

<span id="36-mo-rong-tach-hang-tu-e-tao-nhom"></span>
<span id="36a-tach-hang-tu-khi-he-so-cua-x2-khac-1-mo-rong"></span>

Đôi khi một hạng tử phải tách thành hai hạng tử để tạo nhóm. Với \(x^2+bx+c\), nếu tìm được \(p+q=b,pq=c\) thì có thể tách \(bx=px+qx\).

Ví dụ \(x^2-5x+6=x^2-2x-3x+6=x(x-2)-3(x-2)=(x-2)(x-3)\). Hai số \(-2,-3\) có tổng \(-5\), tích 6.

Với \(ax^2+bx+c\), \(a\ne0\), tìm \(p+q=b,pq=ac\) khi cặp số dễ nhận ra. Ví dụ \(6x^2+11x+3\): chọn \(p=9,q=2\) vì tổng 11, tích 18.

$$
6x^2+9x+2x+3=3x(2x+3)+(2x+3)=(3x+1)(2x+3).
$$

Kiểm lại bằng nhân. Đây là kỹ thuật bổ trợ; không phải mọi tam thức đều có thể phân tích với hệ số nguyên, không thử cặp số máy móc và không tính nội dung mở rộng này vào Core readiness.

### 4.3. Ứng dụng của dạng tích

Tính nhanh \(99^2-1=(99-1)(99+1)=98\cdot100=9800\).

Chứng minh \(n^2-n\) chia hết cho 2 với mọi số nguyên \(n\): viết thành \(n(n-1)\). Hai số nguyên liên tiếp luôn có một số chẵn, nên tích chia hết cho 2.

Với phương trình \(x^2-7x=0\), đưa về \(x(x-7)=0\). Tích bằng 0 khi ít nhất một nhân tử bằng 0, nên \(x=0\) hoặc \(x=7\). Không chia hai vế cho \(x\) vì có thể mất nghiệm 0. Đây cũng là ứng dụng phân tích nhân tử có trong SGK lớp 8 (tìm x); học sinh có thể giải các trường hợp tích bằng 0 đơn giản, không cần học trước toàn bộ phương trình ở CĐ08. Việc phân tầng Core Readiness giữ nguyên theo hợp đồng hiện hành.

**Vận dụng – Tính giá trị và diện tích viền.** \(x^2-xy+3x-3y=(x-y)(x+3)\). Nếu x=1001, y=999, giá trị là \(2\cdot1004=2008\), không cần khai triển số lớn. Sân vuông cạnh ngoài a m có lối đi rộng b m ở cả bốn phía bên trong, với \(a>2b>0\). Cạnh phần trong là \(a-2b\), diện tích lối đi \(a^2-(a-2b)^2=4b(a-b)\) m². Nếu a=40,b=2 thì được 304 m². Nếu mở rộng ra ngoài sân cũ thay vì làm viền bên trong, phải đổi công thức theo cạnh ngoài mới.

**Ôn lại:**

<span id="4-kien-thuc-lien-quan"></span>
<span id="can-biet-truoc"></span>
<span id="se-dung-tiep"></span>
<span id="mach-tu-duy"></span>
<span id="8-luyen-tap-tiep-theo"></span>
<span id="9-tu-kiem-tra-muc-o-san-sang"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>
<span id="tiep-tuc-hoc"></span>

[CĐ04 – Biểu thức đại số](../04-bieu-thuc-dai-so/index.md) · [CĐ05 – Hằng đẳng thức](../05-7-hang-dang-thuc/index.md) · [CĐ07 – Phân thức](../07-phan-thuc-dai-so/index.md) · [CĐ08 – Phương trình](../08-phuong-trinh-bat-phuong-trinh/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

**Infographic 3 – Dạng bài trọng tâm & lỗi sai**

![Infographic dạng bài trọng tâm và lỗi sai Chuyên đề 06](../../assets/infographics/06/06-03-dang-bai-loi-sai.svg)

### Dạng 1 – Đặt nhân tử chung trực tiếp { #dang-1-at-nhan-tu-chung-truc-tiep }

**Dấu hiệu:** mọi hạng tử đều có một phần giống nhau.

Ví dụ:

`15x³y - 10x²y²`

Ta có:

`= 5x²y(3x - 2y)`

**Tự kiểm tra:** nhân `5x²y` trở lại hai hạng tử trong ngoặc.

---

### Dạng 2 – Đổi dấu rồi đặt nhân tử chung { #dang-2-oi-dau-roi-at-nhan-tu-chung }

Ví dụ:

`3x(x - 2) + 5(2 - x)`

Vì:

`2 - x = -(x - 2)`

nên:

`= 3x(x - 2) - 5(x - 2)`

`= (x - 2)(3x - 5)`

---

### Dạng 3 – Nhận dạng hiệu hai bình phương { #dang-3-nhan-dang-hieu-hai-binh-phuong }

Ví dụ:

`25x² - 16`

`= (5x)² - 4²`

`= (5x - 4)(5x + 4)`

**Dấu hiệu:** hai số hạng, có dấu trừ, cả hai đều là bình phương.

---

### Dạng 4 – Nhận dạng bình phương hoàn chỉnh { #dang-4-nhan-dang-binh-phuong-hoan-chinh }

Ví dụ:

`x² - 10x + 25`

Ta có:

- `x² = x²`
- `25 = 5²`
- `-10x = -2·x·5`

Do đó:

`x² - 10x + 25 = (x - 5)²`

---

### Dạng 5 – Nhóm hạng tử { #dang-5-nhom-hang-tu }

Ví dụ:

`x² - 3x + 2x - 6`

`= x(x - 3) + 2(x - 3)`

`= (x - 3)(x + 2)`

---

### Dạng 6 – Đặt nhân tử chung rồi dùng hằng đẳng thức { #dang-6-at-nhan-tu-chung-roi-dung-hang-ang-thuc }

Ví dụ:

`3x³ - 12x`

`= 3x(x² - 4)`

`= 3x(x - 2)(x + 2)`

Đây là dạng rất quan trọng vì học sinh thường dừng quá sớm.

---

### Dạng 7 – Nhóm rồi tiếp tục phân tích { #dang-7-nhom-roi-tiep-tuc-phan-tich }

Ví dụ:

`x³ + x² - 4x - 4`

Nhóm:

`= x²(x + 1) - 4(x + 1)`

`= (x + 1)(x² - 4)`

Tiếp tục:

`= (x + 1)(x - 2)(x + 2)`

---

### Dạng 8 – Dùng dạng tích để tính nhanh { #dang-8-dung-dang-tich-e-tinh-nhanh }

Ví dụ:

`99² - 1`

`= (99 - 1)(99 + 1)`

`= 98·100 = 9800`

---

### Dạng 9 – Dùng dạng tích để chứng minh chia hết { #dang-9-dung-dang-tich-e-chung-minh-chia-het }

Ví dụ: chứng minh `n² - n` chia hết cho `2` với mọi số nguyên `n`.

Ta có:

`n² - n = n(n - 1)`

Hai số nguyên liên tiếp `n` và `n - 1` luôn có một số chẵn, nên tích của chúng chia hết cho `2`.

---

### Dạng 10 – Kết nối Entrance10: Dùng phân tích nhân tử để tìm x { #dang-10-ket-noi-entrance10-dung-phan-tich-nhan-tu-e-tim-x }

> **Không tính vào KNTT Core readiness của CĐ06.** Đây là phần kết nối sang Chuyên đề 08. Sau khi đưa phương trình về dạng tích bằng 0, dùng tính chất: nếu `A·B = 0` thì `A = 0` hoặc `B = 0`.

Ví dụ:

`x² - 7x = 0`

`x(x - 7) = 0`

Suy ra:

`x = 0` hoặc `x = 7`.

> Dạng tìm x bằng phân tích nhân tử là ứng dụng trong SGK lớp 8; đồng thời là tiền đề trực tiếp cho phương trình tích ở Chuyên đề 08. Giữ phân tầng Core Readiness hiện hành, không vì vậy loại dạng tìm x khỏi học liệu lớp 8.

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Mức sao dưới đây thể hiện **mức ưu tiên ôn tập của Roadmap**.

| Dạng | Mức ưu tiên |
|---|:---:|
| Đặt nhân tử chung | ⭐⭐⭐⭐ |
| Dùng hằng đẳng thức | ⭐⭐⭐⭐⭐ |
| Nhóm hạng tử | ⭐⭐⭐⭐ |
| Phối hợp nhiều phương pháp | ⭐⭐⭐⭐⭐ |
| Rút gọn biểu thức bằng phân tích nhân tử | ⭐⭐⭐⭐⭐ |
| Giải phương trình bằng đưa về tích | ⭐⭐⭐⭐⭐ |
| Chứng minh chia hết / tính nhanh | ⭐⭐⭐⭐ |

### Kỹ năng cần ưu tiên { #ky-nang-can-uu-tien }

Trong bài thi tổng hợp, phân tích nhân tử có thể xuất hiện như **một bước trung gian** trong quá trình biến đổi biểu thức hoặc giải phương trình.

Ví dụ mạch bài:

```text
Biểu thức
   ↓
Phân tích tử / mẫu
   ↓
Rút gọn
   ↓
Thay giá trị hoặc giải phương trình
```

Do đó, học sinh cần đạt mức **nhận dạng nhanh phương pháp**, không chỉ làm được khi đề ghi rõ “phân tích đa thức thành nhân tử”.

---

Tham chiếu vị trí bài luyện: giữ mapping CT06 trong hooks/entrance10_links_r20.py (7 dòng, WX06-FAC-001, WX06-FAC-002); dạng chứng minh chia hết/tính nhanh dùng kỹ năng ung-dung-phan-tich, có bài đại diện FAC06V1_113–120. Kiểm lại nội dung thực, role và đích mở ở bước coverage; không suy mức sao thành tần suất đề thi.
