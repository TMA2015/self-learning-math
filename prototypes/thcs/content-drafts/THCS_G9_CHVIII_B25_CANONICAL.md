# Toán 9 · Bài 25. Phép thử ngẫu nhiên và không gian mẫu

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 9 · CHƯƠNG VIII · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Một phép thử có thể gồm nhiều hành động

    Đặt ba thẻ cùng kích thước ghi số 1, 2, 3 vào hộp. Khi rút một thẻ mà chưa nhìn vào hộp, ta không biết trước số sẽ nhận được. Tuy vậy, ta biết đầy đủ các kết quả có thể: 1, 2, 3. Đó là một phép thử ngẫu nhiên.

    Nếu rút hai thẻ liên tiếp và ghi số theo thứ tự, kết quả không còn là một số mà là một cặp. Chẳng hạn (1;2) nghĩa là lần đầu rút thẻ 1, lần sau rút thẻ 2. (2;1) là kết quả khác vì thứ tự khác. Một phép thử cũng có thể gồm hai hành động đồng thời, như gieo xúc xắc và tung đồng xu. Điều quan trọng là nói rõ ta quan sát gì.

    ### 1.2. Liệt kê toàn bộ kết quả

    Quay hai vòng quay, vòng thứ nhất có ba ô 1,2,3; vòng thứ hai có bốn ô 1,2,3,4. Ghi cặp số theo thứ tự vòng thứ nhất, vòng thứ hai.

    | Vòng 1 / Vòng 2 | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | 1 | (1; 1) | (1; 2) | (1; 3) | (1; 4) |
    | 2 | (2; 1) | (2; 2) | (2; 3) | (2; 4) |
    | 3 | (3; 1) | (3; 2) | (3; 3) | (3; 4) |

    Mỗi ô là một kết quả; mỗi hàng có 4 ô, có 3 hàng, tổng 12 kết quả. Tập hợp tất cả kết quả ấy gọi là không gian mẫu. Kí hiệu Ω. Có thể mô tả ngắn gọn Ω={(a;b): a thuộc {1;2;3}, b thuộc {1;2;3;4}}. Bảng giúp không bỏ sót hay đếm hai lần.

    ### 1.3. Khi lựa chọn lần đầu ảnh hưởng lựa chọn lần sau

    Trở lại hộp ba thẻ. Rút hai thẻ lần lượt, không trả thẻ đầu vào hộp. Nếu lần đầu là 1 thì lần sau chỉ còn 2 hoặc 3. Ta có thể vẽ các nhánh:

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 216" width="360" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Rút hai thẻ không hoàn lại: (1, 2); (1, 3); (2, 1); (2, 3); (3, 1); (3, 2)"><title>Rút hai thẻ không hoàn lại</title><g fill="currentColor" font-size="12"><text x="180" y="17" text-anchor="middle" font-weight="bold">Rút hai thẻ không hoàn lại</text><text x="110" y="37" text-anchor="middle">Lần 1</text><text x="205" y="37" text-anchor="middle">Lần 2</text><text x="305" y="37" text-anchor="middle">Kết quả</text></g><path d="M35 121.5L96 67.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="67.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="71.5" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M123 67.5L192 54" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="54" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="58" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M217 54H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="58" text-anchor="middle" font-size="13" fill="currentColor">(1; 2)</text><path d="M123 67.5L192 81" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="81" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="85" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M217 81H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="85" text-anchor="middle" font-size="13" fill="currentColor">(1; 3)</text><path d="M35 121.5L96 121.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="121.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="125.5" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M123 121.5L192 108" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="108" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="112" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M217 108H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="112" text-anchor="middle" font-size="13" fill="currentColor">(2; 1)</text><path d="M123 121.5L192 135" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="135" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="139" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M217 135H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="139" text-anchor="middle" font-size="13" fill="currentColor">(2; 3)</text><path d="M35 121.5L96 175.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="175.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="179.5" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M123 175.5L192 162" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="162" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="166" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M217 162H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="166" text-anchor="middle" font-size="13" fill="currentColor">(3; 1)</text><path d="M123 175.5L192 189" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="189" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="193" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M217 189H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="193" text-anchor="middle" font-size="13" fill="currentColor">(3; 2)</text><circle cx="35" cy="121.5" r="4" fill="currentColor"/></svg>

    Mỗi đường từ gốc đến một kết quả cho đúng một cặp. Có 3 lựa chọn đầu, mỗi lựa chọn còn 2 lựa chọn sau: 6 kết quả. Không có (1;1), (2;2), (3;3). Nếu trả thẻ đầu trước lần rút sau, cả ba lựa chọn lại có thể xảy ra và có 9 kết quả.

    **Vận dụng.** Có bốn bạn A,B,C,D; chọn lần lượt một lớp trưởng và một lớp phó, hai chức vụ do hai bạn khác nhau đảm nhiệm. Mô tả kết quả và số kết quả có thể.

    ??? question "Đối chiếu"

        Kết quả là (a;b), a là lớp trưởng, b là lớp phó, a,b thuộc {A;B;C;D}, a≠b. Có 4 hàng, mỗi hàng 3 lựa chọn: 12 kết quả.

