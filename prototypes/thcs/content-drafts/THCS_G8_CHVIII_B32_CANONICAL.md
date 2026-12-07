# Toán 8 · Bài 32. Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 8 · CHƯƠNG VIII · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Xác suất thực nghiệm trong thực tế

    Không phải tình huống nào cũng có các kết quả đồng khả năng để đếm. Chẳng hạn em muốn biết khả năng xe buýt đến đúng giờ. Không thể coi “đúng giờ” và “trễ” có xác suất bằng nhau chỉ vì có hai khả năng. Em có thể ghi số lượt đến đúng giờ trong một thời gian theo dõi.

    Giả sử trong 50 lượt xe có 38 lượt đúng giờ. Xác suất thực nghiệm của biến cố E: “xe đến đúng giờ” là \(38/50=0,76=76\%\). Mẫu số 50 là tổng số lượt quan sát; tử số 38 là số lượt xảy ra E. Đây là số liệu giả định để học cách tính, không phải thống kê của tuyến xe thật.

    Cũng có thể lấy số lần từ bảng thống kê. Một cửa hàng theo dõi số đơn giao chậm trong 40 ngày (dữ liệu giả định):

    | Số đơn giao chậm trong ngày | 0 | 1 | 2 | 3 |
    |---|---:|---:|---:|---:|
    | Số ngày | 18 | 12 | 7 | 3 |

    Biến cố “có ít nhất 2 đơn giao chậm trong một ngày” xảy ra 7+3=10 ngày. Xác suất thực nghiệm là \(10/40=1/4\). Mỗi lần quan sát là một ngày, không phải một đơn hàng.

    ### 1.2. Từ thực nghiệm đến ước lượng xác suất

    Tung một đồng xu cân đối, xác suất theo mô hình của mặt ngửa là 1/2. Giả sử các đợt ghi nhận cộng dồn như sau:

    | Số lần tung | 20 | 100 | 500 |
    |---|---:|---:|---:|
    | Số lần ngửa | 13 | 55 | 254 |
    | Xác suất thực nghiệm | 65% | 55% | 50,8% |

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 230" width="360" role="img" aria-label="Số liệu giả định: 20 lần, 65%; 100 lần, 55%; 500 lần, 50,8%; đường tham chiếu 50%"><title>Ví dụ minh họa xác suất thực nghiệm của mặt ngửa</title><path d="M48 18V175H336" fill="none" stroke="currentColor"/><path d="M48 175H336" stroke="currentColor" opacity=".16"/><text x="41" y="179" font-size="11" fill="currentColor" text-anchor="end">0%</text><path d="M48 137.5H336" stroke="currentColor" opacity=".16"/><text x="41" y="141.5" font-size="11" fill="currentColor" text-anchor="end">25%</text><path d="M48 100H336" stroke="currentColor" opacity=".16"/><text x="41" y="104" font-size="11" fill="currentColor" text-anchor="end">50%</text><path d="M48 62.5H336" stroke="currentColor" opacity=".16"/><text x="41" y="66.5" font-size="11" fill="currentColor" text-anchor="end">75%</text><path d="M48 25H336" stroke="currentColor" opacity=".16"/><text x="41" y="29" font-size="11" fill="currentColor" text-anchor="end">100%</text><rect x="74" y="77.5" width="42" height="97.5" fill="#367aa8"/><text x="95" y="69.5" fill="currentColor" text-anchor="middle" font-size="12">65%</text><text x="95" y="193" fill="currentColor" text-anchor="middle" font-size="12">20</text><rect x="164" y="92.49999999999999" width="42" height="82.50000000000001" fill="#367aa8"/><text x="185" y="84.49999999999999" fill="currentColor" text-anchor="middle" font-size="12">55,00000000000001%</text><text x="185" y="193" fill="currentColor" text-anchor="middle" font-size="12">100</text><rect x="254" y="98.80000000000001" width="42" height="76.19999999999999" fill="#367aa8"/><text x="275" y="90.80000000000001" fill="currentColor" text-anchor="middle" font-size="12">50,8%</text><text x="275" y="193" fill="currentColor" text-anchor="middle" font-size="12">500</text><path d="M48 100H336" stroke="#d97706" stroke-dasharray="5 4" stroke-width="2"/><text x="190" y="217" fill="currentColor" text-anchor="middle" font-size="12">Số lần tung (dữ liệu giả định)</text></svg>

    Tỉ số quan sát có thể khác 1/2. Khi thực nghiệm nhiều lần trong điều kiện ổn định, tỉ số thường cho ước lượng tốt hơn về xác suất. Hình chỉ minh họa một bộ số liệu giả định, không chứng minh tỉ số luôn tiến gần 1/2 ở mỗi lần tăng số lượt. Không thể kết luận đồng xu mất cân đối chỉ vì vài lượt cho tỉ số khác 1/2.

    ### 1.3. Dự báo số lần xảy ra

    Một xưởng kiểm tra ngẫu nhiên 200 sản phẩm trong điều kiện sản xuất ổn định, phát hiện 6 sản phẩm lỗi. Tỉ số thực nghiệm là 6/200=3%. Nếu lô tiếp theo gồm 350 sản phẩm với điều kiện tương tự, dự báo số sản phẩm lỗi khoảng \(350\cdot0,03=10,5\), tức khoảng 11 sản phẩm. Đây là dự báo gần đúng, không phải số lỗi chắc chắn.

    Nếu mẫu chỉ lấy từ một dây chuyền gặp trục trặc, không nên dùng tỉ số đó để dự báo cho mọi dây chuyền. Chất lượng ước lượng còn phụ thuộc cách quan sát và mức độ tương đồng của điều kiện.

    **Vận dụng.** Trong 120 lượt thử một thiết bị, có 9 lượt phải khởi động lại. Tính xác suất thực nghiệm của việc phải khởi động lại và dự đoán số lượt phải khởi động lại trong 200 lượt tương tự.

    ??? question "Đối chiếu"

        Xác suất thực nghiệm \(9/120=0,075=7,5\%\). Ước lượng xác suất khoảng 7,5%. Dự đoán khoảng \(200\cdot0,075=15\) lượt.

