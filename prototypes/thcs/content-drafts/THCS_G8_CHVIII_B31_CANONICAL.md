# Toán 8 · Bài 31. Cách tính xác suất của biến cố bằng tỉ số

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 8 · CHƯƠNG VIII · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Vì sao phải có các kết quả đồng khả năng?

    Một vòng quay có tám ô bằng nhau mang các nhãn 1, 1, 2, 2, 2, 3, 4, 4. Giả sử khi quay, mỗi ô có khả năng được chỉ vào như nhau.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" role="img" aria-label="Vòng quay tám hình quạt bằng nhau; các nhãn 1, 1, 2, 2, 2, 3, 4, 4"><title>Vòng quay 8 ô đồng khả năng, nhãn có thể lặp</title><path d="M160 160L160.000 43.000A117 117 0 0 1 242.731 77.269Z" fill="#d45c54" stroke="currentColor" stroke-width="1"/><text x="191.00" y="90.17" fill="white" text-anchor="middle" font-size="19" font-weight="bold">1</text><path d="M160 160L242.731 77.269A117 117 0 0 1 277.000 160.000Z" fill="#d45c54" stroke="currentColor" stroke-width="1"/><text x="234.83" y="134.00" fill="white" text-anchor="middle" font-size="19" font-weight="bold">1</text><path d="M160 160L277.000 160.000A117 117 0 0 1 242.731 242.731Z" fill="#367aa8" stroke="currentColor" stroke-width="1"/><text x="234.83" y="196.00" fill="white" text-anchor="middle" font-size="19" font-weight="bold">2</text><path d="M160 160L242.731 242.731A117 117 0 0 1 160.000 277.000Z" fill="#367aa8" stroke="currentColor" stroke-width="1"/><text x="191.00" y="239.83" fill="white" text-anchor="middle" font-size="19" font-weight="bold">2</text><path d="M160 160L160.000 277.000A117 117 0 0 1 77.269 242.731Z" fill="#367aa8" stroke="currentColor" stroke-width="1"/><text x="129.00" y="239.83" fill="white" text-anchor="middle" font-size="19" font-weight="bold">2</text><path d="M160 160L77.269 242.731A117 117 0 0 1 43.000 160.000Z" fill="#e7ac42" stroke="currentColor" stroke-width="1"/><text x="85.17" y="196.00" fill="#262626" text-anchor="middle" font-size="19" font-weight="bold">3</text><path d="M160 160L43.000 160.000A117 117 0 0 1 77.269 77.269Z" fill="#5e986d" stroke="currentColor" stroke-width="1"/><text x="85.17" y="134.00" fill="white" text-anchor="middle" font-size="19" font-weight="bold">4</text><path d="M160 160L77.269 77.269A117 117 0 0 1 160.000 43.000Z" fill="#5e986d" stroke="currentColor" stroke-width="1"/><text x="129.00" y="90.17" fill="white" text-anchor="middle" font-size="19" font-weight="bold">4</text><circle cx="160" cy="160" r="5" fill="currentColor"/><path d="M181 18L189 45L163 39Z" fill="currentColor"/><text x="160" y="305" text-anchor="middle" fill="currentColor" font-size="13">8 ô bằng nhau</text></svg>

    Nếu chỉ ghi số, có bốn kết quả khác nhau là 1, 2, 3, 4. Nhưng số 2 xuất hiện trên ba ô, còn số 3 chỉ xuất hiện trên một ô, nên bốn giá trị không đồng khả năng. Không thể nói xác suất của số 2 là 1/4.

    Đánh số thứ tự riêng cho từng ô, ta có tám kết quả đồng khả năng. Biến cố E: “kim chỉ vào ô mang số 2” có ba ô thuận lợi, vì thế \(P(E)=3/8\). Cách chọn đơn vị để đếm rất quan trọng: đếm từng ô chứ không đếm nhãn khác nhau.

    ### 1.2. Tính xác suất bằng tỉ số

    Gieo một con xúc xắc cân đối sáu mặt, mỗi mặt có khả năng xuất hiện như nhau. Có 6 kết quả. Biến cố A: “số chấm lớn hơn 4” nhận 5 và 6, tức 2 kết quả thuận lợi. Xác suất của A bằng \(2/6=1/3\).

    Số kết quả thuận lợi không thể lớn hơn tổng số kết quả, nên xác suất luôn từ 0 đến 1. Nếu không có kết quả thuận lợi thì xác suất bằng 0; nếu tất cả đều thuận lợi thì bằng 1. Xác suất 1/3 không có nghĩa là cứ gieo ba lần thì chắc chắn có một lần lớn hơn 4.

    ### 1.3. Khi đề cho xác suất để tìm số lượng

    Một hộp chứa 20 thẻ giống nhau về kích thước và khối lượng, trộn đều, mỗi thẻ có cơ hội được rút như nhau. Nếu xác suất rút được thẻ xanh là 3/5 thì số thẻ xanh bằng \(20\cdot3/5=12\). Ta đã dùng tỉ số theo chiều ngược: số thuận lợi bằng tổng số kết quả nhân xác suất.

    **Vận dụng.** Có 18 thẻ giống nhau, ghi các số từ 1 đến 18, mỗi thẻ một số. Rút một thẻ với cơ hội như nhau. Tính xác suất rút được số chia hết cho 4 và xác suất rút được số không chia hết cho 4.

    ??? question "Đối chiếu"

        Thuận lợi cho biến cố đầu là 4, 8, 12, 16. Xác suất \(4/18=2/9\). Có 14 thẻ không chia hết cho 4, xác suất \(14/18=7/9\).

