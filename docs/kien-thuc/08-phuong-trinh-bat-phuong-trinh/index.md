# Chuyên đề 08 – Phương trình và bất phương trình { #chuyen-e-08-phuong-trinh-va-bat-phuong-trinh }

<span id="1-ban-o-kien-thuc"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="bat-buoc"></span>
<span id="van-dung"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="7-loi-sai-thuong-gap"></span>

Khi cần tìm một đại lượng chưa biết, ta dùng phương trình để diễn tả sự bằng nhau, hoặc bất phương trình để diễn tả giới hạn. Mỗi phép biến đổi phải bảo toàn tập nghiệm trên miền đang xét. Đó là mối liên hệ giữa kiến thức đại số và các bài toán thực tế.

## 1. Phương trình bậc nhất

### 1.1. Phương trình và nghiệm

> **ĐỊNH NGHĨA — Nghiệm của phương trình**
>
> Phương trình một ẩn có dạng \(A(x)=B(x)\). Số \(x_0\) là nghiệm nếu cả hai vế xác định và bằng nhau tại \(x_0\). Giải phương trình là tìm tất cả các nghiệm.

Ví dụ \(2x+1=7\) có nghiệm 3 vì \(2\cdot3+1=7\). Số 2 không là nghiệm. Kí hiệu tập nghiệm là \(S\); nếu chỉ có nghiệm 3 thì \(S=\{3\}\), nếu vô nghiệm thì \(S=\varnothing\).

<div data-thcs-cd-application="EQ08MICRO_001">Vận dụng chưa tải.</div>

### 1.2. Giải phương trình bậc nhất

<span id="31-phuong-trinh-bac-nhat-mot-an"></span>

> **ĐỊNH NGHĨA — Phương trình bậc nhất một ẩn**
>
> Phương trình bậc nhất có dạng \(ax+b=0\), với \(a,b\) là các số đã biết, \(a\ne0\). Phương trình có đúng một nghiệm \(x=-\frac ba\).

> **QUY TẮC — Biến đổi tương đương**
>
> Cộng hoặc trừ cùng một biểu thức ở hai vế trên miền xác định, hoặc nhân, chia cả hai vế cho cùng một số khác 0, không làm đổi tập nghiệm. Chuyển vế là cách viết gọn của phép cộng hoặc trừ hai vế.

Ví dụ \(4x-7=9\). Cộng 7 vào hai vế được \(4x=16\), chia hai vế cho 4, được \(x=4\). Kiểm \(4\cdot4-7=9\), vậy \(S=\{4\}\).

Nhận biết dạng chuẩn: \(0x+3=0\) không phải phương trình bậc nhất vì hệ số của ẩn bằng 0; \(2x+1=5\) chưa viết ở dạng chuẩn, nhưng đưa được về \(2x-4=0\). Đừng chia riêng một hạng tử: để giải \(2x+6=14\), chia cả hai vế cho 2 thì được \(x+3=7\), không phải \(x+6=7\).

Nếu có ngoặc hoặc mẫu số là số khác 0, hãy khai triển, khử mẫu số, thu gọn rồi chuyển vế. Ví dụ \(2(x-1)+3(x+2)=14\) dẫn đến \(5x+4=14\), nên \(x=2\).

**Ví dụ – Khử mẫu số.** Giải \((2x-1)/3-(x+2)/4=1\). Nhân cả hai vế với BCNN(3,4)=12: \(4(2x-1)-3(x+2)=12\). Thu gọn \(5x-10=12\), suy ra \(x=22/5\). Kiểm vế trái tại nghiệm bằng \(13/5-8/5=1\). Nếu có số nguyên ở một vế, vẫn phải nhân số đó với mẫu chung.

<div data-thcs-cd-application="EQ08MICRO_002">Vận dụng chưa tải.</div>

### 1.3. Hệ số của ẩn bằng 0

<span id="mo-rong-entrance10-khi-he-so-cua-an-co-the-bang-0"></span>

Khi thu gọn được \(Ax+B=0\), cần xét hệ số \(A\) trước khi chia:

