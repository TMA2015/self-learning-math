# Toán 12 · Thực hành trải nghiệm

<nav class="thpt-r4-lesson-tabs" aria-label="Điều hướng chương"><a href="../">Tổng quan chương</a><a href="../luyen-tap-trai-nghiem/">Luyện tập</a><a href="../tu-kiem-tra-trai-nghiem/">Tự kiểm tra</a></nav>

=== "Khám phá kiến thức"

    ## 1. Khám phá kiến thức {.thpt-g10-section-heading}

    ### 1.1. Khảo sát và vẽ đồ thị bằng GeoGebra {#m1-a1}

    <p>Phần mềm vẽ một đường cong rất nhanh, nhưng cửa sổ quan sát có thể che mất một nhánh hoặc điểm không thuộc miền xác định. Chỉ nhìn đường vẽ có thể dẫn tới kết luận sai về đơn điệu, cực trị và tiệm cận.</p>

    <p>Ta dùng đạo hàm để dự đoán dấu, giới hạn để xác định tiệm cận, sau đó dùng GeoGebra hoặc bảng giá trị để kiểm hình. Nếu hai cách không khớp, xem lại miền, tỷ lệ trục và các điểm gần chỗ gián đoạn.</p>

    ### 1.2. Dựng tổng ba vectơ trong không gian {#m1-a2}

    <p>Ba bước dịch chuyển trong không gian có thể đi theo các hướng khác nhau. Nối đuôi các vectơ sẽ cho đường đi từ điểm ban đầu đến điểm cuối; nối thẳng hai điểm đó biểu diễn vectơ tổng.</p>

    <p>Cộng các thành phần theo ba trục cho cùng kết quả. Nếu đổi thứ tự dịch chuyển, các điểm trung gian có thể đổi nhưng tổng không đổi. Dựng hình hộp khi ba vectơ cùng gốc là một cách quan sát quy tắc, không thay thế phép kiểm tọa độ.</p>

    ### 1.3. Đo độ dài gang tay và so sánh hai nhóm {#m1-a3}

    <p>Khi đo gang tay bằng thước, cách xòe tay, đặt mốc và làm tròn có thể ảnh hưởng số đo. Để so sánh hai mẫu, dùng chung đơn vị, quy trình đo và hệ khoảng ghép nhóm.</p>

    <p>Từ bảng ghép nhóm chỉ biết tần số theo khoảng. Số liệu gốc và số liệu đại diện bởi trung điểm có thể cho giá trị trung bình khác nhau. Khoảng biến thiên và các số đo độ phân tán giúp tránh kết luận từ riêng trung bình. Giữ ẩn danh nếu có mẫu thực.</p>

    ### 1.4. Hoạt động 1. CAS GeoGebra và xấp xỉ tích phân bằng hình thang {#m1-EXP01}

    <p>Khi một tích phân không có nguyên hàm sơ cấp hoặc dữ liệu chỉ có tại vài thời điểm, ta vẫn cần lượng tích lũy và <strong>sai số đáng tin cậy</strong>. GeoGebra là công cụ tính/toạ độ hỗ trợ suy luận; không thay thế việc hiểu miền xác định, kiểm tra đạo hàm hay chứng nhận sai số. Phương pháp hình thang nối dữ liệu quan sát với mô hình toán.</p>

    <p>Đạo hàm, nguyên hàm, định lí Newton–Leibniz, đồ thị diện tích, biểu thức tổng, dữ liệu bảng, đơn vị. Nên ôn lại quan hệ <code>F′=f</code>, quy tắc cận và đơn vị tích phân trước bài thực hành.</p>

    #### 1.4.1. Từ kết quả CAS đến phép kiểm {#m1-EXP01-sub-1}

    <p><strong>Nguyên hàm:</strong> CAS dự đoán một F; kiểm tra <code>F′=f</code> giúp biết đúng, +C khôi phục mọi nguyên hàm trên miền thích hợp. <strong>Tích phân:</strong> tổng ảnh hưởng (có dấu) trên đoạn; phần mềm cho số, cần hiểu cận và điều kiện. <strong>Hình thang:</strong> thay mỗi cung bằng đoạn thẳng giữa hai nút và cộng diện tích có dấu; nếu đường cong cong nhiều, sai số phụ thuộc độ cong f′′, không phụ thuộc số chữ số hiển thị.</p>

    #### 1.4.2. Đọc đồ thị và cận sai số {#m1-EXP01-sub-2}

    <figure class="thpt-r4-plot g12-xp-original-figure" style="width:100%;max-width:48rem;box-sizing:border-box;overflow-x:auto">
    <img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/six-chapters/12-exp-29df4d4f205492.png" alt="cách đọc kết quả CAS." style="display:block;width:100%;height:auto;margin:auto;min-width:500px;max-width:none;max-height:none">
    <figcaption>
    Hình 1: cách đọc kết quả CAS.
    </figcaption>
    </figure>

    <p>Quy trình CAS: đọc từ đầu vào → kết quả CAS → kiểm bằng đạo hàm → họ nguyên hàm; kết quả phần mềm là bước giữa, không phải bằng chứng cuối.</p>

    <figure class="thpt-r4-plot g12-xp-original-figure" style="width:100%;max-width:48rem;box-sizing:border-box;overflow-x:auto">
    <img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/six-chapters/12-exp-7b14df5e8c8302.png" alt="diện tích hình thang có dấu." style="display:block;width:100%;height:auto;margin:auto;min-width:500px;max-width:none;max-height:none">
    <figcaption>
    Hình 2: diện tích hình thang có dấu.
    </figcaption>
    </figure>

    <p>Hình thang: đường cong x² và bốn hình thang trên [0,2]; đường gạch cho thấy cạnh trên tuyến tính; so giá trị T₄ và tích phân chính xác.</p>

    <figure class="thpt-r4-plot g12-xp-original-figure" style="width:100%;max-width:48rem;box-sizing:border-box;overflow-x:auto">
    <img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/six-chapters/12-exp-e6100b0e74177e.png" alt="cận sai số." style="display:block;width:100%;height:auto;margin:auto;min-width:500px;max-width:none;max-height:none">
    <figcaption>
    Hình 3: cận sai số.
    </figcaption>
    </figure>

    <p>Cận sai số: trục dọc logarit mô tả cận trên đã chứng minh, không phải sai số thật; đường n=13 là lựa chọn nhỏ nhất để bảo đảm dưới 0,001 cho đúng ví dụ f=x².</p>

    #### 1.4.3. Quy trình công cụ / đường thay thế không cần cài đặt {#m1-EXP01-sub-3}

    <ol type="1">
    <li>Trong GeoGebra, mở <strong>CAS</strong>. Thử lệnh nguyên hàm biểu tượng theo ví dụ SGK <code>IntegralSymbolic(f)</code>; nếu phiên bản/locale khác, tìm cú pháp tương ứng trong trợ giúp phiên bản đang dùng. Giữ lại biểu thức gốc và kiểm lại bằng đạo hàm.</li>
    <li>Để tính tích phân có cận, dùng <code>Integral(f,a,b)</code> trong CAS, nhập chính xác <code>a,b</code>; kiểm bằng nguyên hàm Newton–Leibniz khi áp dụng được. Nếu không có phần mềm, thực hiện tay hoàn toàn tương đương.</li>
    <li>Khi cần xấp xỉ một hàm liên tục, lập bảng <code>x_i=a+i(b−a)/n</code>, <code>f(x_i)</code> và dùng hình thang. Khi muốn <strong>bảo đảm</strong> sai số, phải có cận hợp lệ <code>|f′′|≤M</code> trên toàn đoạn.</li>
    <li>Báo cáo: ghi miền, đơn vị, số bước n, phép kiểm, kết quả gần đúng và <strong>không tuyên bố sai số bảo đảm</strong> nếu thiếu điều kiện.</li>
    </ol>

    ### 1.5. Hoạt động 2. Vẽ 3D bằng GeoGebra — ảo giác Penrose và mặt Möbius {#m1-EXP02}

    <p>Một hình 3D được nhìn qua màn hình 2D nên góc nhìn có thể tạo ảo giác không tồn tại trong cấu hình không gian thật. GeoGebra 3D giúp ta xây mô hình tái lập và <strong>phản biện bằng tọa độ</strong>, từ tam giác Penrose (ảo giác do hình chiếu) đến mặt Möbius (dải bị vặn nửa vòng).</p>

    <p>Điểm Oxyz, đoạn thẳng và mặt phẳng trong 3D, phép chiếu lên Oxy, đơn vị đo, tam giác/lăng trụ, lượng giác cơ bản nếu chọn phương án Möbius có tham số.</p>

    #### 1.5.1. Ảnh chiếu và hình không gian {#m1-EXP02-sub-1}

    <p><strong>Tam giác Penrose:</strong> Ảo giác thị giác do phép chiếu từ không gian 3D xuống mặt phẳng 2D: đường nét trên màn hình trông khép kín nhưng cấu hình thật có thể đứt rời về độ sâu. Phải kiểm tọa độ/giao nhau trong Oxyz, không chỉ screenshot. <strong>Mặt Möbius:</strong> một dải vật liệu nối hai đầu sau vặn nửa vòng; tham số hai biên bị đổi dấu sau một chu kỳ (<code>v ↔︎ −v</code>). Đây là trải nghiệm hình học không gian có mở rộng tôpô, <strong>không phải định lí Core cần học thuộc</strong>.</p>

    #### 1.5.2. Đọc hình chiếu và dải Möbius {#m1-EXP02-sub-2}

    <figure class="thpt-r4-plot g12-xp-original-figure" style="width:100%;max-width:48rem;box-sizing:border-box;overflow-x:auto">
    <img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/six-chapters/12-exp-5fdc3ce5cdb1af.png" alt="hình chiếu giống nhau của hai đoạn tách nhau theo z." style="display:block;width:100%;height:auto;margin:auto;min-width:500px;max-width:none;max-height:none">
    <figcaption>
    Hình 1: hình chiếu giống nhau của hai đoạn tách nhau theo z.
    </figcaption>
    </figure>

    <p>Hình chiếu: hai đoạn z=0 và z=2 tách nhau trong không gian; khi nhìn xuống Oxy thì trùng nét. Sự mất chiều sâu chính là nguồn ảo giác.</p>

    <figure class="thpt-r4-plot g12-xp-original-figure" style="width:100%;max-width:48rem;box-sizing:border-box;overflow-x:auto">
    <img loading="lazy" decoding="async" src="../../../../../assets/images/thpt/six-chapters/12-exp-3159e29cf1ffe0.png" alt="mô hình tham số dải Möbius." style="display:block;width:100%;height:auto;margin:auto;min-width:500px;max-width:none;max-height:none">
    <figcaption>
    Hình 2: mô hình tham số dải Möbius.
    </figcaption>
    </figure>

    <p>Dải Möbius: một dải 3D với mép ghép đảo chiều; một ảnh không chứng minh tính một mặt, cần đọc công thức ghép M(0,v)=M(2π,−v).</p>

    #### 1.5.3. Thực hành có thể tái lập {#m1-EXP02-sub-3}

    <ol type="1">
    <li>Mở <strong>GeoGebra 3D</strong>. Với lăng trụ, nhập từng điểm tọa độ trong Input/CAS hoặc bằng công cụ Point; tạo hai tam giác bằng <code>Polygon</code>, nối các đỉnh tương ứng hoặc dùng lệnh tạo lăng trụ tương ứng phiên bản hiện có.</li>
    <li>Với ảo giác Penrose, dựng các phần thanh thẳng riêng và điều chỉnh góc nhìn sao cho hình chiếu có vẻ liền; tiếp đó <strong>xoay góc nhìn</strong> và chỉ ra vị trí các thanh không nối thật. Không đánh tráo hiệu ứng chiếu thành một hình tam giác 3D thật.</li>
    <li>Với Möbius, tham số tham khảo: <code>M(u,v)=((1+v cos(u/2)/2)cos(u),(1+v cos(u/2)/2)sin(u),v sin(u/2)/2)</code>, <code>0≤u≤2π</code>, <code>−1≤v≤1</code>; dùng <code>Surface(x(u,v),y(u,v),z(u,v),u,0,2π,v,−1,1)</code> theo cú pháp phiên bản. Xoay để xem dải và giải thích quy tắc ghép mép, thay vì tự gán đặc tính tôpô chỉ từ ảnh.</li>
    <li>Nếu không dùng được GeoGebra: dùng hình minh họa phía trên + tính tọa độ, chứng minh hai hình chiếu có thể trùng nhưng hai đoạn 3D không giao; kiểm công thức ghép Möbius. <strong>Đây là đường tự học độc lập</strong> không phụ thuộc liên kết bên ngoài.</li>
    <li>Lưu tọa độ, tham số, hai góc nhìn và giải thích điều kiện/giới hạn của mô hình. Không đoán số liệu từ một ảnh màn hình.</li>
    </ol>

