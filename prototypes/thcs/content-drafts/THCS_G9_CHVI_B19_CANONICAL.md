# Toán 9 · Bài 19. Phương trình bậc hai một ẩn

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 9 · CHƯƠNG VI · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Nhận biết phương trình bậc hai

    Một hình chữ nhật có chiều rộng x m, chiều dài hơn 5 m, diện tích 84 m². Điều kiện x>0. Từ x(x+5)=84, thu gọn được x²+5x−84=0. Số mũ cao nhất của x là 2. Phương trình có dạng ax²+bx+c=0, trong đó a khác 0; b hoặc c có thể bằng 0.

    ### 1.2. Giải khi thiếu hạng tử và hoàn thành bình phương

    Với \(3x^2-12x=0\), đặt x làm nhân tử chung: 3x(x−4)=0, nên x=0 hoặc x=4. Với \(x^2=7\), hai nghiệm là ±√7. Với \(x^2=-7\), không có nghiệm thực.

    Với \(x^2+6x=7\), cộng 9 vào hai vế, được (x+3)²=16. Vì x+3=±4, nghiệm x=1 hoặc −7. Ta đã biến phương trình về bình phương bằng một số. Đây là ý tưởng xây dựng công thức nghiệm tổng quát.

    ### 1.3. Vì sao biệt thức quyết định số nghiệm?

    Chia phương trình ax²+bx+c=0 cho a khác 0, chuyển hằng số và cộng bình phương của b/(2a):
    \[
    \left(x+\frac b{2a}\right)^2=\frac{b^2-4ac}{4a^2}.
    \]
    Vế trái luôn không âm; mẫu 4a² dương. Nếu tử Δ âm, không có nghiệm. Nếu Δ bằng 0, chỉ có x+b/(2a)=0. Nếu Δ dương, có hai khả năng đối nhau sau khai căn. Công thức nghiệm thu gọn dùng b=2b′ để giảm số tính toán.

    ### 1.4. Kiểm tra bằng máy tính

    Máy có chế độ giải phương trình đa thức bậc hai: đưa về đúng dạng, nhập a,b,c kể cả hệ số 0 và dấu âm, đọc các nghiệm. Nếu hiện nghiệm chứa i thì không có nghiệm thực trong chương này. Dùng máy để tính hoặc kiểm; khi cần lời giải, trình bày phép biến đổi hoặc công thức nghiệm.

    **Vận dụng.** Giải x²−8x+16=0.

    ??? question "Đối chiếu"

        (x−4)²=0 nên x=4. Biệt thức 64−64=0, đây là nghiệm kép.