=== "Kiến thức SGK"

    ### 2.1. Xác suất thực nghiệm của một biến cố

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> Nếu thực hiện n lượt thử hoặc quan sát (\(n>0\)), trong đó E xảy ra k lượt, thì xác suất thực nghiệm của E bằng \(\frac{k}{n}\), với \(0\le k\le n\).</div>

    Mỗi lượt được đếm một lần. Có thể cộng số lượt thuộc nhiều nhóm phù hợp, nhưng không đếm lặp. Nếu gộp hai đợt quan sát cùng điều kiện, cộng số lần E xảy ra và cộng tổng số lần quan sát rồi lập tỉ số, không lấy trung bình đơn giản hai tỉ số khi số lượt khác nhau.

    ### 2.2. Ước lượng xác suất

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> Từ n lượt quan sát có k lượt E xảy ra, có thể ước lượng \(P(E)\approx\frac{k}{n}\).</div>

    Xác suất thực nghiệm là tỉ số chính xác của dữ liệu đã ghi (có thể làm tròn khi viết thập phân); xác suất được ước lượng là giá trị gần đúng. Nhiều lượt quan sát trong điều kiện phù hợp thường giúp ước lượng đáng tin cậy hơn. Không mặc định mọi kết quả của một hiện tượng thực tế đều đồng khả năng.

    ### 2.3. Ứng dụng dự báo số lượng

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> Nếu ước lượng xác suất E là p thì trong N lượt tương tự, dự đoán khoảng \(N\cdot p\) lượt E xảy ra.</div>

    Với số lượng đếm được, làm tròn hợp lí và nêu “khoảng”. Không suy rằng dự báo là kết quả chắc chắn. Kiểm tra điều kiện quan sát và đơn vị khi dùng dữ liệu cũ để dự báo.

