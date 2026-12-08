# Toán 6 · Bài 43. Xác suất thực nghiệm

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG IX · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Từ nhiều lần thử đến một tỉ số

    Một bạn tung đồng xu 20 lần, ghi các mặt xuất hiện. Dữ liệu giả định:

    | Lần tung | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | Mặt | N | S | S | N | S | N | N | S | N | S |

    | Lần tung | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
    | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
    | Mặt | N | N | S | N | S | N | N | S | N | S |

    N là ngửa, S là sấp. Có 11 lần ngửa và 9 lần sấp. Tỉ số số lần ngửa so với tổng số lần tung là \(\dfrac{11}{20}=0{,}55\). Đây là xác suất thực nghiệm của sự kiện xuất hiện mặt ngửa trong 20 lần thử ấy.

    ### 1.2. Cùng một thí nghiệm, kết quả có thể khác

    Một bạn khác tung 20 lần, được 8 lần ngửa. Xác suất thực nghiệm của bạn ấy là \(\dfrac8{20}=0{,}4\). Hai tỉ số khác nhau không có nghĩa một bạn chắc chắn tính sai. Chúng mô tả những lượt thử đã thực hiện, không bảo đảm kết quả lượt tiếp theo.

    **Thực hành.** Tung đồng xu 10 lần, ghi đủ từng kết quả. Đếm số lần sấp và tính tỉ số số lần sấp trên 10. Lặp lại thêm 10 lần; tính tỉ số trên toàn bộ 20 lần, không chỉ lấy kết quả 10 lần sau.

=== "Kiến thức SGK"

    ### 2.1. Xác suất thực nghiệm của sự kiện

    <div class="thpt-r4-key-formula" role="note"><strong>Công thức:</strong> Trong \(N\) lần thực hiện thí nghiệm (\(N>0\)), nếu sự kiện xảy ra \(k\) lần thì xác suất thực nghiệm của sự kiện là \(\dfrac{k}{N}\). Tử số là số lần sự kiện xảy ra, mẫu số là tổng số lần thực hiện.</div>

    Nếu thực hiện N lần, N là số nguyên dương, sự kiện xảy ra k lần thì xác suất thực nghiệm là \(\dfrac{k}{N}\), với \(0\le k\le N\). Tỉ số nằm từ 0 đến 1; có thể viết dưới dạng phân số, số thập phân hoặc phần trăm. N bằng 0 thì chưa thể tính.

    ### 2.2. Đọc và sử dụng kết quả

    Đếm đúng sự kiện đang hỏi, lấy đúng tổng lượt tương ứng. Nếu gộp hai đợt cùng cách ghi, cộng số lần xảy ra và cộng tổng số lượt rồi chia. Không lấy trung bình hai tỉ số khi số lượt khác nhau. Tỉ số thực nghiệm không khẳng định chắc chắn lượt sau sẽ ra gì.

=== "Ví dụ"

    ### 3.1. Tính từ bảng tần số

    **Đề bài.** Gieo xúc xắc 30 lần, số lần ra 1, 2, 3, 4, 5, 6 lần lượt là 4, 6, 5, 3, 7, 5. Tính xác suất thực nghiệm của sự kiện số chấm lớn hơn 4.

    **Lời giải.** Ra 5 hoặc 6 có \(7+5=12\) lần. Tổng \(4+6+5+3+7+5=30\). Xác suất thực nghiệm \(\dfrac{12}{30}=\dfrac25=0{,}4\).

    ### 3.2. Tìm số lần xảy ra

    **Đề bài.** Quay vòng 50 lần; xác suất thực nghiệm kim dừng ở ô xanh bằng \(0{,}28\). Có bao nhiêu lần vào ô xanh?

    **Lời giải.** Số lần bằng \(50\cdot0{,}28=14\). Kiểm \(\dfrac{14}{50}=0{,}28\).

    ### 3.3. Gộp hai đợt thử

    **Đề bài.** Đợt 1 tung 10 lần có 4 lần ngửa; đợt 2 tung 30 lần có 18 lần ngửa. Tính xác suất thực nghiệm ngửa trong cả hai đợt.

    **Lời giải.** Có \(4+18=22\) lần ngửa trên \(10+30=40\) lần, nên \(\dfrac{22}{40}=\dfrac{11}{20}=0{,}55\).

=== "Lỗi thường gặp"

    ### 4.1. Chia cho số loại kết quả

    Trong 20 lượt có 11 lần ngửa thì mẫu là 20, không phải 2 vì đồng xu có hai mặt.

    ### 4.2. Dùng sai sự kiện

    Hỏi "không ra đỏ" phải cộng mọi màu khác đỏ hoặc lấy tổng lượt trừ số lượt đỏ.

    ### 4.3. Coi tỉ số là dự báo chắc chắn

    0 lần xuất hiện trong một đợt không chứng minh sự kiện không thể xảy ra. Tỉ số bằng 1 trong một đợt cũng không chứng minh lượt sau chắc chắn xảy ra.

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập hai, Bài 43.*

<!-- AUTHORING SOURCE: SGK PDF https://drive.google.com/file/d/1HPCcNG-6hittNt-YJqYAt-0CMR9K2ZE3/view ; SBT PDF https://drive.google.com/file/d/13rHA06d3Lr5a7Gawc7Ex5gT5h-JBjfy2/view ; trang in SGK 94–96, SBT 85–86; đối chiếu ảnh PDF gốc 06/12/2026; dữ liệu giả định, lời giảng, hình, ví dụ tự biên soạn. -->
