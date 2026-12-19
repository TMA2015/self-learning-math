# Toán 10 · Hình học: đo gián tiếp và kiểm tra mô hình

<div class="thpt-r4-screen" data-thpt-r4>
<nav class="thpt-r4-lesson-tabs" aria-label="Điều hướng hoạt động"><a href="../">Thực hành trải nghiệm</a><a href="../../on-tap-cuoi-nam/">Ôn tập cuối năm</a></nav>
</div>

=== "Khám phá kiến thức"

    Khi không thể đi đến điểm cần đo, ta nhìn nó từ hai đầu một đoạn đã biết rồi biểu diễn bằng tam giác. Với đường cong, chọn gốc và trục theo đối xứng trước khi đo.

=== "Kiến thức SGK"

    <div class="thpt-r4-knowledge-conclusion" data-slm-g10-experience-knowledge markdown="1">

    **Kiến thức cần nhớ — Từ tam giác đến ba đường conic**

    Trong tam giác \(a/\sin A=b/\sin B=c/\sin C\), với cạnh đối diện góc cùng tên. Elip có tổng khoảng cách đến hai tiêu điểm không đổi. Hypebol có trị tuyệt đối của hiệu hai khoảng cách không đổi. Parabol gồm các điểm cách đều tiêu điểm và đường chuẩn. Chọn hệ trục theo các đường đối xứng và thống nhất đơn vị.

    </div>

=== "Ví dụ"

    Elip có hai đỉnh trên trục ngang tại \(x=\pm5\) cm, cắt trục đứng tại \(y=\pm3\) cm. Ta được \(a=5,b=3,c=\sqrt{25-9}=4\); phương trình là \(x^2/25+y^2/9=1\). Thay tọa độ thêm một điểm đo vào vế trái để kiểm độ khớp, không đòi số đo thực tế cho kết quả đúng bằng 1.

    <figure class="thpt-r4-plot thpt-r4-concept-figure"><img src="../../../../../assets/images/thpt/G10_B22_PARABOLA_FOCUS_R02.svg" loading="lazy" alt="Parabol có đỉnh O, tiêu điểm F(1;0), đường chuẩn x = −1."><figcaption>Hình minh họa với \(f=1\); trong thực hành bên dưới em chọn \(f=2\).</figcaption></figure>

=== "Lỗi thường gặp"

    Không lấy nếp gấp làm quỹ tích. Không kết luận chỉ vì đường cong nhìn giống: kiểm khoảng cách hoặc thử tọa độ. Đổi gốc về tâm đối với elip/hypebol, về đỉnh đối với parabol trước khi dùng phương trình chính tắc.

## Vận dụng

### Thực hành ba đường conic

Trên giấy kẻ ô, quy ước mỗi ô là 1 cm. Với elip và hypebol, đặt \(A=(0;0)\); vẽ đường tròn tâm \(A\) bán kính 4 cm. Gấp từng điểm \(C\) trên đường tròn trùng với \(B\). Mở giấy, lấy giao của nếp và **đường thẳng** \(AC\) là \(M\); gạch bỏ lượt hai đường song song. Trên GeoGebra, thay nếp bằng đường trung trực của \(BC\), kéo \(C\) để xem chuyển động của \(M\).

**Elip.** Đặt \(B=(2;0)\). Dùng \(C=(4;0),(-4;0)\), rồi thử thêm các điểm phía trên và dưới. \(MA+MB\) có gần 4 cm không? Đo nửa trục lớn, khoảng cách từ tâm tới tiêu điểm.

**Hypebol.** Đặt \(B=(6;0)\), giữ đường tròn. Làm lại với hai đầu đường kính ngang và thử thêm điểm để có dấu ở cả hai nhánh. \(\lvert MA-MB\rvert\) có gần 4 cm không? Đo nửa trục thực và khoảng cách từ tâm tới tiêu điểm.

**Parabol.** Vẽ đường chuẩn \(x=-2\), lấy \(F=(2;0)\); chọn \(H=(-2;0),(-2;4),(-2;-4)\) và một vài điểm khác. Gấp từng điểm H trùng F. Lấy giao điểm của nếp gấp với đường vuông góc đường chuẩn qua H. \(PF\) có bằng khoảng cách tới đường chuẩn không? Xác định đỉnh, trục, hướng mở và khoảng cách đỉnh–tiêu điểm.

**Mẫu ghi số đo** (cm). Mỗi hàng ghi một điểm không phải đỉnh, rồi làm thêm hàng nếu cần.

| Đường | Tọa độ điểm | Hai khoảng cách |
| --- | --- | --- |
| Elip | … | … ; … |
| Hypebol | … | … ; … |
| Parabol | … | … ; … |

