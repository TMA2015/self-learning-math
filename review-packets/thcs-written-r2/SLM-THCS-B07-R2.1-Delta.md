# SLM — B07 thay thế · R2.1 Delta

- Packet: `SLM-THCS-WRITTEN-SUPPLEMENT-R2-B07-DELTA-R2.1`.
- Phạm vi phản biện: chỉ B07 thay thế; 13 bài B01–B06, B08–B14 giữ nguyên bản R2 PASS; B15/B16 HOLD.
- R2 gốc SHA256: `a3c0113ced59553e239dd350cdf0f3734c113426d1a6221ede8e7a5f30150b93`.
- Lý do thay thế: B07 R2 có đúng hệ của bài mỏ neo `WX09-SYS-009` (nguồn bài cũ 09-WR-05). Owner đồng ý giữ cùng dạng toán và cùng phương pháp, không dùng đề giống hệt. Giữ nguyên bài mỏ neo, ID, nội dung và rubric của bài mỏ neo; không nhân bản 09-WR-05 vào lô này.
- Vị trí: Toán 9 KNTT, Tập 1, Chương I, Bài 2; CĐ09 Hệ phương trình. Bài tự luận thông thường, củng cố và vận dụng giải hệ bằng khử mẫu, biến đổi tương đương và cộng đại số/thế.
- Tham chiếu kỹ năng hiện hành: `bien-doi-truoc-giai`, `giai-he-cong`, `giai-he-the`, `kiem-tra-nghiem-he`. Không tạo skill hoặc ID canonical trong gói phản biện.
- Nguồn học thuật cần đối chiếu: SGK/SBT Toán 9 KNTT, phương pháp giải hệ phương trình bậc nhất hai ẩn; không tuyên bố trích từ trang/câu cụ thể hay đề thi chính thức.
- Đối chiếu dữ liệu main: Written Library blob `52da473e93101830ecbdb7ee6bb57c876586130f`, SGK Toán 9 Chương I items blob `ed314afe3883e6ff03c103af3171c1c077e036be`. Bài mới không trùng đề mỏ neo WX09-SYS-009, bài tự luận THCS-G9-CHI-B02-W01 (khai triển ngoặc không có mẫu) hoặc các hệ khác trong hai nguồn liên quan. B07 mới đòi hỏi khử mẫu ở cả hai phương trình với BCNN khác nhau và xử lý dấu trừ trước tử thức.
- Phân loại toàn lô nếu B07 này PASS: 14 bài tự luận, gồm 12 nội dung mới và 2 nội dung tái sử dụng (B06/B08); số ID thực tế tùy registry. B07 cũ không tích hợp.
- Trạng thái: SELF_QA đã thực hiện; INDEPENDENT_REVIEW: PENDING; RELEASE_AUTHORIZATION: NO. Không thay đổi Mastery, cơ chế chấm tự động, dữ liệu, ID/URL hiện hành.

---

### B07 · Khử mẫu và giải hệ phương trình

#### Đề bài

Cho hệ phương trình:

\[
\begin{cases}
\dfrac{x+1}{2}-\dfrac{y-1}{3}=3\qquad (1)\\
\dfrac{x+1}{4}+\dfrac{y+5}{3}=2\qquad (2)
\end{cases}
\]

a) Khử mẫu ở mỗi phương trình rồi đưa hệ về dạng hai phương trình bậc nhất hai ẩn không chứa phân số.

b) Giải hệ phương trình thu được bằng phương pháp thích hợp.

c) Kiểm tra nghiệm tìm được bằng cách thay vào cả hai phương trình ban đầu.

#### Đáp án cuối

- a) Hệ tương đương: \(\begin{cases}3x-2y=13\\3x+4y=1.\end{cases}\)
- b) Hệ có nghiệm duy nhất \((x;y)=(3;-2)\).
- c) Khi thay nghiệm, vế trái hai phương trình lần lượt bằng \(3\) và \(2\), đúng với vế phải tương ứng.

#### Lời giải đầy đủ

**a) Khử mẫu và thu gọn**

Các mẫu số đều là hằng số khác \(0\), nên không có điều kiện hạn chế thêm đối với \(x,y\).

Ở phương trình (1), bội chung nhỏ nhất của \(2\) và \(3\) là \(6\). Nhân cả hai vế với \(6\):

\[
3(x+1)-2(y-1)=18.
\]

Khi phá ngoặc, chú ý \(-2(y-1)=-2y+2\). Ta được:

