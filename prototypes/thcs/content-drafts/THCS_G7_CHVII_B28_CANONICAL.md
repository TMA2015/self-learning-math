# Toán 7 · Bài 28. Phép chia đa thức một biến

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 7 · CHƯƠNG VII · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Chia hết và chia cho đơn thức

    Nếu \(A=BQ\), với B khác đa thức 0, thì A chia hết cho B, Q là thương. Ví dụ \(12x^5=(-3x^2)(-4x^3)\), nên thương là \(-4x^3\). Chia đơn thức khác 0 cho đơn thức khác 0: chia hệ số, trừ số mũ nếu bậc số bị chia không nhỏ hơn bậc số chia. Nếu bậc nhỏ hơn, không có thương là đơn thức khác 0. Đơn thức 0 chia cho đơn thức khác 0 có thương 0.

    Chia đa thức cho đơn thức khi mọi hạng tử khác 0 đều chia hết: \((8x^3-4x^2+12x):4x=2x^2-x+3\), kiểm bằng nhân ngược.

    Ở đây nói phép chia đa thức, B khác đa thức 0 nghĩa là B không đồng nhất bằng 0, không đòi B(x) khác 0 tại mọi x. Nếu tính giá trị của biểu thức phân thức A(x)/B(x), riêng giá trị làm B(x)=0 không được thay vào.

    ### 1.2. Chia đa thức cho đa thức

    Cần chia \(A=2x^3+x^2-8x-4\) cho \(B=x+2\). Sắp xếp theo lũy thừa giảm. Lấy hạng tử cao nhất của A chia cho x: \(2x^2\). Nhân \(2x^2(x+2)=2x^3+4x^2\), trừ khỏi A được \(-3x^2-8x-4\). Tiếp tục:

    | Đa thức đang chia | Hạng tử thương | Trừ tích với B | Dư sau bước |
    | --- | --- | --- | --- |
    | \(2x^3+x^2-8x-4\) | \(2x^2\) | \(2x^3+4x^2\) | \(-3x^2-8x-4\) |
    | \(-3x^2-8x-4\) | \(-3x\) | \(-3x^2-6x\) | \(-2x-4\) |
    | \(-2x-4\) | \(-2\) | \(-2x-4\) | 0 |

    Thương \(2x^2-3x-2\), dư 0. Mỗi bước loại hạng tử bậc cao nhất, nên bậc của dư giảm.

    ### 1.3. Chia có dư

    Chia \(x^3+2x+5\) cho \(x^2+1\). Hạng tử thương đầu là x; nhân \(x(x^2+1)=x^3+x\), trừ được \(x+5\). Dư bậc 1 nhỏ hơn bậc 2 của số chia, phải dừng. Ta có \(x^3+2x+5=(x^2+1)x+(x+5)\). Không tiếp tục để có số mũ âm.

    **Vận dụng.** Chia \(3x^2+4x+2\) cho \(x+1\). Tìm Q,R và kiểm lại.

    ??? question "Đối chiếu"

        Hạng tử đầu \(3x\), trừ \(3x^2+3x\) còn \(x+2\); hạng tử tiếp 1, trừ \(x+1\) còn 1. \(Q=3x+1,R=1\). Kiểm \((x+1)(3x+1)+1=3x^2+4x+2\).

=== "Kiến thức SGK"

    ### 2.1. Phép chia hết

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> A chia hết cho B (B không là đa thức 0) nếu có đa thức Q sao cho \(A=BQ\). Q là thương.</div>

    Với hai đơn thức khác 0, \(ax^m:bx^n=(a/b)x^{m-n}\) nếu \(m\ge n\) và b khác 0. Chia đa thức cho đơn thức khi mọi hạng tử chia hết: chia từng hạng tử rồi cộng các thương. Đa thức 0 chia hết cho mọi đa thức khác 0, thương 0.

    ### 2.2. Thuật toán chia

    Sắp xếp đa thức bị chia và đa thức chia theo lũy thừa giảm, chừa cột khuyết. Chia hạng tử cao nhất của đa thức đang chia cho hạng tử cao nhất của đa thức chia; ghi hạng tử thương, nhân lại với đa thức chia, trừ tích. Lặp khi dư khác 0 và bậc dư không nhỏ hơn bậc đa thức chia. Nếu A=0 thì Q=R=0. Nếu A khác 0 và bậc A nhỏ hơn bậc B thì Q=0, R=A.

    ### 2.3. Phép chia có dư

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Tính chất:</strong> Với B khác đa thức 0, kết quả chia A cho B có thương Q và dư R thỏa \(A=BQ+R\), trong đó R=0 hoặc bậc R nhỏ hơn bậc B. R=0 là chia hết.</div>

    Nếu B là hằng khác 0, chia từng hệ số cho B, dư 0. Kiểm kết quả bằng nhân BQ rồi cộng R và so với A. Nếu \(P(x)=(x-r)Q(x)\), thay x=r cho \(P(r)=0\), tức r là nghiệm.