Ghi tọa độ và số đo của ít nhất một điểm không phải đỉnh cho mỗi đường. Vẽ trục, tìm tâm hoặc đỉnh, viết phương trình theo hệ trục đang dùng. Thay tọa độ đã đo vào phương trình để kiểm và giải thích chênh lệch. Có thể thực hiện cả bài bằng giấy và thước; phần mềm giúp quan sát nhiều vị trí hơn.

??? question "Đối chiếu thực hành ba đường conic"

    Khi gấp \(C\) trùng \(B\), nếp gấp là đường trung trực của \(BC\). Vì \(M\) nằm trên nếp gấp nên \(MB=MC\). Để biết \(M\) nằm trong hay ngoài đoạn \(AC\), xét một điểm \(X\) chạy dọc đường thẳng \(AC\): hiệu \(XB^2-XC^2\) biến thiên tuyến tính theo tọa độ của \(X\) trên đường thẳng đó (hai số hạng bậc hai triệt tiêu). Tại \(A\), hiệu này là \(AB^2-16\); tại \(C\), nó là \(CB^2>0\). Nơi hiệu bằng 0 là vị trí gấp ta cần.

    **Elip.** Với \(B=(2;0)\) nằm trong đường tròn, hiệu tại \(A\) âm và tại \(C\) dương, nên \(M\) nằm giữa \(A,C\). Do đó \(MA+MB=MA+MC=AC=4\). Hai tiêu điểm là \(A,B\); trung điểm là tâm \((1;0)\). Ta có \(a=2,c=1,b^2=3\), hai đỉnh ngang \((-1;0),(3;0)\) và phương trình \((x-1)^2/4+y^2/3=1\).

    **Hypebol.** Với \(B=(6;0)\) nằm ngoài đường tròn, hiệu dương ở cả hai đầu nên không bằng 0 trên đoạn \(AC\). Nếu hai đường cắt nhau thì \(M\) nằm ngoài đoạn đó. Vì \(A,C,M\) thẳng hàng, \(\lvert MA-MB\rvert=\lvert MA-MC\rvert=AC=4\). Hai tiêu điểm là \(A,B\); trung điểm là tâm \((3;0)\). Ta có \(a=2,c=3,b^2=5\), hai đỉnh ngang \((1;0),(5;0)\) và phương trình \((x-3)^2/4-y^2/5=1\).

    **Parabol.** Nếp gấp lần này là trung trực của \(FH\), nên \(PF=PH\). Vì \(PH\) vuông góc với đường chuẩn tại \(H\), \(PH\) là khoảng cách từ \(P\) đến đường chuẩn. Đỉnh là \((0;0)\), trục \(Ox\), mở sang phải, khoảng cách đỉnh–tiêu điểm \(f=2\); phương trình \(y^2=8x\). Ba điểm đầu là \((0;0),(2;4),(2;-4)\). Thử \((2;4)\): hai khoảng cách đều bằng 4 cm.

    Các bất biến trên đúng với hình dựng lý tưởng. Số đo trên giấy có thể chênh do độ dày nét, nếp gấp và cách đọc thước. Sau khi kiểm tọa độ bằng phương trình, ghi lại chênh lệch quan sát được thay vì làm tròn để ép khớp.

### Đo gián tiếp và kiểm quỹ tích bằng lập luận

**Em sẽ làm gì?** Dùng tam giác để đo gián tiếp, dùng giấy và mô hình động để quan sát quỹ tích; phân biệt quan sát và chứng minh.

**Đo từ nơi an toàn.** Hai điểm đánh dấu A, B trên một đường thẳng cách nhau 30 m. C là điểm nhìn thấy nhưng không thể tới. Các góc trong của tam giác tại A và B lần lượt 45° và 60°. Phác sơ đồ, tìm góc C và chiều dài AC theo định lí sin. Nếu cùng đo lại góc, vì sao kết quả thường chỉ gần đúng? Có thể làm trên mô hình thu nhỏ, không cần tới khu vực nguy hiểm.

**Gấp giấy để nhìn thấy quỹ tích.** Vẽ đường thẳng d và điểm F nằm ngoài d. Chọn H trên d, gấp để H trùng F rồi mở ra. Gọi P là giao điểm của nếp gấp với đường qua H vuông góc d (chọn trường hợp giao điểm xác định). Lặp ở vài vị trí. Dùng GeoGebra để thay H bằng một điểm kéo được trên d: dựng đường trung trực FH, đường vuông góc qua H và giao điểm P. So sánh hình các điểm P với các nếp gấp (không nhầm nếp gấp với quỹ tích của P).

??? question "Đối chiếu"

    \(\angle C=75^\circ\), \(AC=30\sin60^\circ/\sin75^\circ\approx 26{,}9\) m. Góc và đường chuẩn thực tế có sai số. Nếp gấp là đường trung trực của FH nên \(PF=PH\); H là hình chiếu của P trên d nên \(PH=\mathrm{dist}(P,d)\). Do vậy P thỏa định nghĩa parabol; nhiều dấu chấm quan sát được không thay cho lập luận này.