=== "Kiến thức SGK"

    ### 2.1. Phép thử ngẫu nhiên

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Một hoặc một số hành động, thực nghiệm tiến hành liên tiếp hoặc đồng thời, chưa biết trước kết quả nhưng có thể liệt kê tất cả kết quả có thể xảy ra, gọi là phép thử ngẫu nhiên (gọi tắt là phép thử).</div>

    Mô tả rõ hành động, số lần thực hiện và điều được quan sát. Kết quả có thể là một số, một chữ, một cặp có thứ tự hoặc một bộ nhiều thành phần. Ví dụ khi tung xu hai lần, dùng S cho sấp, N cho ngửa, kết quả là SS, SN, NS, NN.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 162" width="360" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Tung đồng xu hai lần: (S, S); (S, N); (N, S); (N, N)"><title>Tung đồng xu hai lần</title><g fill="currentColor" font-size="12"><text x="180" y="17" text-anchor="middle" font-weight="bold">Tung đồng xu hai lần</text><text x="110" y="37" text-anchor="middle">Lần 1</text><text x="205" y="37" text-anchor="middle">Lần 2</text><text x="305" y="37" text-anchor="middle">Kết quả</text></g><path d="M35 94.5L96 67.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="67.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="71.5" text-anchor="middle" font-size="13" fill="currentColor">S</text><path d="M123 67.5L192 54" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="54" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="58" text-anchor="middle" font-size="13" fill="currentColor">S</text><path d="M217 54H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="58" text-anchor="middle" font-size="13" fill="currentColor">(S; S)</text><path d="M123 67.5L192 81" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="81" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="85" text-anchor="middle" font-size="13" fill="currentColor">N</text><path d="M217 81H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="85" text-anchor="middle" font-size="13" fill="currentColor">(S; N)</text><path d="M35 94.5L96 121.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="121.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="125.5" text-anchor="middle" font-size="13" fill="currentColor">N</text><path d="M123 121.5L192 108" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="108" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="112" text-anchor="middle" font-size="13" fill="currentColor">S</text><path d="M217 108H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="112" text-anchor="middle" font-size="13" fill="currentColor">(N; S)</text><path d="M123 121.5L192 135" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="135" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="139" text-anchor="middle" font-size="13" fill="currentColor">N</text><path d="M217 135H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="139" text-anchor="middle" font-size="13" fill="currentColor">(N; N)</text><circle cx="35" cy="94.5" r="4" fill="currentColor"/></svg>

    ### 2.2. Không gian mẫu

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định nghĩa:</strong> Tập hợp tất cả kết quả có thể xảy ra của phép thử gọi là không gian mẫu, kí hiệu \(\Omega\). Số phần tử của không gian mẫu kí hiệu \(n(\Omega)\).</div>

    Để lập không gian mẫu:

    - Xác định mỗi kết quả cần ghi những gì.
    - Liệt kê có hệ thống bằng danh sách, bảng hoặc sơ đồ nhánh.
    - Loại các kết quả không thể xảy ra; không ghi trùng; kiểm xem mỗi kết quả có thể đã xuất hiện đúng một lần.

    Nếu hai hành động có lần lượt m và n lựa chọn, mọi cặp đều có thể xảy ra, bảng m hàng và n cột có mn ô. Khi rút lần lượt hai thẻ trong k thẻ phân biệt không hoàn lại, mỗi hàng chỉ có k−1 ô hợp lệ nên có k(k−1) kết quả. Đây là đếm các ô/nhánh, không phải công thức xác suất.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 216" width="360" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Rút hai thẻ không hoàn lại: (1, 2); (1, 3); (2, 1); (2, 3); (3, 1); (3, 2)"><title>Rút hai thẻ không hoàn lại</title><g fill="currentColor" font-size="12"><text x="180" y="17" text-anchor="middle" font-weight="bold">Rút hai thẻ không hoàn lại</text><text x="110" y="37" text-anchor="middle">Lần 1</text><text x="205" y="37" text-anchor="middle">Lần 2</text><text x="305" y="37" text-anchor="middle">Kết quả</text></g><path d="M35 121.5L96 67.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="67.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="71.5" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M123 67.5L192 54" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="54" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="58" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M217 54H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="58" text-anchor="middle" font-size="13" fill="currentColor">(1; 2)</text><path d="M123 67.5L192 81" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="81" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="85" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M217 81H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="85" text-anchor="middle" font-size="13" fill="currentColor">(1; 3)</text><path d="M35 121.5L96 121.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="121.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="125.5" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M123 121.5L192 108" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="108" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="112" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M217 108H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="112" text-anchor="middle" font-size="13" fill="currentColor">(2; 1)</text><path d="M123 121.5L192 135" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="135" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="139" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M217 135H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="139" text-anchor="middle" font-size="13" fill="currentColor">(2; 3)</text><path d="M35 121.5L96 175.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="175.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="179.5" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M123 175.5L192 162" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="162" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="166" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M217 162H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="166" text-anchor="middle" font-size="13" fill="currentColor">(3; 1)</text><path d="M123 175.5L192 189" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="189" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="193" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M217 189H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="193" text-anchor="middle" font-size="13" fill="currentColor">(3; 2)</text><circle cx="35" cy="121.5" r="4" fill="currentColor"/></svg>

    Nếu kết quả ghi theo thứ tự, (a;b) khác (b;a) khi a≠b. Nếu chỉ quan sát tập hai thẻ được chọn, không ghi thứ tự, hai cặp đổi chỗ mô tả cùng một kết quả. Phải chọn cách ghi phù hợp đề. Không gian mẫu chỉ mô tả khả năng xảy ra, chưa khẳng định các kết quả đồng khả năng.

