# SGK G12 — experience Written canonical notation

Nguồn lịch sử: blob 8a34d1cf4009b9b6511a34c08c5d8e31525a6a46. Bảo toàn ID, dữ kiện, rubric, D6 và projection lịch sử.

## THPT-G12-EXP01-W01

**Written `THPT-G12-EXP01-W01`** — Cho \(f(x)=2\cos(2x)+6x\) trên \(\mathbb R\). CAS đề xuất \(F(x)=\sin(2x)+3x^2\). Hãy tìm **họ nguyên hàm** của \(f\) và kiểm bằng **hai cách:** (i) đạo hàm biểu thức nhận được; (ii) đối chiếu tích phân xác định trên \([0;\frac\pi2]\) tính bằng hai cách.

*Lời giải chuẩn tự đối chiếu:* Hàm cần lấy nguyên hàm là \(f(x)=2\cos(2x)+6x\) trên \(\mathbb R\). Vì \(\int 2\cos(2x)\,\mathrm dx=\sin(2x)\) và \(\int 6x\,\mathrm dx=3x^2\), mọi nguyên hàm có dạng \(F(x)=\sin(2x)+3x^2+C\), \(C\in\mathbb R\). **Kiểm 1 (đạo hàm):** \(F'(x)=2\cos(2x)+6x=f(x)\) trên \(\mathbb R\). **Kiểm 2 (tích phân xác định):** Trên \([0;\frac\pi2]\), tính từng phần được \(\int_0^{\pi/2}2\cos(2x)\,\mathrm dx=0\) và \(\int_0^{\pi/2}6x\,\mathrm dx=\frac{3\pi^2}{4}\). Đồng thời \(F(\frac\pi2)-F(0)=\frac{3\pi^2}{4}\), khớp kết quả; hằng số \(C\) triệt tiêu khi lấy hiệu cận.

**Rubric /5:** 1đ nguyên hàm \(2\cos(2x)\); 1đ nguyên hàm \(6x\); 1đ viết đủ \(+C\), nêu miền \(\mathbb R\); 1đ kiểm tra đạo hàm; 1đ kiểm thêm bằng giá trị tích phân xác định trên đoạn thử.

**D6 HELP `HELP-G12-EXP01-O01` — năm bước khắc phục đúng năng lực (chỉ hiện khi học sinh chủ động mở):** (1) Hãy xét phép đạo hàm, không xem CAS là bằng chứng cuối cùng. (2) Từ \(F'=f\), đạo hàm của hằng số C bằng 0. (3) Kiểm nhanh: \(\frac{\mathrm d}{\mathrm dx}(x^3-2x^2+5x+C)=3x^2-4x+5\). (4) Nếu quên +C, bạn mới nêu một nguyên hàm, chưa nêu cả họ. (5) Quay lại câu sai, ghi đủ +C và miền xác định. Không ghi Mastery.

## THPT-G12-EXP01-W02

**Written `THPT-G12-EXP01-W02`** — Một công cụ hiển thị \(\int_0^2(x^2+1)\,\mathrm dx\approx4{,}67\). Hãy nêu chính xác phân số, kiểm và giải thích khác biệt.

*Lời giải chuẩn tự đối chiếu:* Đặt \(f(x)=x^2+1\), liên tục trên \([0;2]\), nên dùng Newton–Leibniz. Một nguyên hàm là \(F(x)=\frac{x^3}{3}+x\) vì \(F'(x)=x^2+1\). Khi đó \(\int_0^2(x^2+1)\,\mathrm dx=[\frac{x^3}{3}+x]_0^2=\frac{8}{3}+2=\frac{14}{3}\). Giá trị thập phân \(\frac{14}{3}=4{,}6666\ldots\) được làm tròn đến hai chữ số sau dấu phẩy là \(4{,}67\); đây không phải hai tích phân khác nhau.

**Rubric /5:** 2đ tìm \(F=\frac{x^3}3+x\); 1đ thế hai cận; 1đ phân số \(\frac{14}{3}\); 1đ giải thích 4,67 chỉ là làm tròn.

**D6 HELP `HELP-G12-EXP01-O02` — năm bước khắc phục đúng năng lực (chỉ hiện khi học sinh chủ động mở):** (1) Với \(\int_a^b f(x)\,\mathrm dx\), hãy xác định cận a,b và xét tính liên tục trên đoạn. (2) Tìm F với \(F'=f\), rồi tính \(F(b)-F(a)\). (3) Ví dụ nhỏ: \(\int_0^1 2x\,\mathrm dx=[x^2]_0^1=1\). (4) Kiểm lại nếu đổi cận: tích phân đổi dấu; không gọi số âm là diện tích dương. (5) Thế cận một lần nữa vào bài gốc, giải thích số gần đúng chỉ là làm tròn. Không ghi Mastery.

## THPT-G12-EXP01-W03

**Written `THPT-G12-EXP01-W03`** — Cho \(f(x)=x^2\) trên \([0;2]\), n=4. Hãy lập bảng nút, viết \(T_4\) và tính sai lệch có dấu.

*Lời giải chuẩn tự đối chiếu:* Với \(f(x)=x^2\) trên \([0;2]\), \(n=4\) nên \(h=\frac{2-0}{4}=\frac{1}{2}\). Lập bảng nút \(x_i=0;\frac12;1;\frac32;2\) và \(f(x_i)=0;\frac14;1;\frac94;4\). Áp dụng hình thang hợp thành: \(T_4=\frac12\left[\frac{0+4}{2}+\frac14+1+\frac94\right]=\frac{11}{4}\). Tích phân đúng \(I=\int_0^2x^2\,\mathrm dx=[\frac{x^3}{3}]_0^2=\frac83\). Do đó sai lệch **có dấu** \(T_4-I=\frac{11}{4}-\frac{8}{3}=\frac{1}{12}>0\); với hàm lồi \(x^2\), dây cung nằm phía trên đồ thị, phù hợp dấu sai lệch.

**Rubric /5:** 1đ xác định h/nút; 1đ giá trị f đúng; 1đ đặt công thức trọng số; 1đ \(T_4=\frac{11}4\); 1đ sai lệch \(+\frac1{12}\).

**D6 HELP `HELP-G12-EXP01-O03` — năm bước khắc phục đúng năng lực (chỉ hiện khi học sinh chủ động mở):** (1) Hãy viết đúng chiều rộng mỗi đoạn \(h=\frac{b-a}n\). (2) Ghi lần lượt \(f(x_0),\ldots,f(x_n)\); hai đầu có hệ số \(\frac12\). (3) Với \(f=x\) trên \([0;2]\), n=2, \(T=1\left[\frac{0+2}{2}+1\right]=2\). (4) So với ví dụ \(f=x^2\) trên \([0;2]\), n=4: \(T=\frac{11}4\), khác \(I=\frac83\). (5) Kiểm tổng, đơn vị, dấu và nút nội suy của câu vừa sai. Không ghi Mastery.

## THPT-G12-EXP02-W01

**Written `THPT-G12-EXP02-W01`** — Dựng lập luận với hai đoạn song song, cùng hình chiếu Oxy nhưng khác z và kết luận về tam giác Penrose.

*Lời giải chuẩn tự đối chiếu:* Xét \(A(0;0;0)\), \(B(1;0;0)\) và \(C(0;0;2)\), \(D(1;0;2)\). Phép chiếu vuông góc lên mặt phẳng \(Oxy\) bỏ tọa độ \(z\), do đó cả \(AB\) và \(CD\) có cùng hình chiếu là đoạn từ \((0;0)\) đến \((1;0)\). Tuy vậy mọi điểm \(AB\) đều có \(z=0\), còn mọi điểm \(CD\) đều có \(z=2\), nên hai đoạn **không giao nhau**, cách nhau hai đơn vị theo phương \(z\). Nếu đổi sang góc nhìn bên để thấy chiều cao, chúng tách rõ; đây là ví dụ về giới hạn suy luận từ ảnh 2D, giúp hiểu nguyên lí thị giác dùng trong một mô hình ảo giác kiểu Penrose, chứ không phải chứng minh một tam giác Penrose ba thanh cụ thể đã được dựng.

**Rubric /5:** 1đ nêu hai hình chiếu; 1đ chỉ ra z khác; 1đ kết luận không cắt; 1đ liên hệ ảo giác; 1đ nêu cần đổi góc nhìn để kiểm.

**D6 HELP `HELP-G12-EXP02-O01` — năm bước khắc phục đúng năng lực (chỉ hiện khi học sinh chủ động mở):** (1) Phân biệt một hình chiếu trong Oxy với toàn bộ điểm trong Oxyz. (2) Hai đoạn có cùng \((x;y)\) nhưng khác z vẫn không giao nhau. (3) Đoạn \(z=0\) và đoạn \(z=2\) cho cùng bóng xuống Oxy mà cách nhau 2. (4) Một ảnh góc nhìn Penrose có thể che khe nối; không biến ảo giác thành vật thật. (5) Dùng tọa độ/góc nhìn khác xác minh điểm cắt của câu gốc. Không ghi Mastery.

## THPT-G12-EXP02-W03

**Written `THPT-G12-EXP02-W03`** — Thiết kế thủ tục kiểm mô hình ba thanh tạo hình Penrose sau khi dựng, tránh kết luận sai từ một góc.

*Lời giải chuẩn tự đối chiếu:* (1) Ghi lại tọa độ đầu–cuối của **ba thanh rời**, các điểm dự kiến tạo góc và mặt phẳng chứa từng phần; không dùng mỗi ảnh làm dữ liệu. (2) Chọn một hướng camera để hình chiếu 2D có vẻ tạo ba mối nối khép kín và chụp ảnh, kèm mô tả hướng nhìn. (3) Xoay mô hình sang hướng bên/cao khác để thấy chiều sâu và chụp ảnh thứ hai. (4) Kiểm bằng tọa độ 3D tại từng 'mối nối': nếu hai đầu có cùng hình chiếu nhưng khác tọa độ \(z\) hoặc tọa độ không gian, chúng **không** nối thật. (5) Kết luận giới hạn: ảnh đầu chỉ ghi lại một hình chiếu gây ảo giác; chính dữ liệu 3D mới xác nhận có/không giao. Quy trình cần ghi đủ thông số để người khác tái lập, không mặc nhiên cho rằng mọi cấu hình Penrose đều giống bộ tọa độ minh họa.

**Rubric /5:** 1đ nêu ảnh gốc và quy tắc nhìn; 1đ lưu tọa độ; 1đ xoay kiểm; 1đ xem chỗ nối 3D; 1đ kết luận giới hạn của ảnh.

**D6 HELP `HELP-G12-EXP02-O03` — năm bước khắc phục đúng năng lực (chỉ hiện khi học sinh chủ động mở):** (1) Tọa độ Oxyz không đổi khi bạn chỉ xoay camera. (2) Để thấy độ cao z, chọn góc nhìn xOz hoặc yOz thay vì thẳng từ trên xuống. (3) \(M(1;0;0),N(1;0;3)\): cùng hình chiếu Oxy nhưng \(MN=3\). (4) Nếu screenshot cho thấy trùng nét, kết luận chỉ là về hình chiếu. (5) Lưu hai góc nhìn và một kiểm chứng giao/không giao bằng tọa độ. Không ghi Mastery.
