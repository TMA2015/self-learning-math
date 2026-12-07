# Toán 8 · Bài 7. Lập phương của một tổng hay một hiệu

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 8 · CHƯƠNG II · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Lập phương của một tổng

    Một khối lập phương cạnh a+b có thể chia theo ba chiều thành tám khối nhỏ. Nếu a,b dương, một khối có thể tích \(a^3\), một khối \(b^3\), ba khối \(a^2b\), ba khối \(ab^2\). Bảng dưới đây ghi số cách chọn chiều dài a hoặc b theo ba chiều:

    | Kích thước (không kể thứ tự) | Số khối | Tổng thể tích |
    |---|---:|---:|
    | a,a,a | 1 | \(a^3\) |
    | a,a,b | 3 | \(3a^2b\) |
    | a,b,b | 3 | \(3ab^2\) |
    | b,b,b | 1 | \(b^3\) |

    Về đại số, nhân \((a+b)(a^2+2ab+b^2)\) và thu gọn:
    \[
    (a+b)^3=a^3+3a^2b+3ab^2+b^3.
    \]
    Bảng minh họa cho độ dài dương, còn chứng minh bằng phép nhân dùng được với mọi số thực.

    ### 1.2. Lập phương của một hiệu

    Thay b bằng −b:
    \[
    (a-b)^3=a^3-3a^2b+3ab^2-b^3.
    \]
    Các dấu lần lượt cộng, trừ, cộng, trừ theo công thức; hạng tử có b mũ 2 không đổi dấu. Ví dụ \((x-3)^3=x^3-9x^2+27x-27\).

    ### 1.3. Đọc công thức theo hai chiều

    Nhận dạng \(8x^3+12x^2y+6xy^2+y^3\): đầu và cuối là \((2x)^3,y^3\); hai hạng tử giữa lần lượt là \(3(2x)^2y\) và \(3(2x)y^2\). Do đó cả đa thức bằng \((2x+y)^3\). Phải kiểm cả bốn hạng tử, không chỉ hai lập phương.

    **Vận dụng.** Khai triển \((2a-3b)^3\).

    ??? question "Đối chiếu"

        \(8a^3-36a^2b+54ab^2-27b^3\).

=== "Kiến thức SGK"

    ### 2.1. Lập phương của một tổng

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> \((A+B)^3=A^3+3A^2B+3AB^2+B^3\).</div>

    ### 2.2. Lập phương của một hiệu

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> \((A-B)^3=A^3-3A^2B+3AB^2-B^3\).</div>

    Với A,B là các biểu thức tùy ý, các hệ số theo công thức là 1,3,3,1. Số mũ của A giảm 3,2,1,0; của B tăng 0,1,2,3. \((B-A)^3=-(A-B)^3\), khác với bình phương.

    ### 2.3. Vận dụng

    Khai triển, viết đa thức dưới dạng lập phương, rút gọn biểu thức, tính nhanh và tính giá trị. Khi A hoặc B chứa hệ số, nâng cả hệ số lẫn phần biến lên lũy thừa.

=== "Ví dụ"

    ### 3.1. Khai triển tổng

    **Đề bài.** Tính \((3x+y)^3\).

    **Lời giải.** Chọn \(A=3x,\ B=y\). Theo hằng đẳng thức lập phương của một tổng:
    \[
    (3x+y)^3=(3x)^3+3(3x)^2y+3(3x)y^2+y^3
    =27x^3+27x^2y+9xy^2+y^3.
    \]

    ### 3.2. Khai triển hiệu

    **Đề bài.** Tính \((a-2b)^3\).

    **Lời giải.** Chọn \(A=a,\ B=2b\). Theo hằng đẳng thức lập phương của một hiệu:
    \[
    (a-2b)^3=a^3-3a^2(2b)+3a(2b)^2-(2b)^3
    =a^3-6a^2b+12ab^2-8b^3.
    \]

    ### 3.3. Nhận dạng

    **Đề bài.** Viết \(64x^3-48x^2+12x-1\) dưới dạng lập phương.

    **Lời giải.** Chọn A=4x, B=1. Hai hạng tử giữa là \(-3(4x)^2=-48x^2\) và \(3(4x)=12x\). Kết quả \((4x-1)^3\).

    ### 3.4. Tính nhanh

    **Đề bài.** Tính \(21^3\).

    **Lời giải.** \((20+1)^3=8000+1200+60+1=9261\).

    ### 3.5. Rút gọn có triệt tiêu

    **Đề bài.** Rút gọn \((x+1)^3+(x-1)^3-2x^3\).

    **Lời giải.** Hai lập phương khai triển lần lượt thành \(x^3+3x^2+3x+1\) và \(x^3-3x^2+3x-1\). Cộng rồi trừ \(2x^3\), còn 6x.

=== "Lỗi thường gặp"

    ### 4.1. Nhầm lập phương tổng với tổng lập phương

    \((a+b)^3\) có bốn hạng tử; \(a^3+b^3\) chỉ có hai.

    ### 4.2. Sai dấu hạng tử thứ ba

    \((a-b)^3\) có \(+3ab^2\) theo công thức, không phải \(-3ab^2\).

    ### 4.3. Không nâng hệ số

    \((2x)^3=8x^3\), không phải \(2x^3\).

    ### 4.4. Đảo hiệu

    \((a-b)^3=-(b-a)^3\), không phải luôn bằng \((b-a)^3\).

*Nguồn kiến thức: SGK Toán 8 Kết nối tri thức với cuộc sống, tập một, Bài 7. Ví dụ và hình tự biên soạn.*

<!-- AUTHORING SOURCE: SGK trang 34–36, trích văn bản sachgiaokhoa247.com (B06–09); PDF trực tiếp không mở được, không nhận đã đọc đủ ảnh/SBT. -->