=== "Ví dụ"

    ### 3.1. Chia đơn thức và đa thức cho đơn thức

    **Đề bài.** Tính \((-15x^5):(5x^2)\) và \((12x^4-9x^2+6x):(3x)\).

    **Lời giải.** Thương lần lượt \(-3x^3\) và \(4x^3-3x+2\); mọi hạng tử đều chia hết.

    ### 3.2. Chia hết khi khuyết bậc

    **Đề bài.** Chia \(x^3-4x\) cho \(x-2\).

    **Lời giải.** Thêm cột bậc 2 và hằng bằng 0. Hạng tử đầu \(x^2\), trừ \(x^3-2x^2\) còn \(2x^2-4x\); hạng tử tiếp \(2x\), trừ \(2x^2-4x\) còn 0. \(Q=x^2+2x\). Kiểm \((x-2)(x^2+2x)=x^3-4x\).

    ### 3.3. Chia có dư

    **Đề bài.** Chia \(2x^3-x+4\) cho \(x^2-1\).

    **Lời giải.** Hạng tử thương \(2x\), trừ \(2x^3-2x\) còn \(x+4\). Dừng vì bậc 1 nhỏ hơn 2. \(Q=2x,R=x+4\). Kiểm \((x^2-1)2x+x+4=2x^3-x+4\).

    ### 3.4. Bậc bị chia nhỏ hơn

    **Đề bài.** Tìm Q,R khi chia \(3x+2\) cho \(x^2+1\).

    **Lời giải.** Bậc 1 nhỏ hơn 2 nên \(Q=0,R=3x+2\); đúng \(A=B\cdot0+R\).

    ### 3.5. Liên hệ nghiệm

    **Đề bài.** Biết \(P(x)=(x+4)(2x^2-3)\). Giải thích vì sao −4 là nghiệm.

    **Lời giải.** \(P(-4)=(-4+4)(2(-4)^2-3)=0\), nên −4 là nghiệm.

=== "Lỗi thường gặp"

    ### 4.1. Chia sai số mũ

    \(x^5:x^2=x^3\), lấy hiệu số mũ, không chia số mũ.

    ### 4.2. Quên hạng tử khuyết

    Khi chia \(x^3-4x\), chừa cột bậc 2 và bậc 0. Đặt lệch cột dễ trừ sai.

    ### 4.3. Trừ sai dấu

    Sau khi nhân thương với đa thức chia, trừ toàn bộ tích, kể cả hạng tử âm.

    ### 4.4. Dừng sai lúc

    Dư khác 0 phải có bậc nhỏ hơn bậc số chia. Nếu dư còn bậc bằng số chia thì tiếp tục. Không được chia cho đa thức 0.

    ### 4.5. Nhầm phép chia đa thức và giá trị phân thức

    \((x^2-x):(x-1)\) chia hết với thương x; phép tính số \((x^2-x)/(x-1)\) tại x=1 lại không xác định.

*Nguồn kiến thức: SGK Toán 7 Kết nối tri thức với cuộc sống, tập hai, Bài 28. Ví dụ và hình minh họa tự biên soạn.*

<!-- AUTHORING SOURCE: SGK tập hai, phạm vi trang in 39–43; luyện tập 44–46; https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf ; trích trang chọn lọc, không đọc được ảnh đầy đủ. -->
