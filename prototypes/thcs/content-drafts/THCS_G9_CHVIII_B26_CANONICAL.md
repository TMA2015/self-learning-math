# Toán 9 · Bài 26. Xác suất của biến cố liên quan tới phép thử

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 9 · CHƯƠNG VIII · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Kết quả nào làm biến cố xảy ra?

    Tung một đồng xu và rút một thẻ ghi 1,2,3 hoặc 4. Ghi (mặt xu; số thẻ), quy ước S là mặt sấp, N là mặt ngửa. Nếu xét E: “xu ngửa và số thẻ chẵn”, kết quả thuận lợi là (N;2), (N;4). Các kết quả còn lại không làm E xảy ra.

    | Mặt xu / Số | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | S | (S;1) | (S;2) | (S;3) | (S;4) |
    | N | (N;1) | **(N;2)** | (N;3) | **(N;4)** |

    Nếu xét “xu ngửa hoặc số chẵn”, cả hàng N và các ô (S;2),(S;4) đều thuận lợi. Những ô vừa ngửa vừa chẵn chỉ đếm một lần.

    ### 1.2. Từ số kết quả thuận lợi đến xác suất

    Giả sử đồng xu cân đối, bốn thẻ phân biệt và được chọn đồng đều, việc tung xu không ảnh hưởng việc rút thẻ. Tám ô trong bảng đồng khả năng. Có 2 ô thuận lợi cho E trong 8 ô, vậy P(E)=2/8=1/4. Biến cố “xu ngửa hoặc số chẵn” có 6 ô thuận lợi, xác suất 6/8=3/4.

    Nếu thẻ không được chọn đồng đều hoặc xu bị lệch, chỉ biết số ô không đủ để chia như trên. Điều kiện đồng khả năng là lý do công thức đúng.

    ### 1.3. Đếm có hệ thống thay vì đoán

    Với hai xúc xắc cân đối, phân biệt (I,II), gieo sao cho kết quả mỗi con không ảnh hưởng con kia. Mỗi cặp (i;j) đồng khả năng. Dùng bảng 36 ô, đánh dấu các cặp có tổng 9:

    | Xúc xắc I / II | 1 | 2 | 3 | 4 | 5 | 6 |
    |---|---|---|---|---|---|---|
    | 1 | (1; 1) | (1; 2) | (1; 3) | (1; 4) | (1; 5) | (1; 6) |
    | 2 | (2; 1) | (2; 2) | (2; 3) | (2; 4) | (2; 5) | (2; 6) |
    | 3 | (3; 1) | (3; 2) | (3; 3) | (3; 4) | (3; 5) | **(3; 6)** |
    | 4 | (4; 1) | (4; 2) | (4; 3) | (4; 4) | **(4; 5)** | (4; 6) |
    | 5 | (5; 1) | (5; 2) | (5; 3) | **(5; 4)** | (5; 5) | (5; 6) |
    | 6 | (6; 1) | (6; 2) | **(6; 3)** | (6; 4) | (6; 5) | (6; 6) |

    Bốn ô in đậm là (3;6),(4;5),(5;4),(6;3); P(tổng 9)=4/36=1/9. Các tổng 2,3,…,12 không đồng khả năng, vì chẳng hạn tổng 2 chỉ có (1;1) trong khi tổng 9 có bốn cặp.

    **Vận dụng.** Tung đồng xu cân đối hai lần, hai lần không ảnh hưởng nhau. Tính xác suất có ít nhất một mặt sấp.

    ??? question "Đối chiếu"

        Ω={SS,SN,NS,NN}, bốn kết quả đồng khả năng. Thuận lợi SS,SN,NS: 3 kết quả. P=3/4.

