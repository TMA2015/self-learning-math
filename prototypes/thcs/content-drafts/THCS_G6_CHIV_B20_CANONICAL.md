# Toán 6 · Bài 20. Chu vi và diện tích của một số tứ giác đã học

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG IV · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Đo đường bao hay phần mặt bên trong?

    Muốn viền mép một tấm bìa hình chữ nhật, em cần biết tổng chiều dài các cạnh, tức chu vi. Muốn phủ giấy kín tấm bìa, em cần biết diện tích. Hai đại lượng trả lời hai câu hỏi khác nhau và dùng hai loại đơn vị khác nhau.

    Với một tấm bìa dài 12 cm, rộng 7 cm, đi một vòng quanh mép dài \(2(12+7)=38\) cm. Bên trong có thể xếp 12 hàng, mỗi hàng 7 ô vuông cạnh 1 cm, nên diện tích bằng \(12\cdot7=84\text{ cm}^2\).

    Hình vuông là trường hợp hai kích thước bằng nhau. Với hình thang, diện tích bằng trung bình cộng độ dài hai đáy nhân chiều cao. Chiều cao là khoảng cách vuông góc giữa hai đáy, không phải cạnh bên nghiêng. Vì sao phải chia cho 2? Hãy tưởng tượng hai hình thang giống hệt nhau, xoay một hình nửa vòng rồi ghép theo cạnh bên. Ta được hình bình hành có đáy dài bằng tổng hai đáy hình thang và chiều cao không đổi. Mỗi hình thang chiếm đúng một nửa diện tích hình bình hành (cách tính diện tích hình bình hành được giải thích ngay ở mục tiếp theo).

    <svg viewBox="0 0 300 150" role="img" aria-label="Hình thang hai đáy a và b, hai cạnh bên c và d, đường cao h vuông góc với đáy" style="display:block;width:100%;max-width:480px;height:auto;margin:12px auto" xmlns="http://www.w3.org/2000/svg"><polygon points="85,24 210,24 260,120 35,120" fill="#3b82f6" fill-opacity=".13" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M85 24V120" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M85 109H96V120" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="147" y="18" fill="currentColor" text-anchor="middle" font-size="13">a</text><text x="147" y="137" fill="currentColor" text-anchor="middle" font-size="13">b</text><text x="48" y="67" fill="currentColor" text-anchor="middle" font-size="13">c</text><text x="249" y="67" fill="currentColor" text-anchor="middle" font-size="13">d</text><text x="97" y="77" fill="currentColor" text-anchor="middle" font-size="13">h</text></svg>

    **Vận dụng trên giấy.** Một tấm thảm vuông cạnh 6 dm. Cần bao nhiêu đề-xi-mét dây để viền quanh mép và bao nhiêu đề-xi-mét vuông vật liệu để phủ kín mặt?

    ??? question "Đối chiếu"

        Chu vi \(4\cdot6=24\) dm, diện tích \(6\cdot6=36\text{ dm}^2\).

    ### 1.2. Diện tích hình bình hành từ hình chữ nhật

    Cắt một tam giác vuông ở đầu hình bình hành như hình dưới, chuyển nguyên miếng đó sang đầu còn lại. Ta thu được hình chữ nhật; không thêm, không bỏ phần nào. Vì vậy diện tích không đổi, chiều dài hình chữ nhật bằng cạnh đáy a và chiều rộng bằng chiều cao h của hình bình hành.

    <svg viewBox="0 0 420 140" role="img" aria-label="Cắt tam giác bên trái hình bình hành rồi chuyển sang bên phải để tạo hình chữ nhật có cùng đáy và chiều cao" style="display:block;width:100%;max-width:480px;height:auto;margin:12px auto" xmlns="http://www.w3.org/2000/svg"><polygon points="20,109 155,109 190,29 55,29" fill="#3b82f6" fill-opacity=".13" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><polygon points="20,109 55,29 55,109" fill="#f59e0b" fill-opacity=".55" stroke="currentColor" stroke-width="1"/><path d="M55 29V109" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M55 99H65V109 M202 69H227 M227 69l-7 -5 M227 69l-7 5" fill="none" stroke="currentColor" stroke-width="1.3"/><polygon points="260,29 395,29 395,109 260,109" fill="#3b82f6" fill-opacity=".13" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><polygon points="360,109 395,109 395,29" fill="#f59e0b" fill-opacity=".55" stroke="currentColor" stroke-width="1"/><text x="87" y="126" fill="currentColor" text-anchor="middle" font-size="13">a</text><text x="67" y="66" fill="currentColor" text-anchor="middle" font-size="13">h</text><text x="327" y="126" fill="currentColor" text-anchor="middle" font-size="13">a</text><text x="248" y="72" fill="currentColor" text-anchor="middle" font-size="13">h</text></svg>

    Từ đó diện tích hình bình hành bằng \(a\cdot h\). Để tính chu vi, vẫn phải dùng độ dài hai cạnh kề, không dùng chiều cao thay cạnh nghiêng.

    ### 1.3. Diện tích hình thoi từ hai đường chéo

    Đặt hình thoi vào hình chữ nhật có chiều dài và chiều rộng bằng hai đường chéo của hình thoi. Hai đường chéo của hình thoi vuông góc và chia nhau thành hai nửa. Bốn tam giác nằm ngoài hình thoi lần lượt ghép khớp với bốn tam giác bên trong. Do đó hình thoi chiếm một nửa diện tích hình chữ nhật bao quanh.

    <svg viewBox="0 0 300 158" role="img" aria-label="Hình thoi và hình chữ nhật bao quanh, hai đường chéo là kích thước hình chữ nhật" style="display:block;width:100%;max-width:480px;height:auto;margin:12px auto" xmlns="http://www.w3.org/2000/svg"><rect x="42" y="24" width="216" height="108" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><polygon points="42,78 150,24 258,78 150,132" fill="#3b82f6" fill-opacity=".13" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M42 78H258 M150 24V132 M150 69H159V78" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="150" y="148" fill="currentColor" text-anchor="middle" font-size="13">d₁</text><text x="275" y="82" fill="currentColor" text-anchor="middle" font-size="13">d₂</text></svg>

    Nếu hai đường chéo dài 12 cm và 6 cm, diện tích hình thoi bằng \(\dfrac{12\cdot6}{2}=36\text{ cm}^2\). Chu vi lại được tính bằng bốn lần độ dài cạnh.

    **Vận dụng trên giấy.** Một miếng kính hình thoi có hai đường chéo dài 14 cm và 8 cm. Tính diện tích.

    ??? question "Đối chiếu"

        \(S=\dfrac{14\cdot8}{2}=56\text{ cm}^2\).