=== "Kiến thức SGK"

    ### 2.1. Công thức tính xác suất

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Điều kiện:</strong> Xét một hành động hoặc thực nghiệm có hữu hạn kết quả có thể, ít nhất một kết quả, và tất cả các kết quả đó đồng khả năng (có khả năng xuất hiện như nhau).</div>

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> Nếu có n kết quả có thể đồng khả năng và m kết quả thuận lợi cho E thì \(P(E)=\frac{m}{n}\), với \(n>0,\ 0\le m\le n\).</div>

    Bốn bước: (1) đếm tất cả kết quả có thể; (2) giải thích vì sao chúng đồng khả năng; (3) đếm kết quả thuận lợi cho biến cố; (4) lập tỉ số và rút gọn. Ví dụ thường gặp: mỗi mặt xúc xắc cân đối, mỗi ô của vòng quay công bằng, mỗi thẻ được chọn ngẫu nhiên với cơ hội như nhau.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" role="img" aria-label="Vòng quay tám hình quạt bằng nhau; các nhãn 1, 1, 2, 2, 2, 3, 4, 4"><title>Vòng quay 8 ô đồng khả năng, nhãn có thể lặp</title><path d="M160 160L160.000 43.000A117 117 0 0 1 242.731 77.269Z" fill="#d45c54" stroke="currentColor" stroke-width="1"/><text x="191.00" y="90.17" fill="white" text-anchor="middle" font-size="19" font-weight="bold">1</text><path d="M160 160L242.731 77.269A117 117 0 0 1 277.000 160.000Z" fill="#d45c54" stroke="currentColor" stroke-width="1"/><text x="234.83" y="134.00" fill="white" text-anchor="middle" font-size="19" font-weight="bold">1</text><path d="M160 160L277.000 160.000A117 117 0 0 1 242.731 242.731Z" fill="#367aa8" stroke="currentColor" stroke-width="1"/><text x="234.83" y="196.00" fill="white" text-anchor="middle" font-size="19" font-weight="bold">2</text><path d="M160 160L242.731 242.731A117 117 0 0 1 160.000 277.000Z" fill="#367aa8" stroke="currentColor" stroke-width="1"/><text x="191.00" y="239.83" fill="white" text-anchor="middle" font-size="19" font-weight="bold">2</text><path d="M160 160L160.000 277.000A117 117 0 0 1 77.269 242.731Z" fill="#367aa8" stroke="currentColor" stroke-width="1"/><text x="129.00" y="239.83" fill="white" text-anchor="middle" font-size="19" font-weight="bold">2</text><path d="M160 160L77.269 242.731A117 117 0 0 1 43.000 160.000Z" fill="#e7ac42" stroke="currentColor" stroke-width="1"/><text x="85.17" y="196.00" fill="#262626" text-anchor="middle" font-size="19" font-weight="bold">3</text><path d="M160 160L43.000 160.000A117 117 0 0 1 77.269 77.269Z" fill="#5e986d" stroke="currentColor" stroke-width="1"/><text x="85.17" y="134.00" fill="white" text-anchor="middle" font-size="19" font-weight="bold">4</text><path d="M160 160L77.269 77.269A117 117 0 0 1 160.000 43.000Z" fill="#5e986d" stroke="currentColor" stroke-width="1"/><text x="129.00" y="90.17" fill="white" text-anchor="middle" font-size="19" font-weight="bold">4</text><circle cx="160" cy="160" r="5" fill="currentColor"/><path d="M181 18L189 45L163 39Z" fill="currentColor"/><text x="160" y="305" text-anchor="middle" fill="currentColor" font-size="13">8 ô bằng nhau</text></svg>

    Nếu nhiều ô có cùng nhãn, phải đếm từng ô khi các ô đồng khả năng, không lấy số nhãn khác nhau làm mẫu số.

    ### 2.2. Kiểm tra và vận dụng công thức

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Kiến thức cần nhớ:</strong> \(0\le P(E)\le1\). Biến cố không thể có xác suất 0; biến cố chắc chắn có xác suất 1.</div>

    Trong mô hình đang xét, nếu biết n và P(E) thì số thuận lợi \(m=nP(E)\) phải là số nguyên từ 0 đến n. Nếu các kết quả đang dùng không đồng khả năng, không áp dụng công thức đếm này trực tiếp; cần chọn kết quả đồng khả năng thích hợp hoặc có thêm dữ kiện.