=== "Kiến thức SGK"

    ### 2.1. Biến cố và kết quả thuận lợi

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Biến cố E liên quan tới phép thử T là sự kiện mà việc xảy ra hay không phụ thuộc vào kết quả của T. Kết quả làm E xảy ra gọi là kết quả thuận lợi cho E.</div>

    Kí hiệu n(E) là số kết quả thuận lợi. “Và” đòi hỏi cả hai điều kiện; “hoặc” trong bài toán thông thường nghĩa là ít nhất một điều kiện đúng, kể cả cả hai. “Đúng một” khác “ít nhất một”. Biến cố chắc chắn gồm mọi kết quả, biến cố không thể không có kết quả thuận lợi.

    ### 2.2. Tính xác suất khi các kết quả đồng khả năng

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> Nếu không gian mẫu hữu hạn, khác rỗng và tất cả kết quả của phép thử đồng khả năng, xác suất của biến cố E là \(P(E)=\dfrac{n(E)}{n(\Omega)}\).</div>

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Cách tính:</strong> 1. Mô tả không gian mẫu và đếm số phần tử. 2. Giải thích các kết quả đồng khả năng. 3. Liệt kê hoặc đếm có hệ thống các kết quả thuận lợi. 4. Lập tỉ số và rút gọn.</div>

    Vì 0≤n(E)≤n(Ω), nên 0≤P(E)≤1. Biến cố không thể có P=0, biến cố chắc chắn có P=1. Nếu khó đếm “ít nhất một”, có thể đếm các kết quả không thỏa rồi lấy tổng trừ đi; đây là cách đếm phần còn lại. Nếu biến cố E không xảy ra có m kết quả, thì n(E)=n(Ω)−m.

    ### 2.3. Chọn mô hình đồng khả năng phù hợp

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 162" width="360" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Tung đồng xu hai lần: (S, S); (S, N); (N, S); (N, N)"><title>Tung đồng xu hai lần</title><g fill="currentColor" font-size="12"><text x="180" y="17" text-anchor="middle" font-weight="bold">Tung đồng xu hai lần</text><text x="110" y="37" text-anchor="middle">Lần 1</text><text x="205" y="37" text-anchor="middle">Lần 2</text><text x="305" y="37" text-anchor="middle">Kết quả</text></g><path d="M35 94.5L96 67.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="67.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="71.5" text-anchor="middle" font-size="13" fill="currentColor">S</text><path d="M123 67.5L192 54" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="54" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="58" text-anchor="middle" font-size="13" fill="currentColor">S</text><path d="M217 54H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="58" text-anchor="middle" font-size="13" fill="currentColor">(S; S)</text><path d="M123 67.5L192 81" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="81" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="85" text-anchor="middle" font-size="13" fill="currentColor">N</text><path d="M217 81H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="85" text-anchor="middle" font-size="13" fill="currentColor">(S; N)</text><path d="M35 94.5L96 121.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="121.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="125.5" text-anchor="middle" font-size="13" fill="currentColor">N</text><path d="M123 121.5L192 108" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="108" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="112" text-anchor="middle" font-size="13" fill="currentColor">S</text><path d="M217 108H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="112" text-anchor="middle" font-size="13" fill="currentColor">(N; S)</text><path d="M123 121.5L192 135" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="135" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="139" text-anchor="middle" font-size="13" fill="currentColor">N</text><path d="M217 135H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="139" text-anchor="middle" font-size="13" fill="currentColor">(N; N)</text><circle cx="35" cy="94.5" r="4" fill="currentColor"/></svg>

    Hai lần tung đồng xu cân đối, độc lập về kết quả: bốn chuỗi đồng khả năng. Nếu chỉ đếm số lần ngửa, ba giá trị 0,1,2 có số chuỗi lần lượt 1,2,1; không chia cho 3.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 216" width="360" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Rút hai thẻ không hoàn lại: (1, 2); (1, 3); (2, 1); (2, 3); (3, 1); (3, 2)"><title>Rút hai thẻ không hoàn lại</title><g fill="currentColor" font-size="12"><text x="180" y="17" text-anchor="middle" font-weight="bold">Rút hai thẻ không hoàn lại</text><text x="110" y="37" text-anchor="middle">Lần 1</text><text x="205" y="37" text-anchor="middle">Lần 2</text><text x="305" y="37" text-anchor="middle">Kết quả</text></g><path d="M35 121.5L96 67.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="67.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="71.5" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M123 67.5L192 54" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="54" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="58" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M217 54H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="58" text-anchor="middle" font-size="13" fill="currentColor">(1; 2)</text><path d="M123 67.5L192 81" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="81" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="85" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M217 81H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="85" text-anchor="middle" font-size="13" fill="currentColor">(1; 3)</text><path d="M35 121.5L96 121.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="121.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="125.5" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M123 121.5L192 108" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="108" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="112" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M217 108H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="112" text-anchor="middle" font-size="13" fill="currentColor">(2; 1)</text><path d="M123 121.5L192 135" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="135" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="139" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M217 135H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="139" text-anchor="middle" font-size="13" fill="currentColor">(2; 3)</text><path d="M35 121.5L96 175.5" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="110" cy="175.5" r="13" fill="#367aa8" fill-opacity=".15" stroke="#367aa8"/><text x="110" y="179.5" text-anchor="middle" font-size="13" fill="currentColor">3</text><path d="M123 175.5L192 162" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="162" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="166" text-anchor="middle" font-size="13" fill="currentColor">1</text><path d="M217 162H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="166" text-anchor="middle" font-size="13" fill="currentColor">(3; 1)</text><path d="M123 175.5L192 189" stroke="currentColor" fill="none" stroke-width="1.3"/><circle cx="205" cy="189" r="12" fill="#25845c" fill-opacity=".15" stroke="#25845c"/><text x="205" y="193" text-anchor="middle" font-size="13" fill="currentColor">2</text><path d="M217 189H255" stroke="currentColor" stroke-dasharray="3 3"/><text x="305" y="193" text-anchor="middle" font-size="13" fill="currentColor">(3; 2)</text><circle cx="35" cy="121.5" r="4" fill="currentColor"/></svg>

    Rút lần lượt hai thẻ phân biệt từ hộp, trộn đều, mỗi lần chọn đồng đều trong số thẻ còn lại: mỗi cặp có thứ tự hợp lệ đồng khả năng. Dù có thẻ cùng màu, gắn nhãn riêng để đếm từng thẻ; cặp màu không nhất thiết đồng khả năng. Với xếp chỗ, giả sử mọi cách xếp được chọn như nhau. Với vòng quay, các ô bằng nhau và quay công bằng thì mỗi ô đồng khả năng; nếu nhiều ô cùng chữ, đếm ô chứ không chỉ đếm chữ.

    Ở mô hình di truyền SGK/SBT, giữ allele theo nguồn bố/mẹ; với giả thiết mỗi lựa chọn allele được thực hiện ngẫu nhiên đồng đều và các cặp gene đang xét phân li độc lập, các kết quả sơ cấp trong bảng đồng khả năng. Dùng quy tắc kiểu hình được đề cho để đếm, không tự khẳng định mô hình cho mọi tính trạng thật.

