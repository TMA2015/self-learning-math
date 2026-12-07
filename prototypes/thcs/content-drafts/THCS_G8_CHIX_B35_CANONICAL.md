# Toán 8 · Bài 35. Định lí Pythagore và ứng dụng

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 8 · CHƯƠNG IX · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Tính cạnh chưa biết của tam giác vuông

    Một hình chữ nhật dài 12 m, rộng 9 m. Đường chéo tạo với hai cạnh một tam giác vuông. Thay vì đo đường chéo, ta có thể tính \(12^2+9^2=225=15^2\). Đường chéo dài 15 m.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 210" width="320" role="img" aria-label="Tam giác ABC vuông tại A, AB 12, AC 9, BC 15, AH vuông góc BC"><title>Tam giác ABC vuông tại A, AB 12, AC 9, BC 15, AH vuông góc BC</title><rect width="320" height="210" fill="#fff"/><polygon points="40,175 232,175 40,31" stroke="#245b8a" stroke-width="2" fill="none"/><line x1="40" y1="175" x2="109.12" y2="82.84" stroke="#c26724" stroke-width="2" /><path d="M40 163 L52 163 L52 175" fill="none" stroke="#245b8a" stroke-width="1.5"/><path d="M102 77.5 L96.7 84.6 L103.8 89.9" fill="none" stroke="#c26724" stroke-width="1.5"/><text x="25" y="190" fill="#17263b" font-size="13">A</text><text x="235" y="190" fill="#17263b" font-size="13">B</text><text x="26" y="25" fill="#17263b" font-size="13">C</text><text x="115" y="76" fill="#17263b" font-size="13">H</text><text x="124" y="190" fill="#17263b" font-size="13">12</text><text x="18" y="105" fill="#17263b" font-size="13">9</text><text x="160" y="93" fill="#17263b" font-size="13">15</text></svg>

    Cạnh đối diện góc vuông là cạnh huyền, luôn dài nhất. Bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.

    ### 1.2. Kiểm tra góc vuông

    Một tam giác có ba cạnh 7, 24, 25 cm. Vì \(7^2+24^2=25^2\), góc đối diện cạnh 25 cm là góc vuông. Đây là chiều đảo của định lí Pythagore.

    **Vận dụng.** Một chiếc thang dài 10 m, chân cách tường 6 m. Tường vuông góc mặt đất. Đầu thang cao bao nhiêu?

    ??? question "Đối chiếu"

        Cạnh huyền 10 m, một cạnh góc vuông 6 m. Chiều cao là \(\sqrt{100-36}=8\) m.

=== "Kiến thức SGK"

    ### 2.1. Định lí Pythagore

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 210" width="320" role="img" aria-label="Tam giác ABC vuông tại A, AB 12, AC 9, BC 15, AH vuông góc BC"><title>Tam giác ABC vuông tại A, AB 12, AC 9, BC 15, AH vuông góc BC</title><rect width="320" height="210" fill="#fff"/><polygon points="40,175 232,175 40,31" stroke="#245b8a" stroke-width="2" fill="none"/><line x1="40" y1="175" x2="109.12" y2="82.84" stroke="#c26724" stroke-width="2" /><path d="M40 163 L52 163 L52 175" fill="none" stroke="#245b8a" stroke-width="1.5"/><path d="M102 77.5 L96.7 84.6 L103.8 89.9" fill="none" stroke="#c26724" stroke-width="1.5"/><text x="25" y="190" fill="#17263b" font-size="13">A</text><text x="235" y="190" fill="#17263b" font-size="13">B</text><text x="26" y="25" fill="#17263b" font-size="13">C</text><text x="115" y="76" fill="#17263b" font-size="13">H</text><text x="124" y="190" fill="#17263b" font-size="13">12</text><text x="18" y="105" fill="#17263b" font-size="13">9</text><text x="160" y="93" fill="#17263b" font-size="13">15</text></svg>

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định lí:</strong> Trong tam giác ABC vuông tại A, \(BC^2=AB^2+AC^2\).</div>

    **Chứng minh bằng đồng dạng.** Kẻ AH vuông góc BC. Hai tam giác ABC và HBA đồng dạng theo g.g. nên \(AB/BC=BH/AB\), tức \(AB^2=BH\cdot BC\). Tương tự \(\triangle ABC\sim\triangle HAC\), suy ra \(AC^2=CH\cdot BC\). Cộng hai đẳng thức: \(AB^2+AC^2=(BH+CH)BC=BC^2\).

    Tìm cạnh huyền: lấy căn bậc hai số học của tổng bình phương hai cạnh góc vuông. Tìm cạnh góc vuông: lấy căn bậc hai số học của hiệu bình phương cạnh huyền và cạnh góc vuông còn lại.

    ### 2.2. Định lí Pythagore đảo

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định lí đảo:</strong> Nếu tam giác ABC có \(BC^2=AB^2+AC^2\) thì tam giác ABC vuông tại A.</div>

    Dựng tam giác vuông có hai cạnh góc vuông dài AB và AC. Theo định lí thuận, cạnh huyền dài BC; tam giác dựng được bằng ABC theo c.c.c. Vậy ABC vuông tại A. Khi kiểm tra, chọn cạnh dài nhất làm cạnh huyền dự kiến; trước hết cần có tam giác không suy biến.

    ### 2.3. Ứng dụng

    - Tính đường chéo, khoảng cách, chiều cao khi mô hình có góc vuông.
    - Với đường vuông góc AH từ A đến một đường thẳng, các điểm B, C trên đường ấy: \(AB^2=AH^2+HB^2,\ AC^2=AH^2+HC^2\). Nếu HB < HC thì AB < AC; nếu hai hình chiếu bằng nhau thì hai đường xiên bằng nhau.
    - Hai tam giác vuông có cạnh huyền và một cạnh góc vuông tương ứng bằng nhau thì bằng nhau: định lí Pythagore cho cạnh góc vuông còn lại bằng nhau; dùng c.c.c.
    - Dùng diện tích \(S=AB\cdot AC/2=BC\cdot AH/2\) để tính đường cao trong tam giác vuông.

