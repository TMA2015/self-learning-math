# THPT-G10-CHIX-W27-ANCHOR-01 — Thực hành tính xác suất theo định nghĩa cổ điển

- Nguồn lịch sử: blob fe0c6486eef27392d116c076d848c372c95ec881; projection trước cutover: fe0c6486eef27392d116c076d848c372c95ec881.
- Canonical candidate thay tham chiếu lịch sử đúng ID này; giữ dữ kiện, đáp án, rubric, vai trò Written/Anchor. Không tự chấm hoặc ghi Mastery.

## THPT-G10-CHIX-W27-ANCHOR-01

**Đề bài:** Một hộp có 4 thẻ đỏ và 3 thẻ xanh, cả bảy thẻ đều phân biệt. Rút đồng thời đều ngẫu nhiên 2 thẻ, không xét thứ tự. (a) Tính \(n(\Omega)\). (b) Tính xác suất hai thẻ cùng màu. (c) Tính xác suất có ít nhất 1 thẻ xanh. (d) Giải thích vì sao có thể dùng tổ hợp thay vì chỉnh hợp trong bài toán.

**Đáp án:** \(n(\Omega)=\binom72=21\). Cùng màu:

\[
\frac{\binom42+\binom32}{21}=\frac{6+3}{21}=\frac37.
\]

Ít nhất một xanh:

\[
1-\frac{\binom42}{\binom72}=1-\frac6{21}=\frac57.
\]

Không xét thứ tự vì rút đồng thời và các nhóm hai thẻ đồng khả năng.

**Giải thích:** Tổng bộ 2 thẻ là \(\binom72\). Cùng màu chia đúng hai trường hợp rời nhau, cùng đỏ hoặc cùng xanh. Biến cố đối của “ít nhất 1 xanh” là “cả hai đỏ”. Đếm số nhóm thay vì số chuỗi, nhất quán mẫu và tử.

**Rubric tự đối chiếu:** (1đ) \(n(\Omega)=\binom72\); (1đ) giá trị 21; (1đ) tính \(\binom42=6\); (1đ) tính \(\binom32=3\) và cộng đúng trường hợp; (1đ) \(P(\text{cùng màu})=\frac37\); (1đ) nhận ra biến cố đối là hai đỏ; (1đ) tính \(P(\text{ít nhất 1 xanh})=\frac57\); (1đ) giải thích đúng không xét thứ tự. Không chấm lặp cùng một lỗi tính toán ở nhiều phần.

**Gợi ý khắc phục:** Trình bày hai nhóm biến cố rời nhau ở (b) và biến cố đối ở (c).
