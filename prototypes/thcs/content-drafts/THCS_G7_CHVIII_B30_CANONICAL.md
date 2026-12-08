# Toán 7 · Bài 30. Làm quen với xác suất của biến cố

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 7 · CHƯƠNG VIII · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Đo khả năng xảy ra

    Một bản dự báo giả định cho biết khả năng mưa trong ba ngày tới lần lượt là 20%, 65%, 45%. Ngày thứ hai có khả năng mưa cao nhất, nhưng không có nghĩa chắc chắn mưa. Để so sánh khả năng xảy ra của các biến cố, ta dùng một số gọi là xác suất.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 110" width="330" role="img" aria-label="Trục xác suất từ 0 đến 1, đánh dấu 0, 1 phần 4, 1 phần 2, 3 phần 4, 1; không thể ở 0, chắc chắn ở 1"><path d="M29 53H301" stroke="currentColor" stroke-width="2"/><path d="M29 47V59" stroke="currentColor"/><text x="29" y="76" fill="currentColor" font-size="12" text-anchor="middle">0</text><path d="M97 47V59" stroke="currentColor"/><text x="97" y="76" fill="currentColor" font-size="12" text-anchor="middle">0,25</text><path d="M165 47V59" stroke="currentColor"/><text x="165" y="76" fill="currentColor" font-size="12" text-anchor="middle">0,5</text><path d="M233 47V59" stroke="currentColor"/><text x="233" y="76" fill="currentColor" font-size="12" text-anchor="middle">0,75</text><path d="M301 47V59" stroke="currentColor"/><text x="301" y="76" fill="currentColor" font-size="12" text-anchor="middle">1</text><text x="29" y="33" fill="currentColor" font-size="11" text-anchor="start">Không thể</text><text x="301" y="33" fill="currentColor" font-size="11" text-anchor="end">Chắc chắn</text><text x="165" y="100" fill="currentColor" font-size="11" text-anchor="middle">Khả năng xảy ra tăng dần →</text></svg>

    Số đo nằm từ 0 đến 1. Số càng gần 1 biểu thị khả năng xảy ra càng lớn; càng gần 0 thì khả năng càng nhỏ. Có thể viết dưới dạng phân số, số thập phân hay phần trăm: \(1/4=0,25=25\%\).

    ### 1.2. Hai đầu thang xác suất

    Khi lấy một thẻ từ hộp chỉ gồm các thẻ ghi 2, 4, 6, biến cố “thẻ ghi số chẵn” chắc chắn nên xác suất bằng 1; biến cố “thẻ ghi số lẻ” không thể nên xác suất bằng 0. Không cần giả sử các thẻ được chọn với khả năng như nhau để kết luận hai trường hợp này.

    ### 1.3. Những biến cố đồng khả năng

    Tung một đồng xu cân đối một lần, giả sử chỉ có hai mặt sấp và ngửa xuất hiện. Hai biến cố “ra sấp” và “ra ngửa” có khả năng xảy ra như nhau; mỗi lần chỉ xảy ra đúng một trong hai. Vì vậy mỗi biến cố có xác suất \(1/2=0,5\).

    Nếu rút một trong tám thẻ giống nhau về kích thước, khối lượng, được trộn đều và ghi tám số khác nhau, thì tám biến cố rút đúng từng số có khả năng như nhau và luôn xảy ra duy nhất một. Xác suất của mỗi biến cố là \(1/8\).

    Lưu ý: chỉ có hai tên kết quả chưa đủ suy ra xác suất mỗi kết quả bằng \(1/2\). Hộp có 8 bi xanh, 2 bi vàng giống nhau ngoài màu sắc thì hai biến cố lấy bi xanh và lấy bi vàng không đồng khả năng.

    ### 1.4. Gộp thành những nhóm có khả năng ngang nhau

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 215" width="330" role="img" aria-label="Vòng quay sáu ô bằng nhau ghi 1 đến 6; ba nhóm mỗi nhóm hai ô liên tiếp"><path d="M100 104 L100.000 27.000 A77 77 0 0 1 166.684 65.500 Z" fill="#80c8b4" fill-opacity=".7" stroke="currentColor"/><text x="126" y="62.96667900320919" fill="currentColor" font-size="14" text-anchor="middle">1</text><path d="M100 104 L166.684 65.500 A77 77 0 0 1 166.684 142.500 Z" fill="#80c8b4" fill-opacity=".7" stroke="currentColor"/><text x="152" y="108" fill="currentColor" font-size="14" text-anchor="middle">2</text><path d="M100 104 L166.684 142.500 A77 77 0 0 1 100.000 181.000 Z" fill="#e7ba75" fill-opacity=".7" stroke="currentColor"/><text x="126.00000000000001" y="153.0333209967908" fill="currentColor" font-size="14" text-anchor="middle">3</text><path d="M100 104 L100.000 181.000 A77 77 0 0 1 33.316 142.500 Z" fill="#e7ba75" fill-opacity=".7" stroke="currentColor"/><text x="74.00000000000001" y="153.03332099679082" fill="currentColor" font-size="14" text-anchor="middle">4</text><path d="M100 104 L33.316 142.500 A77 77 0 0 1 33.316 65.500 Z" fill="#a7b9e9" fill-opacity=".7" stroke="currentColor"/><text x="48" y="108.00000000000003" fill="currentColor" font-size="14" text-anchor="middle">5</text><path d="M100 104 L33.316 65.500 A77 77 0 0 1 100.000 27.000 Z" fill="#a7b9e9" fill-opacity=".7" stroke="currentColor"/><text x="74.00000000000003" y="62.96667900320918" fill="currentColor" font-size="14" text-anchor="middle">6</text><circle cx="100" cy="104" r="3" fill="currentColor"/><text x="207" y="34" fill="currentColor" font-size="12" text-anchor="start">Nhóm I: 1, 2</text><text x="207" y="66" fill="currentColor" font-size="12" text-anchor="start">Nhóm II: 3, 4</text><text x="207" y="98" fill="currentColor" font-size="12" text-anchor="start">Nhóm III: 5, 6</text><text x="165" y="203" fill="currentColor" font-size="11" text-anchor="middle">Sáu ô bằng nhau; mỗi nhóm gồm hai ô.</text></svg>

    Vòng quay minh họa có sáu ô bằng nhau. Giả sử mọi ô có khả năng được chọn như nhau và mỗi lượt mũi tên dừng đúng một ô (quay lại nếu dừng đúng ranh giới). Mỗi ô có xác suất \(1/6\).

    Nếu chia sáu ô thành ba nhóm I (1,2), II (3,4), III (5,6), mỗi nhóm gồm hai ô bằng nhau nên ba biến cố dừng ở từng nhóm đồng khả năng. Mỗi lượt luôn rơi vào đúng một nhóm. Xác suất dừng ở nhóm II là \(1/3\). Đây là cách lập luận bằng các biến cố đồng khả năng, không cần công thức tính xác suất tổng quát.

    **Vận dụng.** Một hộp có 12 thẻ giống nhau, 4 thẻ ghi A, 4 thẻ ghi B, 4 thẻ ghi C. Trộn đều và lấy ngẫu nhiên một thẻ, mỗi thẻ có khả năng được lấy như nhau. Tính xác suất rút thẻ ghi B.

    ??? question "Đối chiếu"

        Ba nhóm A, B, C cùng có bốn thẻ, nên ba biến cố rút từng chữ đồng khả năng. Mỗi lần chỉ xảy ra một trong ba. Xác suất rút B là \(1/3\).

