---
hide:
  - toc
---

<div class="thpt-r4-screen topic-w1-release-nav" data-thpt-r4 data-topic-w1="02" data-topic-w1-part="kien-thuc">
<p class="thpt-r4-eyebrow">HỌC THEO CHUYÊN ĐỀ · CĐ02 · TOÁN THPT</p>
<nav class="thpt-sgk-lesson-nav" aria-label="Điều hướng Chuyên đề 02">
<a href="../../cd01/kien-thuc/">← Chuyên đề trước</a>
<a href="../../cd03/kien-thuc/">Chuyên đề sau →</a>
<a href="../luyen-tap/">Luyện tập</a>
<a href="../tu-kiem-tra/">Tự kiểm tra</a>
</nav>
<p class="topic-w1-back"><a href="../../">← Tổng quan các Chuyên đề</a></p>

<p class="thpt-r4-lead topic-w1-source-intro">Một phương án hợp lệ cần thỏa mọi điều kiện, từ bất phương trình một ẩn tới miền khả thi hai ẩn. Hãy đọc lần lượt bốn mạch: kiểm ràng buộc, xét dấu tam thức, biểu diễn miền nghiệm và chọn phương án tốt nhất.</p>

</div>
<link rel="stylesheet" href="../../../../assets/stylesheets/thpt-topic-w1-golden-v1.css">
<script src="../../../../assets/javascripts/thpt-topic-w1-golden-v1.js" defer></script>
<div class="topic-w1-boot-status" role="status" aria-live="polite">Đang chuẩn bị nội dung kiến thức…</div>
<script>
/* Gate before learner-visible Markdown: no raw source flash, safe fallback. */
(function(){
 var html=document.documentElement;
 html.classList.add("topic-w1-pending");
 document.addEventListener("DOMContentLoaded",function(){setTimeout(function(){
  if(!html.classList.contains("topic-w1-pending"))return;
  html.classList.remove("topic-w1-pending");
  html.classList.add("topic-w1-fallback");
  var status=document.querySelector(".topic-w1-boot-status");
  if(status)status.textContent="Giao diện tương tác chưa tải được. Nội dung gốc vẫn có thể đọc bên dưới.";
 },0)},{once:true});
})();
</script>

<span data-topic-w1-source-start="kien-thuc" hidden></span>

<!-- TOPIC02_APPROVED_SOURCE_START -->
<!-- Q18 SOURCE_LEARNER_BLOB 88446b124096057f98f2742c78d4b93ca73d8883; Q18_RECEIPT_BLOB 463eab588a4ee13b3e4532089088ebecf28ebc9c; AUTHORING_PR #818; PUBLIC_PROJECTION_ONLY -->

# Kiến thức

## 1. Từ một ràng buộc đến tập nghiệm

Một xưởng chỉ được sử dụng tối đa một lượng vật liệu nhất định, nhưng vẫn phải làm ra đủ số sản phẩm. Mỗi phương án có thể đạt một mục tiêu mà vi phạm mục tiêu khác. Toán học giúp chúng ta đặt đúng các điều kiện “không quá”, “ít nhất”, “không âm” và tìm **tất cả** phương án hợp lệ, chứ không chỉ thử ngẫu nhiên vài phương án.

Nếu bài toán chỉ có một đại lượng chưa biết, ta giải bất phương trình để tìm một tập số. Khi biểu thức có dạng bậc hai, nghiệm của tam thức chia trục số thành những khoảng cần xét dấu. Khi phải quyết định đồng thời hai đại lượng, một nghiệm là một **điểm** trong mặt phẳng; nhiều ràng buộc tạo nên **miền khả thi**. Sau khi biết miền khả thi, ta mới có căn cứ chọn phương án tối ưu. Đó là một mạch suy luận liên tục từ điều kiện tới quyết định.

Trong chuyên đề này, \(\mathbb R\) chỉ các số thực; \(\mathbb Z_{\ge0}\) chỉ các số nguyên không âm; dấu \(\le\) nhận cả trường hợp bằng. Em sẽ gặp cặp tọa độ \((x;y)\), phép giao của các tập phương án, và biệt thức \(\Delta\) của tam thức bậc hai. Các ký hiệu được giải thích tại chỗ khi cần dùng.

Trước hết, mỗi bước biến đổi bất phương trình phải giữ **đúng tập các giá trị được phép chọn**. Đó là lý do ta cần hiểu bản chất của việc đổi chiều dấu khi chia cho số âm, thay vì chỉ nhớ một mẹo chuyển vế.

<!-- LESSON_ID: TOP02-M01; OUTCOME_ID: TOP02-O01; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 1.1. Biến đổi bất phương trình

Khi kiểm tra một phương án có hợp lệ hay không, ta thường phải biết một đại lượng **lớn hơn**, **nhỏ hơn** hoặc **ít nhất** một mức nào đó. Khác với phương trình tìm giá trị bằng nhau, bất phương trình chọn ra **tập các giá trị thỏa điều kiện**. Mỗi phép biến đổi vì thế phải giữ đúng tập này. 