| Điều kiện | Kết luận trên tập số thực nếu hai vế luôn xác định |
| --- | --- |
| \(A\ne0\) | Một nghiệm \(x=-B/A\) |
| \(A=0,\ B=0\) | Mọi số thực là nghiệm |
| \(A=0,\ B\ne0\) | Vô nghiệm |

Ví dụ \(2(x+1)=2x+2\) đúng với mọi \(x\); \(2(x+1)=2x+3\) vô nghiệm. Với phương trình có tham số, xét riêng giá trị làm \(A=0\). Việc nhận ra đồng nhất thức hoặc mâu thuẫn sau thu gọn thuộc mạch phương trình lớp 8; biện luận tham số là nội dung mở rộng. Giữ phân tầng Core Readiness hiện hành.

## 2. Phương trình tích và phương trình chứa mẫu

### 2.1. Đưa về dạng tích

<span id="32-phuong-trinh-tich"></span>

> **QUY TẮC — Tích bằng 0**
>
> \(A(x)B(x)=0\) khi và chỉ khi ít nhất một nhân tử bằng 0, trên miền xác định. Giải từng phương trình \(A(x)=0\), \(B(x)=0\), rồi lấy tất cả nghiệm.

Ví dụ \(x^2-5x+6=0\). Phân tích vế trái thành \((x-2)(x-3)\), suy ra \(x=2\) hoặc \(x=3\), vậy \(S=\{2,3\}\). Không chia hai vế cho một nhân tử có thể bằng 0. Ví dụ lớp 8: \(x(x+2)=x(x-3)\). Khai triển hai vế rồi trừ \(x^2\), được \(2x=-3x\), hay \(5x=0\), nghiệm x=0. Chia hai vế cho x ngay từ đầu sẽ làm mất nghiệm này. Nếu hai nghiệm trùng nhau chỉ ghi một lần.

<div data-thcs-cd-application="EQ08MICRO_004">Vận dụng chưa tải.</div>

### 2.2. Điều kiện, khử mẫu và đối chiếu

<span id="33-phuong-trinh-chua-an-o-mau"></span>

> **QUY TẮC — Phương trình chứa ẩn ở mẫu**
>
> Tìm điều kiện để tất cả mẫu ban đầu khác 0; quy đồng, khử mẫu trên miền đó; giải phương trình thu được; đối chiếu từng nghiệm với điều kiện; kết luận.

Ví dụ \(\frac{x+1}{x-1}=\frac2{x-1}\). Điều kiện \(x\ne1\). Nhân hai vế với \(x-1\) được \(x+1=2\), tức \(x=1\), nhưng giá trị này bị loại. Vậy \(S=\varnothing\).

Nếu khử mẫu được \(0=0\), mọi giá trị thỏa điều kiện ban đầu đều là nghiệm; nếu được \(0=k\) với \(k\ne0\), phương trình vô nghiệm. Không phục hồi các giá trị đã bị loại.

<div data-thcs-cd-application="EQ08MICRO_005">Vận dụng chưa tải.</div>

<div data-thcs-cd-application="EQ08MICRO_016">Vận dụng chưa tải.</div>

## 3. Bất đẳng thức

### 3.1. So sánh và tính chất bắc cầu

<span id="34-bat-ang-thuc-va-tinh-chat-thu-tu"></span>

> **ĐỊNH NGHĨA — Bất đẳng thức**
>
> Hệ thức \(a<b,\ a>b,\ a\le b\) hoặc \(a\ge b\) gọi là bất đẳng thức.

Nếu \(a<b\) và \(b<c\) thì \(a<c\). Tương tự với các dấu còn lại cùng chiều. Chẳng hạn \(a\le b<c\) suy ra \(a<c\).

<div data-thcs-cd-application="EQ08MICRO_007">Vận dụng chưa tải.</div>

### 3.2. Cộng, nhân và so sánh

> **TÍNH CHẤT — Thứ tự và phép tính**
>
> Cộng hoặc trừ cùng một số ở hai vế giữ chiều. Nhân hoặc chia hai vế cho cùng số dương giữ chiều; với cùng số âm thì đổi chiều. Không chia cho 0.

Ví dụ từ \(a<b\) suy ra \(a+3<b+3\) và \(-2a>-2b\). Với \(a>b>0\), nhân lần lượt với \(a,b\) cho \(a^2>ab>b^2\). Không suy \(a^2>b^2\) nếu chưa biết dấu.

