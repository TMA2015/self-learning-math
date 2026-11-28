# SGK G12 — year-end Written canonical notation

Nguồn lịch sử: blob 7274cb3a6c35627f0e23574709cf5cdc355ab46a. Bảo toàn ID, dữ kiện, rubric, vai trò và projection lịch sử.

## THPT-G12-YE-W02

OUTCOME_ID: G12-SGK-YE-O01
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Tìm GTLN, GTNN của \(g(x)=\frac{x^2+1}{x-1}\) trên đoạn \([2;4]\), chỉ rõ tại đâu đạt từng giá trị.

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Hàm liên tục trên \([2;4]\) vì \(x-1\ne0\) trên đoạn.
2. Viết \(g(x)=x+1+\frac{2}{x-1}\), suy ra \(g'(x)=1-\frac{2}{(x-1)^2}\).
3. Điểm dừng trong đoạn là \(x=1+\sqrt2\); \(x=1-\sqrt2\) ngoài đoạn.
4. So sánh \(g(2)=5\), \(g(4)=\frac{17}{3}\), \(g(1+\sqrt2)=2+2\sqrt2\) (xấp xỉ \(4{,}828\)).
5. GTNN \(2+2\sqrt2\) tại \(1+\sqrt2\); GTLN \(\frac{17}{3}\) tại \(x=4\).

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Kiểm tra liên tục/điều kiện trên đoạn.
- **1 điểm:** Tính đạo hàm chính xác.
- **1 điểm:** Chọn đủ điểm dừng thuộc đoạn.
- **1 điểm:** Tính ba giá trị cần so sánh.
- **1 điểm:** Kết luận đúng GTLN/GTNN và điểm đạt.

## THPT-G12-YE-W03

OUTCOME_ID: G12-SGK-YE-O02
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Tính \(I=\int_1^e(2x+\frac{1}{x})\,\mathrm dx\). Giải thích lý do dùng \(\ln x\) thay vì \(\ln|x|\) trên đoạn lấy tích phân.

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Đoạn \([1;e]\) thuộc \((0;+\infty)\), nên \(\frac{1}{x}\) liên tục và \(\ln x\) xác định.
2. Nguyên hàm của \(2x\) là \(x^2\), nguyên hàm của \(\frac{1}{x}\) là \(\ln x\) khi \(x>0\).
3. Chọn \(F(x)=x^2+\ln x\), thỏa \(F'(x)=2x+\frac{1}{x}\).
4. Áp dụng Newton–Leibniz: \(I=F(e)-F(1)=e^2+1-(1+0)=e^2\).
5. Điều kiện \(x>0\) cho phép dùng \(\ln x\); nếu miền qua \(0\) thì không áp dụng công thức này trực tiếp.

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Nêu điều kiện miền của tích phân.
- **1 điểm:** Tìm nguyên hàm từng thành phần.
- **1 điểm:** Kiểm tra nguyên hàm bằng đạo hàm.
- **1 điểm:** Thế đúng cận và tính \(e^2\).
- **1 điểm:** Giải thích điều kiện \(\ln x\).

## THPT-G12-YE-W04

OUTCOME_ID: G12-SGK-YE-O02
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Tính diện tích vùng giữa đồ thị \(y=x\), trục \(Ox\) và hai đường \(x=-1\) và \(x=2\). Giải thích vì sao không dùng ngay tích phân có dấu.

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Đồ thị \(y=x\) cắt \(Ox\) tại \(x=0\) nằm trong \([-1;2]\).
2. \(x<0\) trên \([-1;0)\) và \(x>0\) trên \((0;2]\); diện tích bằng \(\int_{-1}^2|x|\,\mathrm dx\).
3. Tách \(S=\int_{-1}^0(-x)\,\mathrm dx+\int_0^2 x\,\mathrm dx\).
4. Tính hai phần lần lượt \(\frac{1}{2}\) và \(2\).
5. Kết luận \(S=\frac{5}{2}\) đơn vị diện tích; \(\int_{-1}^{2}x\,\mathrm dx=\frac{3}{2}\) không phải diện tích.

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Xác định đúng điểm đổi dấu.
- **1 điểm:** Nêu công thức diện tích dùng trị tuyệt đối.
- **1 điểm:** Tách và viết hai tích phân đúng dấu.
- **1 điểm:** Tính đúng giá trị từng phần.
- **1 điểm:** Kết luận và phân biệt diện tích với tích phân có dấu.

## THPT-G12-YE-W05

OUTCOME_ID: G12-SGK-YE-O03
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Trong \(0\le t\le4\) (giây), vận tốc một vật là \(v(t)=6t-t^2\) (m/s). Tính quãng đường và tốc độ trung bình trong khoảng thời gian đó; xác nhận dấu của vận tốc.

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Viết \(v(t)=t(6-t)\ge0\) trên \([0;4]\), nên quãng đường bằng tích phân vận tốc.
2. \(S=\int_0^4(6t-t^2)\,\mathrm dt\).
3. Một nguyên hàm là \(3t^2-\frac{t^3}{3}\).
4. \(S=(3\cdot16-\frac{64}{3})-0=\frac{80}{3}\) m.
5. Tốc độ trung bình \(\frac{S}{4}=\frac{20}{3}\) m/s; nếu \(v\) đổi dấu thì phải tích phân \(|v|\) để lấy quãng đường.

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Xét dấu \(v(t)\) trước khi tính.
- **1 điểm:** Dựng đúng tích phân quãng đường.
- **1 điểm:** Tính đúng nguyên hàm.
- **1 điểm:** Tính quãng đường \(\frac{80}{3}\) m.
- **1 điểm:** Tính tốc độ TB \(\frac{20}{3}\) m/s và nêu giới hạn khi đổi dấu.

## THPT-G12-YE-W07

OUTCOME_ID: G12-SGK-YE-O03
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Miền phẳng dưới cung \(y=\sqrt{4-x^2}\) phía trên trục \(Ox\), \(0\le x\le2\), quay quanh trục \(Ox\). Tính thể tích, nêu hình học tương ứng.

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Trên \([0;2]\), hàm không âm; tiết diện vuông góc \(Ox\) là hình tròn bán kính \(r(x)=\sqrt{4-x^2}\).
2. Dùng phương pháp đĩa: \(V=\pi\int_0^2r(x)^2\,\mathrm dx\).
3. Vậy \(V=\pi\int_0^2(4-x^2)\,\mathrm dx\).
4. Thế cận: \(\pi[4x-\frac{x^3}{3}]_0^2=\pi(8-\frac{8}{3})=\frac{16\pi}{3}\).
5. Đây là nửa khối cầu bán kính \(2\); kiểm bằng \(\frac12\cdot\frac43\pi 2^3=\frac{16\pi}{3}\).

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Miền/bán kính chính xác.
- **1 điểm:** Chọn đúng công thức đĩa.
- **1 điểm:** Thiết lập tích phân đúng.
- **1 điểm:** Tính đúng \(\frac{16\pi}{3}\).
- **1 điểm:** Đối chiếu nửa khối cầu/đơn vị thể tích.

## THPT-G12-YE-W09

OUTCOME_ID: G12-SGK-YE-O04
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Đường thẳng \(d:(x;y;z)=(1;2;0)+t(2;-1;1)\) và mặt phẳng \((P):x+y+z=6\). Tìm giao điểm và giải thích vì sao duy nhất.

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Vectơ chỉ phương của \(d\) là \(\vec u=(2;-1;1)\); pháp tuyến của \((P)\) là \(\vec n=(1;1;1)\).
2. \(\vec u\cdot\vec n=2\ne0\) nên \(d\) cắt \((P)\) tại một điểm duy nhất.
3. Thế \(x=1+2t\), \(y=2-t\), \(z=t\) vào phương trình: \(3+2t=6\).
4. Giải \(t=\frac{3}{2}\), từ đó \(M\left(4;\frac12;\frac32\right)\).
5. Kiểm \(4+\frac{1}{2}+\frac{3}{2}=6\) và tọa độ thỏa tham số đường thẳng.

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Chỉ ra vectơ và pháp tuyến.
- **1 điểm:** Chứng minh tính duy nhất bằng tích vô hướng.
- **1 điểm:** Lập phương trình tham số giao.
- **1 điểm:** Tìm đúng tham số và giao điểm.
- **1 điểm:** Thế lại để kiểm hai điều kiện.

## THPT-G12-YE-W10

OUTCOME_ID: G12-SGK-YE-O04
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Cho \(P(2;-1;5)\) và mặt phẳng \((\alpha):z=1\). Tìm hình chiếu vuông góc \(H\) của \(P\) lên \((\alpha)\) và khoảng cách từ \(P\) tới mặt phẳng.

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Pháp tuyến của mặt phẳng \(z=1\) là \(\vec n=(0;0;1)\).
2. Đường qua \(P\) theo pháp tuyến có \(x=2\), \(y=-1\), \(z=5+t\).
3. Để nằm trên mặt phẳng cần \(5+t=1\), suy ra \(t=-4\).
4. Chân chiếu \(H(2;-1;1)\) và \(\overrightarrow{PH}=(0;0;-4)\) vuông góc mặt phẳng.
5. Khoảng cách \(PH=4\) đơn vị; tránh lấy độ dài \(OP\) làm khoảng cách.

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Xác định đúng pháp tuyến.
- **1 điểm:** Viết đường vuông góc từ \(P\).
- **1 điểm:** Tìm tham số giao mặt phẳng.
- **1 điểm:** Tìm đúng chân chiếu và kiểm góc vuông.
- **1 điểm:** Tính đúng khoảng cách và đơn vị.

## THPT-G12-YE-W11

OUTCOME_ID: G12-SGK-YE-O04
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Hai đường thẳng trong không gian có vectơ chỉ phương \(\vec a=(1;1;0)\) và \(\vec b=(1;0;1)\). Tính góc nhỏ hơn hoặc bằng \(90^\circ\) giữa hai đường và giải thích công thức.

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Công thức góc giữa hai đường dùng \(\cos\theta=\frac{|\vec a\cdot\vec b|}{\|\vec a\|\|\vec b\|}\).
2. \(\vec a\cdot\vec b=1\).
3. \(\|\vec a\|=\sqrt2\) và \(\|\vec b\|=\sqrt2\).
4. Vì thế \(\cos\theta=\frac{1}{2}\), góc nhọn \(\theta=60^\circ\).
5. Dấu trị tuyệt đối chọn góc không lớn hơn \(90^\circ\) theo định nghĩa góc giữa hai đường.

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Chọn đúng công thức và ý nghĩa trị tuyệt đối.
- **1 điểm:** Tính tích vô hướng.
- **1 điểm:** Tính đủ hai độ dài.
- **1 điểm:** Suy ra góc \(60^\circ\).
- **1 điểm:** Nêu đúng quy ước chọn góc giữa hai đường.

## THPT-G12-YE-W12

OUTCOME_ID: G12-SGK-YE-O04
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Một nguồn sáng điểm tại \(S(0;0;6)\) chiếu đoạn thẳng nối \(A(2;0;2)\) và \(B(2;4;3)\) xuống sàn \((Oxy):z=0\). Tìm bóng \(A',B'\) trên sàn và tính độ dài bóng đoạn \(AB\).

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Bóng nằm trên tia qua nguồn \(S\) đến điểm của đoạn, có dạng \(\overrightarrow{OS}+\lambda\overrightarrow{SX}\) và cắt \(z=0\).
2. Với \(A\): \((x;y;z)=(2\lambda;0;6-4\lambda)\), nên \(\lambda=\frac{3}{2}\) và \(A'(3;0;0)\).
3. Với \(B\): \((x;y;z)=(2\lambda;4\lambda;6-3\lambda)\), nên \(\lambda=2\) và \(B'(4;8;0)\).
4. \(\overrightarrow{A' B'}=(1;8;0)\), độ dài \(\sqrt{1^2+8^2}=\sqrt{65}\).
5. \(\lambda>1\) ở cả hai điểm: bóng nằm dưới điểm tương ứng; ảnh chiếu chỉ đúng khi sàn là \(z=0\) và nguồn sáng được coi là điểm.

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Chọn mô hình tia chiếu từ \(S\).
- **1 điểm:** Tìm đúng bóng của \(A\).
- **1 điểm:** Tìm đúng bóng của \(B\).
- **1 điểm:** Tính đúng \(\sqrt{65}\).
- **1 điểm:** Giải thích điều kiện hình học của mô hình chiếu.

## THPT-G12-YE-W13

OUTCOME_ID: G12-SGK-YE-O04
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Cho tứ diện \(ABCD\). Gọi \(G\) là trọng tâm tam giác \(BCD\). Chứng minh \(\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}=3\overrightarrow{AG}\). Sau đó với \(A(1;0;0)\), \(B(0;1;0)\), \(C(0;0;1)\), \(D(0;0;0)\), hãy tính \(AG\).

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Theo định nghĩa trọng tâm tam giác, \(\overrightarrow{GB}+\overrightarrow{GC}+\overrightarrow{GD}=\vec0\).
2. Tách \(\overrightarrow{AB}=\overrightarrow{AG}+\overrightarrow{GB}\), tương tự \(\overrightarrow{AC},\overrightarrow{AD}\).
3. Cộng ba đẳng thức: \(\overrightarrow{AB}+\overrightarrow{AC}+\overrightarrow{AD}=3\overrightarrow{AG}\).
4. Với dữ liệu cho trước, \(G\left(0;\frac13;\frac13\right)\) và \(\overrightarrow{AG}=\left(-1;\frac13;\frac13\right)\).
5. Độ dài \(AG=\sqrt{1+\frac19+\frac19}=\frac{\sqrt{11}}{3}\); cùng kết quả nếu lấy tổng ba vectơ rồi chia \(3\).

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Phát biểu tính chất trọng tâm.
- **1 điểm:** Phân tích ba vectơ qua \(G\).
- **1 điểm:** Chứng minh được đẳng thức vectơ.
- **1 điểm:** Tìm đúng tọa độ \(G\) và \(\overrightarrow{AG}\).
- **1 điểm:** Tính đúng độ dài \(\frac{\sqrt{11}}{3}\).

## THPT-G12-YE-W15

OUTCOME_ID: G12-SGK-YE-O06
ROLE: WRITTEN
PLACEMENT: YEAR_END_REVIEW_WRITTEN
RUBRIC_TOTAL: 5
ASSESSMENT: SELF_CHECK_NO_MASTERY

**Đề:** Một thiết bị đánh dấu dương tính với xác suất \(0{,}9\) khi sản phẩm thực sự lỗi và với xác suất \(0{,}2\) khi sản phẩm tốt. Trong lô có \(10\%\) sản phẩm lỗi. Nếu thấy dấu dương tính, xác suất sản phẩm thực sự lỗi là bao nhiêu? Giải thích vì sao không bằng \(0{,}9\).

**WORKED_SOLUTION (SELF_REVEAL_AFTER_ATTEMPT):**

1. Gọi \(D\) là lỗi, \(+\) là dương tính. Dữ kiện \(P(D)=0{,}1\), \(P(+\mid D)=0{,}9\), \(P(+\mid\bar D)=0{,}2\).
2. Theo công thức xác suất toàn phần \(P(+)=0{,}1\cdot0{,}9+0{,}9\cdot0{,}2=0{,}09+0{,}18=0{,}27\).
3. Theo Bayes, \(P(D\mid+)=\frac{P(+\mid D)P(D)}{P(+)}\).
4. Do đó \(P(D\mid+)=\frac{0{,}09}{0{,}27}=\frac13\).
5. \(P(+\mid D)=0{,}9\) khác \(P(D\mid+)=\frac{1}{3}\) vì đã đổi biến cố điều kiện; tỷ lệ lỗi ban đầu chỉ 10\%.

**RUBRIC /5 (SELF_REVEAL_ONLY):**

- **1 điểm:** Định nghĩa đúng hai biến cố và số liệu.
- **1 điểm:** Tính đúng xác suất toàn phần 0,27.
- **1 điểm:** Viết công thức Bayes có điều kiện.
- **1 điểm:** Tính đúng xác suất hậu nghiệm \(\frac{1}{3}\).
- **1 điểm:** Giải thích được vì sao không phải 0,9.