=== "Ví dụ"

    ### 3.1. Gieo xúc xắc và chọn thẻ

    **Đề bài.** Gieo xúc xắc sáu mặt, đồng thời rút một trong hai thẻ X,Y. Mô tả không gian mẫu.

    **Lời giải.** Ghi (i;t) với i là số chấm, t là chữ trên thẻ. Ω={(i;t): i∈{1;2;3;4;5;6}, t∈{X;Y}}. Mỗi số chấm đi cùng X hoặc Y, nên n(Ω)=6·2=12.

    ### 3.2. Chọn một bạn từ mỗi nhóm

    **Đề bài.** Nhóm I có An, Bình; nhóm II có Chi, Dung, Hà. Chọn ngẫu nhiên một bạn từ mỗi nhóm. Mô tả Ω.

    **Lời giải.** Kết quả ghi (bạn nhóm I; bạn nhóm II). Ω={(An;Chi),(An;Dung),(An;Hà),(Bình;Chi),(Bình;Dung),(Bình;Hà)}. Có 6 kết quả. Không có cặp hai người cùng nhóm.

    ### 3.3. Rút không hoàn lại

    **Đề bài.** Hộp có bốn thẻ phân biệt A,B,C,D. Rút lần lượt hai thẻ, không hoàn lại, ghi theo thứ tự. Liệt kê Ω.

    **Lời giải.**

    | Lần 1 | Kết quả có thể |
    |---|---|
    | A | AB, AC, AD |
    | B | BA, BC, BD |
    | C | CA, CB, CD |
    | D | DA, DB, DC |

    Ω gồm 12 kết quả trên. Nếu chỉ ghi cặp không thứ tự, các cặp là AB,AC,AD,BC,BD,CD: 6 kết quả. Cách ghi thứ nhất là cách dùng cho đề bài đã nêu.

    ### 3.4. Xếp chỗ

    **Đề bài.** Xếp ba bạn M,N,P vào ba ghế trên một hàng, ghi tên từ trái sang phải. Tìm Ω.

    **Lời giải.** Chọn người ngồi trái: M thì có MNP,MPN; N thì có NMP,NPM; P thì có PMN,PNM. Ω={MNP,MPN,NMP,NPM,PMN,PNM}. Có 6 cách.

    ### 3.5. Ba hành động đơn giản (tham khảo SBT)

    **Đề bài.** Quay vòng có hai ô 1,2; tung đồng xu hai lần. Ghi (số ô; kết quả xu lần 1; kết quả xu lần 2). Tìm Ω.

    **Lời giải.** Hai lần tung xu có SS,SN,NS,NN. Mỗi số 1,2 kết hợp được với bốn chuỗi đó, nên Ω={1SS,1SN,1NS,1NN,2SS,2SN,2NS,2NN}. Có 8 kết quả.

    ### 3.6. Mô hình di truyền

    **Đề bài.** Trong một mô hình đơn giản, bố có cặp allele Aa và Bb, mẹ có aa và Bb. Với màu hạt, con nhận A hoặc a từ bố, a từ mẹ; với dạng hạt, mỗi bên truyền B hoặc b. Giả sử mọi kết hợp giữa các lựa chọn allele nêu trên đều có thể xảy ra. Liệt kê kết quả theo màu và dạng, giữ thứ tự allele bố trước mẹ sau.

    **Lời giải.** Màu hạt có Aa, aa; dạng hạt có BB,Bb,bB,bb. Kết hợp thành bảng:

    | Màu / Dạng | BB | Bb | bB | bb |
    |---|---|---|---|---|
    | Aa | (Aa; BB) | (Aa; Bb) | (Aa; bB) | (Aa; bb) |
    | aa | (aa; BB) | (aa; Bb) | (aa; bB) | (aa; bb) |

    Có 8 kết quả phân biệt theo nguồn allele. Bb và bB có cùng kiểu gene khi không phân biệt nguồn, nhưng ở đây là hai kết quả truyền allele khác nhau.