=== "Kiến thức SGK"

    ### 2.1. Xác suất của biến cố

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Xác suất là số đo khả năng xảy ra của biến cố, nhận giá trị trong khoảng từ 0 đến 1 (kể cả 0 và 1).</div>

    Kí hiệu P(A) chỉ xác suất của biến cố A. Xác suất có thể viết dưới dạng phân số, số thập phân, phần trăm. Xác suất lớn hơn biểu thị khả năng xảy ra lớn hơn. Một biến cố có xác suất cao nhưng nhỏ hơn 1 không bảo đảm sẽ xảy ra trong một lần thử.

    ### 2.2. Xác suất của biến cố chắc chắn và không thể

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Tính chất:</strong> Biến cố chắc chắn có xác suất 1; biến cố không thể có xác suất 0.</div>

    ### 2.3. Xác suất của biến cố đồng khả năng

    Các biến cố đồng khả năng là các biến cố có khả năng xảy ra như nhau.

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc:</strong> Nếu có k biến cố đồng khả năng (k là số nguyên dương) và mỗi lần thực hiện luôn xảy ra đúng một trong k biến cố đó, xác suất của từng biến cố bằng \(\frac{1}{k}\).</div>

    Với k=2, mỗi biến cố có xác suất \(1/2\). Với một xúc xắc cân đối, sáu mặt đồng khả năng và mỗi lượt ra đúng một mặt, nên xác suất ra một mặt được chỉ định là \(1/6\).

    Có thể chia những kết quả đồng khả năng thành các nhóm bằng nhau, không chồng lặp, phủ hết các kết quả. Mỗi biến cố chọn một nhóm có xác suất bằng 1 chia số nhóm.

    Khi đề chưa cho điều kiện đồng khả năng hoặc chưa cho đủ thông tin về mô hình, không tự áp dụng quy tắc \(1/k\).