<div data-thcs-cd-application="EQ08MICRO_009">Vận dụng chưa tải.</div>

## 4. Bất phương trình bậc nhất

### 4.1. Nghiệm và quy tắc giải

<span id="35-bat-phuong-trinh-bac-nhat-mot-an"></span>

> **ĐỊNH NGHĨA — Bất phương trình bậc nhất**
>
> Bất phương trình bậc nhất một ẩn có dạng \(ax+b<0,\ ax+b>0,\ ax+b\le0\) hoặc \(ax+b\ge0\), với \(a\ne0\). Một số là nghiệm nếu thay vào làm bất phương trình trở thành khẳng định đúng.

Ví dụ \(3(x-2)-5x\le4\) dẫn đến \(-2x\le10\). Chia cho \(-2\) phải đổi chiều, được \(x\ge-5\). Dấu bằng vẫn được giữ. Không đổi chiều chỉ vì chuyển vế.

Nếu hệ số \(x\) bằng 0 sau thu gọn, xét khẳng định còn lại: đúng thì mọi số thực là nghiệm (nếu biểu thức luôn xác định), sai thì vô nghiệm.

<div data-thcs-cd-application="EQ08MICRO_011">Vận dụng chưa tải.</div>

### 4.2. Biểu diễn tập nghiệm

<span id="truc-quan-bieu-dien-tap-nghiem-tren-truc-so"></span>

![Điểm rỗng, điểm đặc và hướng của tập nghiệm](../../assets/infographics/08/08-05-truc-so-bat-phuong-trinh.svg)

Dấu \(<,>\) không lấy mốc biên nên dùng điểm rỗng; \(\le,\ge\) lấy mốc nên dùng điểm đặc. Phần về trái biểu diễn các giá trị nhỏ hơn, phần về phải biểu diễn các giá trị lớn hơn.

Ví dụ \(x<-3\) không lấy \(-3\), tô về trái. Còn \(x\ge2\) lấy 2, tô về phải. Kiểm đồng thời mốc và hướng.

<div data-thcs-cd-application="EQ08MICRO_012">Vận dụng chưa tải.</div>

### 4.3. Củng cố và mở rộng

<span id="37-cung-co-nhieu-ieu-kien-ong-thoi"></span>
<span id="truc-quan-giao-cac-tap-nghiem"></span>
<span id="35a-vi-sao-khong-uoc-nhan-voi-bieu-thuc-chua-biet-dau-mo-rong"></span>

Nếu nhiều điều kiện phải đúng đồng thời, giải từng bất phương trình và lấy phần chung. Ví dụ \(x>-2\) và \(x\le3\) cho \(-2<x\le3\).

![Giao của hai tập nghiệm trên trục số](../../assets/infographics/08/08-06-giao-tap-nghiem.svg)

Không nhân hoặc chia bất phương trình cho biểu thức chưa biết dấu mà tự quyết định chiều. Ví dụ mở rộng \(\frac{x}{x-1}>1\), điều kiện \(x\ne1\). Chuyển vế được \(\frac1{x-1}>0\), suy ra \(x>1\). Nếu nhân thẳng với \(x-1\) và luôn giữ chiều sẽ nhận sai \(x=0\). Phần này là củng cố/mở rộng, không gán thêm Core readiness.

## 5. Lập mô hình

### 5.1. Lập phương trình

> **QUY TẮC — Giải bài toán bằng phương trình**
>
> Chọn ẩn, ghi đơn vị và điều kiện; biểu diễn đại lượng còn lại theo ẩn, lập phương trình từ quan hệ trong đề; giải, kiểm nghiệm và kết luận bằng lời.

Một tổ làm đúng kế hoạch trong 4 ngày, 6 ngày sau mỗi ngày làm thêm 3 sản phẩm; tổng 238 sản phẩm. Gọi \(x\) là số sản phẩm dự định mỗi ngày, \(x\) nguyên dương. Ta có \(4x+6(x+3)=238\), nên \(10x=220\), \(x=22\). Kiểm \(4\cdot22+6\cdot25=238\). Vậy kế hoạch là 22 sản phẩm mỗi ngày.

