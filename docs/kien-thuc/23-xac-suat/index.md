# Chuyên đề 23 – Xác suất { #chuyen-e-23-xac-suat }

Xác suất mô tả khả năng xảy ra khi kết quả phép thử chưa biết trước. Cần phân biệt dữ liệu thực nghiệm với mô hình đồng khả năng. Học đúng chặng lớp; nội dung mở rộng không tự động tính vào Core Readiness.

## 1. Phép thử, kết quả và biến cố

### 1.1. Kết quả có thể

<span id="31-phep-thu-ngau-nhien"></span>
<span id="32-khong-gian-mau"></span>

Phép thử ngẫu nhiên có thể gồm một hoặc nhiều thao tác thực hiện liên tiếp hay đồng thời. Ta liệt kê được các kết quả có thể xảy ra nhưng **không biết chắc kết quả nào sẽ xuất hiện trước khi thực hiện**.

Ví dụ:
- tung đồng xu;
- gieo xúc xắc;
- rút một thẻ từ hộp.

Ở lớp 6, trước hết xác định rõ thao tác và điều cần ghi nhận. Một túi có 3 bi đỏ, 2 bi xanh và 1 bi vàng: lấy một bi và chỉ ghi màu thì có ba kết quả có thể (đỏ, xanh, vàng), không phải sáu. Quay vòng có các ô ghi A, B, A, C, nếu chỉ ghi chữ thì có ba kết quả A, B, C; không suy rằng ba chữ đồng khả năng.

Cần phân biệt kết quả có thể với kết quả đã quan sát. Khi rút một thẻ và chỉ ghi chữ cái, các thẻ cùng chữ có thể cho cùng một kết quả ghi nhận; nếu ghi vị trí hoặc cả màu và chữ, phải phân biệt các thẻ theo thông tin đó. Gieo xúc xắc 5 lần được 1, 4, 1, 5, 3 không có nghĩa là 2 và 6 không thể xuất hiện.

Ở chặng lớp sau, gọi tập hợp tất cả các kết quả có thể xảy ra là không gian mẫu, ký hiệu `Ω`.

Ví dụ gieo một xúc xắc:

`Ω = {1, 2, 3, 4, 5, 6}`

Do đó:

`n(Ω) = 6`

![Không gian mẫu xúc xắc](../../assets/probability/23/23-khong-gian-mau-xuc-xac.svg)

> **ĐỊNH NGHĨA — Không gian mẫu**
>
> Tập hợp đầy đủ các kết quả có thể, không đếm trùng.

<div data-thcs-cd-application="PRO23MICRO_010">Vận dụng chưa tải.</div>

### 1.2. Biến cố

<span id="33-bien-co"></span>

Ở lớp 6, sự kiện là điều được mô tả mà ta kiểm tra xem có xảy ra hay không dựa vào kết quả thu được. Ví dụ gieo xúc xắc được 4: sự kiện “ra số chẵn” xảy ra, sự kiện “ra số lớn hơn 4” không xảy ra. Một kết quả có thể làm nhiều sự kiện cùng xảy ra. Kết quả thuận lợi cho biến cố là kết quả làm biến cố đó xảy ra. Ví dụ chọn số nguyên từ 1 đến 12: biến cố “chia hết cho 2 hoặc 3” có các kết quả 2, 3, 4, 6, 8, 9, 10, 12 (8 kết quả); 6 và 12 chỉ đếm một lần. Biến cố “chia hết cho cả 2 và 3” chỉ có 6 và 12.

**Ví dụ – Liệt kê và kiểm tra sự kiện.** Với các thẻ ghi 1, 2, 3, 4, 5, 6, sự kiện “số nguyên tố” xảy ra khi rút được 2, 3 hoặc 5. Nếu rút được 5 thì cả sự kiện “số nguyên tố” và “số lẻ” xảy ra. Với hai lần tung đồng xu, ghi theo thứ tự (S là sấp, N là ngửa), có SS, SN, NS, NN; sự kiện “đúng một mặt ngửa” xảy ra ở SN hoặc NS.

