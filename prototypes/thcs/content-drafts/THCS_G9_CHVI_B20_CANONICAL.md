# Toán 9 · Bài 20. Định lí Viète và ứng dụng

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 9 · CHƯƠNG VI · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Tổng và tích thay vì giải từng nghiệm

    Xét x²−7x+12=0. Phân tích (x−3)(x−4)=0, hai nghiệm là 3 và 4, tổng 7, tích 12. Khai triển (x−3)(x−4)=x²−(3+4)x+3·4. Hệ số của x mang dấu đối của tổng; hằng số là tích.

    Với phương trình có hệ số đầu a khác 0, nếu có hai nghiệm thực (kể cả trùng nhau), chia phương trình cho a và dùng công thức nghiệm cũng cho cùng quan hệ. Ta không cần tính từng nghiệm nếu chỉ cần tổng, tích. Nhưng trước hết phải biết phương trình có nghiệm thực.

    ### 1.2. Nhẩm khi biết một nghiệm

    Với 2x²−9x+7=0, thay x=1 cho 2−9+7=0, nên x=1 là nghiệm. Tích hai nghiệm bằng 7/2, nghiệm còn lại 7/2. Tương tự, nếu a−b+c=0 thì x=−1 là nghiệm; dùng tích hoặc tổng tìm nghiệm còn lại.

    ### 1.3. Tìm hai số từ tổng và tích

    Muốn tìm hai số có tổng 11, tích 24, gọi một số x, số còn lại 11−x. Khi đó x(11−x)=24, hay x²−11x+24=0. Nghiệm 3 và 8 chính là hai số cần tìm. Nếu biệt thức âm thì không có cặp số thực như vậy.

    **Vận dụng.** Không giải phương trình, tính tổng và tích hai nghiệm của 2x²−10x+8=0.

    ??? question "Đối chiếu"

        Δ=100−64=36>0. Tổng −b/a=5, tích c/a=4.

=== "Kiến thức SGK"

    ### 2.1. Định lí Viète

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định lí:</strong> Nếu \(x_1,x_2\) là hai nghiệm thực của \(ax^2+bx+c=0\) (a khác 0; có thể trùng nhau), thì \(x_1+x_2=-b/a,\quad x_1x_2=c/a\).</div>

    Để chứng minh, với Δ≥0, cộng hai công thức nghiệm được −b/a. Nhân hai công thức được (b²−Δ)/(4a²)=4ac/(4a²)=c/a. Đúng cả khi Δ=0. Nếu Δ<0, không nói tổng/tích hai nghiệm thực.

    ### 2.2. Áp dụng để nhẩm nghiệm

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc:</strong> Nếu a+b+c=0, hai nghiệm là 1 và c/a. Nếu a−b+c=0, hai nghiệm là −1 và −c/a.</div>

    Thay x=1 hoặc −1 để kiểm nghiệm đầu, dùng Viète tìm nghiệm thứ hai. Nếu biết một nghiệm u, nghiệm còn lại là −b/a−u; nếu u khác 0 cũng có thể dùng c/(au). Với hệ số đầu 1, nhẩm hai số có tổng −b, tích c và kiểm.

    ### 2.3. Tìm hai số biết tổng và tích

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc:</strong> Hai số thực có tổng S và tích P là hai nghiệm của \(x^2-Sx+P=0\). Điều kiện tồn tại là \(S^2-4P\ge0\).</div>

    Ngược lại, nếu phương trình trên có nghiệm thực thì Viète cho tổng S, tích P. Hai số có thể bằng nhau nếu biệt thức bằng 0.

    ### 2.4. Vận dụng từ SGK/SBT

    Khi phương trình có nghiệm thực, đặt S=x₁+x₂, P=x₁x₂. Khai triển và thu gọn:
    \[
    x_1^2+x_2^2=S^2-2P,\quad (x_1-x_2)^2=S^2-4P,\quad x_1^3+x_2^3=S^3-3PS.
    \]
    Khi P khác 0, \(1/x_1+1/x_2=S/P\). Nếu cần |x₁−x₂|, lấy căn bậc hai số học của S²−4P. Nếu hai nghiệm thực tồn tại, \(ax^2+bx+c=a(x-x_1)(x-x_2)\) do khai triển và Viète. Hai nghiệm trái dấu khi P<0; nếu P>0 và có nghiệm thực thì cùng dấu, xác định dấu bằng S. Đây là cách suy ra trực tiếp từ tổng/tích, không mở bài biện luận tham số.