\[
\begin{aligned}
3x+3-2y+2&=18\\
3x-2y&=13.\qquad (3)
\end{aligned}
\]

Ở phương trình (2), bội chung nhỏ nhất của \(4\) và \(3\) là \(12\). Nhân cả hai vế với \(12\):

\[
3(x+1)+4(y+5)=24.
\]

Thu gọn:

\[
\begin{aligned}
3x+3+4y+20&=24\\
3x+4y&=1.\qquad (4)
\end{aligned}
\]

Vì các phép nhân trên đều nhân hai vế với một số khác \(0\), hệ thu được tương đương với hệ ban đầu:

\[
\begin{cases}
3x-2y=13\\
3x+4y=1.
\end{cases}
\]

**b) Giải hệ**

Hai phương trình (3) và (4) có cùng hệ số của \(x\) là \(3\), nên có thể dùng phương pháp cộng đại số để khử \(x\).

Trừ từng vế của phương trình (4) cho phương trình (3):

\[
\begin{aligned}
(3x+4y)-(3x-2y)&=1-13\\
6y&=-12\\
y&=-2.
\end{aligned}
\]

Thay \(y=-2\) vào phương trình (3):

\[
\begin{aligned}
3x-2(-2)&=13\\
3x+4&=13\\
3x&=9\\
x&=3.
\end{aligned}
\]

Hệ thu được đúng một cặp giá trị \((x;y)=(3;-2)\).

**c) Kiểm tra nghiệm trên hệ ban đầu**

Thay \(x=3\), \(y=-2\) vào vế trái phương trình (1):

\[
\dfrac{3+1}{2}-\dfrac{-2-1}{3}
=2-(-1)=3.
\]

Thay vào vế trái phương trình (2):

\[
\dfrac{3+1}{4}+\dfrac{-2+5}{3}
=1+1=2.
\]

Cả hai phương trình đều được thỏa mãn. Vậy hệ phương trình đã cho có nghiệm duy nhất \((3;-2)\).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,00 điểm)

| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Khử mẫu, khai triển đúng phương trình (1) và thu gọn được \(3x-2y=13\). | 0,40 |
| a | Khử mẫu, khai triển đúng phương trình (2) và thu gọn được \(3x+4y=1\). | 0,40 |
| b | Biến đổi hợp lệ, khử được một ẩn và tính đúng giá trị của ẩn còn lại (ví dụ \(y=-2\)). | 0,30 |
| b | Tìm đúng ẩn thứ hai và kết luận nghiệm duy nhất \((3;-2)\). | 0,30 |
| c | Thay đúng cặp nghiệm vào phương trình (1) ban đầu, kiểm tra được vế trái bằng \(3\). | 0,30 |
| c | Thay đúng cặp nghiệm vào phương trình (2) ban đầu, kiểm tra được vế trái bằng \(2\). | 0,30 |

Chấp nhận phép khử mẫu bằng bội chung khác \(0\), các hệ tương đương khác và mọi phương pháp giải đúng. Không bắt buộc trừ (4) cho (3) nếu học sinh giải hợp lệ bằng cách khác. Điểm chỉ dùng để tự đối chiếu bài làm, không phải điểm chấm tự động.

- **Gợi ý:** Tìm riêng BCNN của các mẫu trong từng phương trình. Sau khi khử mẫu và thu gọn, hãy so sánh hệ số của \(x\) để chọn phép khử ẩn thuận tiện.
- **Lỗi thường gặp:** Nhân thiếu một hạng tử hoặc không nhân vế phải khi khử mẫu; khai triển sai \(-2(y-1)\) thành \(-2y-2\); trừ phương trình nhưng quên đổi dấu tất cả các hạng tử ở phương trình bị trừ; chỉ thử nghiệm vào hệ đã biến đổi mà bỏ qua hệ ban đầu.

---

## Yêu cầu phản biện độc lập

Chỉ phản biện B07 mới: kiểm tính đúng toán, phép khử mẫu và tương đương, tính duy nhất, kiểm nghiệm, rubric (tổng và chấp nhận phương pháp khác), sự khác biệt sư phạm với bài mỏ neo WX09-SYS-009 và mức độ phù hợp lớp 9 KNTT. Không phản biện lại 13 bài đã PASS. Báo cáo mã packet, verdict B07, lỗi P0/P1/P2 nếu có, trích dẫn nguồn SGK/SBT thực sự đọc được nếu có; không tự suy diễn số trang, không tự cấp quyền phát hành.