**Ví dụ – Tính điểm theo luật chơi.** Mỗi người chọn một số trên xúc xắc, gieo 5 lần; đúng số đã chọn được 10 điểm, khác số bị trừ 5 điểm. Bạn A chọn 2, thu được 2, 4, 2, 1, 2; điểm là 3×10−2×5=20. Bạn B chọn 5, thu được 5, 5, 2, 6, 3; điểm là 2×10−3×5=5. Theo luật ai nhiều điểm hơn thắng, sự kiện A thắng xảy ra. Trước khi thực hiện, không thể khẳng định A chắc chắn thắng.

Ở chặng lớp sau, diễn đạt bằng tập hợp: biến cố là một tập con của không gian mẫu.

Ví dụ:
- `A`: “ra số chẵn”
- `A = {2, 4, 6}`

Có:
- biến cố chắc chắn: luôn xảy ra;
- biến cố không thể: không thể xảy ra;
- biến cố ngẫu nhiên: có thể xảy ra hoặc không.

**Phân loại ở lớp 7.** Chưa cần tính xác suất để phân loại. Gieo hai xúc xắc thông thường, tổng nằm từ 2 đến 12, tích không vượt 36, hiệu tuyệt đối không vượt 5. Vì vậy “tổng lớn hơn 1” chắc chắn, “tích lớn hơn 36” không thể; “tổng bằng 7” ngẫu nhiên vì (1;6) thỏa còn (1;1) không thỏa. Một biến cố rất dễ xảy ra vẫn là ngẫu nhiên nếu có kết quả làm nó không xảy ra.

**Thiết kế tình huống.** Hộp I chỉ có bi xanh; lấy một viên từ mỗi hộp I và II không rỗng, mọi viên đều có thể được lấy. Để biến cố “có ít nhất một bi đỏ” chắc chắn, hộp II chỉ chứa bi đỏ; để không thể, hộp II không có bi đỏ; để ngẫu nhiên, hộp II có cả bi đỏ và bi không đỏ. Kiểm bằng một kết quả thỏa và một kết quả không thỏa.

<div data-thcs-cd-application="PRO23MICRO_004">Vận dụng chưa tải.</div>

<div data-thcs-cd-application="PRO23MICRO_005">Vận dụng chưa tải.</div>

## 2. Xác suất thực nghiệm

### 2.1. Số lần quan sát

<span id="34a-xac-suat-thuc-nghiem"></span>

Thực hiện cùng một phép thử `n` lần. Nếu biến cố `A` xảy ra `m` lần thì **xác suất thực nghiệm** của `A` trong loạt thử đó là:

`P_thực nghiệm(A) = m/n`

Ví dụ, gieo một đồng xu `50` lần và quan sát được `27` lần ngửa thì:

`P_thực nghiệm(Ngửa) = 27/50 = 0,54`

Cần phân biệt:

- `m/n` được tính từ **kết quả quan sát thực tế**;
- `n(A)/n(Ω)` là xác suất theo **mô hình có các kết quả đồng khả năng**.

Khi một thí nghiệm ổn định được lặp lại nhiều lần, tần số tương đối của biến cố thường có xu hướng ổn định quanh xác suất của biến cố trong mô hình. Tuy nhiên, với một số lần thử hữu hạn, hai giá trị **không bắt buộc bằng nhau**.

![Đồ thị tần số tương đối của mặt Ngửa dao động và dần ổn định quanh xác suất 0,5 khi số lần tung đồng xu tăng](../../assets/probability/23/23-xac-suat-thuc-nghiem-on-dinh.svg)

> Hình trên nhấn mạnh một điểm quan trọng: xác suất thực nghiệm **không cần tiến về 0,5 theo một chiều**. Nó có thể lúc cao hơn, lúc thấp hơn; điều đáng chú ý là khi số lần thử lớn, mức dao động thường nhỏ hơn và giá trị có xu hướng ổn định quanh xác suất của mô hình.

**Phân biệt ba khái niệm**