=== "Ví dụ"

    ### 3.1. Tính cạnh huyền

    **Đề bài.** Tam giác vuông có hai cạnh góc vuông 8 và 15 cm. Tính cạnh huyền.

    **Lời giải.** \(c=\sqrt{64+225}=\sqrt{289}=17\) cm.

    ### 3.2. Tìm cạnh góc vuông

    **Đề bài.** Cạnh huyền dài 13 cm, một cạnh góc vuông 12 cm. Tính cạnh còn lại.

    **Lời giải.** \(a=\sqrt{13^2-12^2}=5\) cm.

    ### 3.3. Nhận biết tam giác vuông

    **Đề bài.** Tam giác có cạnh 9, 12, 15 cm có vuông không?

    **Lời giải.** 9 + 12 > 15 nên là tam giác không suy biến. \(9^2+12^2=225=15^2\). Tam giác vuông tại đỉnh đối diện cạnh 15 cm.

    ### 3.4. Tính đường cao tới cạnh huyền

    **Đề bài.** ABC vuông tại A, AB = 8, AC = 15 cm, AH vuông góc BC. Tính AH.

    **Lời giải.** BC = 17 cm. Từ hai công thức diện tích, \(AH=8\cdot15/17=120/17\) cm.

    ### 3.5. Khoảng cách thực tế

    **Đề bài.** Một người đi 2,4 km về phía đông, sau đó 1,8 km về phía bắc. Tính khoảng cách thẳng từ điểm đầu đến điểm cuối.

    **Lời giải.** Hai đoạn đường vuông góc. Khoảng cách là \(\sqrt{2,4^2+1,8^2}=3\) km.

=== "Lỗi thường gặp"

    ### 4.1. Chọn nhầm cạnh huyền

    Cạnh huyền đối diện góc vuông, không phải cạnh nằm ngang trên hình.

    ### 4.2. Quên lấy căn

    \(c^2=169\) cho \(c=13\) (độ dài dương), không phải 169.

    ### 4.3. Dùng định lí thuận khi chưa biết góc vuông

    Nếu chỉ biết ba cạnh, dùng định lí đảo. Không mặc nhiên giả sử tam giác vuông.

    ### 4.4. Đơn vị và làm tròn

    Đổi về cùng đơn vị trước khi bình phương. Nếu cần làm tròn, giữ kết quả chính xác đến bước cuối.

<!-- Đối chiếu ảnh trang in SGK Toán 8 KNTT tập 2, 93–97; SBT tập 2, 58–60. Nguồn gốc Drive: https://drive.google.com/file/d/1tBOXapJdrcRgjokxzur8gCNII6MU-z48/view ; https://drive.google.com/file/d/1zu0mXBiBeQ_bXSCY7_wcHl2XJZBfxZfz/view. Ví dụ, hình minh họa tự biên soạn. -->