=== "Kiến thức SGK"

    ### 2.1. Hình vuông, hình chữ nhật và hình thang

    Gọi \(C\) là chu vi, \(S\) là diện tích. Các độ dài phải dùng cùng đơn vị trước khi tính.

    <div class="thpt-r4-key-formula" role="note"><strong>Công thức:</strong> Hình vuông cạnh \(a\): \(C=4a\), \(S=a^2\).</div>

    <div class="thpt-r4-key-formula" role="note"><strong>Công thức:</strong> Hình chữ nhật có hai cạnh kề \(a,b\): \(C=2(a+b)\), \(S=ab\).</div>

    <div class="thpt-r4-key-formula" role="note"><strong>Công thức:</strong> Hình thang có hai đáy \(a,b\), hai cạnh bên \(c,d\), chiều cao \(h\): \(C=a+b+c+d\), \(S=\dfrac{(a+b)h}{2}\).</div>

    Công thức hình thang áp dụng cho cả hình thang cân. Nếu đề cho hình thang cân, hai cạnh bên bằng nhau.

    ### 2.2. Hình bình hành và hình thoi

    <div class="thpt-r4-key-formula" role="note"><strong>Công thức:</strong> Hình bình hành có hai cạnh kề \(a,b\), chiều cao \(h\) ứng với cạnh \(a\): \(C=2(a+b)\), \(S=ah\).</div>

    <div class="thpt-r4-key-formula" role="note"><strong>Công thức:</strong> Hình thoi cạnh \(m\), hai đường chéo \(d_1,d_2\): \(C=4m\), \(S=\dfrac{d_1d_2}{2}\).</div>

    Hình thoi cũng là hình bình hành, nên nếu biết một cạnh và chiều cao tương ứng, có thể dùng \(S=mh\).

    ### 2.3. Sử dụng công thức vào đo lường

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Kiến thức cần nhớ:</strong> Chu vi có đơn vị độ dài; diện tích có đơn vị bình phương. Đổi tất cả độ dài về cùng đơn vị. Khi chia hình phức hợp thành các phần không chồng lên nhau, cộng diện tích các phần; khi có phần bị khoét, trừ diện tích phần bị khoét.</div>

    Ví dụ \(1\text{ m}=100\text{ cm}\) nhưng \(1\text{ m}^2=10\,000\text{ cm}^2\). Khi tính chiều dài hàng rào, chỉ tính đường bao thực tế cần rào và trừ đoạn làm cổng nếu đề yêu cầu.