| Khái niệm | Ý nghĩa | Ví dụ gieo một xúc xắc |
| --- | --- | --- |
| Không gian mẫu \(\Omega\) | Tập hợp tất cả kết quả có thể của phép thử. | \(\Omega=\{1,2,3,4,5,6\}\), \(n(\Omega)=6\). |
| Biến cố \(A\) | Tập con của \(\Omega\) gồm các kết quả thỏa điều kiện cần xét. | Ra số chẵn: \(A=\{2,4,6\}\), \(n(A)=3\). |
| Xác suất cổ điển | \(P(A)=\frac{n(A)}{n(\Omega)}\), khi không gian mẫu hữu hạn và các kết quả đồng khả năng. | \(P(A)=3/6=1/2\). |

**Kiểm tra trước khi kết luận**

- Không gian mẫu đã đủ kết quả chưa?
- Có đếm trùng kết quả nào không?
- Các kết quả có thật sự đồng khả năng không?
- Kết quả có nằm trong khoảng \(0\le P\le1\) không?

Không gian mẫu sai dẫn đến xác suất sai. Hãy liệt kê có hệ thống trước khi tính.

> **CÔNG THỨC — Thực nghiệm**
>
> Trong n>0 lần thử, sự kiện xảy ra m lần thì xác suất thực nghiệm m/n, với \(0\le m\le n\). Kết quả nằm từ 0 đến 1 (0% đến 100%); nếu chưa thử lần nào thì chưa tính được. Gộp hai đợt cùng cách ghi bằng cách cộng số lần xảy ra và số lần thử, không lấy trung bình hai tỉ số khi số lượt khác nhau.

**Ví dụ – Từ bảng kết quả.** Gieo xúc xắc 40 lần, số lần xuất hiện từng mặt là:

| Số chấm | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Số lần | 5 | 6 | 7 | 8 | 9 | 5 |

Tổng 40. Sự kiện “số chấm chẵn” xảy ra \(6+8+5=19\) lần nên xác suất thực nghiệm là \(19/40=47{,}5\%\). Sự kiện “không ra 5” xảy ra \(40-9=31\) lần nên xác suất thực nghiệm là \(31/40=77{,}5\%\).

**Ví dụ – Thực hiện và ghi kết quả.** Lấy một bi từ túi, ghi màu rồi trả lại trước lượt sau. Thực hiện 20 lần; chẳng hạn ghi được 8 xanh, 7 đỏ, 5 vàng. Lập bảng, kiểm tổng và tính các tỉ số tương ứng 8/20, 7/20, 5/20. Nếu đợt khác 30 lần có 12 đỏ, tỉ số đỏ chung hai đợt là \((7+12)/(20+30)=19/50=0{,}38\). Dữ liệu minh họa này là giả định, không phải kết quả thí nghiệm đã tiến hành.

Nếu trong một loạt thử không có lần nào xảy ra sự kiện thì xác suất thực nghiệm bằng 0 trong loạt đó; không suy sự kiện là không thể. Tương tự, tỉ số thực nghiệm bằng 1 không chứng minh chắc chắn lượt sau sẽ xảy ra.

<div data-thcs-cd-application="PRO23MICRO_015">Vận dụng chưa tải.</div>

### 2.2. Đối chiếu mô hình

Đồng xu cân đối có xác suất ngửa 1/2 nhưng trong một loạt 20 lần có thể ra ngửa 7 lần. Tỉ lệ 7/20 không bắt buộc bằng 1/2. Khi lặp độc lập trong điều kiện ổn định, tần số tương đối có xu hướng ổn định quanh xác suất. Nếu 100 lần thử có 32 lần xảy ra A, ước lượng P(A)≈0,32; với 250 lượt tương tự dự báo khoảng 80 lượt A xảy ra, không phải kết quả chắc chắn.

**Đọc đúng đơn vị quan sát.** Trong 50 ngày, số ngày máy dừng 0, 1, 2, 3 lần lần lượt là 28, 12, 6, 4. Xác suất thực nghiệm ngày có ít nhất một lần dừng là (12+6+4)/50 = 44%, không lấy tổng số lần dừng chia cho số ngày. Nếu khảo sát 40 học sinh nhóm A có 10 em chọn đọc sách và 60 học sinh nhóm B có 30 em chọn đọc sách, tỉ lệ chung là 40/100 = 40%; riêng nhóm B là 30/60 = 50%. Phải chọn mẫu số theo đúng tổng thể mà câu hỏi nêu. Chỉ dự báo cho những lượt hoặc nhóm có điều kiện tương tự.

