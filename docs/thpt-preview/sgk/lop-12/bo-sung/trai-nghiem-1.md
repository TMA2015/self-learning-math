# Toán 12 · Hoạt động 1. CAS GeoGebra và xấp xỉ tích phân bằng hình thang

<div class="thpt-r4-screen" data-thpt-r4><p class="thpt-r4-eyebrow">SGK KẾT NỐI TRI THỨC · TẬP HAI · HOẠT ĐỘNG THỰC HÀNH TRẢI NGHIỆM</p><p class="thpt-r4-lead">Em có thể dùng GeoGebra hoặc làm trên giấy, rồi kiểm lại từng kết quả.</p><nav class="thpt-r4-lesson-tabs g12-xp-nav"><a href="../">Tổng quan</a><span aria-disabled="true">← Thực hành trước</span><a href="../trai-nghiem-2/">Thực hành sau →</a><a href="../luyen-tap-trai-nghiem/">Core và Luyện tập</a><a href="../tu-kiem-tra-trai-nghiem/">Tự kiểm tra</a></nav></div>


<a id="1-vi-sao-can-hoc"></a>

<a id="2-tien-e"></a>

Khi một tích phân không có nguyên hàm sơ cấp hoặc dữ liệu chỉ có tại vài thời điểm, ta vẫn cần lượng tích lũy và **sai số đáng tin cậy**. GeoGebra là công cụ tính/toạ độ hỗ trợ suy luận; không thay thế việc hiểu miền xác định, kiểm tra đạo hàm hay chứng nhận sai số. Phương pháp hình thang nối dữ liệu quan sát với mô hình toán.

Đạo hàm, nguyên hàm, định lí Newton–Leibniz, đồ thị diện tích, biểu thức tổng, dữ liệu bảng, đơn vị. Nên ôn lại quan hệ `F′=f`, quy tắc cận và đơn vị tích phân trước bài thực hành.

<a id="3-ban-chat-truoc-cong-thuc"></a>

## Từ kết quả CAS đến phép kiểm
**Nguyên hàm:** CAS dự đoán một F; kiểm tra `F′=f` giúp biết đúng, +C khôi phục mọi nguyên hàm trên miền thích hợp. **Tích phân:** tổng ảnh hưởng (có dấu) trên đoạn; phần mềm cho số, cần hiểu cận và điều kiện. **Hình thang:** thay mỗi cung bằng đoạn thẳng giữa hai nút và cộng diện tích có dấu; nếu đường cong cong nhiều, sai số phụ thuộc độ cong f′′, không phụ thuộc số chữ số hiển thị.

<a id="4-oc-hinh"></a>

## Đọc đồ thị và cận sai số
- CAS flow: đọc từ **INPUT → CAS CANDIDATE → VERIFY → FULL FAMILY**; kết quả phần mềm là bước giữa, không phải bằng chứng cuối.
- TRAPEZOID: đường cong x² và bốn hình thang trên [0,2]; đường gạch cho thấy cạnh trên tuyến tính; so giá trị T₄ và tích phân chính xác.
- ERROR_BOUND: trục dọc logarit mô tả **cận trên đã chứng minh**, không phải sai số thật; đường n=13 là lựa chọn nhỏ nhất để bảo đảm dưới 0,001 cho đúng ví dụ f=x².



<figure class="thpt-r4-plot g12-xp-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/Temp_FIG_G12_XP01_CAS_VERIFICATION_R00.png" alt="cách đọc kết quả CAS." /><figcaption>Hình 1: cách đọc kết quả CAS.</figcaption></figure>

<figure class="thpt-r4-plot g12-xp-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/Temp_FIG_G12_XP01_TRAPEZOID_R00.png" alt="diện tích hình thang có dấu." /><figcaption>Hình 2: diện tích hình thang có dấu.</figcaption></figure>

<figure class="thpt-r4-plot g12-xp-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/Temp_FIG_G12_XP01_ERROR_BOUND_R00.png" alt="cận sai số." /><figcaption>Hình 3: cận sai số.</figcaption></figure>

## 5. Quy trình công cụ / đường thay thế không cần cài đặt
1. Trong GeoGebra, mở **CAS**. Thử lệnh nguyên hàm biểu tượng theo ví dụ SGK `IntegralSymbolic(f)`; nếu phiên bản/locale khác, tìm cú pháp tương ứng trong trợ giúp phiên bản đang dùng. Giữ lại biểu thức gốc và kiểm lại bằng đạo hàm.
2. Để tính tích phân có cận, dùng `Integral(f,a,b)` trong CAS, nhập chính xác `a,b`; kiểm bằng nguyên hàm Newton–Leibniz khi áp dụng được. Nếu không có phần mềm, thực hiện tay hoàn toàn tương đương.
3. Khi cần xấp xỉ một hàm liên tục, lập bảng `x_i=a+i(b−a)/n`, `f(x_i)` và dùng hình thang. Khi muốn **bảo đảm** sai số, phải có cận hợp lệ `|f′′|≤M` trên toàn đoạn.
4. Báo cáo: ghi miền, đơn vị, số bước n, phép kiểm, kết quả gần đúng và **không tuyên bố sai số bảo đảm** nếu thiếu điều kiện.



<a id="7-kien-thuc-theo-tung-muc-tieu-va-vi-du-giai-co-suy-luan"></a>

## Kiến thức và ví dụ

### 1. Nguyên hàm qua CAS và chứng nhận đạo hàm