=== "Kiến thức SGK"

    ## 2. Kiến thức SGK {.thpt-g10-section-heading}

    ### 2.1. Khảo sát và vẽ đồ thị bằng GeoGebra {#m2-a1}

    <div class="thpt-r4-knowledge-conclusion thpt-r4-rule-card" data-markdown="1">
    <p><strong>Phương pháp — Kiểm dấu và giới hạn</strong></p>
    <p>Xác định tập xác định trước khi tìm <span>\(f'(x)\)</span>. Điểm đạo hàm bằng 0 là ứng viên cực trị, không phải kết luận. Kiểm dấu hai phía; dùng giới hạn để nhận dạng tiệm cận.</p>
    </div>

    ### 2.2. Dựng tổng ba vectơ trong không gian {#m2-a2}

    <div class="thpt-r4-knowledge-conclusion thpt-r4-rule-card" data-markdown="1">
    <p><strong>Quy tắc — Cộng tọa độ theo từng trục</strong></p>
    <p>Nếu <span>\(\vec u=(u_1;u_2;u_3)\)</span>, <span>\(\vec v=(v_1;v_2;v_3)\)</span>, <span>\(\vec w=(w_1;w_2;w_3)\)</span>, thì tọa độ của <span>\(\vec u+\vec v+\vec w\)</span> là tổng ba thành phần theo từng trục. Với ba cạnh chung gốc của hình hộp, đường chéo từ gốc ấy biểu diễn tổng.</p>
    </div>

    ### 2.3. Đo độ dài gang tay và so sánh hai nhóm {#m2-a3}

    <div class="thpt-r4-knowledge-conclusion thpt-r4-rule-card" data-markdown="1">
    <p><strong>Phương pháp — Đọc bảng tần số cùng khoảng</strong></p>
    <p>Từ cùng một hệ khoảng, tính trung bình gần đúng bằng trung điểm nhân tần số rồi chia tổng số lượt. So sánh thêm khoảng biến thiên bằng số đo gốc khi có. Giữ riêng kết luận về mẫu đã đo và nhận xét về một nhóm rộng hơn.</p>
    </div>

    ### 2.4. Hoạt động 1. CAS GeoGebra và xấp xỉ tích phân bằng hình thang {#m2-EXP01}

    #### 2.4.1. Nguyên hàm qua CAS và chứng nhận đạo hàm {#m2-EXP01-sub-1}

    <p>CAS có thể tìm nhanh một nguyên hàm, nhưng kết quả đáng tin vì em kiểm lại bằng đạo hàm, không phải vì phần mềm hiện ra. Nếu đạo hàm của F bằng f trên một khoảng thì F+C cũng có đạo hàm bằng f, với mọi hằng số C. Hãy xác định khoảng đang xét trước; phần mềm thường chỉ trả một đại diện của họ nguyên hàm. Em cũng có thể tính tay và kiểm bằng cùng cách.</p>

    #### 2.4.2. Tích phân xác định: miền, giới hạn và đối chiếu số {#m2-EXP01-sub-2}

    <p>Khi chuyển từ tìm nguyên hàm sang tính tích phân xác định, ta cần một đoạn [a,b] và một kết quả có dấu. Nếu f liên tục trên đoạn, lấy giá trị nguyên hàm ở đầu phải trừ giá trị ở đầu trái. Nếu biểu thức có điểm không xác định bên trong đoạn, không dùng công thức Newton–Leibniz như với tích phân thông thường. Kết quả CAS có thể dùng để đối chiếu, nhưng lời giải vẫn cần cho thấy cách thế cận.</p>

    #### 2.4.3. Phương pháp hình thang từ tổng diện tích {#m2-EXP01-sub-3}

    <p>Chia đoạn thành n khoảng đều với độ rộng h=(b−a)/n. Trên mỗi khoảng, thay đường cong bằng đoạn thẳng nối hai đầu mút rồi tính diện tích hình thang có dấu. Cộng lại, mỗi giá trị ở giữa xuất hiện hai lần với hệ số 1/2 nên được lấy đủ một lần; hai giá trị đầu mút chỉ lấy một nửa. Nếu một phần đồ thị nằm dưới trục hoành, phần đó đóng góp âm vào xấp xỉ tích phân.</p>

    #### 2.4.4. Bảo đảm sai số hình thang bằng đạo hàm bậc hai {#m2-EXP01-sub-4}

    <p>Màn hình hiện nhiều chữ số không cho biết sai số thật. Nếu f có đạo hàm bậc hai liên tục và |f″|≤M trên cả đoạn, sai số của hình thang hợp thành không vượt quá M(b−a)³/(12n²). Em có thể chọn n bằng cách buộc cận trên này nhỏ hơn ngưỡng cho phép. Nếu chưa có cận M đáng tin cậy, không thể dùng công thức để bảo đảm sai số.</p>

    #### 2.4.5. Ứng dụng bảng dữ liệu và đơn vị tích lũy {#m2-EXP01-sub-5}

    <p>Khi chỉ có số đo tại một số thời điểm, áp dụng hình thang cho từng cặp mốc rồi cộng lại. Với v tính bằng m/s và thời gian tính bằng giây, kết quả tích lũy có đơn vị mét; với diện tích lát cắt tính bằng <span>\(\mathrm{cm}^2\)</span> và bề dày bằng cm, kết quả là <span>\(\mathrm{cm}^3\)</span>. Nếu các mốc không cách đều, dùng độ rộng riêng của từng khoảng. Bảng dữ liệu đơn thuần chưa đủ để bảo đảm cận sai số bằng đạo hàm bậc hai.</p>

    ### 2.5. Hoạt động 2. Vẽ 3D bằng GeoGebra — ảo giác Penrose và mặt Möbius {#m2-EXP02}

    #### 2.5.1. Phân biệt mô hình 3D và ảnh chiếu 2D gây ảo giác {#m2-EXP02-sub-1}

    <p>Khi nhìn hình chiếu xuống Oxy, ta chỉ còn hai tọa độ x và y. Vì đã mất tọa độ z, hai đoạn ở độ sâu khác nhau có thể trùng nét trên hình chiếu dù không hề nối nhau. Đây là nguyên nhân của ảo giác Penrose: một góc nhìn làm hình trông như một khối liền, còn góc nhìn khác hoặc phép kiểm tọa độ cho thấy chỗ tách rời.</p>

    #### 2.5.2. Dựng khối lăng trụ tam giác và kiểm bằng tọa độ {#m2-EXP02-sub-2}

    <p>Để dựng lăng trụ tam giác đứng bằng tọa độ, hãy đặt ba đỉnh không thẳng hàng ở mặt phẳng z=0 rồi tạo ba đỉnh tương ứng ở z=h. Nối đúng các cặp đỉnh. Mô hình có hai đáy tam giác bằng nhau, ba mặt bên, sáu đỉnh và chín cạnh. Thể tích bằng diện tích đáy nhân với chiều cao h.</p>

    #### 2.5.3. Chọn góc nhìn và kiểm chứng tính thật của hình dựng {#m2-EXP02-sub-3}

    <p>Khi xoay góc nhìn trong GeoGebra, em đổi cách mô hình được chiếu lên màn hình, chứ không thay tọa độ của các điểm. Hãy ghi lại hai ảnh từ hai phía và so sánh phần trùng nét hoặc bị che. Dùng tọa độ để khẳng định giao nhau hay tách rời, không dựa vào một ảnh đơn lẻ.</p>

    #### 2.5.4. Khám phá mặt Möbius với tham số và ghép biên {#m2-EXP02-sub-4}

    <p>Thử cắt một dải giấy, vặn một đầu nửa vòng rồi dán hai đầu. Đi một vòng theo chiều dài, bề ngang bị đảo: mép v đến vị trí −v. Trong mô hình tham số bên trên, điều đó được viết thành M(0,v)=M(2π,−v). Vết cắt ở u=0 và u=2π chỉ là nơi hai đầu của miền tham số được ghép, không phải hai mép rời của dải.</p>

    #### 2.5.5. Thiết kế báo cáo mô hình 3D tái lập và nhận diện giới hạn {#m2-EXP02-sub-5}

    <p>Một bạn khác phải dựng lại được mô hình từ báo cáo của em. Hãy ghi tọa độ hoặc tham số, cách dựng, hai góc nhìn có chú thích, rồi nói rõ em đã kiểm chứng được điều gì và điều gì hình ảnh chưa chứng minh được. Đối với ảo giác Penrose, ảnh thuận chỉ cho thấy nét có vẻ liền; tọa độ và góc nhìn đối chứng mới cho thấy các thanh tách nhau.</p>

=== "Ví dụ"

    ## 3. Ví dụ {.thpt-g10-section-heading}

    ### 3.1. Ví dụ 1 · Dự đoán cực trị trước khi vẽ {#m3-a1}

    <p><strong>Đề bài.</strong> Với <span>\(f(x)=x+1/x\)</span>, tìm miền xác định, cực trị và tiệm cận.</p>

    <p><strong>Phân tích.</strong> Xét đạo hàm và giới hạn, không nối hai nhánh qua điểm không xác định.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> Miền <span>\(\mathbb R\setminus\{0\}\)</span>. <span>\(f'=1-1/x^2\)</span> dương khi |x|&gt;1, âm khi 0&lt;|x|&lt;1. Cực đại (−1;−2), cực tiểu (1;2). Tiệm cận đứng x=0; xiên y=x vì f−x=1/x tiến tới 0.</p></div>

    <p><strong>Kiểm lại.</strong> Đồ thị phải có hai nhánh tách tại x=0 và đổi chiều ở x=±1.</p>

    ### 3.2. Ví dụ 2 · Nhận ra tiệm cận trên đồ thị {#m3-a1-2}

    <p>Với <span>\(f(x)=\frac{2x+1}{x-1}\)</span>, hãy xác định tiệm cận trước khi vẽ.</p>

    <div class="thpt-g10-example-solution"><strong>Lời giải</strong><p>Tập xác định <span>\(\mathbb R\setminus\{1\}\)</span>. Viết <span>\(f(x)=2+3/(x-1)\)</span>. Giới hạn tại 1 từ hai phía lần lượt −∞, +∞ nên x=1 là tiệm cận đứng. Khi x tiến ra ±∞, f(x) tiến tới 2 nên y=2 là tiệm cận ngang. Đồ thị dùng để xác minh, không thay thế phép tính.</p></div>

    ### 3.3. Ví dụ 1 · Quy tắc hình hộp {#m3-a2}

    <p><strong>Đề bài.</strong> Ba vectơ cạnh chung gốc O là (2;0;0), (0;1;0), (0;0;3). Tìm vectơ nối O đến đỉnh đối diện.</p>

    <p><strong>Phân tích.</strong> Cộng các thành phần theo từng trục.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> Vectơ tổng (2;1;3); điểm đối diện là (2;1;3), độ dài <span>\(\sqrt{2^2+1^2+3^2}=\sqrt{14}\)</span>.</p></div>

    <p><strong>Kiểm lại.</strong> Nối đuôi ba cạnh hoặc dùng đường chéo không gian đều cho cùng kết quả.</p>

    ### 3.4. Ví dụ 2 · Tổng vectơ từ điểm không ở gốc {#m3-a2-2}

    <p>Từ <span>\(A(1;2;0)\)</span>, đi theo <span>\(\vec u=(1;0;2),\vec v=(-2;1;0),\vec w=(0;-1;1)\)</span>. Điểm cuối và vectơ tổng?</p>

    <div class="thpt-g10-example-solution"><strong>Lời giải</strong><p>Tổng <span>\((-1;0;3)\)</span>. Điểm cuối <span>\(B=(0;2;3)\)</span>. Kiểm <span>\(\overrightarrow{AB}=B-A=(-1;0;3)\)</span>; độ dài <span>\(\sqrt{10}\)</span>.</p></div>

    ### 3.5. Ví dụ 1 · Dùng trung điểm của lớp {#m3-a3}

    <p><strong>Đề bài.</strong> Tần số của [16;18) là 2, của [18;20) là 4. Tính trung bình ghép nhóm.</p>

    <p><strong>Phân tích.</strong> Hai trung điểm tương ứng bằng 17 và 19 cm.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> (2×17+4×19)/6=110/6≈18,33 cm.</p></div>

    <p><strong>Kiểm lại.</strong> Giá trị gần đúng phụ thuộc cách ghép nhóm; không khẳng định bằng trung bình số đo gốc.</p>

    ### 3.6. Ví dụ 2 · Khi trung bình ghép nhóm không đổi {#m3-a3-2}

    <p>Số đo 18 và 19,5 đều thuộc [18;20). Nếu một lượt thay từ 18 sang 19,5 mà các lượt khác giữ nguyên, trung bình ghép nhóm có đổi không?</p>

    <div class="thpt-g10-example-solution"><strong>Lời giải</strong><p>Không, cả hai được đại diện bởi trung điểm 19, nên bảng tần số và trung bình ghép nhóm giữ nguyên. Trung bình gốc của n lượt tăng 1,5/n cm. Hai cách tính phục vụ các mức thông tin khác nhau.</p></div>

    ### 3.7. 1. Nguyên hàm qua CAS và chứng nhận đạo hàm {#m3-EXP01}

    <p><strong>Ví dụ.</strong> Tìm nguyên hàm của 3x²−4x+5, rồi kiểm bằng đạo hàm.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> F(x)=x³−2x²+5x+C; F′(x)=3x²−4x+5.</p></div>

    ### 3.8. 2. Tích phân xác định: miền, giới hạn và đối chiếu số {#m3-EXP01-2}

    <p><strong>Ví dụ.</strong> Tính ∫₀²(x²+1)dx, kiểm bằng phép thế cận và kết quả thập phân.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> [x³/3+x]₀²=8/3+2=14/3≈4,6667.</p></div>

    ### 3.9. 3. Phương pháp hình thang từ tổng diện tích {#m3-EXP01-3}

    <p><strong>Ví dụ.</strong> Xấp xỉ ∫₀² x²dx với n=4 và so với giá trị đúng.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> h=1/2; f(xᵢ)=0,1/4,1,9/4,4; T₄=(1/2)(0+1/4+1+9/4+2)=11/4; giá trị đúng 8/3, lệch +1/12.</p></div>

    ### 3.10. 4. Bảo đảm sai số hình thang bằng đạo hàm bậc hai {#m3-EXP01-4}

    <p><strong>Ví dụ.</strong> Với f=x² trên [0,1], cần sai số nhỏ hơn 0,001; chọn n và giải thích.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> f′′=2 nên M=2; 1/(6n²)&lt;0,001 ⇒ n≥13; n=13 cho cận ≈0,0009862.</p></div>

    ### 3.11. 5. Ứng dụng bảng dữ liệu và đơn vị tích lũy {#m3-EXP01-5}

    <p><strong>Ví dụ.</strong> Bảng dưới đây ghi vận tốc của một xe. Tính gần đúng quãng đường.</p>

    <table>
    <thead>
    <tr class="header">
    <th>Thời gian (s)</th>
    <th style="text-align: right;">0</th>
    <th style="text-align: right;">2</th>
    <th style="text-align: right;">4</th>
    <th style="text-align: right;">6</th>
    </tr>
    </thead>
    <tbody>
    <tr class="odd">
    <td>Vận tốc (m/s)</td>
    <td style="text-align: right;">2</td>
    <td style="text-align: right;">3</td>
    <td style="text-align: right;">5</td>
    <td style="text-align: right;">4</td>
    </tr>
    </tbody>
    </table>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> h=2s; T=2[(2+4)/2+3+5]=22m.</p></div>

    ### 3.12. 1. Phân biệt mô hình 3D và ảnh chiếu 2D gây ảo giác {#m3-EXP02}

    <p><strong>Ví dụ.</strong> Hai đoạn trong Oxyz A(0,0,0)→B(1,0,0), C(0,0,2)→D(1,0,2) có ảnh chiếu xuống Oxy trùng nhau. Chúng có giao nhau không?</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> Không; z=0 và z=2 nên hai đoạn rời nhau dù ảnh chiếu top-view trùng.</p></div>

    ### 3.13. 2. Dựng khối lăng trụ tam giác và kiểm bằng tọa độ {#m3-EXP02-2}

    <p><strong>Ví dụ.</strong> Dựng A(0,0,0),B(2,0,0),C(0,2,0), A′(0,0,3),B′(2,0,3),C′(0,2,3). Tính thể tích.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> Diện tích tam giác đáy =2, h=3 nên V=6 (đv³); 6 đỉnh, 9 cạnh, 5 mặt.</p></div>

    ### 3.14. 3. Chọn góc nhìn và kiểm chứng tính thật của hình dựng {#m3-EXP02-3}

    <p><strong>Ví dụ.</strong> Hai điểm M(1,0,0),N(1,0,3) cùng hình chiếu Oxy. Sau khi xoay góc nhìn sang bên, điều gì đổi?</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> Khoảng cách hình chiếu thường thay đổi; tọa độ/độ dài MN=3 vẫn bất biến.</p></div>

    ### 3.15. 4. Khám phá mặt Möbius với tham số và ghép biên {#m3-EXP02-4}

    <p><strong>Ví dụ.</strong> Với tham số trên, chứng minh M(0,1)=M(2π,−1).</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> M(0,1)=(3/2,0,0); M(2π,−1)=(3/2,0,0).</p></div>

    ### 3.16. 5. Thiết kế báo cáo mô hình 3D tái lập và nhận diện giới hạn {#m3-EXP02-5}

    <p><strong>Ví dụ.</strong> Viết kế hoạch kiểm 3D Penrose: chọn góc nhìn thuận/đối, tọa độ rời nhau và giải thích kết luận.</p>

    <div class="thpt-g10-example-solution"><p><strong>Lời giải.</strong> Bản tái lập cần điểm/cạnh/mặt, 2 ảnh, góc nhìn, minh chứng không nối thật trong 3D.</p></div>

=== "Lỗi thường gặp"

    ## 4. Lỗi thường gặp và cách tự khắc phục {.thpt-g10-section-heading}

    <details class="tip" id="m4-a1"><summary>4.1. Tin đồ thị phần mềm thay cho điều kiện xác định</summary><p><strong>Dấu hiệu:</strong> Chỉ nhìn phần mềm vẽ đường liền để kết luận hàm xác định hoặc liên tục.</p><p><strong>Vì sao sai?</strong> Cửa sổ và bước lấy mẫu có thể che điểm gián đoạn, tiệm cận hoặc điểm không xác định.</p><p><strong>Tự sửa:</strong> Xác định miền bằng biểu thức, kiểm giới hạn hai phía và so lại đồ thị ở lân cận điểm.</p><p>Phần mềm có thể nối hình qua chỗ không xác định nếu lấy mẫu thưa. Không dùng đường vẽ thay cho điều kiện xác định hoặc giới hạn một phía.</p></details>

    <details class="tip" id="m4-a2"><summary>4.2. Cộng độ dài thay cho tổng vectơ</summary><p><strong>Dấu hiệu:</strong> Cộng độ dài ba đoạn dịch chuyển để tìm độ dài vectơ tổng.</p><p><strong>Vì sao sai?</strong> Vectơ có hướng; hai dịch chuyển ngược hướng có thể triệt tiêu một phần hoặc toàn bộ.</p><p><strong>Tự sửa:</strong> Nối đuôi theo thứ tự hoặc cộng từng tọa độ, rồi mới tính độ dài vectơ tổng.</p><p>Đừng cộng độ dài ba vectơ để tìm độ dài đường chéo. Không lấy tọa độ điểm cuối làm tọa độ vectơ nếu điểm đầu không ở gốc.</p></details>

    <details class="tip" id="m4-a3"><summary>4.3. Nhầm trung bình với độ phân tán</summary><p><strong>Dấu hiệu:</strong> Kết luận hai nhóm giống nhau chỉ vì trung bình bằng nhau.</p><p><strong>Vì sao sai?</strong> Các số đo có thể trải rộng rất khác nhau dù trung bình bằng nhau.</p><p><strong>Tự sửa:</strong> Dùng cùng quy trình đo và khoảng nhóm; so thêm khoảng biến thiên, phương sai hoặc độ lệch chuẩn phù hợp.</p><p>Đừng dùng tên người tham gia trong bảng. Không kết luận hai nhóm có cùng độ phân tán chỉ vì trung bình gần nhau.</p></details>

    <details class="tip" id="m4-EXP01"><summary>4.4. Nguyên hàm qua CAS và chứng nhận đạo hàm</summary><ul>
    <li><ol type="1">
    <li>Hãy xét phép đạo hàm, không xem CAS là bằng chứng cuối cùng.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Từ F′=f, đạo hàm của hằng số C bằng 0.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Kiểm nhanh: <span>\(\frac{d(x^3-2x^2+5x+C)}{dx}=3x^2-4x+5\)</span>.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Nếu quên +C, bạn mới nêu một nguyên hàm, chưa nêu cả họ.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Quay lại câu sai, ghi đủ +C và miền xác định. </li>
    </ol></li>
    </ul><p class="">Tích phân xác định: miền, giới hạn và đối chiếu số</p><ul>
    <li><ol type="1">
    <li>Với <span>\(\int_a^b f\)</span>, hãy xác định cận a,b và xét tính liên tục trên đoạn.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Tìm F với F′=f, rồi tính F(b)−F(a).</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Ví dụ nhỏ: <span>\(\int_0^1 2x\,dx=[x^2]_0^1=1\)</span>.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Kiểm lại nếu đổi cận: tích phân đổi dấu; không gọi số âm là diện tích dương.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Thế cận một lần nữa vào bài gốc, giải thích số gần đúng chỉ là làm tròn. </li>
    </ol></li>
    </ul><p class="">Phương pháp hình thang từ tổng diện tích</p><ul>
    <li><ol type="1">
    <li>Hãy viết đúng chiều rộng mỗi đoạn h=(b−a)/n.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Ghi lần lượt f(x₀),…,f(xₙ); hai đầu có hệ số 1/2.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Với f=x trên [0,2], n=2, T=1[(0+2)/2+1]=2.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>So với ví dụ f=x² trên [0,2], n=4: T=11/4, khác I=8/3.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Kiểm tổng, đơn vị, dấu và nút nội suy của câu vừa sai. </li>
    </ol></li>
    </ul><p class="">Bảo đảm sai số hình thang bằng đạo hàm bậc hai</p><ul>
    <li><ol type="1">
    <li>Cần chứng minh |f′′(x)|≤M trên toàn [a,b] trước khi dùng bound.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Ghi đúng bất đẳng thức M(b−a)³/(12n²)&lt;ε.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Với f=x²,[0,1],M=2,ε=0,001: n²&gt;1000/6.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Kiểm n=12 chưa đủ, n=13 thỏa; đây là cận trên, không phải sai số thật.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Chọn n đúng cho đề, rồi mới áp dụng tổng hình thang. </li>
    </ol></li>
    </ul><p class="">Ứng dụng bảng dữ liệu và đơn vị tích lũy</p><ul>
    <li><ol type="1">
    <li>Đọc trục thời gian/chiều dài và đơn vị của mỗi cột.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Nếu các mốc không cách đều, chia theo từng khoảng và dùng hᵢ riêng.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Với mốc 0,1,3 và diện tích 2,4,5: 1×(2+4)/2+2×(4+5)/2=12.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Đơn vị thể tích <span>\(\mathrm{cm}^3\)</span>, quãng đường m; từ bảng dữ liệu không tự suy được cận f′′.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Quay lại bảng gốc, tính từng hình thang và nêu một giới hạn đo lường. </li>
    </ol></li>
    </ul></details>

    <details class="tip" id="m4-EXP02"><summary>4.5. Phân biệt mô hình 3D và ảnh chiếu 2D gây ảo giác</summary><ul>
    <li><ol type="1">
    <li>Phân biệt một hình chiếu trong Oxy với toàn bộ điểm trong Oxyz.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Hai đoạn có cùng (x,y) nhưng khác z vẫn không giao nhau.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Đoạn z=0 và đoạn z=2 cho cùng bóng xuống Oxy mà cách nhau 2.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Một ảnh góc nhìn Penrose có thể che khe nối; không biến ảo giác thành vật thật.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Dùng tọa độ/góc nhìn khác xác minh điểm cắt của câu gốc. </li>
    </ol></li>
    </ul><p class="">Dựng khối lăng trụ tam giác và kiểm bằng tọa độ</p><ul>
    <li><ol type="1">
    <li>Xác định ba đỉnh đáy không thẳng hàng trước khi tạo khối.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Khai báo ba đỉnh phía trên bằng cùng véc-tơ tịnh tiến.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Đáy A(0,0,0),B(2,0,0),C(0,2,0): diện tích=2.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Chiều cao 3 cho V=6; hình có 6 đỉnh, 9 cạnh, 5 mặt.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Quay về mô hình của bạn, kiểm 6 tọa độ và không trộn diện tích với thể tích. </li>
    </ol></li>
    </ul><p class="">Chọn góc nhìn và kiểm chứng tính thật của hình dựng</p><ul>
    <li><ol type="1">
    <li>Tọa độ Oxyz không đổi khi bạn chỉ xoay camera.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Để thấy độ cao z, chọn góc nhìn xOz hoặc yOz thay vì thẳng từ trên xuống.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>M(1,0,0), N(1,0,3): cùng hình chiếu Oxy nhưng MN=3.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Nếu screenshot cho thấy trùng nét, kết luận chỉ là về hình chiếu.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Lưu hai góc nhìn và một kiểm chứng giao/không giao bằng tọa độ. </li>
    </ol></li>
    </ul><p class="">Khám phá mặt Möbius với tham số và ghép biên</p><ul>
    <li><ol type="1">
    <li>Nhớ miền u∈[0,2π],v∈[−1,1] và nửa vòng xoắn.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Viết M(0,v) và M(2π,−v), chứng minh chúng bằng nhau.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Kiểm v=1: cả hai cùng (3/2,0,0).</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Kiểm v=−1: cả hai cùng (1/2,0,0); đừng suy từ một ảnh chụp.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Với bài của bạn, chú giải ghép mép đảo dấu v và xác định điều gì là quan sát/giả thuyết. </li>
    </ol></li>
    </ul><p class="">Thiết kế báo cáo mô hình 3D tái lập và nhận diện giới hạn</p><ul>
    <li><ol type="1">
    <li>Viết mục tiêu và giả thiết mô hình thành câu có thể kiểm.</li>
    </ol></li>
    <li><ol start="2" type="1">
    <li>Ghi tọa độ/tham số và các bước dựng theo thứ tự để tái lập.</li>
    </ol></li>
    <li><ol start="3" type="1">
    <li>Chụp 2 góc nhìn; từ chúng hãy chỉ ra chỗ nối/tách nhau hoặc mép ghép.</li>
    </ol></li>
    <li><ol start="4" type="1">
    <li>Phân loại điều chứng minh từ tọa độ và điều chỉ quan sát từ hiển thị.</li>
    </ol></li>
    <li><ol start="5" type="1">
    <li>Thử đưa báo cáo cho người khác làm lại; sửa mọi điểm thiếu đầu vào. </li>
    </ol></li>
    </ul></details>

    <p><strong>Tiếp tục học:</strong> <a href="luyen-tap.html">Luyện tập Chương VII</a> · <a href="tu-kiem-tra.html">Tự kiểm tra cuối chương</a>.</p>