<div data-thcs-cd-application="PRO23MICRO_013">Vận dụng chưa tải.</div>

## 3. Xác suất đồng khả năng

### 3.1. Công thức và điều kiện

**Làm quen xác suất ở lớp 7.** Xác suất là số từ 0 đến 1, có thể viết dạng phân số, thập phân hoặc phần trăm. Càng gần 1, khả năng xảy ra càng lớn; càng gần 0, càng nhỏ. Ví dụ ba dự báo giả định có xác suất mưa lần lượt 3/5, 0,45 và 55%; đổi thành 60%, 45%, 55% để so sánh. Xác suất 60% không có nghĩa chắc chắn sẽ mưa.

Nếu có k biến cố đồng khả năng và mỗi lần thử luôn xảy ra đúng một trong k biến cố đó, xác suất mỗi biến cố là 1/k. Với đồng xu cân đối, hai biến cố ngửa và sấp thỏa điều kiện, mỗi biến cố có xác suất 1/2. Với vòng quay 8 ô bằng nhau ghi 1–8, giả sử mỗi ô đồng khả năng, số 6 có xác suất 1/8. Nếu các ô 1–2 được 100 điểm, 3–4 được 200, 5–6 được 300, 7–8 được 400, bốn nhóm điểm có cùng hai ô và luôn xảy ra đúng một nhóm; mỗi mức điểm có xác suất 1/4.

Không dùng 1/k chỉ vì có k tên biến cố. Hai biến cố “ra số chẵn” và “ra số lớn hơn 3” khi gieo một xúc xắc cân đối có khả năng như nhau, nhưng có thể cùng xảy ra (4) hoặc cùng không xảy ra (1). Lập luận rằng chúng là hai biến cố duy nhất loại trừ nhau là sai. Nếu có 3 bi đỏ, 7 bi xanh cùng kích thước và mỗi viên đồng khả năng, xanh có khả năng xuất hiện nhiều hơn đỏ, dù chỉ có hai màu.

Cách viết không gian mẫu và công thức tổng quát dưới đây nối tiếp sang lớp 8–9; ở lớp 7 ưu tiên lập luận 0, 1 và các nhóm đồng khả năng trong tình huống đơn giản.

<span id="34-xac-suat-co-ien"></span>

Khi không gian mẫu hữu hạn và các kết quả trong không gian mẫu **đồng khả năng**:

`P(A) = n(A) / n(Ω)`

Trong đó:
- `n(A)` là số kết quả thuận lợi;
- `n(Ω)` là tổng số kết quả có thể.

Luôn có:

`0 ≤ P(A) ≤ 1`

> **CÔNG THỨC — Xác suất cổ điển**
>
> P(A)=n(A)/n(Ω) chỉ khi không gian mẫu hữu hạn, không rỗng và các kết quả đồng khả năng.

Vòng quay sáu ô bằng nhau ghi 1,1,2,3,3,3: đếm từng ô, không đếm ba nhãn. Xác suất ra 3 là 3/6.

Ví dụ chọn đều một số tự nhiên có hai chữ số: có 90 kết quả đồng khả năng (10 đến 99). Các số chính phương là 16, 25, 36, 49, 64, 81 nên xác suất là 6/90 = 1/15.

<div data-thcs-cd-application="PRO23MICRO_008">Vận dụng chưa tải.</div>

### 3.2. Kiểm kết quả

> **TÍNH CHẤT — Giới hạn**
>
> 0 ≤ P(A) ≤ 1; biến cố chắc chắn có xác suất 1, không thể có xác suất 0. Nếu các ô không bằng nhau, không mặc nhiên chia số ô thuận lợi cho tổng ô.

**Tìm ngược số lượng.** Hộp có 14 thẻ, thêm 6 thẻ đỏ. Sau khi trộn đều, mỗi thẻ đồng khả năng và xác suất lấy đỏ là 3/5. Sau khi thêm có 20 thẻ, trong đó 20 × 3/5 = 12 thẻ đỏ; ban đầu có 6 thẻ đỏ. Luôn kiểm tra số lượng nguyên, không âm và không vượt tổng. Chẳng hạn 18 thẻ đồng khả năng không thể cho xác suất lấy đỏ bằng 5/8 vì 18 × 5/8 = 11,25 không nguyên.