=== "Ví dụ"

    ### 3.1. Tổng số chấm

    **Đề bài.** Gieo hai xúc xắc cân đối phân biệt, các kết quả hai con không ảnh hưởng nhau. Tính xác suất tổng số chấm bằng 7 và tổng ít nhất 11.

    **Lời giải.** Ω gồm 36 cặp đồng khả năng. Tổng 7 có (1;6),(2;5),(3;4),(4;3),(5;2),(6;1): 6 cặp, P=1/6. Tổng ít nhất 11 có (5;6),(6;5),(6;6): 3 cặp, P=1/12.

    ### 3.2. Điều kiện và/hoặc

    **Đề bài.** Tung xu cân đối rồi rút ngẫu nhiên một trong năm thẻ 1 đến 5, các hành động không ảnh hưởng nhau. Tính xác suất: a) xu sấp và số là số nguyên tố; b) xu ngửa hoặc số là 1.

    **Lời giải.** Ω gồm 2·5=10 cặp đồng khả năng. a) Số nguyên tố trong 1 đến 5 là 2,3,5; có (S;2),(S;3),(S;5), P=3/10. b) Có 5 cặp ngửa và thêm (S;1), tổng 6; P=3/5.

    ### 3.3. Hai thẻ không hoàn lại

    **Đề bài.** Hộp có bốn thẻ đỏ R₁,R₂,R₃,R₄ và hai thẻ xanh X₁,X₂, các thẻ giống nhau về kích thước, trộn đều. Rút lần lượt hai thẻ không hoàn lại, mỗi thẻ còn lại đồng khả năng. Tính xác suất hai thẻ khác màu.

    **Lời giải.** Ω là các cặp thẻ phân biệt có thứ tự, n(Ω)=6·5=30, đồng khả năng vì mỗi thẻ đầu có 5 lựa chọn sau đồng đều. Đỏ rồi xanh có 4·2=8 cặp, xanh rồi đỏ có 2·4=8 cặp, không trùng nhau. P=16/30=8/15.

    ### 3.4. Xếp chỗ

    **Đề bài.** Xếp ngẫu nhiên A,B,C trên ba ghế theo hàng, mỗi cách xếp đồng khả năng. Tính xác suất A ngồi giữa và xác suất A,B ngồi cạnh nhau.

    **Lời giải.** Ω={ABC,ACB,BAC,BCA,CAB,CBA}. A giữa có BAC,CAB: 2/6=1/3. A,B cạnh nhau có ABC,BAC,CAB,CBA: 4/6=2/3.

    ### 3.5. Tích hai số (luyện tập chung)

    **Đề bài.** Hai túi chứa các thẻ giống nhau về kích thước, túi I ghi 1,2,3; túi II ghi 2,3,4,5. Rút đồng đều một thẻ từ mỗi túi, hai lần chọn không ảnh hưởng nhau. Tính xác suất tích hai số lớn hơn 6.

    **Lời giải.** Có 12 cặp đồng khả năng. Với số thứ nhất 1 không có cặp thuận lợi; với 2 có (2;4),(2;5); với 3 có (3;3),(3;4),(3;5). Tổng 5 cặp, P=5/12.

    ### 3.6. So sánh hai kết quả

    **Đề bài.** Lan chọn đồng đều một số trong {2;4;6}, Minh chọn đồng đều một số trong {1;4;5;7}, hai lựa chọn không ảnh hưởng nhau. Ai chọn số lớn hơn thì thắng, bằng nhau thì hòa. Tính xác suất từng kết quả thắng/hòa.

    **Lời giải.** 12 cặp đồng khả năng. Lan thắng khi số 2 gặp 1 (1 cặp), số 4 gặp 1 (1 cặp), số 6 gặp 1,4,5 (3 cặp): 5 cặp. Hòa chỉ (4;4): 1 cặp. Minh thắng 12−5−1=6 cặp. Vậy xác suất Lan thắng 5/12, hòa 1/12, Minh thắng 1/2. Tổng bằng 1.

    ### 3.7. Mô hình gene

    **Đề bài.** Xét mô hình di truyền với bố Aa,Bb, mẹ aa,Bb; con nhận một allele của mỗi cặp gene từ mỗi bên. Giả sử A trội cho màu vàng, a lặn cho màu xanh; B trội cho dạng tròn, b lặn cho dạng nhăn. Mỗi lựa chọn allele đồng đều và hai cặp gene phân li độc lập. Tính xác suất hạt vàng, tròn.

    **Lời giải.** Ghi allele từ bố trước, từ mẹ sau. Hai khả năng về màu là Aa, aa; bốn khả năng về dạng là BB, Bb, bB, bb. Bảng có 8 kết quả sơ cấp đồng khả năng:

    | Màu / Dạng | BB | Bb | bB | bb |
    |---|---|---|---|---|
    | Aa | **(Aa;BB)** | **(Aa;Bb)** | **(Aa;bB)** | (Aa;bb) |
    | aa | (aa;BB) | (aa;Bb) | (aa;bB) | (aa;bb) |

    Hạt vàng cần Aa, hạt tròn cần BB, Bb hoặc bB. Có 3 kết quả thuận lợi (in đậm), nên P=3/8.

    ### 3.8. Ba hành động (tham khảo SBT)

    **Đề bài.** Tung ba đồng xu cân đối phân biệt, kết quả từng xu không ảnh hưởng nhau. Tính xác suất có đúng hai mặt ngửa.

    **Lời giải.** Ω={SSS,SSN,SNS,SNN,NSS,NSN,NNS,NNN}, 8 chuỗi đồng khả năng. Thuận lợi SNN,NSN,NNS: 3 chuỗi, P=3/8.

