# THPT-G10-CHVII-W22-HYPERBOLA-TR01 — Hypebol — định vị bằng độ trễ tín hiệu

- Nguồn lịch sử: blob ccad1c7885094ebccf29236d6a89aa7c86c1f5ea; projection trước cutover: ccad1c7885094ebccf29236d6a89aa7c86c1f5ea.
- Canonical candidate thay tham chiếu lịch sử đúng ID này; giữ dữ kiện, đáp án, rubric, vai trò Written/Anchor. Không tự chấm hoặc ghi Mastery.

## THPT-G10-CHVII-W22-HYPERBOLA-TR01

**Đề bài:** Trong mô hình định vị phẳng, hai trạm phát đồng thời cùng một tín hiệu với tốc độ không đổi 200.000 km/s. Trạm \(A(-50;0)\) km và \(B(50;0)\) km; máy thu tại \(P\) nhận tín hiệu từ \(B\) sớm hơn từ \(A\) một khoảng 0,0003 s. Các tọa độ tính bằng km, bỏ qua sai số và các ảnh hưởng môi trường.

(a) Lập hệ thức giữa \(PA,PB\) và thời gian trễ; giải thích dấu của hiệu khoảng cách.
(b) Lập phương trình chính tắc của toàn bộ hypebol gồm hai nhánh tương ứng với giá trị tuyệt đối hiệu khoảng cách.
(c) Nêu nhánh chính xác của quỹ tích \(P\) và giải thích vì sao một cặp trạm chưa xác định được một vị trí duy nhất.
(d) Nếu hệ thống báo chênh thời gian 0,00055 s ở lần đo khác, với cùng hai trạm và tốc độ truyền, dữ liệu này có khả thi không? Chứng minh bằng giới hạn khoảng cách.

**Gợi ý phương pháp (chỉ mở sau tự làm):** Khoảng cách hai trạm là \(2c=100\) km. Giá trị tuyệt đối \(|PA-PB|=v\Delta t=2a\). Nếu \(B\) đến trước thì \(PB<PA\), do đó \(P\) gần \(B\); trạm \(B\) nằm về phía \(x>0\). Kiểm \(|PA-PB|\le AB\) trước khi tin một phép đo.

**Lời giải:**

(a) Tín hiệu đến từ \(B\) sớm hơn nên \(PB<PA\). Vậy \(PA-PB=v\Delta t=200000\cdot0{,}0003=60\) km, không phải \(PB-PA=+60\).

(b) \(A,B\) là hai tiêu điểm \(F_1,F_2\), \(c=50\). \(2a=60\) suy ra \(a=30,\ a^2=900\); \(b^2=c^2-a^2=2500-900=1600\). Toàn hypebol:

\[
\frac{x^2}{900}-\frac{y^2}{1600}=1.
\]

Điều kiện \(0<60<100\) thỏa.

(c) Vì \(P\) gần \(B\), \(P\) nằm trên nhánh phải \(x\ge30\). Phương trình toàn hypebol có cả nhánh trái, nên phải bổ sung điều kiện chọn nhánh. Một độ trễ chỉ cho một quỹ tích 1 chiều, không xác định duy nhất hai tọa độ \(P\).

(d) Phép đo mới đòi \(|PA-PB|=200000\cdot0{,}00055=110\) km, nhưng bất đẳng thức tam giác cho \(|PA-PB|\le AB=100\) km. Vậy không có \(P\) phù hợp; không được cố dùng \(a=55>c=50\) để viết hypebol thực.

**Rubric 4 điểm — tự đối chiếu, không ghi Mastery**
- 1,0 điểm: Hiệu khoảng cách có dấu đúng \(PA-PB=60\) km, hiểu quan hệ thời gian–quãng đường.
- 1,0 điểm: Kiểm \(a<c\), tính \(a=30,b^2=1600\), lập đúng \(\frac{x^2}{900}-\frac{y^2}{1600}=1\).
- 1,0 điểm: Chọn nhánh phải \(x\ge30\), giải thích vì sao một cặp trạm chưa xác định duy nhất \(P\).
- 1,0 điểm: Chứng minh phép đo 0,00055 s bất khả thi bằng \(110>100\) và bất đẳng thức tam giác.

**Lỗi điển hình:** Quên đổi mili/micro giây nếu đơn vị đề thay đổi; nhầm \(2a\) với \(a\); dùng \(b^2=a^2-c^2\) như elip; chọn cả hai nhánh; đổi “B đến trước” thành “xa B hơn”; nhận phép đo vô lý và ra \(b^2\) âm.

**Khắc phục:** HELP-G10-CHVII-HYPERBOLA-TR01 → B22 THPT-G10-B22-C02/P02 → D2 mới. Không sử dụng làm đề chấm chính thức trước khi cổng RD1 độc lập được duyệt.