<div data-thcs-cd-application="PRO23MICRO_016">Vận dụng chưa tải.</div>

## 4. Liệt kê và mô hình nhiều bước

Tự luận theo SGK lớp 9: [tính xác suất cùng màu và khác màu khi rút không hoàn lại](../../hoc-theo-lop/lop-9/chuong-viii/tu-luan/?pilotItem=THCS-G9-CHVIII-B26-W02#thcs-g9-chviii-b26-w02); [lập không gian mẫu khi phối hợp vòng quay và hai đồng xu](../../hoc-theo-lop/lop-9/chuong-viii/tu-luan/?pilotItem=THCS-G9-CHVIII-B26-W04#thcs-g9-chviii-b26-w04).

### 4.1. Bảng hoặc sơ đồ cây

<span id="36-thi-nghiem-nhieu-buoc"></span>

Với nhiều bước liên tiếp, có thể dùng:
- bảng liệt kê;
- sơ đồ cây.

Ví dụ tung đồng xu hai lần:

`Ω = {NN, NS, SN, SS}`

Nếu hai lần tung độc lập và đồng xu cân đối thì mỗi kết quả có xác suất `1/4`.

![Sơ đồ cây đồng xu hai lần](../../assets/probability/23/23-so-do-cay.svg)

Hai lần tung độc lập đồng xu cân đối: NN, NS, SN, SS đồng khả năng. Đúng một lần ngửa có xác suất 2/4. Với k thẻ phân biệt (k ≥ 2) rút hai lần không hoàn lại, có k(k−1) cặp có thứ tự hợp lệ; nếu chỉ ghi tập hai thẻ, cặp đổi chỗ là cùng kết quả. Nếu chọn đều ở từng lượt, các cặp có thứ tự hợp lệ đồng khả năng; đếm theo thẻ, không theo màu.

**Ví dụ.** Chọn ngẫu nhiên một trong hai thẻ A, B và một trong ba thẻ 1, 2, 3, độc lập và đều trong từng nhóm. Không gian mẫu gồm (A;1), (A;2), (A;3), (B;1), (B;2), (B;3), tức 6 kết quả đồng khả năng. Có 2 kết quả mang số 2 nên xác suất chọn được số 2 là 2/6 = 1/3.

**Ví dụ.** Xếp ngẫu nhiên và đồng đều ba quyển sách A, B, C trên một hàng. Có 6 thứ tự ABC, ACB, BAC, BCA, CAB, CBA. Hai quyển A và B đứng cạnh nhau trong 4 thứ tự ABC, BAC, CAB, CBA, nên xác suất là 4/6 = 2/3.

Khi tính xác suất bằng cách đếm, thực hiện bốn bước: mô tả không gian mẫu, xác nhận các kết quả đồng khả năng, xác định các kết quả thuận lợi rồi lấy tỉ số giữa số kết quả thuận lợi và tổng số kết quả.

<div data-thcs-cd-application="PRO23MICRO_024">Vận dụng chưa tải.</div>

### 4.2. Hai xúc xắc

Hai xúc xắc phân biệt, cân đối, gieo độc lập có 36 cặp có thứ tự. Tổng 2 chỉ có (1;1), tổng 7 có sáu cặp: (1;6),(2;5),(3;4),(4;3),(5;2),(6;1). Xác suất 1/36 và 1/6, không phải 1/11.

**So sánh hai người chơi.** A chọn đều một thẻ trong {1,3,5}, B chọn đều một thẻ trong {2,3,4}, độc lập. Trong 9 cặp đồng khả năng, A thắng (số lớn hơn) ở (3;2),(5;2),(5;3),(5;4), B thắng ở (1;2),(1;3),(1;4),(3;4), hòa ở (3;3). Xác suất lần lượt 4/9, 4/9, 1/9. Không bỏ kết quả hòa khi so sánh khả năng thắng.

**Ghép chữ số.** Từ ba thẻ 1,2,3, rút hai thẻ không hoàn lại và ghép theo thứ tự thành số có hai chữ số. Sáu số đồng khả năng là 12,13,21,23,31,32; hai số chẵn 12,32 nên xác suất là 1/3. Nếu có thẻ 0 thì phải xét điều kiện hàng chục khác 0 và quy tắc lấy thẻ trước khi kết luận đồng khả năng.

**Biến cố hoặc.** Gieo hai xúc xắc như trên, biến cố “ít nhất một con ra 6” có 6+6−1=11 cặp thuận lợi, vì (6;6) được đếm hai lần. Xác suất 11/36. Biến cố “đúng một con ra 6” có 10 cặp, xác suất 5/18.

<div data-thcs-cd-application="PRO23MICRO_022">Vận dụng chưa tải.</div>

## 5. Mở rộng và chọn chiến lược

### 5.1. Biến cố đối

<span id="35-bien-co-oi"></span>

Nếu `A` là một biến cố thì biến cố đối của `A` là biến cố “A không xảy ra”.

Khi đó:

`P(không A) = 1 - P(A)`

Công thức này đặc biệt hữu ích với các bài “ít nhất một”.

Ví dụ:

`P(ít nhất một lần ngửa) = 1 - P(không có lần nào ngửa)`

Ít nhất một lần ngửa trong hai lần tung độc lập đồng xu cân đối =1−1/4=3/4, khác đúng một lần ngửa.

### 5.2. Không hoàn lại

<span id="37-quy-tac-nhan-tren-so-o-cay"></span>

Xác suất của một nhánh nhiều bước được tính bằng tích các xác suất tương ứng trên đường đi.

- Nếu các bước **độc lập**, dùng trực tiếp xác suất của từng bước.
- Nếu bước sau **phụ thuộc** vào kết quả trước, xác suất ở bước sau phải là xác suất ứng với điều kiện đã xảy ra.

> Ví dụ khi rút vật **không hoàn lại**, thành phần còn lại trong hộp đã thay đổi. Vì vậy không được tự động dùng lại xác suất ban đầu ở bước sau; phải cập nhật số trường hợp còn lại trên từng nhánh.

Ví dụ, khi tung một đồng xu cân đối hai lần độc lập:

`P(NN) = 1/2 × 1/2 = 1/4`

Hộp 3 đỏ,2 xanh; hai lần rút không hoàn lại: P(cả hai đỏ)=(3/5)(2/4)=3/10. Nếu hoàn lại và trộn đều, xác suất (3/5)²=9/25.

<div data-thcs-cd-application="PRO23MICRO_025">Vận dụng chưa tải.</div>

### 5.3. Chọn cách giải

<span id="38-bang-chon-chien-luoc"></span>

| Dạng câu hỏi | Hướng xử lý |
|---|---|
| Một phép thử đơn giản | Liệt kê không gian mẫu |
| Các kết quả đồng khả năng | Dùng `P(A)=n(A)/n(Ω)` |
| Có số liệu từ nhiều lần thử thực tế | Dùng `P_thực nghiệm(A)=m/n` |
| Hai hoặc nhiều bước | Dùng bảng hoặc sơ đồ cây |
| “Ít nhất một” | Cân nhắc dùng biến cố đối |
| “Đúng một” | Liệt kê các trường hợp phù hợp |
| “Cả hai” | Xét nhánh thỏa đồng thời hai điều kiện |


Ở lớp 9, hãy nắm chắc cách liệt kê không gian mẫu và đếm kết quả thuận lợi trong các phép thử liên tiếp hoặc đồng thời, kể cả rút thẻ không hoàn lại. Quy tắc nhân theo điều kiện ở phần này là kiến thức mở rộng; không cần dùng quy tắc đó khi có thể đếm các kết quả đồng khả năng.

**Ôn lại:**

<span id="1-ban-o-kien-thuc"></span>
<span id="minh-hoa-truc-quan"></span>
<span id="1-khong-gian-mau-va-bien-co"></span>
<span id="2-xac-suat-cua-mot-bien-co-on-gian"></span>
<span id="3-so-o-cay-cho-thi-nghiem-nhieu-buoc"></span>
<span id="cac-khai-niem-can-nho"></span>
<span id="tinh-chat-co-ban-cua-xac-suat"></span>
<span id="khi-nao-nen-dung-so-o-cay"></span>
<span id="meo-lam-bai-xac-suat"></span>
<span id="quy-trinh-giai-bai-xac-suat"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-cot-loi"></span>
<span id="hieu-sau-mo-rong-vi-sao-khong-the-chia-eu-cho-11-tong-cua-hai-xuc-xac"></span>
<span id="4-kien-thuc-lien-quan"></span>
<span id="7-loi-sai-thuong-gap"></span>
<span id="8-luyen-tap"></span>
<span id="9-tu-kiem-tra"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>

[CĐ02 – Số và phép tính](../02-so-va-phep-tinh/index.md) · [CĐ21 – Thống kê](../21-thong-ke/index.md) · [CĐ24 – Mô hình hóa](../24-bai-toan-thuc-te/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

![Infographic sơ đồ cây, biến cố đối và lỗi sai](../../assets/infographics/23/23-03-so-do-cay-bien-co-doi-loi-sai.svg)

### Dạng 1. Lập không gian mẫu { #dang-1-lap-khong-gian-mau }

Liệt kê đầy đủ, không bỏ sót và không trùng.

### Dạng 2. Tính xác suất một biến cố đơn giản { #dang-2-tinh-xac-suat-mot-bien-co-on-gian }

Dùng:

`P(A) = n(A)/n(Ω)`

khi các kết quả đồng khả năng.

### Dạng 2A. Xác suất thực nghiệm { #dang-2a-xac-suat-thuc-nghiem }

Từ số lần biến cố xảy ra trong `n` lần thử, tính `m/n` và diễn giải kết quả theo đúng loạt thí nghiệm đã thực hiện.

### Dạng 3. Biến cố chắc chắn và không thể { #dang-3-bien-co-chac-chan-va-khong-the }

Nhận biết qua điều kiện của phép thử; ở lớp 7 cần phân loại cả biến cố ngẫu nhiên, nêu được kết quả thỏa và không thỏa, so sánh khả năng và tính 1/k khi k biến cố đồng khả năng, đúng một xảy ra.

### Dạng 4. Tung đồng xu / gieo xúc xắc nhiều lần { #dang-4-tung-ong-xu-gieo-xuc-xac-nhieu-lan }

Dùng bảng hoặc sơ đồ cây để liệt kê kết quả.

### Dạng 5. Bài “ít nhất một” { #dang-5-bai-it-nhat-mot }

Thường nhanh hơn nếu dùng:

`1 - P(không xảy ra lần nào)`

### Dạng 6. Bài “đúng một” { #dang-6-bai-ung-mot }

Liệt kê các trường hợp thỏa đúng một điều kiện.

### Dạng 7. Bài toán thực tế { #dang-7-bai-toan-thuc-te }

Mô hình hóa tình huống thành phép thử, không gian mẫu và biến cố.

---

## 6. Dạng bài thi vào lớp 10 { #6-dang-bai-thi-vao-lop-10 }

Trong Roadmap ôn thi vào lớp 10, xác suất được xếp ở mức ưu tiên cao vừa phải và nên luyện cùng các bài đếm trường hợp, sơ đồ cây và tình huống thực tế.

Các kỹ năng cần chắc:
1. Lập đúng không gian mẫu.
2. Đếm đúng số kết quả thuận lợi.
3. Phân biệt xác suất thực nghiệm với xác suất theo mô hình đồng khả năng.
4. Dùng xác suất cổ điển đúng điều kiện.
5. Dùng sơ đồ cây cho nhiều bước và cập nhật đúng khi bước sau phụ thuộc bước trước.
6. Xử lý các câu “ít nhất một”, “đúng một”.
7. Viết kết luận phù hợp ngữ cảnh.

Mức ưu tiên ôn thi: **⭐⭐⭐⭐**.

---

Tham chiếu vị trí bài luyện: đối chiếu mapping CT23 hiện hữu trong hooks/entrance10_links_r20.py; kiểm nội dung, dạng thiếu đại diện và đích mở ở bước coverage. Mức ưu tiên Roadmap không phải tần suất đề thi.