=== "Kiến thức SGK"

    ### 2.1. Định nghĩa

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định nghĩa:</strong> Phương trình bậc hai một ẩn x có dạng \(ax^2+bx+c=0\), với a,b,c là các số đã biết và \(a\ne0\).</div>

    Đưa phương trình về dạng chuẩn trước khi xác định hệ số; nếu hệ số bậc hai triệt tiêu thì phương trình không còn bậc hai.

    ### 2.2. Các dạng đặc biệt

    - c=0: x(ax+b)=0 ⇒ x=0 hoặc x=−b/a; nếu b=0 chỉ có nghiệm 0.
    - b=0: x²=−c/a. Nếu −c/a>0 có hai nghiệm đối nhau; bằng 0 có nghiệm kép 0; âm thì vô nghiệm.
    - Có thể phân tích thành nhân tử hoặc hoàn thành bình phương, chẳng hạn x²+px=(x+p/2)²−p²/4.

    ### 2.3. Công thức nghiệm

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> Với \(ax^2+bx+c=0,\ a\ne0,\ \Delta=b^2-4ac\): nếu Δ>0, có hai nghiệm phân biệt \(x_1=\dfrac{-b+\sqrt\Delta}{2a},\ x_2=\dfrac{-b-\sqrt\Delta}{2a}\); nếu Δ=0, có nghiệm kép \(x_1=x_2=-b/(2a)\); nếu Δ<0, phương trình vô nghiệm trong tập số thực.</div>

    Nếu a,c trái dấu thì ac<0 nên Δ=b²−4ac>0, phương trình có hai nghiệm phân biệt.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức nghiệm thu gọn:</strong> Đặt b=2b′, \(\Delta'=b'^2-ac=\Delta/4\). Nếu Δ′>0, \(x_{1,2}=\dfrac{-b'\pm\sqrt{\Delta'}}a\); nếu Δ′=0, \(x_1=x_2=-b'/a\); nếu Δ′<0, vô nghiệm.</div>

    Dùng công thức thu gọn khi b/2 thuận tiện (kể cả hệ số chứa căn). Không trộn tử của công thức này với mẫu 2a của công thức đầy đủ.

    ### 2.4. Máy tính cầm tay

    Chọn chế độ Equation/Polynomial, bậc 2 theo hướng dẫn đúng mẫu máy; SGK minh họa máy có menu EQN chọn phương trình bậc hai. Nhập lần lượt a,b,c, xác nhận từng hệ số; đọc x₁, x₂ hoặc nghiệm kép. Nếu máy hiện số phức có i thì phương trình vô nghiệm thực. Nếu cần gần đúng, đổi kết quả sang thập phân và làm tròn cuối.

=== "Ví dụ"

    ### 3.1. Nhận diện hệ số

    **Đề bài.** Đưa \((2x-1)^2=x^2+7\) về dạng chuẩn.

    **Lời giải.** 4x²−4x+1=x²+7 ⇒ 3x²−4x−6=0. a=3,b=−4,c=−6.

    ### 3.2. Dạng khuyết và bình phương

    **Đề bài.** Giải 5x²−15x=0; giải (x−2)²=5.

    **Lời giải.** 5x(x−3)=0 ⇒ x=0 hoặc 3. Phương trình sau cho x−2=±√5 ⇒ x=2±√5.

    ### 3.3. Ba trường hợp của biệt thức

    **Đề bài.** Giải 2x²+x−6=0, 4x²−12x+9=0, x²−2x+4=0.

    **Lời giải.** Hệ số lần lượt cho Δ=49, 0 và −12. Phương trình đầu có nghiệm (−1±7)/4, tức 3/2 và −2. Phương trình thứ hai có nghiệm kép 12/8=3/2. Phương trình thứ ba vô nghiệm thực.

    ### 3.4. Công thức thu gọn với căn

    **Đề bài.** Giải \(2x^2-4\sqrt3 x+6=0\).

    **Lời giải.** a=2, b′=−2√3, c=6; Δ′=12−12=0. Nghiệm kép x=−b′/a=√3.

    ### 3.5. Nghiệm gần đúng

    **Đề bài.** Dùng MTCT, tìm nghiệm 3x²−2x−4=0 đến hàng phần trăm.

    **Lời giải.** Nhập 3,−2,−4 ở chế độ phương trình bậc hai. Δ=52, nghiệm (2±√52)/6=(1±√13)/3. Gần đúng 1,54 và −0,87.

    ### 3.6. Mô hình thời gian

    **Đề bài.** Một vật được phóng từ mặt đất, độ cao theo mô hình h=−5t²+20t (m), 0≤t≤4 giây. Khi nào h=15 m?

    **Lời giải.** −5t²+20t=15 ⇒ t²−4t+3=0 ⇒ t=1 hoặc 3. Cả hai nằm trong miền thời gian, tương ứng lúc lên và xuống.

=== "Lỗi thường gặp"

    ### 4.1. Nhầm dấu hệ số

    Với 2x²−5x+3=0, b=−5. Công thức dùng −b và b², phải giữ dấu khi thay số.

    ### 4.2. Chia cho x làm mất nghiệm

    Từ x(x−4)=0 không chia cả hai vế cho x. Nghiệm x=0 cũng đúng.

    ### 4.3. Quên dấu ± hoặc mẫu 2a

    Khi Δ>0 phải xét cả hai dấu. Cả tử −b±√Δ được chia cho 2a.

    ### 4.4. Nhầm Δ và Δ′

    Δ′=b′²−ac với b′=b/2, mẫu nghiệm a. Không dùng b thay b′.

    ### 4.5. Làm tròn trước khi kiểm điều kiện

    Giữ nghiệm chính xác nếu có thể. Nghiệm chứa i không phải nghiệm thực; nghiệm âm có thể đúng toán nhưng không đúng điều kiện thực tế.

*Nguồn kiến thức: SGK Toán 9 KNTT tập hai, Bài 19; dạng luyện tập tham khảo SBT. Ví dụ và hình tự biên soạn.*

<!-- SOURCE: SGK Toán 9 KNTT tập 2, trang in 10–17, 18–20, 30–31; SBT Toán 9 KNTT tập 2, trang in 7–10, 18–21; đối chiếu ảnh PDF gốc trong kho App Toán của Owner. -->