=== "Ví dụ"

    ### 3.1. Xúc xắc cân đối

    **Đề bài.** Gieo một con xúc xắc cân đối sáu mặt. Tính xác suất số chấm là hợp số.

    **Lời giải.** Sáu mặt đồng khả năng, chỉ 4 và 6 là hợp số. Xác suất \(2/6=1/3\).

    ### 3.2. Vòng quay có nhãn lặp

    **Đề bài.** Vòng quay gồm tám ô bằng nhau mang các nhãn 1, 1, 2, 2, 2, 3, 4, 4; mỗi ô đồng khả năng. Tính xác suất kim chỉ vào ô có nhãn ít nhất 3.

    **Lời giải.** Có 8 ô đồng khả năng. Có một ô ghi 3 và hai ô ghi 4, tổng 3 ô thuận lợi. Xác suất \(3/8\).

    ### 3.3. Tính số lượng bằng phương trình

    **Đề bài.** Hộp có 24 bi cùng kích thước, khối lượng, gồm bi đỏ và xanh; số bi xanh gấp ba số bi đỏ. Chọn ngẫu nhiên một viên, mỗi viên đồng khả năng. Tính xác suất lấy được bi đỏ.

    **Lời giải.** Gọi x là số bi đỏ (x nguyên dương); số bi xanh là 3x. \(x+3x=24\), nên x=6. Có 6 viên đỏ trong 24 viên đồng khả năng. Xác suất \(6/24=1/4\).

    ### 3.4. Tìm số vật ban đầu

    **Đề bài.** Hộp có 14 thẻ, gồm đỏ và xanh, cùng kích thước và khối lượng. Thêm 6 thẻ đỏ, trộn đều. Biết xác suất rút được một thẻ đỏ khi mỗi thẻ đồng khả năng là 3/5. Hỏi ban đầu có bao nhiêu thẻ đỏ?

    **Lời giải.** Sau khi thêm có 20 thẻ và \(20\cdot3/5=12\) thẻ đỏ. Ban đầu có 12−6=6 thẻ đỏ, phù hợp với tổng 14.

    ### 3.5. Thiếu điều kiện đồng khả năng

    **Đề bài.** Một vòng quay có ba ô A, B, C khác kích thước. Chỉ biết mỗi lần quay kim dừng ở một trong ba ô. Có thể kết luận xác suất của A bằng 1/3 không?

    **Lời giải.** Không. Ba kết quả chưa được biết là đồng khả năng. Cần dữ kiện về khả năng dừng ở các ô hoặc mô hình phù hợp. Không tự lấy số ô làm mẫu số.

=== "Lỗi thường gặp"

    ### 4.1. Đếm số loại thay vì số kết quả đồng khả năng

    Hộp có 2 bi đỏ và 6 bi xanh đồng khả năng theo từng viên. Xác suất đỏ là 2/8, không phải 1/2 chỉ vì có hai màu.

    ### 4.2. Đảo tử và mẫu

    Mẫu là tổng số kết quả đồng khả năng; tử là số thuận lợi. Nếu kết quả vượt 1 thì phải kiểm lại phép đếm.

    ### 4.3. Quên điều kiện đồng khả năng

    Ba ô khác kích thước không mặc nhiên có xác suất 1/3. Hãy xác định rõ mô hình trước khi dùng tỉ số.

    ### 4.4. Hiểu xác suất như lời đảm bảo

    Xác suất 1/4 không bắt buộc đúng một lần thành công trong bốn lượt thử. Nó mô tả khả năng xảy ra của biến cố, không ấn định thứ tự kết quả.

*Nguồn kiến thức: SGK Toán 8 Kết nối tri thức với cuộc sống, tập hai, Bài 31. Ví dụ, hình và dữ liệu minh họa tự biên soạn.*

<!-- AUTHORING SOURCE: https://media.metaisach.com/2025/09/toan-8-tap-2-ket-noi-tri-thuc-voi-cuoc-song-76cf7013.pdf#page=60; văn bản SGK trang in 59–72; screenshot lỗi; SBT gốc chưa đọc. -->