=== "Ví dụ"

    ### 3.1. Viền khung và chừa cửa

    **Đề bài.** Vườn hình chữ nhật dài 18 m, rộng 12 m. Làm hàng rào quanh vườn, chừa cổng rộng 4 m. Tính chiều dài hàng rào.

    **Lời giải.** Chu vi vườn là \(2(18+12)=60\) m. Bỏ phần cổng: \(60-4=56\) m.

    ### 3.2. Lát gạch và đổi đơn vị

    **Đề bài.** Phòng dài 6 m, rộng 4 m. Dùng gạch vuông cạnh 50 cm để lát kín, không tính mạch vữa. Có thể lát vừa khít theo các hàng. Cần bao nhiêu viên?

    **Lời giải.** Đổi \(50\text{ cm}=0{,}5\text{ m}\). Diện tích phòng bằng \(6\cdot4=24\text{ m}^2\). Mỗi viên có diện tích \(0{,}5\cdot0{,}5=0{,}25\text{ m}^2\). Số viên là \(24:0{,}25=96\). Kiểm lại: 12 viên theo chiều dài và 8 viên theo chiều rộng, \(12\cdot8=96\).

    ### 3.3. Chọn chiều cao đúng và tính sản lượng

    **Đề bài.** Thửa đất hình thang có hai đáy 16 m và 24 m, chiều cao 9 m. Mỗi mét vuông thu được 2 kg rau. Tính sản lượng.

    **Lời giải.** Diện tích \(S=\dfrac{(16+24)\cdot9}{2}=180\text{ m}^2\). Sản lượng là \(180\cdot2=360\) kg.

    ### 3.4. Phân biệt chu vi và diện tích hình bình hành

    **Đề bài.** Một tấm bìa hình bình hành có hai cạnh kề dài 15 cm và 10 cm; chiều cao ứng với cạnh 15 cm là 8 cm. Tính chu vi và diện tích.

    **Lời giải.** \(C=2(15+10)=50\) cm. \(S=15\cdot8=120\text{ cm}^2\). Không nhân hai cạnh kề để tính diện tích vì chúng không vuông góc.

    ### 3.5. Diện tích phần còn lại

    **Đề bài.** Một tấm gỗ chữ nhật dài 30 cm, rộng 20 cm, được khoét một lỗ hình thoi có hai đường chéo 16 cm và 12 cm, nằm hoàn toàn trong tấm gỗ. Tính diện tích phần gỗ còn lại.

    **Lời giải.** Diện tích ban đầu \(30\cdot20=600\text{ cm}^2\). Diện tích lỗ \(\dfrac{16\cdot12}{2}=96\text{ cm}^2\). Còn lại \(600-96=504\text{ cm}^2\).

=== "Lỗi thường gặp"

    ### 4.1. Dùng cạnh nghiêng thay chiều cao

    Hình bình hành cạnh đáy 10 cm, cạnh bên 6 cm và chiều cao tương ứng 4 cm có diện tích \(10\cdot4=40\text{ cm}^2\), không phải \(10\cdot6\).

    ### 4.2. Quên chia 2

    Hình thang có hai đáy 8 cm, 12 cm và cao 5 cm có diện tích \(\dfrac{(8+12)\cdot5}{2}=50\text{ cm}^2\). Với hình thoi, cũng phải chia tích hai đường chéo cho 2.

    ### 4.3. Đổi đơn vị diện tích như đổi độ dài

    \(400\text{ cm}^2=0{,}04\text{ m}^2\), không phải \(4\text{ m}^2\). Hãy đổi theo bình phương hệ số độ dài hoặc đổi độ dài trước khi nhân.

    ### 4.4. Tính số gạch mà không xét kích thước

    Chia diện tích phòng cho diện tích viên gạch cho biết số viên theo diện tích. Để kết luận số viên thực tế, cần xét cách lát, kích thước, việc cắt gạch và hao hụt. Trong bài lát vừa khít, kiểm thêm số viên trên mỗi hàng và số hàng.

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 20.*

<!-- AUTHORING SOURCE: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 90–94; đọc trực tiếp 06/12/2026. Lời giảng, hình, ví dụ và vận dụng tự biên soạn; chưa tích hợp. -->