> **TÍNH CHẤT — Biến đổi bất phương trình.** Cộng cùng một số vào hai vế không đổi chiều bất đẳng thức; nhân hoặc chia hai vế với cùng một số dương cũng không đổi chiều. Khi nhân hoặc chia với **số âm**, phải đảo chiều. Nếu hệ số chứa biến chưa biết dấu, cần xét dấu hoặc chia trường hợp trước.



Vì sao nhân với số âm lại đổi chiều? Nếu \(u<v\), thì \(v-u>0\). Với \(c<0\), ta có \(c(v-u)<0\), tức \(cv-cu<0\), hay \(cv<cu\). Do đó \(cu>cv\): thứ tự đã đảo. Chia cho số âm cũng vậy, vì tương đương nhân với nghịch đảo âm.

Chẳng hạn, từ \(-4x+1>9\) suy ra \(-4x>8\). Chia cho \(-4\) khiến dấu đổi thành \(x<-2\). Ta có thể tự kiểm bằng cách chọn \(x=-3\): vế trái \(13>9\) đúng; còn \(x=-1\) cho \(5>9\) sai. Phép thử không thay thế chứng minh, nhưng giúp phát hiện sai dấu ngay khi tính.

**Ví dụ**

**Đề bài.** Giải \(-5x+2>12\).

**Lời giải.** Trừ 2, được \(-5x>10\). Chia cho \(-5<0\) phải **đổi chiều**, nên \(x<-2\). Thử \(x=-3\) thỏa, \(x=0\) không thỏa.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT01; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

## 2. Tại sao nghiệm của tam thức chia trục số thành các khoảng?

Sau khi biết cách giữ nguyên tập nghiệm khi biến đổi, ta gặp một khó khăn mới: biểu thức \(ax^2+bx+c\) có thể **đổi dấu** khi \(x\) thay đổi. Để chọn đúng các giá trị làm nó dương hay âm, cần biết những điểm biểu thức bằng 0 và điều gì xảy ra ở hai phía các điểm ấy. Đồ thị parabol và phép phân tích nhân tử cho ta hai cách nhìn nhất quán; biệt thức \(\Delta\) giúp nhận diện liệu có không, một hay hai điểm cắt/chạm trục.

<!-- LESSON_ID: TOP02-M02; OUTCOME_ID: TOP02-O02; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 2.1. Biệt thức và nghiệm của tam thức

Muốn xét dấu một biểu thức bậc hai, trước tiên ta phải biết nó bằng \(0\) ở đâu. Biểu thức \(f(x)=ax^2+bx+c\), trong đó \(a,b,c\) là các số thực, **\(a\ne0\)**, gọi là **tam thức bậc hai đối với \(x\)**. Dù \(b=0\) hoặc \(c=0\), biểu thức vẫn là tam thức bậc hai vì hệ số \(a\) không bằng \(0\); ngược lại, \(a=0\) thì không còn là bậc hai.

> **ĐỊNH NGHĨA — Tam thức bậc hai.** \(f(x)=ax^2+bx+c\) với \(a,b,c\in\mathbb R,\ a\ne0\). Biệt thức của phương trình \(f(x)=0\) cho biết đồ thị \(y=f(x)\) cắt, chạm hay không cắt trục hoành. Các điểm cắt hoặc chạm ấy sẽ trở thành mốc xét dấu.

> **CÔNG THỨC — Biệt thức của tam thức bậc hai.** Với \(f(x)=ax^2+bx+c\), \(a\ne0\), đặt \(\Delta=b^2-4ac\). Phương trình \(f(x)=0\) không có nghiệm thực khi \(\Delta<0\), có một nghiệm kép \(x=-\frac{b}{2a}\) khi \(\Delta=0\), và có hai nghiệm thực phân biệt \(x_1=\frac{-b-\sqrt{\Delta}}{2a}\), \(x_2=\frac{-b+\sqrt{\Delta}}{2a}\) khi \(\Delta>0\) (hai ký hiệu này không quy định thứ tự lớn nhỏ). Nếu \(a=0\), phải xét phương trình bậc nhất hoặc trường hợp suy biến, không dùng công thức bậc hai.



Khi hệ số của \(x\) là số chẵn, ta có thể dùng **biệt thức thu gọn** để tính ngắn hơn. Viết \(b=2b'\) (nghĩa là \(b'=\frac b2\)); khi đó phương trình \(ax^2+bx+c=0\) với \(a\ne0\) chính là \(ax^2+2b'x+c=0\). Không được tính \(\Delta'\) bằng cách thay nhầm \(b\) cho \(b'\), vì \(\Delta=4\Delta'\).

