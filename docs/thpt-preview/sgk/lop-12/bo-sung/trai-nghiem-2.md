# Toán 12 · Hoạt động 2. Vẽ 3D bằng GeoGebra — ảo giác Penrose và mặt Möbius

<div class="thpt-r4-screen" data-thpt-r4><p class="thpt-r4-eyebrow">SGK KẾT NỐI TRI THỨC · TẬP HAI · HOẠT ĐỘNG THỰC HÀNH TRẢI NGHIỆM</p><p class="thpt-r4-lead">Em có thể dùng GeoGebra hoặc làm trên giấy, rồi kiểm lại từng kết quả.</p><nav class="thpt-r4-lesson-tabs g12-xp-nav"><a href="../">Tổng quan</a><a href="../trai-nghiem-1/">← Thực hành trước</a><span aria-disabled="true">Thực hành sau →</span><a href="../luyen-tap-trai-nghiem/">Core và Luyện tập</a><a href="../tu-kiem-tra-trai-nghiem/">Tự kiểm tra</a></nav></div>


<a id="1-vi-sao-can-hoc"></a>

<a id="2-tien-e"></a>

Một hình 3D được nhìn qua màn hình 2D nên góc nhìn có thể tạo ảo giác không tồn tại trong cấu hình không gian thật. GeoGebra 3D giúp ta xây mô hình tái lập và **phản biện bằng tọa độ**, từ tam giác Penrose (ảo giác do hình chiếu) đến mặt Möbius (dải bị vặn nửa vòng).

Điểm Oxyz, đoạn thẳng và mặt phẳng trong 3D, phép chiếu lên Oxy, đơn vị đo, tam giác/lăng trụ, lượng giác cơ bản nếu chọn phương án Möbius có tham số.

<a id="3-ban-chat-truoc-cong-thuc"></a>

## Ảnh chiếu và hình không gian
**Tam giác Penrose:** đường nét trên màn hình trông khép kín nhưng cấu hình thật có thể đứt rời về độ sâu. Phải kiểm tọa độ/giao nhau trong Oxyz, không chỉ screenshot. **Mặt Möbius:** một dải vật liệu nối hai đầu sau vặn nửa vòng; tham số hai biên bị đổi dấu sau một chu kỳ (`v ↔ −v`). Đây là trải nghiệm hình học không gian có mở rộng tôpô, **không phải định lí Core cần học thuộc**.

<a id="4-oc-hinh"></a>

## Đọc hình chiếu và dải Möbius
- PROJECTION: hai đoạn z=0 và z=2 tách nhau trong không gian; khi nhìn xuống Oxy thì trùng nét. Sự mất chiều sâu chính là nguồn ảo giác.
- MOBIUS: một dải 3D với mép ghép đảo chiều; một ảnh không chứng minh tính một mặt, cần đọc công thức ghép `M(0,v)=M(2π,−v)`.



<figure class="thpt-r4-plot g12-xp-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/Temp_FIG_G12_XP02_PROJECTION_R00.png" alt="hình chiếu giống nhau của hai đoạn tách nhau theo z." /><figcaption>Hình 1: hình chiếu giống nhau của hai đoạn tách nhau theo z.</figcaption></figure>

<figure class="thpt-r4-plot g12-xp-original-figure"><img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/Temp_FIG_G12_XP02_MOBIUS_R00.png" alt="mô hình tham số dải Möbius." /><figcaption>Hình 2: mô hình tham số dải Möbius.</figcaption></figure>

## 5. Thực hành có thể tái lập
1. Mở **GeoGebra 3D**. Với lăng trụ, nhập từng điểm tọa độ trong Input/CAS hoặc bằng công cụ Point; tạo hai tam giác bằng `Polygon`, nối các đỉnh tương ứng hoặc dùng lệnh tạo lăng trụ tương ứng phiên bản hiện có.
2. Với ảo giác Penrose, dựng các phần thanh thẳng riêng và điều chỉnh góc nhìn sao cho hình chiếu có vẻ liền; tiếp đó **xoay góc nhìn** và chỉ ra vị trí các thanh không nối thật. Không đánh tráo hiệu ứng chiếu thành một hình tam giác 3D thật.
3. Với Möbius, tham số tham khảo: `M(u,v)=((1+v cos(u/2)/2)cos(u),(1+v cos(u/2)/2)sin(u),v sin(u/2)/2)`, `0≤u≤2π`, `−1≤v≤1`; dùng `Surface(x(u,v),y(u,v),z(u,v),u,0,2π,v,−1,1)` theo cú pháp phiên bản. Xoay để xem dải và giải thích quy tắc ghép mép, thay vì tự gán đặc tính tôpô chỉ từ ảnh.
4. Nếu không dùng được GeoGebra: dùng hình minh họa phía trên + tính tọa độ, chứng minh hai hình chiếu có thể trùng nhưng hai đoạn 3D không giao; kiểm công thức ghép Möbius. **Đây là đường tự học độc lập** không phụ thuộc liên kết bên ngoài.
5. Lưu tọa độ, tham số, hai góc nhìn và giải thích điều kiện/giới hạn của mô hình. Không đoán số liệu từ một ảnh màn hình.



<a id="7-kien-thuc-theo-tung-muc-tieu-va-vi-du-giai-co-suy-luan"></a>

## Kiến thức và ví dụ

### 1. Phân biệt mô hình 3D và ảnh chiếu 2D gây ảo giác