=== "Lỗi thường gặp"

    ### 4.1. Chia cho số loại kết quả không đồng khả năng

    Tổng 2 và tổng 7 của hai xúc xắc không đồng khả năng. Cần đếm từng cặp số chấm trong 36 cặp, không chia cho 11 tổng.

    ### 4.2. Quên điều kiện công bằng

    Không thể chỉ từ một vòng quay có ba ô suy xác suất mỗi ô là 1/3 nếu các ô khác diện tích hoặc cơ chế quay lệch. Phải kiểm giả thiết đồng khả năng.

    ### 4.3. Nhầm “hoặc” với “và”, đếm trùng

    Trong “xu ngửa hoặc số chẵn”, ô ngửa và chẵn vẫn chỉ tính một lần. Với “đúng một”, loại trường hợp cả hai cùng xảy ra.

    ### 4.4. Dùng số lựa chọn không đúng khi không hoàn lại

    Rút hai thẻ từ 6 thẻ không hoàn lại thì có 6·5 cặp theo thứ tự, không phải 6². Nếu đếm theo cặp có thứ tự, cả tử và mẫu phải cùng cách đếm.

    ### 4.5. Nhầm tần số thực nghiệm với xác suất mô hình

    Xác suất 1/2 không bắt buộc một mẫu 20 lần có đúng 10 lần thành công. Tần số tương đối ở Chương VII là ước lượng từ quan sát. Kết quả xác suất luôn nằm trong [0;1]; nếu lớn hơn 1, kiểm lại mẫu số và đếm trùng.

*Nguồn kiến thức: SGK Toán 9 KNTT tập hai, Bài 26; dạng luyện tập tham khảo SBT. Ví dụ và sơ đồ tự biên soạn.*

<!-- SOURCE: SGK Toán 9 KNTT tập 2, trang in 60–66; SBT Toán 9 KNTT tập 2, trang in 44–48; đối chiếu ảnh PDF gốc. -->