=== "Ví dụ"

    ### 3.1. Kiểm điều kiện rồi dùng Viète

    **Đề bài.** Không giải, tìm tổng/tích nghiệm (nếu có) của 3x²+2x−8=0 và x²+x+4=0.

    **Lời giải.** Phương trình đầu Δ=100>0, S=−2/3, P=−8/3. Phương trình sau Δ=−15<0, không có hai nghiệm thực.

    ### 3.2. Nhẩm nghiệm đặc biệt

    **Đề bài.** Giải 4x²−11x+7=0 và 3x²+8x+5=0.

    **Lời giải.** 4−11+7=0 ⇒ nghiệm 1, 7/4. 3−8+5=0 ⇒ nghiệm −1, −5/3.

    ### 3.3. Biết một nghiệm bằng 0

    **Đề bài.** Phương trình 2x²−9x=0 có một nghiệm 0. Tìm nghiệm còn lại bằng tổng.

    **Lời giải.** S=9/2. Nghiệm còn lại 9/2−0=9/2. Không dùng công thức chia tích cho 0.

    ### 3.4. Tìm hai số

    **Đề bài.** Hai số có tổng −9, tích 20. Tìm chúng.

    **Lời giải.** Phương trình x²+9x+20=0, Δ=1. Nghiệm −4 và −5. Kiểm tổng −9 và tích 20.

    ### 3.5. Tính biểu thức đối xứng

    **Đề bài.** Hai nghiệm của x²−6x+7=0 là x₁,x₂. Tính x₁²+x₂², x₁³+x₂³, |x₁−x₂| và 1/x₁+1/x₂.

    **Lời giải.** Δ=8>0; S=6,P=7. Lần lượt S²−2P=22; S³−3PS=90; √(S²−4P)=√8=2√2; S/P=6/7.

    ### 3.6. Phân tích đa thức thành nhân tử

    **Đề bài.** Phân tích 2x²−7x+3.

    **Lời giải.** Phương trình tương ứng có Δ=25, nghiệm 3 và 1/2. Vậy 2(x−3)(x−1/2)=(x−3)(2x−1).

    ### 3.7. Tìm hai số từ hiệu và tích

    **Đề bài.** u−v=5, uv=36. Tìm các cặp (u;v).

    **Lời giải.** u=v+5, nên v²+5v−36=0 ⇒ v=4 hoặc −9. Các cặp (9;4), (−4;−9), đều có hiệu 5 và tích 36.

=== "Lỗi thường gặp"

    ### 4.1. Viète khi chưa có nghiệm thực

    x²+x+4=0 có Δ<0, không có tổng/tích của hai nghiệm thực.

    ### 4.2. Quên dấu trừ hoặc hệ số a

    S=−b/a, P=c/a, không phải b và c nếu a khác 1.

    ### 4.3. Chia cho nghiệm bằng 0

    Khi u=0, dùng tổng để tìm nghiệm kia. Biểu thức nghịch đảo chỉ có nghĩa khi các nghiệm khác 0.

    ### 4.4. Nhầm công thức bình phương tổng

    x₁²+x₂²=S²−2P, không phải S². Khi tìm |x₁−x₂| cần lấy căn số học, không chọn ±.

    ### 4.5. Lập sai phương trình từ hai số

    Tổng S xuất hiện với dấu trừ trong x²−Sx+P. Nếu S²−4P âm thì không có hai số thực thỏa đề.

*Nguồn kiến thức: SGK Toán 9 KNTT tập hai, Bài 20; dạng luyện tập tham khảo SBT. Ví dụ và hình tự biên soạn.*

<!-- SOURCE: SGK Toán 9 KNTT tập 2, trang in 21–24, 28–31; SBT Toán 9 KNTT tập 2, trang in 11–14, 18–21; đối chiếu ảnh PDF gốc trong kho App Toán của Owner. -->