Khi nhìn hình chiếu xuống Oxy, ta chỉ còn hai tọa độ x và y. Vì đã mất tọa độ z, hai đoạn ở độ sâu khác nhau có thể trùng nét trên hình chiếu dù không hề nối nhau. Đây là nguyên nhân của ảo giác Penrose: một góc nhìn làm hình trông như một khối liền, còn góc nhìn khác hoặc phép kiểm tọa độ cho thấy chỗ tách rời.

**Ví dụ.** Hai đoạn trong Oxyz A(0,0,0)→B(1,0,0), C(0,0,2)→D(1,0,2) có ảnh chiếu xuống Oxy trùng nhau. Chúng có giao nhau không?

**Lời giải.** Không; z=0 và z=2 nên hai đoạn rời nhau dù ảnh chiếu top-view trùng.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp02-1">Làm Core và Luyện tập cho nội dung này</a>

### 2. Dựng khối lăng trụ tam giác và kiểm bằng tọa độ

Để dựng lăng trụ tam giác đứng bằng tọa độ, hãy đặt ba đỉnh không thẳng hàng ở mặt phẳng z=0 rồi tạo ba đỉnh tương ứng ở z=h. Nối đúng các cặp đỉnh. Mô hình có hai đáy tam giác bằng nhau, ba mặt bên, sáu đỉnh và chín cạnh. Thể tích bằng diện tích đáy nhân với chiều cao h.

**Ví dụ.** Dựng A(0,0,0),B(2,0,0),C(0,2,0), A′(0,0,3),B′(2,0,3),C′(0,2,3). Tính thể tích.

**Lời giải.** Diện tích tam giác đáy =2, h=3 nên V=6 (đv³); 6 đỉnh, 9 cạnh, 5 mặt.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp02-2">Làm Core và Luyện tập cho nội dung này</a>

### 3. Chọn góc nhìn và kiểm chứng tính thật của hình dựng

Khi xoay góc nhìn trong GeoGebra, em đổi cách mô hình được chiếu lên màn hình, chứ không thay tọa độ của các điểm. Hãy ghi lại hai ảnh từ hai phía và so sánh phần trùng nét hoặc bị che. Dùng tọa độ để khẳng định giao nhau hay tách rời, không dựa vào một ảnh đơn lẻ.

**Ví dụ.** Hai điểm M(1,0,0),N(1,0,3) cùng hình chiếu Oxy. Sau khi xoay góc nhìn sang bên, điều gì đổi?

**Lời giải.** Khoảng cách hình chiếu thường thay đổi; tọa độ/độ dài MN=3 vẫn bất biến.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp02-3">Làm Core và Luyện tập cho nội dung này</a>

### 4. Khám phá mặt Möbius với tham số và ghép biên

Thử cắt một dải giấy, vặn một đầu nửa vòng rồi dán hai đầu. Đi một vòng theo chiều dài, bề ngang bị đảo: mép v đến vị trí −v. Trong mô hình tham số bên trên, điều đó được viết thành M(0,v)=M(2π,−v). Vết cắt ở u=0 và u=2π chỉ là nơi hai đầu của miền tham số được ghép, không phải hai mép rời của dải.

**Ví dụ.** Với tham số trên, chứng minh M(0,1)=M(2π,−1).

**Lời giải.** M(0,1)=(3/2,0,0); M(2π,−1)=(3/2,0,0).

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp02-4">Làm Core và Luyện tập cho nội dung này</a>

### 5. Thiết kế báo cáo mô hình 3D tái lập và nhận diện giới hạn

Một bạn khác phải dựng lại được mô hình từ báo cáo của em. Hãy ghi tọa độ hoặc tham số, cách dựng, hai góc nhìn có chú thích, rồi nói rõ em đã kiểm chứng được điều gì và điều gì hình ảnh chưa chứng minh được. Đối với ảo giác Penrose, ảnh thuận chỉ cho thấy nét có vẻ liền; tọa độ và góc nhìn đối chứng mới cho thấy các thanh tách nhau.

**Ví dụ.** Viết kế hoạch kiểm 3D Penrose: chọn góc nhìn thuận/đối, tọa độ rời nhau và giải thích kết luận.

**Lời giải.** Bản tái lập cần điểm/cạnh/mặt, 2 ảnh, góc nhìn, minh chứng không nối thật trong 3D.

<a class="g12-xp-return" href="../luyen-tap-trai-nghiem/#exp02-5">Làm Core và Luyện tập cho nội dung này</a>

<a id="6-tu-thu-truoc-core"></a>

## Vận dụng

Hãy tự giải hoặc thao tác trên giấy trước khi mở đáp án.

**Câu 1.** P(1,2,0),Q(1,2,3) có cùng ảnh chiếu xuống Oxy không?

<details class="question"><summary>Đối chiếu</summary>

có; ảnh chiếu đều (1,2), nhưng khoảng cách thực là 3.

</details>

**Câu 2.** Dải Möbius vặn nửa vòng, khi đi hết u=0 đến u=2π thì v ghép với v hay −v?

<details class="question"><summary>Đối chiếu</summary>

ghép với −v, giải thích sự đảo bề ngang.

</details>

<a id="8-bat-au-luyen-tap"></a>

## Luyện tập

- <a href="../luyen-tap-trai-nghiem/#exp02-core">Mở Core, Luyện tập, Vận dụng và Tự luận của Hoạt động 2</a>
- <a href="../tu-kiem-tra-trai-nghiem/">Tự kiểm tra sau khi học cả hai hoạt động</a>