> **CÔNG THỨC — Biệt thức thu gọn và nghiệm tương ứng.** Với \(a\ne0\), \(b=2b'\), đặt \(\Delta'=(b')^2-ac\). Nếu \(\Delta'>0\) thì phương trình có hai nghiệm \(x=\dfrac{-b'\pm\sqrt{\Delta'}}{a}\); nếu \(\Delta'=0\) thì có một nghiệm kép \(x=-\dfrac{b'}{a}\); nếu \(\Delta'<0\) thì không có nghiệm thực. Hai biệt thức \(\Delta=b^2-4ac\) và \(\Delta'=(b')^2-ac\) đưa ra **cùng một tập nghiệm**, chỉ khác cách tính.

Chẳng hạn, \(2x^2-8x+6=0\) có \(a=2,b'=-4,c=6\) nên \(\Delta'=16-12=4\), nghiệm \(x=\dfrac{4\pm2}{2}\), tức \(x=1\) hoặc \(x=3\); thế lại đều cho giá trị 0. Trong xét dấu tam thức, chính những nghiệm này là các mốc chia khoảng, không vì dùng \(\Delta'\) mà đổi quy tắc xét dấu.

Chẳng hạn, \(x^2-5x+6\) có \(\Delta=1\) và hai nghiệm 2, 3; \(f(x)=(x-2)(x-3)\), nhân tử cho phép đọc dấu.

**Ví dụ**

**Đề bài.** Tìm nghiệm của \(2x^2-7x+3=0\).

**Lời giải.** \(a=2,b=-7,c=3\) cho \(\Delta=49-24=25\). Thay vào công thức nghiệm, \(x=\frac{-(-7)\pm\sqrt{25}}{2\cdot2}=\frac{7\pm5}{4}\), được \(x=\frac12\) hoặc \(x=3\); do đó \(2x^2-7x+3=(2x-1)(x-3)\).

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT02; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M03; OUTCOME_ID: TOP02-O03; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 2.2. Tam thức luôn cùng dấu

Nhưng biết nghiệm của tam thức vẫn chưa đủ: cần hiểu dấu của nó khi không có nghiệm thực. Có tam thức luôn dương hoặc luôn âm với mọi số thực. Ta bắt đầu từ tính không âm của bình phương và Δ. 

> **TÍNH CHẤT — Dấu tam thức khi \(\Delta<0\).** Với \(a\ne0\) và \(\Delta<0\), tam thức \(f(x)=ax^2+bx+c\) luôn cùng dấu với \(a\) với mọi \(x\in\mathbb R\): dương nếu \(a>0\), âm nếu \(a<0\). Không có nghiệm của **phương trình** \(f(x)=0\) không đồng nghĩa với việc bất phương trình \(f(x)>0\) hoặc \(f(x)<0\) vô nghiệm.



Xét ví dụ: \(2x^2+2x+3\) có \(\Delta=-20<0,\ a=2>0\), nên luôn dương; hoàn phương thành \(2(x+\frac12)^2+\frac52>0\) để xác minh.

**Ví dụ**

**Đề bài.** Chứng minh \(x^2+2x+5>0\) với mọi \(x\in\mathbb R\).

**Lời giải.** Hoàn phương thành \((x+1)^2+4\ge4>0\). Cũng có \(a>0,\Delta=-16<0\), tam thức cùng dấu a.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT03; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M04; OUTCOME_ID: TOP02-O04; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 2.3. Nghiệm kép và dấu bằng

> **TÍNH CHẤT — Nghiệm kép và dấu bằng.** Khi biệt thức bằng không, đồ thị chạm trục hoành tại nghiệm kép nhưng **không đổi dấu khi đi qua nghiệm kép**. Nếu \(\Delta=0\), thì \(f(x)=a(x-x_0)^2\), với \(x_0=-\frac{b}{2a}\). Tam thức cùng dấu với a ngoài \(x_0\) và bằng 0 tại \(x_0\). Dấu không nghiêm có thể nhận nghiệm kép, dấu nghiêm phải bỏ.

Hãy kiểm tra trường hợp sau: \(-2(x-3)^2\le0\) với mọi x; bằng 0 khi \(x=3\), âm khi \(x\ne3\). Muốn giải \(f(x)\ge0\) chỉ nhận tập nghiệm \(\{3\}\).

**Ví dụ**

**Đề bài.** Giải \(-3(x-2)^2\ge0\).

**Lời giải.** Bình phương không âm, nên biểu thức \(\le0\). Để \(\ge0\) chỉ có thể bằng 0: \(x=2\).

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT04; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M05; OUTCOME_ID: TOP02-O05; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 2.4. Ba khoảng của bảng dấu

> **TÍNH CHẤT — Ba khoảng của bảng dấu.** Nếu biệt thức dương, hai nghiệm thực chia trục số thành ba miền xét dấu. Với \(x_1<x_2\), \(f(x)=a(x-x_1)(x-x_2)\) cùng dấu với a bên ngoài, trái dấu với a ở giữa; bằng 0 tại \(x_1,x_2\). Đây là lý do của bảng dấu chứ không phải quy tắc học thuộc.

Chẳng hạn, với \(f(x)=x^2-4x+3=(x-1)(x-3)\) như trên hình bên dưới, parabol cắt trục hoành tại \(1\) và \(3\). Do hệ số \(a=1>0\), \(f(x)>0\) khi \(x<1\) hoặc \(x>3\), còn \(f(x)<0\) khi \(1<x<3\). Đổi dấu toàn bộ tam thức sẽ đổi dấu hai miền này. Hình giúp quan sát, còn phép phân tích nhân tử giải thích vì sao dấu thay đổi.

![Đồ thị tam thức bậc hai và các khoảng dấu](../../../assets/visuals/THPT_TOPIC02_QUADRATIC_SIGN_R01.svg)

*Quan sát hình:* So vị trí nghiệm trên trục hoành với các khoảng đồ thị nằm trên và dưới trục; dấu nghiệm và dấu hệ số a phải được xét trước khi kết luận.

**Ví dụ**

**Đề bài.** Xét dấu \(x^2-5x+4\).

**Lời giải.** \(f(x)=(x-1)(x-4)\), \(a>0\); f dương ngoài đoạn \([1;4]\), âm trong \((1;4)\), bằng 0 tại 1 và 4. Hình trong bài dùng tam thức tương tự có nghiệm 1, 3.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT05; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M06; OUTCOME_ID: TOP02-O06; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 2.5. Giải bất phương trình bậc hai

Bất phương trình bậc hai một ẩn có thể đưa về một trong bốn dạng \(ax^2+bx+c>0\), \(ax^2+bx+c\ge0\), \(ax^2+bx+c<0\) hoặc \(ax^2+bx+c\le0\), với \(a\ne0\). **Giải bất phương trình** nghĩa là tìm tất cả số thực \(x\) khiến bất đẳng thức đúng, tức là tìm tập nghiệm; chẳng hạn \(x^2-1<0\) chọn các số \(x\) nằm giữa hai nghiệm \(-1\) và \(1\).

> **ĐỊNH NGHĨA — Bất phương trình bậc hai một ẩn.** Bất phương trình có vế chứa tam thức \(ax^2+bx+c\), \(a\ne0\), so sánh với \(0\) bằng một trong bốn dấu \(>,\ge,<,\le\). Nếu \(a=0\), phải xét lại như bất phương trình bậc nhất hoặc suy biến.

> **PHƯƠNG PHÁP — Giải bất phương trình bậc hai.** Đưa về dạng tam thức so sánh với 0, kiểm \(a\ne0\), xét ba trường hợp của \(\Delta\), chọn khoảng theo dấu và xét có hay không dấu bằng để lấy hoặc loại đầu mút. Với \(\Delta<0\), tập nghiệm có thể là \(\mathbb R\) hoặc \(\varnothing\).

Chẳng hạn, \(x^2-5x+6\le0\iff(x-2)(x-3)\le0\), suy ra \(x\in[2;3]\). Chọn nhân tử vì nghiệm là số nguyên.

**Ví dụ**

**Đề bài.** Giải \(x^2-6x+8\ge0\).

**Lời giải.** Từ \((x-2)(x-4)\ge0\), hai thừa số cùng dấu khi \(x\le2\) hoặc \(x\ge4\). Nhận đầu mút vì \(\ge\).

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT06; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M07; OUTCOME_ID: TOP02-O07; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 2.6. Bất phương trình đúng với mọi x

> **TÍNH CHẤT — Bất phương trình đúng với mọi x.** Nếu hệ số chứa tham số, kết luận 'đúng với mọi x' phải kiểm tra mọi trường hợp hợp lệ. Một vài phép thử x không chứng minh ‘đúng với mọi x’. Điểm xuất phát là biệt thức và nghiệm kép. Với \(a>0\) **cố định**, \(f(x)>0\) với mọi \(x\in\mathbb R\) khi và chỉ khi \(\Delta<0\); \(f(x)\ge0\) với mọi \(x\in\mathbb R\) khi và chỉ khi \(\Delta\le0\). Với \(a<0\) cố định dùng điều kiện âm tương ứng. Không âm thầm áp dụng cho \(a(m)\) có thể bằng 0.

Chẳng hạn, \(x^2+2(m-1)x+(m+1)>0\) với mọi x khi \(\Delta=4m(m-3)<0\), tức \(0<m<3\); hai biên làm tam thức chạm 0 nên bị loại.

**Ví dụ**

**Đề bài.** Tìm \(m\) để \(x^2+2(m-1)x+(m+1)>0\) với mọi x thực.

**Lời giải.** Vì \(a=1\) cố định dương, điều kiện dương nghiêm trên \(\mathbb R\) là \(\Delta=4m(m-3)<0\), suy ra \(0<m<3\); hai biên có nghiệm kép nên loại.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT07; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M08; OUTCOME_ID: TOP02-O08; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 2.7. Miền nghiệm có điều kiện vật lý

> **PHƯƠNG PHÁP — Miền nghiệm có điều kiện vật lý.** Một miền nghiệm đại số còn có thể bị thu hẹp bởi đơn vị và điều kiện vật lý của mô hình. Nghiệm đại số có thể không dùng được nếu độ dài âm, thời gian âm. Ta bắt đầu từ diện tích chữ nhật và phương trình bậc hai. Đặt biến, nêu miền vật lý, lập bất phương trình, giải, giao tập nghiệm với miền ban đầu rồi kiểm ý nghĩa. “Ít nhất” là ≥; “không quá” là ≤.

Xét ví dụ: 20 m rào ba cạnh sát tường. Điều kiện \(0<x<10\); từ \(S=x(20-2x)\ge32\) suy ra \((x-2)(x-8)\le0\), hay \(x\in[2;8]\) (m), đúng miền vật lý.

**Ví dụ**

**Đề bài.** Rào ba cạnh một vườn sát tường bằng 20 m dây; hai cạnh rộng x (m). Diện tích ít nhất \(32\,\mathrm{m}^2\). Tìm x.

**Lời giải.** Chiều còn lại \(20-2x>0\) cho \(0<x<10\). \(x(20-2x)\ge32\) tương đương \((x-2)(x-8)\le0\). Vậy \(x\in[2;8]\) m, nằm đúng miền vật lý.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT08; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

## 3. Từ khoảng nghiệm trên trục số đến miền khả thi trong mặt phẳng

Trên trục số, một số \(x\) hoặc thuộc tập nghiệm hoặc không. Với hai đại lượng \(x,y\), mỗi phương án là một điểm \((x;y)\); bất phương trình bậc nhất chia mặt phẳng bởi một **đường biên**. Ta chỉ giữ phía chứa các điểm thỏa điều kiện, rồi lấy **phần chung** khi có nhiều ràng buộc. Điểm nằm trên biên phải được xét riêng: dấu có bằng thì nhận biên, dấu nghiêm ngặt thì không.

<!-- LESSON_ID: TOP02-M09; OUTCOME_ID: TOP02-O09; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 3.1. Bất phương trình bậc nhất hai ẩn

Hai quyết định x, y cần mô tả tập cặp khả thi. Trước hết, hãy nhớ cặp tọa độ \((x;y)\), thay số vào biểu thức.

> **ĐỊNH NGHĨA — Bất phương trình bậc nhất hai ẩn.** Bất phương trình bậc nhất hai ẩn có dạng \(ax+by<c\), \(ax+by\le c\), \(ax+by>c\) hoặc \(ax+by\ge c\), với \(a,b,c\in\mathbb R\) và \((a;b)\ne(0;0)\). Một cặp \((x;y)\) là nghiệm nếu thay vào làm bất phương trình đúng; một hệ số bằng 0 vẫn hợp lệ.



Một bất phương trình bậc nhất hai ẩn có **vô số nghiệm thực**: biểu diễn trên mặt phẳng, các nghiệm chiếm một nửa mặt phẳng (có hoặc không gồm đường biên). Ví dụ \(2y\ge4\) chính là \(y\ge2\); giữ \(y=3\) thì **mọi** giá trị thực của \(x\) đều thỏa, chứ không chỉ một cặp được chọn thử.

Hãy kiểm tra trường hợp sau: \(0x+2y\ge4\) vẫn bậc nhất hai ẩn, tương đương \(y\ge2\); \((10;3)\) hợp lệ, \((0;1)\) không thỏa.

**Ví dụ**

**Đề bài.** Xét \(0x+2y\ge4\). Kiểm hai cặp \((10;3)\) và \((0;1)\).

**Lời giải.** Hệ số \((0;2)\) không đồng thời bằng 0 nên vẫn bậc nhất hai ẩn. \((10;3)\) cho \(6\ge4\) đúng; \((0;1)\) cho \(2\ge4\) sai.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT09; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M10; OUTCOME_ID: TOP02-O10; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 3.2. Chọn điểm thử khác đường biên

> **PHƯƠNG PHÁP — Chọn điểm thử khác đường biên.** Để chọn nửa mặt phẳng nghiệm, thử một điểm không nằm trên đường biên \(ax+by=c\). Gốc O chỉ phù hợp để chọn phía nếu \(c\ne0\). Một điểm ở biên thỏa dấu có bằng nhưng không quyết định được phía.

Chẳng hạn, với \(x-2y>3\), điểm \((4;0)\) thỏa vì \(4>3\); điểm \((1;-1)\) không thỏa vì \(3>3\) sai. Gốc \(O=(0;0)\) không nằm trên đường biên \(x-2y=3\) nên có thể dùng thử phía, nhưng chính \(O\) không thỏa điều kiện.

**Ví dụ**

**Đề bài.** Với \(x-2y>3\), thử \((4;0)\), \((1;-1)\) và O để chọn phía.

**Lời giải.** \((4;0)\) cho \(4>3\) đúng. \((1;-1)\) cho \(3>3\) sai, lại ở biên nên không chọn phía. O không ở biên và cho \(0>3\) sai, nên nửa phía O không phải miền nghiệm.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT10; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M11; OUTCOME_ID: TOP02-O11; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 3.3. Đường biên được lấy hoặc loại

Bản thân đường biên có được lấy hay không phụ thuộc vào dấu bất đẳng thức. Hình vẽ sai nét đường làm kết luận sai với các điểm ở mép. Dấu có bằng nhận biên (nét liền), dấu nghiêm loại biên (nét đứt). Khi giải theo y, chia cho hệ số âm phải đảo chiều. Chọn một điểm ngoài biên để xác định phía cần tô.

> **TÍNH CHẤT — Đường biên được lấy hoặc loại.** Trên hình, điều kiện \(x+2y\le4\) có đường biên **nét liền** và nhận gốc \(O=(0;0)\). Với điều kiện \(2x-y<1\), biến đổi tương đương thành \(y>2x-1\); đường biên phải vẽ **nét đứt**. Gốc \(O\) không nằm trên đường \(2x-y=1\) và thỏa \(0<1\), nên thuộc nửa mặt phẳng nghiệm. Như vậy, việc chọn phía và việc nhận biên là **hai quyết định khác nhau**.

![Đường thẳng biên và nửa mặt phẳng nghiệm](../../../assets/images/thpt/THPT_G10_B03_HALFPLANES_D5_R01.svg)

*Quan sát hình:* Hãy chọn một điểm không thuộc biên để quyết định phía thỏa. Biên nét liền/đứt tương ứng với điều kiện có/không có dấu bằng.

**Ví dụ**

**Đề bài.** Từ hình \(x+2y\le4\), \(2x-y<1\), tìm biên được nhận và kiểm O.

**Lời giải.** Với \(\le\), nhận biên \(x+2y=4\); với \(<\), loại biên \(2x-y=1\). O thỏa \(0\le4\) và \(0<1\). Khi chuyển vế thành \(y>2x-1\), nhớ đảo dấu.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT11; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M12; OUTCOME_ID: TOP02-O12; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 3.4. Lập ràng buộc hai ẩn

> **PHƯƠNG PHÁP — Lập ràng buộc hai ẩn.** Khi diễn đạt một ràng buộc thực tế, phải biến câu chữ thành cả đường biên lẫn phía được chọn. Một phương án thỏa số tiền nhưng có 2,5 thùng không dùng được. Điểm xuất phát là phân biệt ≤ và ≥; đơn vị. Đặt x,y và đơn vị. Số vé/sản phẩm cần nguyên không âm, đại lượng đo có thể thực không âm. ‘Ít nhất’ → ≥, ‘không quá’ → ≤; kiểm từng phương án bằng thế số.

Chẳng hạn, mỗi thùng A giá 4 nghìn đồng, mỗi thùng B giá 7 nghìn đồng, ngân sách không quá 56 nghìn đồng. Nếu \(x,y\) lần lượt là số thùng A, B thì \(4x+7y\le56\), với \(x,y\) nguyên không âm. Phương án \((7;4)\) đúng ngân sách vì chi phí bằng 56; \((8;4)\) bị loại vì chi phí 60. Điều kiện **nguyên không âm** quan trọng không kém bất phương trình tiền.

**Ví dụ**

**Đề bài.** Hai loại thùng giá 4 và 7 nghìn; ngân sách 56 nghìn. Lập điều kiện cho số thùng nguyên x,y, kiểm (7,4).

**Lời giải.** Vì x,y là số thùng, \(x,y\in\mathbb Z_{\ge0}\). Điều kiện \(4x+7y\le56\) (nghìn). (7,4) cho 56 nên hợp lệ, (8,4) cho 60 nên không.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT12; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M13; OUTCOME_ID: TOP02-O13; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 3.5. Miền giao của hệ bất phương trình

Khi một bài toán yêu cầu đồng thời nhiều điều kiện, ta viết những bất phương trình cùng hai ẩn \(x,y\) dưới một dấu ngoặc hệ. Đó là **hệ bất phương trình bậc nhất hai ẩn**: gồm **hai hoặc nhiều** bất phương trình bậc nhất đối với cùng cặp ẩn. Một cặp số \((x_0;y_0)\) là **nghiệm của hệ** chỉ khi thay vào, **tất cả** bất phương trình đều đúng. Vì vậy, miền nghiệm phải lấy phần chung của các nửa mặt phẳng, không thể gộp bằng phép hợp.

> **ĐỊNH NGHĨA — Hệ bất phương trình bậc nhất hai ẩn.** Hệ gồm hai hay nhiều bất phương trình bậc nhất hai ẩn \(x,y\). Nghiệm là cặp \((x_0;y_0)\) thỏa đồng thời từng bất phương trình trong hệ; miền nghiệm là giao của tất cả các miền nghiệm thành phần.

> **TÍNH CHẤT — Miền giao của hệ bất phương trình.** Hai ràng buộc cùng đúng dẫn tới giao của hai miền nghiệm, không phải hợp. Đạt một điều kiện mà vi phạm điều kiện khác thì vẫn không khả thi. Ta bắt đầu từ giao của tập hợp và tọa độ. Miền nghiệm của hệ là giao của tất cả nửa mặt phẳng; có thể rỗng, bị chặn hoặc vô hạn. Mọi điểm phải thỏa đồng thời từng điều kiện, kể cả ràng buộc dấu x,y.

Xét ví dụ: \(x\ge0,\ y\ge0,\ x+y\le6\) tạo tam giác kín với các đỉnh \((0;0),(6;0),(0;6)\). \((2;3)\) đạt; \((4;3)\) không đạt điều kiện tổng.

**Ví dụ**

**Đề bài.** Xét \(x,y\ge0,\ x+y\le6\). Tìm đỉnh và thử (2,3), (4,3).

**Lời giải.** Miền giao là tam giác đóng có các đỉnh \((0;0),(6;0),(0;6)\). \((2;3)\) có tổng 5 thỏa; \((4;3)\) có tổng 7 không thỏa.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT13; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M14; OUTCOME_ID: TOP02-O14; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 3.6. Miền rỗng và không bị chặn

> **TÍNH CHẤT — Miền rỗng và không bị chặn.** Miền chung ấy có thể rỗng, bị chặn hoặc kéo dài vô hạn; phải đọc tình trạng khả thi trước. Bài tối ưu không có nghĩa khi miền nghiệm rỗng. Miền rỗng không có phương án. Khi cần tìm phương án tốt nhất, ta dùng **hàm mục tiêu**, chẳng hạn \(F=px+qy\), để biểu thị lợi nhuận hoặc chi phí. Miền đóng chứa cả các điểm giới hạn của nó (ví dụ miền tam giác nhận cả ba cạnh); miền bị chặn nằm trong một hình tròn hữu hạn. Trên miền đa giác đóng, không rỗng, bị chặn, hàm mục tiêu tuyến tính đạt giá trị lớn nhất và nhỏ nhất tại ít nhất một đỉnh. Miền không bị chặn cần xét riêng; có thể có max nhưng không có min.

Hãy kiểm tra trường hợp sau: Trên miền \(x\ge0,\ y\ge0\) không bị chặn, \(F=-x-y\) có giá trị lớn nhất 0 tại O và không có giá trị nhỏ nhất hữu hạn vì giữ \(y=0\) và cho \(x\to+\infty\) thì \(F\to-\infty\). Hệ \(x+y\le2,\ x+y\ge5\) thì rỗng.

**Ví dụ**

**Đề bài.** Trên \(x,y\ge0\) tìm max/min của \(F=-x-y\). Hệ \(x+y\le2,\ x+y\ge5\) có nghiệm?

**Lời giải.** \(F=-x-y\le0\), max bằng 0 tại O. Cho \(x=t\to\infty,y=0\) thì \(F\to-\infty\), không có min hữu hạn. Hệ hai điều kiện còn lại rỗng vì một tổng không thể đồng thời ≤2 và ≥5.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT14; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

## 4. Từ phương án hợp lệ đến phương án tốt nhất

Một phương án có thể thỏa mọi ràng buộc mà vẫn chưa đem lại lợi nhuận cao nhất hoặc chi phí thấp nhất. Sau khi dựng miền khả thi, ta cần một **hàm mục tiêu** đo điều muốn tối ưu. Với hàm tuyến tính trên miền đa giác đóng, bị chặn, không rỗng, đường mức \(px+qy=k\) gồm những điểm có cùng giá trị mục tiêu \(k\). Khi \((p;q)\ne(0;0)\), các đường mức là những đường thẳng song song; có thể dịch chuyển chúng theo chiều tăng hoặc giảm \(k\) đến vị trí cuối cùng còn gặp miền khả thi; vì thế việc tính tại các đỉnh có cơ sở hình học. Nhưng nếu số sản phẩm buộc phải là số nguyên, điểm tối ưu liên tục chưa chắc là phương án thực hiện được.

<!-- LESSON_ID: TOP02-M15; OUTCOME_ID: TOP02-O15; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 4.1. Tối ưu tuyến tính trên đa giác

> **PHƯƠNG PHÁP — Tối ưu tuyến tính trên đa giác.** Cần chọn phương án tốt nhất trong số vô số điểm khả thi. Ta có thể sử dụng giao đường thẳng và hàm F=px+qy. Với đa giác đóng, bị chặn, không rỗng, cực trị tuyến tính đạt tại một đỉnh. Tìm đủ đỉnh, kiểm khả thi, tính F; khi cả hai đỉnh kề cùng tối ưu thì cả cạnh cùng tối ưu.

Chẳng hạn, với \(x,y\ge0\), \(x+y\le6\), \(2x+y\le8\), miền khả thi trong hình có bốn đỉnh \(O=(0;0)\), \(A=(4;0)\), \(B=(2;4)\), \(C=(0;6)\). Tại các đỉnh, \(F=3x+2y\) lần lượt bằng \(0,12,14,12\); giá trị lớn nhất **14** tại \(B\). Nếu bỏ bước kiểm tra đường biên, ta có thể tính nhầm một giao điểm không thuộc miền hoặc bỏ sót đỉnh tối ưu.

![Miền khả thi dạng đa giác và hàm mục tiêu](../../../assets/images/thpt/THPT_G10_B04_FEASIBLE_POLYGON_D5_R01.svg)

*Quan sát hình:* Đọc từng đỉnh \(O,A,B,C\), thế tọa độ vào **cả hai ràng buộc** rồi đối chiếu bốn giá trị \(F=0,12,14,12\). Hình minh họa **tối ưu liên tục**; nếu biến chỉ nhận số nguyên, phải quay lại kiểm tra các điểm lưới của miền.

**Ví dụ**

**Đề bài.** Trên \(x,y\ge0,\ x+y\le5,\ 2x+y\le6\), tối đa \(F=3x+2y\).

**Lời giải.** Tìm giao các đường biên rồi giữ những điểm thỏa mọi ràng buộc. Trên trục hoành (\(y=0\)), cần \(x\le5\) và \(2x\le6\), nên đầu mút là \(A=(3;0)\); loại \((5;0)\) vì \(10>6\). Trên trục tung (\(x=0\)), \(y\le5\) và \(y\le6\), nên đầu mút là \(C=(0;5)\). Giao hai đường \(x+y=5\) và \(2x+y=6\): trừ phương trình thứ nhất khỏi thứ hai được \(x=1\), thay lại được \(y=4\), nên \(B=(1;4)\). Cả \(B\) và \(O=(0;0)\) đều thỏa mọi ràng buộc.

| Đỉnh | \(O=(0;0)\) | \(A=(3;0)\) | \(B=(1;4)\) | \(C=(0;5)\) |
|---|---:|---:|---:|---:|
| \(F=3x+2y\) | 0 | 9 | 11 | 10 |

Vậy giá trị lớn nhất là 11 tại \(B\). Hình phía trên minh họa một đa giác khác với giá trị lớn nhất 14 tại \((2;4)\).

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT15; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

<!-- LESSON_ID: TOP02-M16; OUTCOME_ID: TOP02-O16; R04_BASE_BLOB: 907af796ff6f61dee518f7d25e5ff99cb23467f1 -->

### 4.2. Tối ưu với biến nguyên

> **PHƯƠNG PHÁP — Tối ưu với biến nguyên.** Nếu đề yêu cầu các biến nguyên, đỉnh tối ưu theo mô hình liên tục chỉ là điểm xuất phát. 2,67 chiếc máy không thể thực hiện nguyên trạng. Để xác định điều đó, cần xét số nguyên không âm và tìm điểm lưới khả thi. Nếu x,y là sản phẩm, chỉ các điểm nguyên trong miền nghiệm mới hợp lệ. Tối ưu liên tục là cận/gợi ý; phải liệt kê hoặc lập luận theo y nguyên để tìm tối ưu nguyên.

Chẳng hạn, \(x+2y\le8,\ 2x+y\le8,\ x,y\in\mathbb Z_{\ge0}\), \(P=3x+2y\). Tối ưu liên tục đạt \(\frac{40}{3}\) tại \((\frac83;\frac83)\). Với y nguyên từ 0 đến 4, các giá trị lớn nhất của P lần lượt là 12, 11, 13, 12, 8 (xem bảng dưới); tối ưu nguyên đạt 13 tại \((3;2)\).

**Ví dụ**

**Đề bài.** Với \(x+2y\le8,\ 2x+y\le8,\ x,y\in\mathbb Z_{\ge0}\), tối đa \(P=3x+2y\).

**Lời giải.** Miền liên tục có giao \((\frac83;\frac83)\), đạt giá trị lớn nhất \(\frac{40}{3}\). Khi \(x,y\) phải nguyên không âm, từ \(x+2y\le8\) suy ra \(0\le y\le4\). Với mỗi \(y\) cố định, \(P=3x+2y\) tăng theo \(x\), nên chọn số nguyên \(x\) lớn nhất thỏa đồng thời \(x\le8-2y\) và \(x\le\frac{8-y}{2}\).

| \(y\) | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| \(x\) lớn nhất hợp lệ | 4 | 3 | 3 | 2 | 0 |
| \(P=3x+2y\) | 12 | 11 | 13 | 12 | 8 |

Vậy giá trị lớn nhất trong các phương án nguyên là 13 tại \((3;2)\). Kiểm lại \(3+2\cdot2=7\le8\) và \(2\cdot3+2=8\). Không được làm tròn nghiệm liên tục thay cho bước kiểm các phương án nguyên.

**Vận dụng**


<!-- SLM_EXERCISE_REF: THPT-TOP02-KFT16; COLLECTION: TOPIC:CD02:KNOWLEDGE_FIRST_TRY -->

<details markdown="1"><summary>Đối chiếu</summary>

</details>

> **Kiến thức cần ghi nhớ**
>
> - Với bất phương trình, **đảo chiều dấu khi nhân hoặc chia hai vế cho số âm**; hệ số chưa biết dấu phải được xét trước.
> - Với tam thức bậc hai \(ax^2+bx+c\), chỉ dùng \(\Delta=b^2-4ac\) theo công thức bậc hai khi \(a\ne0\). Dấu của tam thức còn phụ thuộc \(a\), nghiệm kép và điều kiện có/không có dấu bằng.
> - Miền nghiệm của bất phương trình hai ẩn phải kiểm **phía thỏa** và **đường biên**. Với dấu \(\le,\ge\) nhận biên; với \(<,>\) loại biên.
> - Khi tối ưu trên miền đa giác đóng, không rỗng, bị chặn, hãy kiểm các đỉnh; nếu \(x,y\) phải nguyên, chỉ xét các điểm nguyên thỏa mọi điều kiện, không làm tròn tùy ý.

<!-- TOPIC02_APPROVED_SOURCE_END -->
<span data-topic-w1-source-end="kien-thuc" hidden></span>

<p class="topic-w1-end-nav"><a href="../../">← Tổng quan các Chuyên đề</a></p>