=== "Ví dụ"

    ### 3.1. Đọc bảng số liệu

    **Đề bài.** Một tổ ghi số lần máy dừng trong 50 ngày (giả định):

    | Số lần dừng | 0 | 1 | 2 | 3 |
    |---|---:|---:|---:|---:|
    | Số ngày | 28 | 12 | 6 | 4 |

    Tính xác suất thực nghiệm của biến cố “máy dừng ít nhất một lần trong ngày”.

    **Lời giải.** Có 12+6+4=22 ngày phù hợp. Xác suất thực nghiệm \(22/50=0,44=44\%\). Không cộng 1·12+2·6+3·4 vì đơn vị quan sát là ngày.

    ### 3.2. Gộp hai đợt thử

    **Đề bài.** Một vòng quay được thử trong cùng điều kiện: đợt 1 quay 30 lần, 12 lần chỉ ô đỏ; đợt 2 quay 70 lần, 35 lần chỉ ô đỏ. Tính xác suất thực nghiệm chung của ô đỏ.

    **Lời giải.** Tổng số lượt 30+70=100, số lượt đỏ 12+35=47. Tỉ số \(47/100=47\%\). Không lấy trung bình 40% và 50% vì hai đợt khác số lượt.

    ### 3.3. Ước lượng từ kiểm tra ngẫu nhiên

    **Đề bài.** Kiểm tra ngẫu nhiên 400 bóng đèn từ một dây chuyền, có 14 bóng không đạt chuẩn. Ước lượng xác suất một bóng không đạt chuẩn.

    **Lời giải.** Xác suất thực nghiệm \(14/400=0,035\). Ước lượng xác suất một bóng không đạt chuẩn khoảng 3,5% trong điều kiện sản xuất tương tự.

    ### 3.4. Dự báo từ tỉ số

    **Đề bài.** Theo dõi 80 lượt tưới cây bằng hệ thống tự động, có 6 lượt cần bổ sung nước. Nếu thực hiện 150 lượt trong điều kiện tương tự, dự đoán số lượt cần bổ sung nước.

    **Lời giải.** Tỉ số 6/80=0,075. Dự báo \(150\cdot0,075=11,25\), tức khoảng 11 lượt, không phải chắc chắn 11.

    ### 3.5. So sánh với xác suất theo mô hình

    **Đề bài.** Một vòng quay công bằng có năm ô bằng nhau, hai ô xanh. Quay 50 lần, 23 lần dừng ở ô xanh. Tính xác suất theo mô hình và xác suất thực nghiệm; có mâu thuẫn không?

    **Lời giải.** Xác suất theo mô hình \(2/5=0,4\); xác suất thực nghiệm \(23/50=0,46\). Không mâu thuẫn: trong số lượt hữu hạn, tỉ số có thể khác xác suất theo mô hình.

=== "Lỗi thường gặp"

    ### 4.1. Sai đơn vị quan sát

    Nếu ghi số ngày có mưa trong 30 ngày, mẫu số là 30 ngày chứ không phải tổng số giờ mưa. Xác định một lượt là gì trước khi đếm.

    ### 4.2. Nhầm xác suất thực nghiệm với xác suất theo mô hình

    Tỉ số 7/10 của 10 lần tung xu không buộc xác suất mô hình của xu cân đối đổi thành 0,7. Dữ liệu chỉ cung cấp một ước lượng.

    ### 4.3. Trung bình sai khi gộp các đợt

    Đợt 10 lượt có 8 lượt thành công và đợt 90 lượt có 36 lượt thành công. Chung là 44/100=44%, không phải trung bình 80% và 40% bằng 60%.

    ### 4.4. Dự đoán như số đếm chính xác

    Kết quả 8,4 sản phẩm nghĩa là khoảng 8 sản phẩm, không phải một số đếm thực tế. Dự báo có thể sai lệch; cần điều kiện tương tự và mẫu phù hợp.

*Nguồn kiến thức: SGK Toán 8 Kết nối tri thức với cuộc sống, tập hai, Bài 32. Ví dụ, hình và dữ liệu minh họa tự biên soạn.*

<!-- AUTHORING SOURCE: https://media.metaisach.com/2025/09/toan-8-tap-2-ket-noi-tri-thuc-voi-cuoc-song-76cf7013.pdf#page=60; văn bản SGK trang in 59–72; screenshot lỗi; SBT gốc chưa đọc. -->