=== "Lỗi thường gặp"

    ### 4.1. Mô tả thiếu điều được quan sát

    Tung hai lần và chỉ đếm số lần ngửa cho không gian mẫu {0;1;2}; ghi lần lượt từng mặt cho Ω={SS,SN,NS,NN}. Hai cách khác nhau, không tự thay thế trong tính xác suất.

    ### 4.2. Quên thứ tự

    Rút lần lượt 1 rồi 2 khác 2 rồi 1. Khi xếp chỗ, vị trí cũng tạo kết quả khác nhau.

    ### 4.3. Giữ thẻ đã bị lấy ra

    Không hoàn lại thì thẻ đã rút không thể xuất hiện lần nữa. Nếu dùng bảng, gạch các ô lặp cùng thẻ.

    ### 4.4. Đồng nhất không gian mẫu với tập kết quả đồng khả năng

    Tổng số chấm của hai xúc xắc có thể là 2 đến 12, nhưng các tổng không có cùng khả năng xuất hiện. Khi cần tính xác suất, dùng các kết quả sơ cấp đồng khả năng (Bài 26).

*Nguồn kiến thức: SGK Toán 9 KNTT tập hai, Bài 25; dạng luyện tập tham khảo SBT. Ví dụ và sơ đồ tự biên soạn.*

<!-- SOURCE: SGK Toán 9 KNTT tập 2, trang in 56–59,64–66; SBT Toán 9 KNTT tập 2, trang in 42–44,47–48; đối chiếu ảnh PDF gốc. -->