=== "Ví dụ"

    ### 3.1. Đổi dạng và so sánh

    **Đề bài.** Ba biến cố giả định có xác suất \(3/5,\ 0,55,\ 45\%\). Sắp theo khả năng xảy ra từ thấp đến cao.

    **Lời giải.** \(3/5=60\%\), \(0,55=55\%\). Thứ tự: 45%, 55%, 60%.

    ### 3.2. Xác suất 0 hoặc 1

    **Đề bài.** Hai xúc xắc thông thường được gieo. Tìm xác suất tổng ít nhất 2 và xác suất tích bằng 40.

    **Lời giải.** Tổng tối thiểu 2 nên biến cố thứ nhất chắc chắn, xác suất 1. Tích tối đa 36 nên biến cố thứ hai không thể, xác suất 0.

    ### 3.3. Chọn một kết quả cụ thể

    **Đề bài.** Một túi có bảy thẻ giống nhau được đánh số 10, 11, 12, 13, 14, 15, 16. Trộn đều, rút ngẫu nhiên một thẻ, mỗi thẻ đồng khả năng. Tìm xác suất rút số 14.

    **Lời giải.** Bảy biến cố rút từng số có khả năng như nhau; mỗi lượt xảy ra đúng một. Do đó xác suất rút số 14 là \(1/7\).

    ### 3.4. Hai nhóm đồng khả năng

    **Đề bài.** Một hộp có 6 bi trắng và 6 bi đen cùng kích thước, khối lượng. Trộn đều và lấy ngẫu nhiên một bi; mỗi viên đồng khả năng. Tìm xác suất lấy bi đen.

    **Lời giải.** Hai nhóm có số viên bằng nhau, nên biến cố lấy trắng và biến cố lấy đen đồng khả năng. Chỉ xảy ra một trong hai, xác suất lấy đen bằng \(1/2\).

    ### 3.5. Kiểm điều kiện của quy tắc

    **Đề bài.** Gieo xúc xắc cân đối. A: “Ra số chẵn”; B: “Ra số lớn hơn 3”. Có được lập luận A, B có xác suất \(1/2\) vì có hai biến cố đồng khả năng và chỉ một xảy ra không?

    **Lời giải.** Không. Hai biến cố có khả năng như nhau vì mỗi biến cố thỏa ba mặt, nhưng có thể cùng xảy ra (ra 4 hoặc 6), hoặc cùng không xảy ra (ra 1 hoặc 3). Vì thế lập luận “luôn xảy ra duy nhất một” sai. Có thể tính xác suất mỗi biến cố bằng \(1/2\) khi xét riêng hai nhóm chẵn/lẻ hoặc hai nhóm lớn hơn 3/không lớn hơn 3, mỗi nhóm gồm ba mặt.

=== "Lỗi thường gặp"

    ### 4.1. Coi xác suất cao là chắc chắn

    80% lớn hơn 50%, nhưng vẫn không phải 100%. Không kết luận biến cố sẽ xảy ra trong lần tới.

    ### 4.2. Chia đều chỉ vì có nhiều tên kết quả

    Có hai màu bi không có nghĩa hai biến cố đồng khả năng. Cần xét điều kiện chọn và số viên của mỗi nhóm.

    ### 4.3. Quên điều kiện đúng một biến cố

    Hai biến cố có thể cùng xảy ra hoặc cùng không xảy ra. Khi đó không được suy mỗi biến cố có xác suất \(1/2\) chỉ từ việc chúng đồng khả năng.

    ### 4.4. Xác suất ngoài khoảng

    \(5/4=1,25>1\) hoặc −0,2 đều không thể là xác suất. Kiểm lại phép tính và cách hiểu đơn vị phần trăm.

    ### 4.5. Nhầm kết quả quan sát với xác suất

    Tung đồng xu cân đối bốn lần có thể ra sấp cả bốn lần. Điều đó không biến xác suất ra sấp ở mô hình một lần tung thành 1. Xác suất không bắt buộc tỉ lệ quan sát trong một số ít lần thử bằng đúng giá trị lý thuyết.

*Nguồn kiến thức: SGK Toán 7 Kết nối tri thức với cuộc sống, tập hai, Bài 30. Ví dụ, số liệu và hình minh họa tự biên soạn.*

<!-- AUTHORING SOURCE: SGK tập hai trang in 51–55; luyện tập 56–58; văn bản B30 trên sachgiaokhoa247.com, trích PDF https://trithuckynang.edu.vn/wp-content/uploads/2025/09/Toan-7-Tap-2-Ket-noi.pdf ; không truy cập được PDF trực tiếp/screenshot. -->