**Ví dụ – Đổi đại lượng và so sánh.** Công thức đổi nhiệt độ \(C=\frac59(F-32)\). Nếu C=20 thì \(20=\frac59(F-32)\), suy F=68. Bài toán tuổi: mẹ hiện gấp 3 lần tuổi con, sau 8 năm tổng tuổi hai người là 64. Gọi x là tuổi con hiện nay (x nguyên dương nếu tuổi tính tròn năm); lập \(x+8+3x+8=64\), được x=12, mẹ 36 tuổi. Đối chiếu sau 8 năm: 20+44=64.

Khi chuyển động đều dùng \(s=vt\); với năng suất không đổi, sản lượng bằng năng suất nhân thời gian. Thống nhất đơn vị. Không làm tròn tùy ý để biến một nghiệm không phù hợp thành phù hợp.

<div data-thcs-cd-application="EQ08MICRO_015">Vận dụng chưa tải.</div>

### 5.2. Lập bất phương trình

<span id="36-ung-dung-lap-bat-phuong-trinh-tu-bai-toan"></span>

Các từ không vượt quá, ít nhất, tối đa, tối thiểu thường biểu diễn ràng buộc. Một thùng chịu tối đa 18 kg, đã có 6 kg, mỗi hộp thêm vào nặng 1,5 kg. Gọi \(x\) là số hộp thêm, nguyên không âm. Ta có \(6+1{,}5x\le18\), suy ra \(x\le8\). Nhiều nhất thêm 8 hộp.

Nếu cận không nguyên, chọn số nguyên lớn nhất hoặc nhỏ nhất phù hợp đúng dấu, không làm tròn theo thói quen. Đối chiếu tất cả điều kiện thực tế.

**Ôn lại:**

<span id="4-kien-thuc-lien-quan"></span>
<span id="6-on-tap-va-chuyen-giao-thi-vao-lop-10"></span>
<span id="8-luyen-tap-tiep-theo"></span>
<span id="9-tu-kiem-tra-muc-o-san-sang"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>
<span id="tiep-tuc-hoc"></span>