CAS có thể tìm nhanh một nguyên hàm, nhưng kết quả đáng tin vì em kiểm lại bằng đạo hàm, không phải vì phần mềm hiện ra. Nếu đạo hàm của F bằng f trên một khoảng thì F+C cũng có đạo hàm bằng f, với mọi hằng số C. Hãy xác định khoảng đang xét trước; phần mềm thường chỉ trả một đại diện của họ nguyên hàm. Em cũng có thể tính tay và kiểm bằng cùng cách.

**Ví dụ.** Tìm nguyên hàm của 3x²−4x+5, rồi kiểm bằng đạo hàm.

**Lời giải.** F(x)=x³−2x²+5x+C; F′(x)=3x²−4x+5.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp01-1">Làm Core và Luyện tập cho nội dung này</a>

### 2. Tích phân xác định: miền, giới hạn và đối chiếu số

Khi chuyển từ tìm nguyên hàm sang tính tích phân xác định, ta cần một đoạn [a,b] và một kết quả có dấu. Nếu f liên tục trên đoạn, lấy giá trị nguyên hàm ở đầu phải trừ giá trị ở đầu trái. Nếu biểu thức có điểm không xác định bên trong đoạn, không dùng công thức Newton–Leibniz như với tích phân thông thường. Kết quả CAS có thể dùng để đối chiếu, nhưng lời giải vẫn cần cho thấy cách thế cận.

**Ví dụ.** Tính ∫₀²(x²+1)dx, kiểm bằng phép thế cận và kết quả thập phân.

**Lời giải.** [x³/3+x]₀²=8/3+2=14/3≈4,6667.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp01-2">Làm Core và Luyện tập cho nội dung này</a>

### 3. Phương pháp hình thang từ tổng diện tích

Chia đoạn thành n khoảng đều với độ rộng h=(b−a)/n. Trên mỗi khoảng, thay đường cong bằng đoạn thẳng nối hai đầu mút rồi tính diện tích hình thang có dấu. Cộng lại, mỗi giá trị ở giữa xuất hiện hai lần với hệ số 1/2 nên được lấy đủ một lần; hai giá trị đầu mút chỉ lấy một nửa. Nếu một phần đồ thị nằm dưới trục hoành, phần đó đóng góp âm vào xấp xỉ tích phân.

**Ví dụ.** Xấp xỉ ∫₀² x²dx với n=4 và so với giá trị đúng.

**Lời giải.** h=1/2; f(xᵢ)=0,1/4,1,9/4,4; T₄=(1/2)(0+1/4+1+9/4+2)=11/4; giá trị đúng 8/3, lệch +1/12.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp01-3">Làm Core và Luyện tập cho nội dung này</a>

### 4. Bảo đảm sai số hình thang bằng đạo hàm bậc hai

Màn hình hiện nhiều chữ số không cho biết sai số thật. Nếu f có đạo hàm bậc hai liên tục và |f″|≤M trên cả đoạn, sai số của hình thang hợp thành không vượt quá M(b−a)³/(12n²). Em có thể chọn n bằng cách buộc cận trên này nhỏ hơn ngưỡng cho phép. Nếu chưa có cận M đáng tin cậy, không thể dùng công thức để bảo đảm sai số.

**Ví dụ.** Với f=x² trên [0,1], cần sai số nhỏ hơn 0,001; chọn n và giải thích.

**Lời giải.** f′′=2 nên M=2; 1/(6n²)<0,001 ⇒ n≥13; n=13 cho cận ≈0,0009862.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp01-4">Làm Core và Luyện tập cho nội dung này</a>

### 5. Ứng dụng bảng dữ liệu và đơn vị tích lũy

Khi chỉ có số đo tại một số thời điểm, áp dụng hình thang cho từng cặp mốc rồi cộng lại. Với v tính bằng m/s và thời gian tính bằng giây, kết quả tích lũy có đơn vị mét; với diện tích lát cắt tính bằng cm² và bề dày bằng cm, kết quả là cm³. Nếu các mốc không cách đều, dùng độ rộng riêng của từng khoảng. Bảng dữ liệu đơn thuần chưa đủ để bảo đảm cận sai số bằng đạo hàm bậc hai.

**Ví dụ.** Bảng dưới đây ghi vận tốc của một xe. Tính gần đúng quãng đường.

| Thời gian (s) | 0 | 2 | 4 | 6 |
| --- | ---: | ---: | ---: | ---: |
| Vận tốc (m/s) | 2 | 3 | 5 | 4 |

**Lời giải.** h=2s; T=2[(2+4)/2+3+5]=22m.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp01-5">Làm Core và Luyện tập cho nội dung này</a>

<a id="6-tu-thu-truoc-core"></a>

## Vận dụng

Hãy tự giải hoặc thao tác trên giấy trước khi mở đáp án.

**Câu 1.** Nếu CAS trả F(x)=x² cho f(x)=2x, toàn bộ họ nguyên hàm là gì?

<details class="question"><summary>Đối chiếu</summary>

`x²+C` vì đạo hàm của hằng số bằng 0.

</details>

**Câu 2.** Vì sao `f(x)=x²` trên [0,1] có thể được xấp xỉ bằng 4 hình thang, nhưng từ một số hiển thị `0,333` chưa chắc biết sai số?

<details class="question"><summary>Đối chiếu</summary>

cần kiểm chứng f′′ và n hoặc phương án bound khác; số chữ số không bảo đảm độ chính xác.

</details>

<a id="8-bat-au-luyen-tap"></a>

## Luyện tập

- <a href="../luyen-tap-trai-nghiem/#exp01-core">Mở Core, Luyện tập, Vận dụng và Tự luận của Hoạt động 1</a>
- <a href="../tu-kiem-tra-trai-nghiem/">Tự kiểm tra sau khi học cả hai hoạt động</a>