[CĐ07 – Phân thức](../07-phan-thuc-dai-so/index.md) · [CĐ09 – Hệ phương trình](../09-he-phuong-trinh/index.md) · [CĐ10 – Hàm số](../10-ham-so-do-thi/index.md) · [CĐ24 – Mô hình hóa](../24-bai-toan-thuc-te/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

**Infographic – Dạng bài và lỗi sai**

![Dạng bài trọng tâm và lỗi sai Chuyên đề 08](../../assets/infographics/08/08-04-dang-bai-loi-sai.svg)

=== "Mức 1 — Nhận biết"

    - Giải phương trình bậc nhất.
    - Nhận dạng phương trình tích.
    - Tìm điều kiện xác định.
    - Giải bất phương trình đơn giản.
    - Biểu diễn tập nghiệm trên trục số.

=== "Mức 2 — Thông hiểu"

    - Phương trình cần thu gọn nhiều bước.
    - Phương trình tích sau khi phân tích nhân tử.
    - Phương trình chứa ẩn ở mẫu.
    - Bài toán nhiều điều kiện, lấy giao các tập nghiệm (mở rộng).

=== "Mức 3 — Vận dụng"

    - Phương trình kết hợp nhiều kỹ thuật.
    - Bài toán lập phương trình.
    - Bài toán lập bất phương trình.
    - Bài toán có điều kiện nghiệm.

=== "Mức 4 — Nâng cao"

    - Phương trình có tham số.
    - Bài toán biện luận nghiệm.
    - Kết hợp phương trình với điều kiện thực tế.
    - Bài toán liên hệ với hàm số hoặc đồ thị.

---

### Ví dụ mẫu { #vi-du-mau }

#### Ví dụ 1 — Phương trình bậc nhất { #vi-du-1-phuong-trinh-bac-nhat }

[
3x-5=10
]

[
3x=15\Rightarrow x=5.
]

#### Ví dụ 2 — Biến đổi rồi mới dùng tính chất tích bằng (0) { #vi-du-2-bien-oi-roi-moi-dung-tinh-chat-tich-bang-0 }

Giải:

[
x^2-5x+6=0.
]

Ta chưa có dạng tích ngay. Phân tích:

[
x^2-5x+6=(x-2)(x-3).
]

Do đó:

[
(x-2)(x-3)=0
]

nên:

[
x=2\quad\text{hoặc}\quad x=3.
]

> Điểm cần học ở ví dụ này là **tạo được dạng tích**; chỉ sau đó mới dùng tính chất tích bằng (0).

#### Ví dụ 3 — Thu gọn rồi mới giải bất phương trình { #vi-du-3-thu-gon-roi-moi-giai-bat-phuong-trinh }

Giải:

[
3(x-2)-5x\le4.
]

Thu gọn:

[
3x-6-5x\le4
]

[
-2x\le10.
]

Chia hai vế cho (-2) nên phải đổi chiều:

[
x\ge-5.
]

> Không đổi chiều ở bước bỏ ngoặc hay chuyển vế; chỉ đổi chiều khi **nhân hoặc chia hai vế cho số âm**.

#### Ví dụ 4 — Mô hình hóa bằng một ẩn { #vi-du-4-mo-hinh-hoa-bang-mot-an }

Một tổ dự định làm cùng một số sản phẩm mỗi ngày. Trong 4 ngày đầu tổ làm đúng kế hoạch; 6 ngày sau, mỗi ngày làm nhiều hơn kế hoạch 3 sản phẩm. Sau 10 ngày tổ làm được 238 sản phẩm. Hỏi theo kế hoạch mỗi ngày tổ làm bao nhiêu sản phẩm?

Gọi (x) là số sản phẩm dự định làm mỗi ngày, (x\in\mathbb N^*).

- 4 ngày đầu làm (4x) sản phẩm;
- 6 ngày sau làm (6(x+3)) sản phẩm.

Theo tổng số sản phẩm:

[
4x+6(x+3)=238.
]

Giải:

[
10x+18=238\Rightarrow10x=220\Rightarrow x=22.
]

Kiểm tra: (4\cdot22+6\cdot25=88+150=238). Vậy theo kế hoạch tổ làm **22 sản phẩm/ngày**.

!!! warning "Mô hình dễ nhầm"
    Không viết (10(x+3)=238), vì chỉ **6 ngày sau** mới tăng thêm 3 sản phẩm/ngày; 4 ngày đầu vẫn làm theo mức (x).

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

| Nhóm bài | Vai trò trong lộ trình | Kỹ năng cần đạt |
|---|---|---|
| Phương trình bậc nhất, phương trình tích, phương trình chứa ẩn ở mẫu | **Nền tảng KNTT** | Biến đổi đúng, kiểm soát điều kiện, kết luận đủ nghiệm |
| Bất đẳng thức và bất phương trình bậc nhất | **Nền tảng KNTT** | Dùng đúng tính chất thứ tự, đổi chiều đúng lúc, biểu diễn nghiệm |
| Lập phương trình từ bài toán | **Ứng dụng KNTT · có giá trị chuyển giao** | Chọn ẩn, lập quan hệ, giải và kiểm tra bối cảnh |
| Lập bất phương trình từ bài toán | **Ứng dụng KNTT** | Nhận ra ràng buộc tối đa/tối thiểu, giải và diễn giải cận |
| Nhiều điều kiện đồng thời | **Củng cố** | Lấy giao các điều kiện và đọc khoảng nghiệm |
| Bài toán tham số | **Ôn thi vào 10 / Thử thách** | Xét trường hợp an toàn, không chia cho biểu thức chưa biết khác 0 |

> **Bằng chứng chuyển giao:** trong 2 đề Toán tuyển sinh lớp 10 không chuyên Hà Nội chương trình mới 2025–2026 đã rà soát, mô hình hóa bằng phương trình một ẩn xuất hiện ở cả 2 đề. Đây là mô tả một mẫu nhỏ (n=2), **không phải dự đoán tần suất đề thi**.

---

Tham chiếu vị trí bài luyện: giữ mapping CT08 trong hooks/entrance10_links_r20.py (6 dòng, WX08-EQI-002). Kiểm lại nội dung thực, role và đích mở ở bước coverage; bằng chứng hai đề chỉ là mẫu nhỏ như ghi ở trên.
