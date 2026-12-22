# SLM — Bổ sung tự luận THCS R2

- packet_id: SLM-THCS-WRITTEN-SUPPLEMENT-R2
- Ngày: 22/12/2026. Snapshot kiểm kê: `730bc69f6b14f9eb182641765a60ee90d4bc2f0b`.
- Bản nền: bản 1 (NotebookLM, tệp `slm_thcs_ban_thao_tu_luan_r1_gemini.md`), SHA256 `5054bcf39d0d3af9ffed9cdedb1a10269fdb8065fe0f5abe80bbd111ae037e43`. Đã so sánh bản Gemini Helium; không nhân bản cả hai bộ.
- Phạm vi: B01–B14 là 14 ứng viên Written thông thường (11 mới + 3 tái sử dụng có điều chỉnh); B15, B16 HOLD. Mã Bxx chỉ là mã tham chiếu gói, không phải ID SLM. Không cấp quyền triển khai.
- Quy phạm đã đối chiếu trên main: AGENTS v2.0.0 (blob 1a88372cc54a63c300fc6e787598a0417818a94c), SLM Master Plan v2.0.0 (blob c073d2f2bae10f352b793a9846c856df5ca4eeda), SLM Content Standard v1.0 (blob 685cdcca9c8179df7be837321220ee3a9c29335a). Những nhãn Core/Vận dụng/Ôn thi và vị trí SGK dưới đây là đề xuất, chưa được xác minh trang sách.
- Đã đối chiếu đề cương R1, trích xuất nội bộ và EXAM25-02 (đề tự biên soạn, không phải đề chính thức). Chưa có bản PDF SGK/SBT và 8 PDF bổ sung trong môi trường này: không xác nhận trích dẫn trang, độ phổ biến, phân loại Core hay điều kiện mở HOLD dựa trên nguồn chưa đọc.
- Quy tắc cho mọi rubric: công nhận phương pháp khác đúng, chia điểm theo bước tương đương; điểm tự đối chiếu không phải điểm chấm tự động. Metadata và đặc tả hình không đưa vào đề học sinh. Không hiện sẵn kết luận/hình lời giải trong đề. Tái sử dụng nguồn B06–B08, không tự tạo ID nếu đã tồn tại, không ghi đè lịch sử.
- SELF_QA: kiểm phép biến đổi, miền, nghiệm, số liệu, tọa độ và tổng điểm; INDEPENDENT_REVIEW: PENDING; CONTENT_READY: NO; RELEASE_AUTHORIZATION: NO; MASTERY_ACTIVATION: NO.

## 1. Bảng tóm tắt quyết định B01–B16

| Mã bản thảo | Quyết định | Lớp dự kiến | Bài / Chương SGK KNTT dự kiến | Nhóm | Vai trò dự kiến & mục đích | Nguồn & đối chiếu cụ thể |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **B01** | **SOẠN** | 9 | Tập 1, Chương III, Bài 9 (*Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai*) | `RAD-MULTI + RAD-SOLVE` | Ôn thi / Vận dụng (biểu thức căn nhiều ý: ĐKXĐ, rút gọn, thay số, giải điều kiện kèm kiểm miền) | SGK Toán 9 KNTT T1 – Bài 9; khác `G9-CHIII-B08-W01`, `G9-CHIII-B09-W01`, `11-ENT-01`. Chưa có 8 PDF Owner để ghi số câu. |
| **B02** | **SOẠN** | 9 | Tập 1, Chương III (Bài 9) kết hợp Chương II (Bài 5–6) | `RAD-MULTI + RAD-COMP` | Vận dụng / Ôn thi (cấu trúc khác B01; so sánh biểu thức sau rút gọn và giải bất đẳng thức chứa căn, xử lý dấu và miền) | SGK Toán 9 KNTT T1 – Bài 5, 6, 9; khắc phục thiếu hụt của `11-ENT-02` (chỉ so sánh hai căn số). |
| **B03** | **SOẠN** | 9 | Tập 1, Chương III, Bài 9 (mở rộng vận dụng) | `RAD-INT` | Vận dụng / Ôn thi (**không gọi là Core**; tìm toàn bộ \(x \in \mathbb{Z}\) để biểu thức nguyên, loại nghiệm vi phạm ĐKXĐ) | Dạng vận dụng dựa trên kiến thức căn thức Bài 9; cần bằng chứng từ tài liệu luyện tập/đề có nguồn; khác `11-CH-01`, `EXAM25-02:I.2`. Chờ chốt vai trò bằng 8 PDF Owner. |
| **B04** | **SOẠN** | 8 | Tập 2, Chương IX, Bài 34 (*Ba trường hợp đồng dạng của hai tam giác*) | `SIM-CHAIN` | Core / Vận dụng thấp (chuỗi đồng dạng \(\triangle ABD \sim \triangle ACB\) suy hệ thức tích, nối sang \(\triangle ABM \sim \triangle ACN\)) | SGK Toán 8 KNTT T2 – Bài 34; khác cấu hình đường cao tam giác vuông ở `G8-CHIX-B36-W01`. |
| **B05** | **SOẠN** | 9 | Tập 2, Chương IX, Bài 27 (*Góc nội tiếp*), Bài 29 (*Tứ giác nội tiếp*) | `CIR-SIM + GEO-PROOF + CIR-CYCLIC` | Vận dụng / Ôn thi (tổng hợp 4 ý: tứ giác nội tiếp \(\to\) đồng dạng \(\to\) hai hệ thức tích bằng chứng minh trực tiếp) | SGK Toán 9 KNTT T2 – Bài 27, 29; không lặp `WX19-CIR-002`, `G9-CHIX-B29-W01`, `G9-CHV-B16-W01`. Đã đối chiếu EXAM25-02:IV (đề tự biên soạn SLM): tiếp tuyến và cát tuyến, khác cấu hình dây vuông góc ở đây. |
| **B06** | **TÁI SỬ DỤNG (có điều chỉnh)** | 9 | Tập 1, Chương I, Bài 2 (*Giải hệ hai phương trình bậc nhất hai ẩn*) | `SYS-SUB` | Core (nhận diện vì sao chọn phương pháp thế, giải và kiểm cặp nghiệm) | Tái sử dụng nguồn cũ `09-WR-06` (không tạo thêm từ `09-WR-03`); SGK Toán 9 KNTT T1 – Bài 2. |
| **B07** | **TÁI SỬ DỤNG (có điều chỉnh)** | 9 | Tập 1, Chương I, Bài 2 (*Giải hệ hai phương trình bậc nhất hai ẩn*) | `SYS-TRANS` | Core (khử mẫu hằng số đưa về hệ chuẩn, giải hệ và kiểm nghiệm phân số) | Tái sử dụng nguồn cũ `09-WR-05`; khác `G9-CHI-B02-W01` (khai triển ngoặc). SGK Toán 9 KNTT T1 – Bài 2. |
| **B08** | **TÁI SỬ DỤNG (có điều chỉnh)** | 9 | Tập 1, Chương I, Bài 3 (*Giải bài toán bằng cách lập hệ phương trình*) | `MODEL-ONE` | Core (mô hình hóa số có hai chữ số, miền chữ số nguyên, kiểm lại số gốc) | Tái sử dụng nguồn cũ `09-ENT-02`; không lặp bài vé/chuyển động/năng suất hiện có. SGK Toán 9 KNTT T1 – Bài 3. |
| **B09** | **SOẠN** | 8 | Tập 2, Chương VII, Bài 28 (*Hàm số bậc nhất và đồ thị*) & Bài 29 (*Hệ số góc*) | `FUN-FIT` | Core / Vận dụng (lập phương trình đường thẳng qua hai điểm có hoành độ khác nhau, giải tìm \(a, b\), ứng dụng thực tế) | SGK Toán 8 KNTT T2 – Bài 28, 29; khác `G8-CHVII-B29-W02` (cho trước hệ số góc và 1 điểm). |
| **B10** | **SOẠN** | 9 | Tập 2, Chương VI, Bài 18 (*Hàm số \(y = ax^2\)*) & Bài 19 (*Phương trình bậc hai*) | `FUN-PARA` | Core / Vận dụng (tương giao \(y = \frac{1}{2}x^2\) và \(y = x + 4\), tính độ dài \(AB\) và diện tích \(\triangle OAB\), không ép tham số) | SGK Toán 9 KNTT T2 – Bài 18, 19; khác `G9-CHVI-B18-W02`, `EXAM25-02` (\(y=x^2, y=2x+3\)) và `10-CH-01`. |
| **B11** | **SOẠN** | 9 | Tập 2, Chương VI, Bài 19 (*Phương trình bậc hai một ẩn*) | `QUAD-DISC` | Core (nhận diện \(a \neq 0\) và đủ ba trường hợp \(\Delta > 0\), \(\Delta = 0\), \(\Delta < 0\); không biện luận tham số) | SGK Toán 9 KNTT T2 – Bài 19; phát triển toàn diện từ `12-WR-03/04`, khác mô hình 2 trường hợp ở `G9-CHVI-B19-W02`. |
| **B12** | **SOẠN** | 6 | Tập 2, Chương VII, Bài 31 (*Một số bài toán về tỉ số và tỉ số phần trăm*) | `RAT-MAP` | Vận dụng / Liên hệ thực tiễn (đọc tỉ lệ bản đồ, đổi đơn vị, tính khoảng cách thực \(\leftrightarrow\) bản đồ) | SGK Toán 6 KNTT T2 – Bài 31 (đối chiếu vị trí và nội dung thực tế); liên hệ Chương VI Toán 7 KNTT (Tỉ lệ thức). Chờ 8 PDF Owner chốt lớp 6 hay 7. |
| **B13** | **SOẠN** | 6 | Tập 2, Chương VII, Bài 31 (*Một số bài toán về tỉ số và tỉ số phần trăm*) | `MODEL-PCT` | Core / Vận dụng (tăng rồi giảm phần trăm liên tiếp, xác định đúng giá trị gốc từng lần, giải thích vì sao không cộng/trừ tỉ lệ) | SGK Toán 6 KNTT T2 – Bài 31; khác `WX02-NUM-002`, `G6-CHVII-B31-W01/02` (chỉ 1 lần giảm/tính ngược). |
| **B14** | **SOẠN** | 8 | Tập 1, Chương II, Bài 6 (*Hiệu hai bình phương. Bình phương của một tổng hay một hiệu*) | `IDN-PROOF` | Vận dụng (chứng minh đẳng thức Brahmagupta–Fibonacci, ứng dụng viết tích số thành tổng hai bình phương) | SGK Toán 8 KNTT T1 – Bài 6; không dùng điều kiện \(a+b+c=0\) như `05-CH-01`. |
| **B15** | **HOLD** | 8 | Chưa chốt (ngoài Core Chương I Bài 5) | `FAC-DIV` | Phân tích đa thức thành nhân tử để chứng minh chia hết cho đa thức khác đơn thức | **HOLD:** SGK Toán 8 KNTT chỉ dạy chia đa thức cho đơn thức (Bài 5); chưa có 8 PDF Owner để xác nhận phạm vi vận dụng cho chia hết đa thức với đa thức. |
| **B16** | **HOLD** | 8–9 | Chưa chốt | `OPT-ALG` | Cực trị đại số khác hoàn thành bình phương và cực trị tích/tổng cố định (không ép Cauchy) | **HOLD:** Chưa có 8 PDF Owner hoặc đề tuyển sinh 10 chính thức trong phiên để chỉ rõ một cấu trúc cực trị thường dùng ngoài `G8-CHII-B06-W01`, `G9-CHII-B05-W02`, `EXAM25-01/02`. |

---

## 2. Chi tiết các bài SOẠN mới và TÁI SỬ DỤNG (có điều chỉnh)

### B01 · Rút gọn biểu thức chứa căn và giải phương trình theo miền
- **Vai trò:** Tự luận thông thường – Vận dụng / Ôn thi (dự kiến).
- **Lớp / Nhóm:** Lớp 9 · `RAD-MULTI + RAD-SOLVE`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 9 KNTT Tập 1, Chương III, Bài 9. Khác `G9-CHIII-B08-W01`, `G9-CHIII-B09-W01` (bổ sung phép chia phân thức căn + giải điều kiện có đối chiếu nghiệm ngoại lai) và khác `11-ENT-01` (không dùng phương trình vô tỉ bình phương hai vế).

#### Đề bài
Cho biểu thức:
\[
P = \left( \frac{\sqrt{x}+2}{\sqrt{x}-2} - \frac{\sqrt{x}-2}{\sqrt{x}+2} - \frac{4\sqrt{x}}{x-4} \right) : \frac{4}{\sqrt{x}+2}.
\]

a) Tìm điều kiện xác định của biểu thức \(P\) và rút gọn \(P\).  
b) Tính giá trị của \(P\) tại \(x = 16\).  
c) Tìm \(x\) để \(P = \frac{3}{2}\).  
d) Hỏi có tồn tại giá trị nào của \(x\) thỏa mãn điều kiện xác định sao cho \(P = \frac{1}{2}\) hay không? Vì sao?

#### Đáp án cuối
- a) ĐKXĐ: \(x \ge 0\) và \(x \neq 4\); rút gọn \(P = \dfrac{\sqrt{x}}{\sqrt{x}-2}\).
- b) Tại \(x = 16\): \(P = 2\).
- c) \(x = 36\).
- d) Không tồn tại giá trị \(x\) nào thỏa mãn.

#### Lời giải đầy đủ
**a) Tìm ĐKXĐ và rút gọn \(P\):**
- Để căn thức \(\sqrt{x}\) có nghĩa cần \(x \ge 0\).
- Để các mẫu thức khác \(0\) cần \(\sqrt{x}-2 \neq 0\), \(\sqrt{x}+2 \neq 0\), và \(x-4 \neq 0\). Vì \(\sqrt{x} \ge 0\) nên \(\sqrt{x}+2 \ge 2 > 0\) luôn đúng; do đó ta chỉ cần \(\sqrt{x} \neq 2 \Leftrightarrow x \neq 4\).
- Phân thức chia \(\dfrac{4}{\sqrt{x}+2}\) luôn khác \(0\).
- Vậy điều kiện xác định của \(P\) là \(x \ge 0,\ x \neq 4\).

Với \(x \ge 0,\ x \neq 4\), ta quy đồng biểu thức trong ngoặc với mẫu thức chung \(x-4 = (\sqrt{x}-2)(\sqrt{x}+2)\):
\[
\begin{aligned}
P &= \left[ \frac{(\sqrt{x}+2)^2 - (\sqrt{x}-2)^2 - 4\sqrt{x}}{(\sqrt{x}-2)(\sqrt{x}+2)} \right] \cdot \frac{\sqrt{x}+2}{4} \\
&= \frac{(x + 4\sqrt{x} + 4) - (x - 4\sqrt{x} + 4) - 4\sqrt{x}}{(\sqrt{x}-2)(\sqrt{x}+2)} \cdot \frac{\sqrt{x}+2}{4} \\
&= \frac{8\sqrt{x} - 4\sqrt{x}}{(\sqrt{x}-2)(\sqrt{x}+2)} \cdot \frac{\sqrt{x}+2}{4} \\
&= \frac{4\sqrt{x}}{(\sqrt{x}-2)(\sqrt{x}+2)} \cdot \frac{\sqrt{x}+2}{4} = \frac{\sqrt{x}}{\sqrt{x}-2}.
\end{aligned}
\]

**b) Tính giá trị của \(P\) tại \(x = 16\):**
Giá trị \(x = 16\) thỏa mãn điều kiện xác định (\(16 \ge 0,\ 16 \neq 4\)). Thay \(x = 16\) vào biểu thức rút gọn:
\[
P = \frac{\sqrt{16}}{\sqrt{16}-2} = \frac{4}{4-2} = \frac{4}{2} = 2.
\]

**c) Tìm \(x\) để \(P = \frac{3}{2}\):**
Với \(x \ge 0,\ x \neq 4\):
\[
\frac{\sqrt{x}}{\sqrt{x}-2} = \frac{3}{2} \iff 2\sqrt{x} = 3(\sqrt{x}-2) \iff 2\sqrt{x} = 3\sqrt{x} - 6 \iff \sqrt{x} = 6 \iff x = 36.
\]
Giá trị \(x = 36\) thỏa mãn điều kiện xác định (\(36 \ge 0,\ 36 \neq 4\)). Vậy \(x = 36\).

**d) Xét \(P = \frac{1}{2}\):**
Giả sử tồn tại \(x \ge 0,\ x \neq 4\) sao cho:
\[
\frac{\sqrt{x}}{\sqrt{x}-2} = \frac{1}{2} \iff 2\sqrt{x} = \sqrt{x}-2 \iff \sqrt{x} = -2.
\]
Điều này vô lí vì \(\sqrt{x} \ge 0\) với mọi \(x \ge 0\). Do đó không tồn tại giá trị nào của \(x\) thỏa mãn điều kiện xác định để \(P = \frac{1}{2}\).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,50 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Nêu đúng ĐKXĐ \(x \ge 0,\ x \neq 4\) | 0,25 |
| a | Quy đồng, khai triển tử số đúng (chấp nhận dùng hiệu hai bình phương \((a+b)^2-(a-b)^2=4ab\)) | 0,50 |
| a | Chuyển phép chia thành nhân nghịch đảo và rút gọn đúng \(P = \frac{\sqrt{x}}{\sqrt{x}-2}\) | 0,25 |
| b | Kiểm tra \(x=16\) thỏa ĐKXĐ và tính đúng \(P=2\) | 0,50 |
| c | Giải đúng \(\sqrt{x}=6 \Rightarrow x=36\) và kết luận đối chiếu ĐKXĐ | 0,50 |
| d | Biến đổi ra \(\sqrt{x}=-2\) và giải thích mâu thuẫn với \(\sqrt{x}\ge 0\) | 0,50 |

- **Gợi ý:** Ở ý a), có thể nhận ra \((\sqrt{x}+2)^2 - (\sqrt{x}-2)^2 = 8\sqrt{x}\) nhờ hằng đẳng thức \(A^2 - B^2 = (A-B)(A+B)\) để giảm nhầm dấu.
- **Lỗi thường gặp:** Quên đổi dấu cả cụm \(-(x - 4\sqrt{x} + 4)\); quên ghi điều kiện \(x \ge 0\) hoặc quên đối chiếu ĐKXĐ sau khi giải; ở ý d) bình phương hai vế của \(\sqrt{x} = -2\) ra \(x = 4\) mà không loại (vừa sai dấu, vừa vi phạm \(x \neq 4\)).

---

### B02 · Rút gọn biểu thức chứa căn, so sánh và giải bất đẳng thức
- **Vai trò:** Tự luận thông thường – Vận dụng / Ôn thi (dự kiến).
- **Lớp / Nhóm:** Lớp 9 · `RAD-MULTI + RAD-COMP`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 9 KNTT Tập 1, Chương II (Bài 5, 6) và Chương III (Bài 9). Khác B01 về cấu trúc (ý cuối xử lý bất đẳng thức và chặn giá trị thay vì giải phương trình bằng hằng số); khắc phục `11-ENT-02` vốn chỉ so sánh căn số.

#### Đề bài
Cho biểu thức:
\[
M = \left( \frac{\sqrt{x}}{\sqrt{x}+1} + \frac{\sqrt{x}}{\sqrt{x}-1} - \frac{2\sqrt{x}}{x-1} \right) : \frac{2\sqrt{x}}{\sqrt{x}+2}.
\]

a) Tìm điều kiện xác định của \(M\) và rút gọn \(M\).  
b) Chứng minh rằng \(1 < M < 2\) với mọi \(x\) thỏa mãn điều kiện xác định.  
c) Tìm tất cả các giá trị của \(x\) thỏa mãn điều kiện xác định sao cho \(M < \frac{4}{3}\).

#### Đáp án cuối
- a) ĐKXĐ: \(x > 0\) và \(x \neq 1\); rút gọn \(M = \dfrac{\sqrt{x}+2}{\sqrt{x}+1}\).
- b) \(M - 1 = \dfrac{1}{\sqrt{x}+1} > 0\) và \(M - 2 = \dfrac{-\sqrt{x}}{\sqrt{x}+1} < 0\) với mọi \(x > 0,\ x \neq 1\).
- c) \(x > 4\).

#### Lời giải đầy đủ
**a) Tìm ĐKXĐ và rút gọn \(M\):**
- Điều kiện để \(\sqrt{x}\) có nghĩa: \(x \ge 0\).
- Điều kiện để các mẫu số khác \(0\): \(\sqrt{x}+1 \neq 0\) (luôn đúng), \(\sqrt{x}-1 \neq 0 \Leftrightarrow x \neq 1\), \(x-1 \neq 0 \Leftrightarrow x \neq 1\), và \(\sqrt{x}+2 \neq 0\) (luôn đúng).
- Điều kiện để phân thức chia \(\dfrac{2\sqrt{x}}{\sqrt{x}+2} \neq 0\): \(2\sqrt{x} \neq 0 \Leftrightarrow x \neq 0\).
- Kết hợp lại, điều kiện xác định là \(x > 0,\ x \neq 1\).

Với \(x > 0,\ x \neq 1\):
\[
\begin{aligned}
M &= \frac{\sqrt{x}(\sqrt{x}-1) + \sqrt{x}(\sqrt{x}+1) - 2\sqrt{x}}{(\sqrt{x}+1)(\sqrt{x}-1)} \cdot \frac{\sqrt{x}+2}{2\sqrt{x}} \\
&= \frac{(x - \sqrt{x}) + (x + \sqrt{x}) - 2\sqrt{x}}{(\sqrt{x}+1)(\sqrt{x}-1)} \cdot \frac{\sqrt{x}+2}{2\sqrt{x}} \\
&= \frac{2x - 2\sqrt{x}}{(\sqrt{x}+1)(\sqrt{x}-1)} \cdot \frac{\sqrt{x}+2}{2\sqrt{x}} \\
&= \frac{2\sqrt{x}(\sqrt{x}-1)}{(\sqrt{x}+1)(\sqrt{x}-1)} \cdot \frac{\sqrt{x}+2}{2\sqrt{x}} = \frac{\sqrt{x}+2}{\sqrt{x}+1}.
\end{aligned}
\]

**b) Chứng minh \(1 < M < 2\) với mọi \(x > 0,\ x \neq 1\):**
Ta xét hiệu của \(M\) với \(1\) và với \(2\):
- \(M - 1 = \dfrac{\sqrt{x}+2}{\sqrt{x}+1} - 1 = \dfrac{\sqrt{x}+2-(\sqrt{x}+1)}{\sqrt{x}+1} = \dfrac{1}{\sqrt{x}+1}\). Vì \(\sqrt{x} > 0\) nên \(\sqrt{x}+1 > 0\), suy ra \(M - 1 > 0\), tức là \(M > 1\).
- \(M - 2 = \dfrac{\sqrt{x}+2}{\sqrt{x}+1} - 2 = \dfrac{\sqrt{x}+2-2(\sqrt{x}+1)}{\sqrt{x}+1} = \dfrac{-\sqrt{x}}{\sqrt{x}+1}\). Vì \(x > 0\) nên \(-\sqrt{x} < 0\) và \(\sqrt{x}+1 > 0\), suy ra \(M - 2 < 0\), tức là \(M < 2\).

Vậy \(1 < M < 2\) với mọi \(x > 0,\ x \neq 1\).

**c) Tìm \(x\) để \(M < \frac{4}{3}\):**
Với \(x > 0,\ x \neq 1\):
\[
\frac{\sqrt{x}+2}{\sqrt{x}+1} < \frac{4}{3} \iff \frac{\sqrt{x}+2}{\sqrt{x}+1} - \frac{4}{3} < 0 \iff \frac{3(\sqrt{x}+2) - 4(\sqrt{x}+1)}{3(\sqrt{x}+1)} < 0 \iff \frac{2 - \sqrt{x}}{3(\sqrt{x}+1)} < 0.
\]
Vì \(3(\sqrt{x}+1) > 0\) với mọi \(x > 0\) nên bất phương trình tương đương với:
\[
2 - \sqrt{x} < 0 \iff \sqrt{x} > 2 \iff x > 4.
\]
Đối chiếu ĐKXĐ (\(x > 0,\ x \neq 1\)): mọi \(x > 4\) đều thỏa mãn. Vậy \(x > 4\).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,50 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Nêu đúng ĐKXĐ \(x > 0,\ x \neq 1\) (bắt buộc chỉ ra \(x \neq 0\) từ phân thức chia) | 0,50 |
| a | Quy đồng, đặt nhân tử chung \(2\sqrt{x}(\sqrt{x}-1)\) và rút gọn đúng \(M = \frac{\sqrt{x}+2}{\sqrt{x}+1}\) | 0,50 |
| b | Xét hiệu chứng minh đúng \(M > 1\) (lập luận mẫu dương) | 0,40 |
| b | Xét hiệu chứng minh đúng \(M < 2\) (lập luận \(\sqrt{x} > 0\), không dùng \(\ge\) thiếu chặt chẽ) | 0,35 |
| c | Biến đổi đúng bất phương trình về \(2-\sqrt{x}<0\), giải \(x>4\) và kết luận đúng | 0,75 |

- **Gợi ý:** Khi so sánh phân thức chứa căn với một hằng số, hãy xét hiệu và luôn kiểm tra dấu của mẫu thức trước khi bỏ mẫu.
- **Lỗi thường gặp:** Thiếu điều kiện \(x \neq 0\) (ghi nhầm \(x \ge 0,\ x \neq 1\), dẫn đến ở ý b) chỉ có \(M \le 2\) thay vì \(M < 2\)); quy đồng quên nhân thêm \(3(\sqrt{x}+1)\) ở mẫu hoặc đổi chiều bất đẳng thức sai.

---

### B03 · Tìm tất cả các giá trị nguyên của \(x\) để biểu thức chứa căn nhận giá trị nguyên
- **Vai trò:** Tự luận thông thường – Vận dụng / Ôn thi (dự kiến; **không xếp vào Core**, cần chốt theo 8 PDF Owner).
- **Lớp / Nhóm:** Lớp 9 · `RAD-INT`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Phát triển trên nền Bài 9 SGK Toán 9 KNTT T1 và kỹ thuật ước số trong ôn thi vào 10. Khác hẳn `11-CH-01` và `EXAM25-02:I.2` (không chỉ liệt kê số chính phương).

#### Đề bài
Cho biểu thức:
\[
K = \frac{x + 5\sqrt{x} - 14}{x - \sqrt{x} - 2}.
\]

a) Tìm điều kiện xác định của \(K\) và rút gọn biểu thức \(K\).  
b) Tìm tất cả các số nguyên \(x\) thỏa mãn điều kiện xác định sao cho \(K\) nhận giá trị là một số nguyên.

#### Đáp án cuối
- a) ĐKXĐ: \(x \ge 0\) và \(x \neq 4\); rút gọn \(K = \dfrac{\sqrt{x}+7}{\sqrt{x}+1}\).
- b) \(x \in \{0;\ 1;\ 25\}\).

#### Lời giải đầy đủ
**a) Tìm ĐKXĐ và rút gọn \(K\):**
- Điều kiện để \(\sqrt{x}\) có nghĩa là \(x \ge 0\).
- Ta phân tích mẫu thức thành nhân tử:
  \[
x - \sqrt{x} - 2 = (\sqrt{x})^2 - 2\sqrt{x} + \sqrt{x} - 2 = (\sqrt{x}-2)(\sqrt{x}+1).
\]
  Vì \(\sqrt{x} \ge 0\) nên \(\sqrt{x}+1 \ge 1 > 0\) (luôn khác \(0\)). Vậy mẫu thức khác \(0\) khi và chỉ khi \(\sqrt{x}-2 \neq 0 \Leftrightarrow x \neq 4\).
- Vậy điều kiện xác định của \(K\) là \(x \ge 0,\ x \neq 4\).

Phân tích tử thức thành nhân tử:
\[
x + 5\sqrt{x} - 14 = (\sqrt{x})^2 + 7\sqrt{x} - 2\sqrt{x} - 14 = (\sqrt{x}+7)(\sqrt{x}-2).
\]
Với \(x \ge 0,\ x \neq 4\), ta rút gọn:
\[
K = \frac{(\sqrt{x}+7)(\sqrt{x}-2)}{(\sqrt{x}+1)(\sqrt{x}-2)} = \frac{\sqrt{x}+7}{\sqrt{x}+1}.
\]

**b) Tìm tất cả các số nguyên \(x\) để \(K\) nguyên:**
Tách phần nguyên của biểu thức rút gọn:
\[
K = \frac{(\sqrt{x}+1) + 6}{\sqrt{x}+1} = 1 + \frac{6}{\sqrt{x}+1}.
\]
Vì \(x \in \mathbb{Z},\ x \ge 0\), ta cần \(K \in \mathbb{Z}\), tức là \(\dfrac{6}{\sqrt{x}+1} \in \mathbb{Z}\).

Vì \(\sqrt{x}+1\ge 1\), ta có \(0<\dfrac{6}{\sqrt{x}+1}\le 6\). Đặt \(m=K-1\). Nếu \(K\) nguyên thì \(m\in\{1;2;3;4;5;6\}\).

Với từng giá trị \(m\) trong tập trên:
\[
\frac{6}{\sqrt{x}+1}=m\iff \sqrt{x}=\frac{6}{m}-1.
\]
Vế phải không âm trong cả sáu trường hợp, nên bình phương hai vế là phép biến đổi tương đương.

| \(m\) | \(1\) | \(2\) | \(3\) | \(4\) | \(5\) | \(6\) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| \(\sqrt{x}\) | \(5\) | \(2\) | \(1\) | \(\frac12\) | \(\frac15\) | \(0\) |
| \(x\) | \(25\) | \(4\) | \(1\) | \(\frac14\) | \(\frac1{25}\) | \(0\) |
| Kết luận | Nhận | Loại: không xác định | Nhận | Loại: không nguyên | Loại: không nguyên | Nhận |

Thử lại trong biểu thức đã rút gọn với các giá trị thỏa mãn ĐKXĐ: \(K(0)=7\), \(K(1)=4\), \(K(25)=2\). Các giá trị này đều nguyên.

Vậy tập hợp các số nguyên \(x\) cần tìm là \(\{0;1;25\}\). Không còn trường hợp khác vì đã xét hết mọi giá trị nguyên có thể của \(m\).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,00 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Phân tích mẫu thức đúng và nêu ĐKXĐ \(x\ge0,\ x\ne4\) | 0,40 |
| a | Rút gọn đúng \(K=\frac{\sqrt{x}+7}{\sqrt{x}+1}\) | 0,40 |
| b | Tách \(K=1+\frac{6}{\sqrt{x}+1}\) | 0,25 |
| b | Giới hạn được đầy đủ các khả năng của \(m\) | 0,35 |
| b | Xét hết các khả năng và tính đúng giá trị \(x\) tương ứng | 0,40 |
| b | Loại đúng \(x=4,\frac14,\frac1{25}\); kiểm và kết luận đúng | 0,20 |

Chấp nhận cách khác đúng, chẳng hạn chứng minh từ \(K\) nguyên suy ra \(\sqrt{x}\) hữu tỉ, sau đó chứng minh căn bậc hai hữu tỉ của số nguyên không âm phải là số nguyên và xét các ước dương của \(6\).

- **Gợi ý:** Tách \(K\) thành \(1\) cộng một phân thức; tìm giới hạn của phân thức đó trước khi xét tính nguyên.
- **Lỗi thường gặp:** Cho rằng \(x\) nguyên thì \(\sqrt{x}\) nguyên (chẳng hạn \(\sqrt2\) không nguyên); thử một vài số chính phương rồi kết luận thiếu căn cứ; quên loại \(x=4\).

---

### B04 · Chuỗi tam giác đồng dạng và hệ thức tích (cấu hình khác đường cao tam giác vuông)
- **Vai trò:** Tự luận thông thường – Core / Vận dụng thấp (dự kiến).
- **Lớp / Nhóm:** Lớp 8 · `SIM-CHAIN`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 8 KNTT Tập 2, Chương IX, Bài 34 (*Ba trường hợp đồng dạng của hai tam giác*). Khác cấu hình đường cao trong tam giác vuông của `G8-CHIX-B36-W01`.

#### Đề bài
Cho tam giác nhọn \(ABC\) không cân có \(AB < AC\). Trên cạnh \(AC\), lấy điểm \(D\) sao cho \(\widehat{ABD} = \widehat{ACB}\). Gọi \(M\) là trung điểm của đoạn thẳng \(BD\) và \(N\) là trung điểm của đoạn thẳng \(BC\).

a) Chứng minh \(\triangle ABD \sim \triangle ACB\), từ đó suy ra \(AB^2 = AD \cdot AC\).  
b) Chứng minh \(\triangle ABM \sim \triangle ACN\).  
c) Chứng minh \(AM \cdot AC = AN \cdot AB\) và \(\widehat{BAM} = \widehat{CAN}\).

#### Đặc tả hình vẽ (Figure spec) & kiểm chứng tránh suy biến
- **Yếu tố cho trước:** \(\triangle ABC\) nhọn, không cân, \(AB < AC\); điểm \(D \in AC\) (\(D\) nằm giữa \(A\) và \(C\)) sao cho \(\widehat{ABD} = \widehat{ACB}\); \(M\) là trung điểm \(BD\), \(N\) là trung điểm \(BC\).
- **Điều kiện tránh suy biến:** Vì \(AB < AC\) nên trong \(\triangle ABC\) ta có \(\widehat{ACB} < \widehat{ABC}\), do đó tia \(BD\) nằm giữa hai tia \(BA\) và \(BC\), đảm bảo điểm \(D\) tồn tại duy nhất ở bên trong đoạn thẳng \(AC\). Chọn tam giác nhọn không cân để tránh \(M, N\) hay \(D\) rơi vào vị trí đặc biệt gây ngộ nhận.
- **Tọa độ mẫu chính xác để vẽ hình (được kiểm tra tọa độ):**
  - \(A(0;\ 0)\), \(B(3;\ 3\sqrt{3}) \approx (3;\ 5{,}20)\), \(C(9;\ 0)\), \(D(4;\ 0)\).
  - Kiểm tra: \(AB = 6\), \(AC = 9\), \(BC = \sqrt{63} \approx 7{,}94\); \(\widehat{A} = 60^\circ\), \(\widehat{B} \approx 79{,}11^\circ\), \(\widehat{C} \approx 40{,}89^\circ\) (tam giác nhọn không cân, \(AB < AC\)).
  - \(AD = 4 < 9\), \(\widehat{ABD} \approx 40{,}89^\circ = \widehat{ACB}\).
  - Trung điểm \(M(3{,}5;\ 1{,}5\sqrt{3}) \approx (3{,}5;\ 2{,}60)\) của \(BD\); trung điểm \(N(6;\ 1{,}5\sqrt{3}) \approx (6;\ 2{,}60)\) của \(BC\).
- **Phân biệt trên hình vẽ:** Vẽ nét liền mảnh cho \(BD, AM, AN\); ký hiệu bằng nhau (một cung nhỏ) cho \(\widehat{ABD}\) và \(\widehat{ACB}\), ký hiệu trung điểm trên \(BD\) và \(BC\). **Không** đánh dấu \(\widehat{BAM} = \widehat{CAN}\) trên hình đề bài.

#### Đáp án cuối
- a) \(\triangle ABD \sim \triangle ACB\) (g.g) \(\Rightarrow AB^2 = AD \cdot AC\).
- b) \(\triangle ABM \sim \triangle ACN\) (c.g.c).
- c) Từ \(\triangle ABM \sim \triangle ACN\) suy ra \(AM \cdot AC = AN \cdot AB\) và \(\widehat{BAM} = \widehat{CAN}\).

#### Lời giải đầy đủ
**a) Chứng minh \(\triangle ABD \sim \triangle ACB\) và \(AB^2 = AD \cdot AC\):**
Xét \(\triangle ABD\) và \(\triangle ACB\), ta có:
- \(\widehat{A}\) chung (tức \(\widehat{BAD} = \widehat{CAB}\));
- \(\widehat{ABD} = \widehat{ACB}\) (giả thiết).

Suy ra \(\triangle ABD \sim \triangle ACB\) (g.g).  
Từ các cặp cạnh tương ứng tỉ lệ, ta được:
\[
\frac{AB}{AC} = \frac{AD}{AB} \implies AB^2 = AD \cdot AC.
\]

**b) Chứng minh \(\triangle ABM \sim \triangle ACN\):**
Vì \(\triangle ABD \sim \triangle ACB\) (chứng minh trên), ta có:
\[
\frac{AB}{AC} = \frac{BD}{CB}.
\]
Vì \(M\) là trung điểm của \(BD\) và \(N\) là trung điểm của \(BC\) nên \(BD = 2BM\) và \(CB = 2CN\). Do đó:
\[
\frac{AB}{AC} = \frac{2BM}{2CN} = \frac{BM}{CN}.
\]
Xét \(\triangle ABM\) và \(\triangle ACN\), ta có:
- \(\dfrac{AB}{AC} = \dfrac{BM}{CN}\) (chứng minh trên);
- \(\widehat{ABM} = \widehat{ACN}\) (chính là \(\widehat{ABD} = \widehat{ACB}\) theo giả thiết).

Suy ra \(\triangle ABM \sim \triangle ACN\) (c.g.c).

**c) Chứng minh \(AM \cdot AC = AN \cdot AB\) và \(\widehat{BAM} = \widehat{CAN}\):**
Vì \(\triangle ABM \sim \triangle ACN\) (chứng minh ở ý b), ta suy ra hai hệ quả trực tiếp:
- Các cạnh tương ứng tỉ lệ: \(\dfrac{AM}{AN} = \dfrac{AB}{AC} \implies AM \cdot AC = AN \cdot AB\).
- Hai góc tương ứng bằng nhau: \(\widehat{BAM} = \widehat{CAN}\).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,50 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Chỉ đúng 2 cặp góc tương ứng bằng nhau, kết luận \(\triangle ABD \sim \triangle ACB\) (đúng thứ tự đỉnh) | 0,75 |
| a | Lập đúng tỉ số \(\frac{AB}{AC} = \frac{AD}{AB}\) và nhân chéo được \(AB^2 = AD \cdot AC\) | 0,25 |
| b | Từ câu a suy ra \(\frac{AB}{AC} = \frac{BD}{CB} = \frac{BM}{CN}\) có giải thích \(M, N\) là trung điểm | 0,50 |
| b | Nêu đúng góc xen giữa \(\widehat{ABM} = \widehat{ACN}\) và kết luận \(\triangle ABM \sim \triangle ACN\) (c.g.c) | 0,50 |
| c | Suy ra đúng \(AM \cdot AC = AN \cdot AB\) và \(\widehat{BAM} = \widehat{CAN}\) | 0,50 |

- **Gợi ý:** Khi đã có \(\triangle ABD \sim \triangle ACB\), hãy giữ nguyên thứ tự đỉnh tương ứng để đọc tỉ số \(BD/CB\) và dùng tính chất trung điểm thay thế bằng \(BM/CN\).
- **Lỗi thường gặp:** Viết sai thứ tự đỉnh (ví dụ \(\triangle ABD \sim \triangle ABC\)) dẫn đến tỉ số sai; chứng minh c.g.c nhưng chỉ kiểm tra tỉ lệ cạnh mà quên khẳng định góc xen giữa bằng nhau.

---

### B05 · Hình học tổng hợp đường tròn: tứ giác nội tiếp, đồng dạng và hệ thức tích
- **Vai trò:** Tự luận thông thường – Vận dụng / Ôn thi (dự kiến).
- **Lớp / Nhóm:** Lớp 9 · `CIR-SIM + GEO-PROOF + CIR-CYCLIC`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 9 KNTT Tập 2, Chương IX (Bài 27, 29) kết hợp tam giác đồng dạng lớp 8. Theo snapshot R0, khác `WX19-CIR-002`, `G9-CHIX-B29-W01` (\(CDHE\)), `G9-CHV-B16-W01`; đã đối chiếu EXAM25-02:IV (hai tiếp tuyến và cát tuyến, khác cấu hình đường kính và dây vuông góc). Chứng minh hệ thức tích trực tiếp bằng tam giác đồng dạng, không viện dẫn hệ thức tích hai dây như định lý Core.

#### Đề bài
Cho đường tròn \((O)\) đường kính \(AB = 2R\). Lấy điểm \(C\) trên đường tròn \((O)\) (\(C\) khác \(A, B\)) sao cho \(CA < CB\). Kẻ dây \(CD\) vuông góc với \(AB\) tại \(H\) (\(H \in AB\)). Trên cung nhỏ \(BC\), lấy điểm \(E\) (khác \(B\) và \(C\)). Gọi \(K\) là giao điểm của đoạn thẳng \(AE\) và dây \(CD\).

a) Chứng minh tứ giác \(BHKE\) nội tiếp đường tròn và xác định tâm của đường tròn đó.  
b) Chứng minh \(\triangle AHK \sim \triangle AEB\), từ đó suy ra \(AK \cdot AE = AH \cdot AB\).  
c) Chứng minh \(\triangle ACK \sim \triangle AEC\).  
d) Từ các kết quả trên, suy ra \(AC^2 = AK \cdot AE\) và \(AC^2 = AH \cdot AB\).

#### Đặc tả hình vẽ (Figure spec) & kiểm chứng tránh suy biến
- **Yếu tố cho trước:** Đường tròn \((O; R)\), đường kính \(AB\); điểm \(C \in (O)\) với \(CA < CB\) (nên \(H\) nằm giữa \(A\) và \(O\), tránh trùng tâm \(O\)); dây \(CD \perp AB\) tại \(H\); điểm \(E\) thuộc cung nhỏ \(BC\) (\(E \neq B, C\)); \(K = AE \cap CD\).
- **Điều kiện tránh suy biến:** Khi vẽ, chọn \(C\) trên nửa đường tròn phía trên \(AB\) (trường hợp đối xứng hoàn toàn tương tự). Do \(E\) thuộc cung nhỏ \(BC\), hai điểm \(A, E\) nằm hai phía khác nhau đối với đường thẳng \(CD\) (vì \(H\) nằm giữa \(A\) và \(B\), và cung nhỏ \(BC\) nằm cùng phía với \(B\) đối với \(CD\)), nên giao điểm \(K\) luôn nằm **bên trong** dây \(CH\) (trên đoạn \(CD\)) và không trùng \(H, C, D\).
- **Tọa độ mẫu chính xác để vẽ hình (được kiểm tra tọa độ, chọn \(R = 5\)):**
  - \(O(0;\ 0)\), \(A(-5;\ 0)\), \(B(5;\ 0)\).
  - \(C(-3;\ 4)\), \(D(-3;\ -4)\), \(H(-3;\ 0)\) (\(CA = 2\sqrt{5} < CB = 4\sqrt{5}\)).
  - \(E(4;\ 3)\) nằm trên cung nhỏ \(BC\) (vì \(4^2 + 3^2 = 25 = R^2\), hoành độ \(4 > -3\)).
  - \(K\left(-3;\ \frac{2}{3}\right)\) là giao điểm \(AE\) và \(CD\) (\(0 < \frac{2}{3} < 4\), nằm giữa \(H\) và \(C\)).
  - Tâm đường tròn ngoại tiếp tứ giác \(BHKE\) là trung điểm \(I\) của \(KB\): \(I\left(1;\ \frac{1}{3}\right)\), bán kính \(r = \frac{\sqrt{145}}{3}\) — khoảng cách \(IB = IH = IK = IE \approx 4{,}0139\).
- **Phân biệt trên hình vẽ:** Vẽ rõ \((O)\), đường kính \(AB\), dây \(CD\), đoạn \(AE\), các đoạn \(AC, AD, EB, BK\) và ký hiệu vuông góc tại \(H\); ghi rõ vị trí các điểm. Thông số tâm \(I\) và bán kính ở trên chỉ dùng để kiểm chứng hình lời giải, không hiện trong hình đề bài. **Không** vẽ sẵn đường tròn ngoại tiếp tứ giác \(BHKE\) để tránh lộ kết quả ý a).

#### Đáp án cuối
- a) Tứ giác \(BHKE\) nội tiếp đường tròn đường kính \(KB\), tâm là trung điểm của \(KB\).
- b) \(\triangle AHK \sim \triangle AEB\) (g.g) \(\Rightarrow AK \cdot AE = AH \cdot AB\).
- c) \(\triangle ACK \sim \triangle AEC\) (g.g).
- d) \(AC^2 = AK \cdot AE\) và \(AC^2 = AH \cdot AB\).

#### Lời giải đầy đủ
**a) Chứng minh tứ giác \(BHKE\) nội tiếp và xác định tâm:**
- Vì \(CD \perp AB\) tại \(H\) nên \(\widehat{KHB} = 90^\circ\).
- Vì \(E\) nằm trên đường tròn \((O)\) đường kính \(AB\) nên \(\widehat{AEB} = 90^\circ\) (góc nội tiếp chắn nửa đường tròn), hay \(\widehat{KEB} = 90^\circ\).
- Xét hai tam giác vuông \(\triangle KHB\) (vuông tại \(H\)) và \(\triangle KEB\) (vuông tại \(E\)): cả hai đều có chung cạnh huyền \(KB\). Gọi \(I\) là trung điểm của đoạn thẳng \(KB\), ta có:
  \[
IH = IE = IK = IB = \frac{KB}{2}.
\]
- Do đó bốn điểm \(B, H, K, E\) cùng nằm trên đường tròn tâm \(I\) đường kính \(KB\). Vậy tứ giác \(BHKE\) nội tiếp đường tròn tâm \(I\) là trung điểm của \(KB\).

**b) Chứng minh \(\triangle AHK \sim \triangle AEB\) và \(AK \cdot AE = AH \cdot AB\):**
Xét \(\triangle AHK\) và \(\triangle AEB\), ta có:
- \(\widehat{A}\) chung (tức \(\widehat{HAK} = \widehat{EAB}\));
- \(\widehat{AHK} = \widehat{AEB} = 90^\circ\) (do \(CD \perp AB\) và \(\widehat{AEB}\) chắn nửa đường tròn \((O)\)).

Suy ra \(\triangle AHK \sim \triangle AEB\) (g.g).  
Từ các cặp cạnh tương ứng tỉ lệ:
\[
\frac{AH}{AE} = \frac{AK}{AB} \implies AK \cdot AE = AH \cdot AB.
\]

**c) Chứng minh \(\triangle ACK \sim \triangle AEC\):**
- Trong đường tròn \((O)\), đường kính \(AB\) vuông góc với dây \(CD\) tại \(H\) nên \(H\) là trung điểm của \(CD\) (tính chất đường kính vuông góc với dây). Do đó \(AB\) là đường trung trực của đoạn thẳng \(CD\), suy ra \(AC = AD\).
- Vì hai dây \(AC\) và \(AD\) bằng nhau nên hai cung nhỏ \(\overset{\frown}{AC}\) và \(\overset{\frown}{AD}\) bằng nhau (\(\text{sđ}\overset{\frown}{AC} = \text{sđ}\overset{\frown}{AD}\)).
- Trong đường tròn \((O)\):
  - \(\widehat{ACK}\) (hay \(\widehat{ACD}\)) là góc nội tiếp chắn cung nhỏ \(\overset{\frown}{AD}\);
  - \(\widehat{AEC}\) là góc nội tiếp chắn cung nhỏ \(\overset{\frown}{AC}\).
  Vì \(\text{sđ}\overset{\frown}{AC} = \text{sđ}\overset{\frown}{AD}\) nên \(\widehat{ACK} = \widehat{AEC}\).
- Xét \(\triangle ACK\) và \(\triangle AEC\), ta có:
  - \(\widehat{CAK} = \widehat{EAC}\) (góc chung, vì \(K\) thuộc đoạn \(AE\));
  - \(\widehat{ACK} = \widehat{AEC}\) (chứng minh trên).

Suy ra \(\triangle ACK \sim \triangle AEC\) (g.g).

**d) Suy ra \(AC^2 = AK \cdot AE\) và \(AC^2 = AH \cdot AB\):**
- Từ \(\triangle ACK \sim \triangle AEC\) (ý c), ta có:
  \[
\frac{AC}{AE} = \frac{AK}{AC} \implies AC^2 = AK \cdot AE.
\]
- Kết hợp kết quả này với \(AK \cdot AE = AH \cdot AB\) ở ý b), ta suy ra:
  \[
AC^2 = AH \cdot AB.
\]

#### Hướng dẫn tự đối chiếu điểm (Tổng: 3,00 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Chứng minh \(\widehat{KHB} = 90^\circ\) và \(\widehat{KEB} = 90^\circ\) | 0,40 |
| a | Kết luận tứ giác \(BHKE\) nội tiếp (qua tính chất 2 tam giác vuông chung cạnh huyền \(KB\) hoặc tổng 2 góc đối \(180^\circ\)) và xác định đúng tâm là trung điểm \(KB\) | 0,35 |
| b | Chứng minh \(\triangle AHK \sim \triangle AEB\) (g.g) đúng thứ tự đỉnh | 0,50 |
| b | Suy ra đúng \(AK \cdot AE = AH \cdot AB\) | 0,25 |
| c | Chứng minh \(AC = AD\) (hoặc \(\overset{\frown}{AC} = \overset{\frown}{AD}\)) từ \(AB \perp CD\), suy ra \(\widehat{ACK} = \widehat{AEC}\) | 0,60 |
| c | Nêu góc chung \(\widehat{CAE}\) và kết luận \(\triangle ACK \sim \triangle AEC\) (g.g) | 0,40 |
| d | Suy ra đúng \(AC^2 = AK \cdot AE\) và bắc cầu ra \(AC^2 = AH \cdot AB\) (chấp nhận chứng minh thêm \(\triangle AHC \sim \triangle ACB\)) | 0,50 |

- **Gợi ý:** Ở ý c), để so sánh \(\widehat{ACD}\) và \(\widehat{AEC}\), hãy tìm hai cung mà chúng lần lượt chắn trên đường tròn \((O)\) rồi liên hệ với tính chất đối xứng qua đường kính \(AB\).
- **Lỗi thường gặp:** Khẳng định thẳng \(\widehat{ACD} = \widehat{AEC}\) mà không giải thích vì sao cung \(\overset{\frown}{AC} = \overset{\frown}{AD}\); ở ý a) xác định nhầm tâm đường tròn ngoại tiếp tứ giác \(BHKE\) là \(O\) hoặc giao điểm hai đường chéo.

---

### B06 · Giải hệ hai phương trình bậc nhất hai ẩn bằng phương pháp thế
- **Vai trò:** Tự luận thông thường – Core (tái sử dụng có điều chỉnh).
- **Lớp / Nhóm:** Lớp 9 · `SYS-SUB`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** **Tái sử dụng có điều chỉnh** từ bài cũ **`09-WR-06`** (không tạo thêm bài riêng từ `09-WR-03`). Đối chiếu SGK Toán 9 KNTT Tập 1, Chương I, Bài 2. Bổ sung yêu cầu nêu lí do chọn phương pháp thế và bước kiểm cặp nghiệm.

#### Đề bài
Cho hệ phương trình:
\[
\begin{cases} y = 3x - 1 \\ 2x + y = 9. \end{cases}
\]

a) Giải thích vì sao phương pháp thế thuận tiện nhất cho hệ phương trình này và giải hệ.  
b) Kiểm tra lại cặp nghiệm tìm được bằng cách thay trực tiếp vào cả hai phương trình ban đầu.

#### Đáp án cuối
Nghiệm duy nhất của hệ phương trình là \((x;\ y) = (2;\ 5)\).

#### Lời giải đầy đủ
**a) Lựa chọn phương pháp và giải hệ:**
- Trong phương trình thứ nhất, ẩn \(y\) đã được biểu diễn trực tiếp theo ẩn \(x\) (\(y = 3x - 1\)). Do đó, dùng **phương pháp thế** là thuận tiện nhất vì không cần biến đổi hay chia hệ số để rút ẩn.
- Thế \(y = 3x - 1\) vào phương trình thứ hai \(2x + y = 9\):
  \[
2x + (3x - 1) = 9 \iff 5x - 1 = 9 \iff 5x = 10 \iff x = 2.
\]
- Thay \(x = 2\) vào phương trình \(y = 3x - 1\):
  \[
y = 3 \cdot 2 - 1 = 5.
\]
- Vậy hệ phương trình có nghiệm duy nhất là \((x;\ y) = (2;\ 5)\).

**b) Kiểm tra nghiệm:**
- Thay \(x = 2,\ y = 5\) vào phương trình thứ nhất: vế trái \(= 5\), vế phải \(= 3 \cdot 2 - 1 = 5\) (hai vế bằng nhau).
- Thay \(x = 2,\ y = 5\) vào phương trình thứ hai: vế trái \(= 2 \cdot 2 + 5 = 9\), vế phải \(= 9\) (hai vế bằng nhau).

Vậy cặp số \((2;\ 5)\) đúng là nghiệm của hệ phương trình.

#### Hướng dẫn tự đối chiếu điểm (Tổng: 1,50 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Giải thích đúng \(y\) đã biểu diễn theo \(x\) nên thế trực tiếp | 0,25 |
| a | Thế đúng, tìm được \(x = 2\) và \(y = 5\), kết luận đúng dạng cặp nghiệm \((2;5)\) | 0,75 |
| b | Thay đúng \((2;5)\) vào **cả hai** phương trình và khẳng định thỏa mãn | 0,50 |

- **Gợi ý:** Đặt ngoặc quanh biểu thức thế \((3x-1)\) là thói quen an toàn, đặc biệt khi trước ẩn có dấu trừ.
- **Lỗi thường gặp:** Tìm được \(x = 2\) nhưng quên tìm \(y\); ở ý b) chỉ kiểm tra lại ở một phương trình.

---

### B07 · Khử mẫu hằng số đưa hệ phương trình về dạng chuẩn
- **Vai trò:** Tự luận thông thường – Core (tái sử dụng có điều chỉnh).
- **Lớp / Nhóm:** Lớp 9 · `SYS-TRANS`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** **Tái sử dụng có điều chỉnh** từ bài cũ **`09-WR-05`**. Khác `G9-CHI-B02-W01` (vốn chỉ khai triển dấu ngoặc). Đối chiếu SGK Toán 9 KNTT Tập 1, Chương I, Bài 2.

#### Đề bài
Cho hệ phương trình:
\[
\begin{cases} \dfrac{x}{2} + \dfrac{y}{3} = 2 \\ x - y = 1. \end{cases}
\]

a) Khử mẫu ở phương trình thứ nhất để đưa hệ về dạng chuẩn không chứa phân số.  
b) Giải hệ phương trình thu được.  
c) Kiểm tra lại nghiệm tìm được trên hệ phương trình ban đầu.

#### Đáp án cuối
Nghiệm duy nhất của hệ phương trình là \((x;\ y) = \left(\dfrac{14}{5};\ \dfrac{9}{5}\right)\).

#### Lời giải đầy đủ
**a) Khử mẫu:**
Bội chung nhỏ nhất của hai mẫu \(2\) và \(3\) là \(6\). Nhân cả hai vế của phương trình thứ nhất với \(6\):
\[
6 \cdot \frac{x}{2} + 6 \cdot \frac{y}{3} = 6 \cdot 2 \iff 3x + 2y = 12.
\]
Hệ phương trình trở thành:
\[
\begin{cases} 3x + 2y = 12 \\ x - y = 1. \end{cases}
\]

**b) Giải hệ phương trình:**
Từ phương trình thứ hai, rút \(x = y + 1\). Thế vào phương trình thứ nhất:
\[
3(y + 1) + 2y = 12 \iff 3y + 3 + 2y = 12 \iff 5y = 9 \iff y = \frac{9}{5}.
\]
Thay \(y = \frac{9}{5}\) vào \(x = y + 1\):
\[
x = \frac{9}{5} + 1 = \frac{14}{5}.
\]
Vậy nghiệm duy nhất của hệ phương trình là \((x;\ y) = \left(\dfrac{14}{5};\ \dfrac{9}{5}\right)\).

*(Chấp nhận cách giải bằng phương pháp cộng đại số: nhân phương trình hai với \(2\) được \(2x - 2y = 2\), cộng vế với vế với \(3x + 2y = 12\) được \(5x = 14 \Rightarrow x = \frac{14}{5},\ y = \frac{9}{5}\).)*

**c) Kiểm tra trên hệ ban đầu:**
- Phương trình thứ nhất: \(\dfrac{14/5}{2} + \dfrac{9/5}{3} = \dfrac{7}{5} + \dfrac{3}{5} = \dfrac{10}{5} = 2\) (đúng với vế phải).
- Phương trình thứ hai: \(\dfrac{14}{5} - \dfrac{9}{5} = \dfrac{5}{5} = 1\) (đúng với vế phải).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,00 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Nhân đúng hai vế phương trình (1) với \(6\) được \(3x + 2y = 12\) | 0,50 |
| b | Giải đúng \(y = \frac{9}{5}\) và \(x = \frac{14}{5}\) (chấp nhận thế hoặc cộng đại số) | 1,00 |
| c | Thay trực tiếp cặp phân số vào cả hai phương trình ban đầu và tính đúng | 0,50 |

- **Gợi ý:** Khi nhân cả hai vế với \(6\), nhớ nhân cả hằng số \(2\) ở vế phải thành \(12\).
- **Lỗi thường gặp:** Quên nhân vế phải với \(6\) (viết nhầm \(3x + 2y = 2\)); ngại nghiệm phân số nên làm tròn số thập phân sai quy ước.

---

### B08 · Bài toán thực tế về số có hai chữ số
- **Vai trò:** Tự luận thông thường – Core (tái sử dụng có điều chỉnh).
- **Lớp / Nhóm:** Lớp 9 · `MODEL-ONE`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** **Tái sử dụng có điều chỉnh** từ bài cũ **`09-ENT-02`**. Không lặp các bài vé, chuyển động, năng suất đã có (`G8-CHVII-B26-W01/02`, `WX09-SYS-002`, `WX24-MOD-002`, `G9-CHI-B03-W01/02`). Đối chiếu SGK Toán 9 KNTT Tập 1, Chương I, Bài 3.

#### Đề bài
Một số tự nhiên có hai chữ số, tổng hai chữ số của nó bằng \(11\). Nếu đổi chỗ hai chữ số cho nhau thì ta được số mới nhỏ hơn số ban đầu \(27\) đơn vị. Tìm số ban đầu.

#### Đáp án cuối
Số ban đầu là \(74\).

#### Lời giải đầy đủ
Gọi chữ số hàng chục của số ban đầu là \(x\) và chữ số hàng đơn vị là \(y\).  
Điều kiện: \(x,y\in\mathbb{Z}\), \(1\le x\le9\), \(0\le y\le9\). Vì tổng hai chữ số bằng \(11\) nên \(y\ge 2\); số sau khi đổi chỗ cũng có hai chữ số.

Khi đó:
- Số ban đầu có giá trị là \(\overline{xy} = 10x + y\).
- Số mới sau khi đổi chỗ hai chữ số có giá trị là \(\overline{yx} = 10y + x\).

Theo đề bài, ta có hệ phương trình:
- Tổng hai chữ số bằng \(11\): \(x + y = 11\).
- Số mới nhỏ hơn số cũ \(27\) đơn vị: \((10x + y) - (10y + x) = 27 \iff 9x - 9y = 27 \iff x - y = 3\).

Ta giải hệ:
\[
\begin{cases} x + y = 11 \\ x - y = 3. \end{cases}
\]
Cộng từng vế hai phương trình: \(2x = 14 \implies x = 7\).  
Thay \(x = 7\) vào \(x + y = 11\): \(y = 11 - 7 = 4\).

Đối chiếu điều kiện: \(x = 7,\ y = 4\) đều là số nguyên thỏa mãn \(1 \le x \le 9\) và \(1 \le y \le 9\).  
Kiểm tra lại trên số gốc \(74\):
- Tổng hai chữ số: \(7 + 4 = 11\) (đúng).
- Đổi chỗ được \(47\); hiệu số cũ trừ số mới: \(74 - 47 = 27\) (đúng).

Vậy số ban đầu là \(74\).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,00 điểm)
| Tiêu chí chấm | Điểm |
| :--- | :---: |
| Gọi ẩn \(x, y\) rõ ràng, nêu đúng miền điều kiện số tự nhiên (\(1 \le x \le 9,\ 0 \le y \le 9\), \(x,y\in\mathbb Z\)) | 0,40 |
| Biểu diễn đúng số cũ \(10x+y\), số mới \(10y+x\) | 0,30 |
| Lập đúng hệ hai phương trình và rút gọn được \(x - y = 3\) | 0,50 |
| Giải đúng \(x = 7,\ y = 4\) | 0,40 |
| Đối chiếu điều kiện, kiểm tra số gốc \(74\) và kết luận đúng | 0,40 |

- **Gợi ý:** Đừng nhầm giá trị của số có hai chữ số \(\overline{xy}\) là tích \(x \cdot y\); trong hệ thập phân, \(\overline{xy} = 10x + y\).
- **Lỗi thường gặp:** Viết nhầm \(\overline{xy} = xy\) hoặc đặt ngược phương trình \((10y+x)-(10x+y)=27\); quên điều kiện chữ số \(x \neq 0\) và \(x, y \in \mathbb{N}\).

---

### B09 · Xác định hàm số bậc nhất qua hai điểm và ứng dụng mô hình tuyến tính
- **Vai trò:** Tự luận thông thường – Core / Vận dụng (dự kiến).
- **Lớp / Nhóm:** Lớp 8 · `FUN-FIT`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 8 KNTT Tập 2, Chương VII, Bài 28 & Bài 29. Khác `G8-CHVII-B29-W02` (cho trước hệ số góc \(a\) và một điểm).

#### Đề bài
a) Xác định hệ số \(a\) và \(b\) của đường thẳng \((d): y = ax + b\) đi qua hai điểm \(A(-2;\ 1)\) và \(B(4;\ 13)\). Kiểm tra lại rằng cả hai điểm \(A\) và \(B\) đều thuộc đường thẳng tìm được.  
b) *Ứng dụng:* Một xưởng in nhỏ tính chi phí \(y\) (nghìn đồng) để in \(x\) quyển tài liệu (\(x \in \mathbb{N}^*\)) theo một hàm số bậc nhất \(y = ax + b\) (gồm phí chuẩn bị cố định \(b\) và chi phí theo từng quyển \(a\)). Biết rằng in \(2\) quyển hết \(140\) nghìn đồng và in \(5\) quyển hết \(260\) nghìn đồng. Hãy tìm công thức liên hệ giữa \(y\) và \(x\), sau đó tính chi phí khi in \(8\) quyển tài liệu.

#### Đáp án cuối
- a) \(a = 2,\ b = 5\); đường thẳng \((d): y = 2x + 5\).
- b) \(y = 40x + 60\) (nghìn đồng); chi phí in \(8\) quyển là \(380\) nghìn đồng.

#### Lời giải đầy đủ
**a) Tìm đường thẳng \((d): y = ax + b\) đi qua \(A(-2;\ 1)\) và \(B(4;\ 13)\):**
Vì \(A(-2;\ 1)\) thuộc \((d)\), thay \(x = -2,\ y = 1\) vào phương trình ta được:
\[
-2a + b = 1. \quad (1)
\]
Vì \(B(4;\ 13)\) thuộc \((d)\), thay \(x = 4,\ y = 13\) vào phương trình ta được:
\[
4a + b = 13. \quad (2)
\]
Từ \((1)\) có \(b=1+2a\). Thay vào \((2)\), ta được:
\[
4a+1+2a=13\iff 6a=12\iff a=2.
\]
Thay \(a = 2\) vào \((1)\):
\[
-2 \cdot 2 + b = 1 \iff -4 + b = 1 \iff b = 5.
\]
Vậy phương trình đường thẳng là \((d): y = 2x + 5\).  
*Kiểm tra:*
- Với \(A(-2;\ 1)\): \(2(-2) + 5 = -4 + 5 = 1\) (đúng).
- Với \(B(4;\ 13)\): \(2(4) + 5 = 8 + 5 = 13\) (đúng).

**b) Ứng dụng chi phí in:**
Theo đề bài, hàm số \(y = ax + b\) đi qua hai điểm \((2;\ 140)\) và \((5;\ 260)\):
Ta có \(2a+b=140\) và \(5a+b=260\).
Từ 2 quyển lên 5 quyển là thêm 3 quyển, chi phí tăng \(260-140=120\) nghìn đồng, còn phí chuẩn bị vẫn cố định. Vì vậy \(3a=120\), suy ra \(a=40\).
Thay vào \(2a+b=140\), được \(b=140-2\cdot40=60\).
Kiểm lại: \(40\cdot2+60=140\), \(40\cdot5+60=260\), đúng hai dữ kiện.
Vậy công thức chi phí là \(y = 40x + 60\) (nghìn đồng), nghĩa là phí chuẩn bị cố định \(60\) nghìn đồng và mỗi quyển thêm \(40\) nghìn đồng.  
Khi in \(8\) quyển (\(x = 8\)):
\[
y = 40 \cdot 8 + 60 = 320 + 60 = 380 \text{ (nghìn đồng)}.
\]

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,50 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Thay đúng tọa độ \(A, B\) vào \(y = ax + b\) lập hai điều kiện | 0,50 |
| a | Tìm đúng \(a = 2,\ b = 5\) (chấp nhận rút \(b\) thế hoặc trừ vế với vế), viết đúng \(y=2x+5\) | 0,50 |
| a | Kiểm tra lại cả hai điểm \(A, B\) thuộc đường thẳng | 0,25 |
| b | Lập đúng hai phương trình từ dữ kiện thực tế | 0,40 |
| b | Tìm đúng \(y = 40x + 60\) | 0,50 |
| b | Tính đúng chi phí \(380\) nghìn đồng khi \(x = 8\) | 0,35 |

- **Gợi ý:** Khi trừ phương trình \((2)\) cho \((1)\), hai ẩn \(b\) tự triệt tiêu nên tìm được \(a\) ngay trong một bước (lưu ý \(-(-2a) = +2a\)).
- **Lỗi thường gặp:** Sai dấu khi tính \(4a - (-2a)\); ở ý b) tính nhầm chi phí theo tỉ lệ thuận \(\frac{8}{2} \cdot 140 = 560\) mà bỏ qua phí cố định \(b\).

---

### B10 · Tương giao parabol và đường thẳng, độ dài đoạn thẳng và diện tích tam giác
- **Vai trò:** Tự luận thông thường – Core / Vận dụng (dự kiến).
- **Lớp / Nhóm:** Lớp 9 · `FUN-PARA`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 9 KNTT Tập 2, Chương VI, Bài 18 & Bài 19. Khác `G9-CHVI-B18-W02`, `EXAM25-02` (\(y=x^2, y=2x+3\)) và `10-CH-01` (\(y=x^2, y=x+2\)) nhờ hệ số \(a = \frac{1}{2}\) và yêu cầu hình học tọa độ (\(AB\), \(S_{\triangle OAB}\)), không ép tham số \(m\).

#### Đề bài
Trên mặt phẳng tọa độ \(Oxy\), cho parabol \((P): y = \frac{1}{2}x^2\) và đường thẳng \((d): y = x + 4\).

a) Tìm tọa độ các giao điểm \(A, B\) của \((P)\) và \((d)\) (trong đó \(x_A < x_B\)). Kiểm tra lại tọa độ trên cả hai đồ thị.  
b) Gọi \(C\) là giao điểm của đường thẳng \((d)\) với trục tung \(Oy\). Tính độ dài đoạn thẳng \(AB\) và diện tích tam giác \(OAB\).

#### Đặc tả dữ liệu vẽ đồ thị (tùy chọn cho giáo viên/học sinh minh họa)
- **Hệ trục tọa độ:** \(Oxy\) vuông góc, tỉ lệ hai trục bằng nhau (\(1\) đơn vị trên \(Ox\) bằng \(1\) đơn vị trên \(Oy\)). Miền hiển thị khuyến nghị: \(x \in [-5;\ 6]\), \(y \in [-1;\ 10]\).
- **Bảng điểm vẽ \((P): y = \frac{1}{2}x^2\):**

| \(x\) | \(-4\) | \(-2\) | \(0\) | \(2\) | \(4\) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| \(y\) | \(8\) | \(2\) | \(0\) | \(2\) | \(8\) |

- **Điểm vẽ \((d): y = x + 4\):** \(C(0;\ 4)\) (cắt \(Oy\)) và \((-4;\ 0)\) (cắt \(Ox\)).
- **Chỉ dành cho hình lời giải (không ghi tọa độ giao điểm hoặc đường phụ trên hình đề):** Giao điểm \(A(-2;\ 2)\), \(B(4;\ 8)\), gốc tọa độ \(O(0;\ 0)\) và \(C(0;\ 4)\) để thấy rõ \(\triangle OAB\) bị chia bởi \(OC\) thành hai tam giác \(\triangle OAC\) và \(\triangle OBC\).

#### Đáp án cuối
- a) \(A(-2;\ 2)\) và \(B(4;\ 8)\).
- b) \(AB = 6\sqrt{2}\) (đơn vị độ dài); \(S_{\triangle OAB} = 12\) (đơn vị diện tích).

#### Lời giải đầy đủ
**a) Tìm tọa độ giao điểm \(A, B\):**
Phương trình hoành độ giao điểm của \((P)\) và \((d)\):
\[
\frac{1}{2}x^2 = x + 4 \iff x^2 = 2x + 8 \iff x^2 - 2x - 8 = 0.
\]
Phân tích thành nhân tử (hoặc dùng công thức nghiệm \(\Delta' = (-1)^2 - 1(-8) = 9\)):
\[
(x - 4)(x + 2) = 0 \iff x = 4 \quad \text{hoặc} \quad x = -2.
\]
Vì \(x_A < x_B\) nên \(x_A = -2\) và \(x_B = 4\):
- Với \(x_A = -2\): \(y_A = (-2) + 4 = 2 \Rightarrow A(-2;\ 2)\).
- Với \(x_B = 4\): \(y_B = 4 + 4 = 8 \Rightarrow B(4;\ 8)\).

*Kiểm tra trên \((P): y = \frac{1}{2}x^2\):*
- Tại \(x = -2\): \(y = \frac{1}{2}(-2)^2 = 2\) (khớp với \(A\)).
- Tại \(x = 4\): \(y = \frac{1}{2} \cdot 4^2 = 8\) (khớp với \(B\)).

**b) Tính độ dài \(AB\) và diện tích tam giác \(OAB\):**
- Xét tam giác vuông có hai cạnh góc vuông là đoạn ngang và đoạn dọc nối hai điểm \(A\), \(B\) (có độ dài lần lượt \(4-(-2)=6\) và \(8-2=6\)). Theo định lí Pythagore:
  \[
AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} = \sqrt{(4 - (-2))^2 + (8 - 2)^2} = \sqrt{6^2 + 6^2} = \sqrt{72} = 6\sqrt{2} \text{ (đơn vị độ dài)}.
\]
- Giao điểm \(C\) của \((d)\) với trục tung \(Oy\) có \(x_C = 0 \Rightarrow y_C = 0 + 4 = 4\), nên \(C(0;\ 4)\) và \(OC = 4\) (đơn vị độ dài).
- Vì \(x_A = -2 < 0 < 4 = x_B\) nên hai điểm \(A, B\) nằm ở hai phía khác nhau so với trục tung \(Oy\), điểm \(C\) nằm trên đoạn thẳng \(AB\). Do đó đường thẳng \(Oy\) chia \(\triangle OAB\) thành hai tam giác \(\triangle OAC\) và \(\triangle OBC\) có chung đáy \(OC\):
  - Chiều cao từ \(A\) xuống \(Oy\) bằng \(|x_A| = |-2| = 2\).
  - Chiều cao từ \(B\) xuống \(Oy\) bằng \(|x_B| = |4| = 4\).
  - Diện tích tam giác \(OAB\):
    \[
S_{\triangle OAB} = S_{\triangle OAC} + S_{\triangle OBC} = \frac{1}{2} OC \cdot |x_A| + \frac{1}{2} OC \cdot |x_B| = \frac{1}{2} \cdot 4 \cdot (2 + 4) = 12 \text{ (đơn vị diện tích)}.
\]

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,50 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Lập và quy đồng đúng phương trình hoành độ giao điểm \(x^2 - 2x - 8 = 0\) | 0,40 |
| a | Giải đúng hai nghiệm \(x = -2,\ x = 4\) và tìm đúng \(A(-2;2),\ B(4;8)\) | 0,50 |
| a | Kiểm tra lại tọa độ trên cả hai đồ thị | 0,20 |
| b | Tính đúng \(AB = 6\sqrt{2}\) (đơn vị độ dài) | 0,60 |
| b | Tìm đúng \(C(0;4)\) và \(OC = 4\), lập luận tách \(\triangle OAB = \triangle OAC + \triangle OBC\) và tính đúng \(S = 12\) (đơn vị diện tích) | 0,80 |

- **Gợi ý:** Khi tính diện tích tam giác có hai đỉnh nằm khác phía đối với \(Oy\), tách qua giao điểm \(C\) của \(AB\) với \(Oy\) giúp dùng ngay độ dài \(|x_A|, |x_B|\) làm chiều cao.
- **Lỗi thường gặp:** Quên nhân đôi vế phải khi khử mẫu \(\frac{1}{2}\); lấy \(x_A\) âm trực tiếp vào công thức diện tích thay vì \(|x_A|\); nhầm \(C(4;0)\) thay vì \(C(0;4)\).

---

### B11 · Nhận diện phương trình bậc hai (\(a \neq 0\)) và phân loại số nghiệm qua biệt thức \(\Delta\)
- **Vai trò:** Tự luận thông thường – Core (dự kiến).
- **Lớp / Nhóm:** Lớp 9 · `QUAD-DISC`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 9 KNTT Tập 2, Chương VI, Bài 19. Phát triển đầy đủ hơn `12-WR-03/04` và bao quát đủ 3 trường hợp \(\Delta > 0, = 0, < 0\) kèm bẫy kiểm tra \(a \neq 0\) (khác mô hình thực tế 2 trường hợp ở `G9-CHVI-B19-W02`). Không biện luận tham số.

#### Đề bài
Với mỗi phương trình sau đây, hãy đưa về dạng chuẩn \(ax^2 + bx + c = 0\), xác định các hệ số \(a, b, c\) và kiểm tra xem đó có phải là phương trình bậc hai một ẩn hay không. Nếu phải, hãy tính biệt thức \(\Delta = b^2 - 4ac\) và kết luận số nghiệm thực (tìm nghiệm nếu có); nếu không, hãy giải phương trình đó:

a) \(2x^2 + 2 = 5x\);  
b) \(9x^2 - 6x + 1 = 0\);  
c) \(3x^2 - 2x + 4 = 0\);  
d) \(0\cdot x^2 + 5x - 10 = 0\).

#### Đáp án cuối
- a) Phương trình bậc hai, \(\Delta = 9 > 0\): có \(2\) nghiệm phân biệt \(x_1 = 2,\ x_2 = \frac{1}{2}\).
- b) Phương trình bậc hai, \(\Delta = 0\): có nghiệm kép \(x_1 = x_2 = \frac{1}{3}\).
- c) Phương trình bậc hai, \(\Delta = -44 < 0\): vô nghiệm thực.
- d) **Không phải** phương trình bậc hai (\(a = 0\)); là phương trình bậc nhất, có nghiệm duy nhất \(x = 2\).

#### Lời giải đầy đủ
**a) \(2x^2 + 2 = 5x\):**
Chuyển vế đưa về dạng chuẩn: \(2x^2 - 5x + 2 = 0\).  
Các hệ số: \(a = 2,\ b = -5,\ c = 2\). Vì \(a = 2 \neq 0\) nên đây là phương trình bậc hai một ẩn.  
Tính biệt thức:
\[
\Delta = (-5)^2 - 4 \cdot 2 \cdot 2 = 25 - 16 = 9 > 0.
\]
Phương trình có hai nghiệm phân biệt:
\[
x_1 = \frac{5 + \sqrt{9}}{2 \cdot 2} = \frac{8}{4} = 2; \qquad x_2 = \frac{5 - \sqrt{9}}{2 \cdot 2} = \frac{2}{4} = \frac{1}{2}.
\]

**b) \(9x^2 - 6x + 1 = 0\):**
Các hệ số: \(a = 9,\ b = -6,\ c = 1\). Vì \(a = 9 \neq 0\) nên đây là phương trình bậc hai một ẩn.  
Tính biệt thức:
\[
\Delta = (-6)^2 - 4 \cdot 9 \cdot 1 = 36 - 36 = 0.
\]
Phương trình có nghiệm kép:
\[
x_1 = x_2 = \frac{-(-6)}{2 \cdot 9} = \frac{6}{18} = \frac{1}{3}.
\]

**c) \(3x^2 - 2x + 4 = 0\):**
Các hệ số: \(a = 3,\ b = -2,\ c = 4\). Vì \(a = 3 \neq 0\) nên đây là phương trình bậc hai một ẩn.  
Tính biệt thức:
\[
\Delta = (-2)^2 - 4 \cdot 3 \cdot 4 = 4 - 48 = -44 < 0.
\]
Vì \(\Delta < 0\) nên phương trình vô nghiệm thực.

**d) \(0\cdot x^2 + 5x - 10 = 0\):**
Các hệ số: \(a = 0,\ b = 5,\ c = -10\).  
Vì \(a = 0\) nên phương trình này **không phải** là phương trình bậc hai một ẩn (không được áp dụng công thức nghiệm có mẫu \(2a\)).  
Phương trình thực chất là phương trình bậc nhất một ẩn:
\[
5x - 10 = 0 \iff 5x = 10 \iff x = 2.
\]
Vậy phương trình có nghiệm duy nhất \(x = 2\).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,00 điểm; mỗi ý 0,50 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Chuyển dạng chuẩn đúng, xác định \(a, b, c\) (\(a \neq 0\)), tính \(\Delta = 9 > 0\) và giải \(x_1=2,\ x_2=\frac{1}{2}\) | 0,50 |
| b | Xác định \(a, b, c\) (\(a \neq 0\)), tính \(\Delta = 0\) và kết luận nghiệm kép \(x = \frac{1}{3}\) | 0,50 |
| c | Xác định \(a, b, c\) (\(a \neq 0\)), tính \(\Delta = -44 < 0\) và kết luận vô nghiệm thực | 0,50 |
| d | Chỉ ra \(a = 0\) nên không phải phương trình bậc hai, giải phương trình bậc nhất ra \(x = 2\) | 0,50 |

- **Gợi ý:** Luôn chuyển mọi hạng tử về một vế trước khi đọc dấu của \(b\) và \(c\), và luôn kiểm tra \(a \neq 0\) đầu tiên.
- **Lỗi thường gặp:** Ở ý a) đọc nhầm \(b = 5\) thay vì \(b = -5\); quên dấu ngoặc khi bình phương số âm (ghi \(-5^2 = -25\)); ở ý d) áp dụng máy móc công thức \(\frac{-b \pm \sqrt{\Delta}}{2a}\) gặp phép chia cho \(0\).

---

### B12 · Tỉ lệ bản đồ: đổi đơn vị và tính hai chiều
- **Vai trò:** Tự luận thông thường – Vận dụng / Liên hệ thực tiễn lớp 6 (dự kiến; chờ 8 PDF Owner chốt lớp 6 hay lớp 7).
- **Lớp / Nhóm:** Lớp 6 · `RAT-MAP`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 6 KNTT Tập 2, Chương VII, Bài 31 (vị trí dự kiến, chưa xác minh trang); liên hệ kiến thức tỉ lệ thức lớp 7 KNTT Chương VI. Chưa xác minh được bài độc lập cùng cấu trúc trong R0.

#### Đề bài
Trên một bản đồ có ghi tỉ lệ \(1 : 250\,000\).

a) Khoảng cách theo đường thẳng giữa hai thị trấn \(A\) và \(B\) đo được trên bản đồ là \(6{,}4\text{ cm}\). Tính khoảng cách thực tế giữa hai thị trấn đó theo đơn vị ki-lô-mét (km).  
b) Khoảng cách theo đường thẳng ngoài thực tế giữa hai địa điểm \(C\) và \(D\) là \(37{,}5\text{ km}\). Hỏi trên bản đồ tỉ lệ đó, hai địa điểm \(C\) và \(D\) cách nhau bao nhiêu xăng-ti-mét (cm)?

#### Đáp án cuối
- a) \(16\text{ km}\).
- b) \(15\text{ cm}\).

#### Lời giải đầy đủ
Tỉ lệ bản đồ \(1 : 250\,000\) có nghĩa là \(1\text{ cm}\) trên bản đồ tương ứng với \(250\,000\text{ cm}\) (hay \(2{,}5\text{ km}\)) ngoài thực tế.

**a) Tính khoảng cách thực tế giữa \(A\) và \(B\):**
Khoảng cách thực tế tính theo xăng-ti-mét là:
\[
6{,}4 \times 250\,000 = 1\,600\,000 \text{ (cm)}.
\]
Đổi đơn vị: biết \(1\text{ km} = 1\,000\text{ m} = 100\,000\text{ cm}\), nên:
\[
1\,600\,000\text{ cm} = \frac{1\,600\,000}{100\,000}\text{ km} = 16\text{ km}.
\]
Vậy khoảng cách thực tế giữa \(A\) và \(B\) là \(16\text{ km}\).

**b) Tính khoảng cách trên bản đồ giữa \(C\) và \(D\):**
Đổi khoảng cách thực tế sang xăng-ti-mét:
\[
37{,}5\text{ km} = 37{,}5 \times 100\,000\text{ cm} = 3\,750\,000\text{ cm}.
\]
Khoảng cách giữa \(C\) và \(D\) trên bản đồ là:
\[
\frac{3\,750\,000}{250\,000} = 15\text{ cm}.
\]
Vậy trên bản đồ, hai địa điểm \(C\) và \(D\) cách nhau \(15\text{ cm}\).

*(Cách kiểm nhanh: \(15 \times 2{,}5 = 37{,}5\text{ km}\), khớp với đề bài.)*

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,00 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Giải thích đúng ý nghĩa tỉ lệ \(1 : 250\,000\) | 0,25 |
| a | Nhân đúng được \(1\,600\,000\text{ cm}\) và đổi đúng sang \(16\text{ km}\) | 0,75 |
| b | Đổi đúng \(37{,}5\text{ km} = 3\,750\,000\text{ cm}\) (hoặc dùng quy đổi \(1\text{ cm} \leftrightarrow 2{,}5\text{ km}\)) | 0,50 |
| b | Chia đúng được \(15\text{ cm}\) và kết luận kèm đơn vị | 0,50 |

- **Gợi ý:** Có thể nhớ mốc \(1\text{ km} = 100\,000\text{ cm}\) (tức \(5\) chữ số \(0\)) để đổi đơn vị nhanh và ít nhầm.
- **Lỗi thường gặp:** Đổi nhầm \(1\text{ km} = 10\,000\text{ cm}\) hoặc \(1\,000\text{ cm}\); thực hiện phép chia ngược (lấy \(250\,000\) chia \(37{,}5\)).

---

### B13 · Tăng rồi giảm phần trăm liên tiếp
- **Vai trò:** Tự luận thông thường – Core / Vận dụng (dự kiến).
- **Lớp / Nhóm:** Lớp 6 · `MODEL-PCT`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 6 KNTT Tập 2, Chương VII, Bài 31 (*Một số bài toán về tỉ số và tỉ số phần trăm*). Khác `WX02-NUM-002` và `G6-CHVII-B31-W01/02`. EXAM25-02:II.2 đã có tăng rồi giảm cùng tỉ lệ, chỉ hỏi giá cuối. B13 bổ sung tách hai mốc giá, tính tỉ lệ thay đổi tổng và giải thích đại lượng gốc; đây là tăng chiều sâu chứ không phải một dạng hoàn toàn mới.

#### Đề bài
Một chiếc ba lô ban đầu có giá \(500\,000\) đồng. Vào đầu tháng, cửa hàng **tăng giá \(20\%\)** so với giá ban đầu. Sang cuối tháng, cửa hàng **giảm giá \(20\%\)** so với giá sau khi đã tăng.

a) Tính giá chiếc ba lô sau lần tăng giá đầu tháng.  
b) Tính giá chiếc ba lô sau lần giảm giá cuối tháng.  
c) Giá cuối tháng tăng hay giảm bao nhiêu phần trăm so với giá ban đầu? Giải thích ngắn gọn vì sao không thể cộng trừ đơn giản \(+20\% - 20\% = 0\%\) để kết luận giá không đổi.

#### Đáp án cuối
- a) \(600\,000\) đồng.
- b) \(480\,000\) đồng.
- c) Giảm \(4\%\) so với giá ban đầu (tức giảm \(20\,000\) đồng).

#### Lời giải đầy đủ
**a) Giá sau lần tăng đầu tháng:**
Số tiền tăng thêm là \(20\%\) của \(500\,000\) đồng:
\[
500\,000 \times 20\% = 500\,000 \times 0{,}2 = 100\,000 \text{ (đồng)}.
\]
Giá ba lô sau khi tăng là:
\[
500\,000 + 100\,000 = 600\,000 \text{ (đồng)}.
\]

**b) Giá sau lần giảm cuối tháng:**
Lần này giảm \(20\%\) tính trên **giá mới** (\(600\,000\) đồng), nên số tiền giảm là:
\[
600\,000 \times 20\% = 600\,000 \times 0{,}2 = 120\,000 \text{ (đồng)}.
\]
Giá ba lô sau khi giảm là:
\[
600\,000 - 120\,000 = 480\,000 \text{ (đồng)}.
\]

**c) So sánh với giá ban đầu và giải thích:**
Số tiền chênh lệch so với giá ban đầu là:
\[
480\,000 - 500\,000 = -20\,000 \text{ (đồng)} \quad (\text{tức là giảm } 20\,000 \text{ đồng}).
\]
Tỉ số phần trăm giảm so với giá ban đầu là:
\[
\frac{20\,000}{500\,000} \times 100\% = 4\%.
\]
*Giải thích:* Hai mức \(20\%\) được tính trên **hai giá trị gốc khác nhau** (\(20\%\) lần đầu tính trên \(500\,000\) đồng được \(+100\,000\) đồng; \(20\%\) lần sau tính trên giá lớn hơn là \(600\,000\) đồng nên bị trừ tới \(-120\,000\) đồng). Vì cơ sở gốc khác nhau nên không được cộng/trừ trực tiếp \(+20\% - 20\% = 0\%\).

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,00 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Tính đúng giá sau tăng \(600\,000\) đồng (chấp nhận tính gộp \(500\,000 \times 1{,}2\)) | 0,50 |
| b | Lấy đúng gốc \(600\,000\) đồng và tính đúng giá sau giảm \(480\,000\) đồng | 0,75 |
| c | Tính đúng mức giảm \(20\,000\) đồng và tỉ lệ giảm \(4\%\) so với giá ban đầu | 0,40 |
| c | Giải thích đúng bản chất do hai tỉ lệ \(20\%\) tính trên hai đại lượng gốc khác nhau | 0,35 |

- **Gợi ý:** Luôn tự hỏi "\(20\%\) này là \(20\%\) của số nào?" trước khi thực hiện phép nhân.
- **Lỗi thường gặp:** Vẫn lấy \(20\%\) của \(500\,000\) đồng cho lần giảm nên kết luận nhầm giá quay về \(500\,000\) đồng; ở ý c) chia nhầm \(20\,000\) cho \(480\,000\) thay vì chia cho giá ban đầu \(500\,000\).

---

### B14 · Chứng minh đẳng thức đại số (đẳng thức Brahmagupta–Fibonacci)
- **Vai trò:** Tự luận thông thường – Vận dụng (dự kiến).
- **Lớp / Nhóm:** Lớp 8 · `IDN-PROOF`.
- **Metadata nguồn / đối chiếu (không in cho học sinh):** Vị trí dự kiến trong SGK Toán 8 KNTT Tập 1, Chương II, Bài 6 (*Hiệu hai bình phương. Bình phương của một tổng hay một hiệu*). Khác `05-CH-01` (không dùng giả thiết phụ ba biến \(a+b+c=0\)).

#### Đề bài
a) Chứng minh đẳng thức sau đúng với mọi số thực \(a, b, c, d\):
\[
(a^2 + b^2)(c^2 + d^2) = (ac + bd)^2 + (ad - bc)^2.
\]
b) Áp dụng đẳng thức trên, hãy viết số \(650 = 50 \cdot 13\) thành tổng của hai bình phương của hai số nguyên dương theo **hai cách khác nhau** (gợi ý: \(50 = 7^2 + 1^2\) và \(13 = 3^2 + 2^2\)).

#### Đáp án cuối
- a) Đẳng thức được chứng minh bằng biến đổi vế phải về vế trái.
- b) \(650 = 23^2 + 11^2 = 17^2 + 19^2\).

#### Lời giải đầy đủ
**a) Chứng minh đẳng thức:**
Biến đổi vế phải (VP) bằng cách áp dụng hằng đẳng thức bình phương của một tổng và bình phương của một hiệu:
\[
\begin{aligned}
\text{VP} &= (ac + bd)^2 + (ad - bc)^2 \\
&= \left(a^2c^2 + 2abcd + b^2d^2\right) + \left(a^2d^2 - 2abcd + b^2c^2\right) \\
&= a^2c^2 + a^2d^2 + b^2c^2 + b^2d^2 \qquad (\text{vì } 2abcd - 2abcd = 0).
\end{aligned}
\]
Nhóm hạng tử và đặt nhân tử chung:
\[
\begin{aligned}
\text{VP} &= a^2(c^2 + d^2) + b^2(c^2 + d^2) \\
&= (a^2 + b^2)(c^2 + d^2) = \text{VT}.
\end{aligned}
\]
Vậy đẳng thức đúng với mọi số thực \(a, b, c, d\).

**b) Ứng dụng viết \(650\) thành tổng hai bình phương theo hai cách:**
Ta có \(50 = 7^2 + 1^2\) và \(13 = 3^2 + 2^2\).
- **Cách 1:** Chọn \(a = 7,\ b = 1,\ c = 3,\ d = 2\). Áp dụng đẳng thức ở ý a):
  \[
650 = (7^2 + 1^2)(3^2 + 2^2) = (7\cdot 3 + 1\cdot 2)^2 + (7\cdot 2 - 1\cdot 3)^2 = 23^2 + 11^2.
\]
  *Kiểm tra:* \(23^2 + 11^2 = 529 + 121 = 650\) (đúng).
- **Cách 2:** Đổi vai trò \(c, d\), chọn \(a = 7,\ b = 1,\ c = 2,\ d = 3\). Áp dụng đẳng thức ở ý a):
  \[
650 = (7^2 + 1^2)(2^2 + 3^2) = (7\cdot 2 + 1\cdot 3)^2 + (7\cdot 3 - 1\cdot 2)^2 = 17^2 + 19^2.
\]
  *Kiểm tra:* \(17^2 + 19^2 = 289 + 361 = 650\) (đúng).

Chấp nhận mọi hai cách biểu diễn khác nhau đúng yêu cầu bằng đẳng thức ở ý a). Ví dụ, từ \(50=5^2+5^2\) và \(13=3^2+2^2\) suy ra \(650=25^2+5^2\), có thể dùng cùng một trong hai cách trên. Đổi thứ tự hai số trong cùng một tổng không tạo cách biểu diễn mới.

#### Hướng dẫn tự đối chiếu điểm (Tổng: 2,00 điểm)
| Ý | Tiêu chí chấm | Điểm |
| :--- | :--- | :---: |
| a | Khai triển đúng \((ac+bd)^2\) và \((ad-bc)^2\), chỉ ra cặp \(\pm 2abcd\) triệt tiêu | 0,60 |
| a | Nhóm hạng tử đặt nhân tử chung đưa đúng về \((a^2+b^2)(c^2+d^2)\) | 0,40 |
| b | Áp dụng đẳng thức để tìm một biểu diễn đúng và kiểm tra | 0,50 |
| b | Áp dụng đẳng thức để tìm biểu diễn thứ hai đúng, khác biểu diễn thứ nhất (không tính hoán vị) và kiểm tra | 0,50 |

- **Gợi ý:** Biến đổi từ vế phải về vế trái gọn hơn vì hai hạng tử \(2abcd\) và \(-2abcd\) tự triệt tiêu ngay khi cộng.
- **Lỗi thường gặp:** Ở ý a) quên hệ số \(2\) ở hạng tử giữa khi khai triển \((ac+bd)^2\); ở ý b) tưởng \(23^2+11^2\) và \(11^2+23^2\) là hai cách khác nhau thay vì hoán đổi vai trò \(c, d\).

---

## 3. Các mục HOLD và giải thích học thuật

### B15 · Phân tích đa thức thành tích để chứng minh chia hết cho đa thức (`FAC-DIV`) — **HOLD**
- **Lý do HOLD:** Trong **SGK Toán 8 KNTT Tập 1**, Chương I Bài 5 chỉ dạy **chia đa thức cho đơn thức** (không dạy phép chia đa thức một biến đã sắp xếp cho đa thức khác đơn thức như chương trình 2006). Bài 9 (Chương II) dạy phân tích đa thức thành nhân tử, nhưng **không xác lập** dạng "chứng minh đa thức chia hết cho đa thức khác đơn thức" là chuẩn Core.
- **Thiếu căn cứ trong phiên:** Không có 8 PDF bài tập của Owner để kiểm chứng liệu có tài liệu vận dụng/nâng cao nào đặt mục tiêu dạng này hay không.
- **Điều kiện mở khóa:** Sau khi Owner/ChatGPT đối chiếu 8 PDF bài tập và xác nhận có căn cứ vận dụng, mới biên soạn bài vận dụng phân tích nhân tử chứa nhân tử đa thức cụ thể. Chứng minh chia hết cho số nguyên không đóng khoảng trống FAC-DIV.

### B16 · Cực trị đại số tùy điều kiện (`OPT-ALG`) — **HOLD**
- **Lý do HOLD:** Theo yêu cầu R1, chỉ bổ sung B16 nếu nguồn xác định rõ một cấu trúc cực trị thường dùng trong phạm vi ôn thi mà **khác** hoàn thành bình phương (`G8-CHII-B06-W01`, `G9-CHII-B05-W02`) và cực trị tích–tổng cố định (`EXAM25-01/02`), đồng thời **không** thêm bất đẳng thức Cauchy như kiến thức bắt buộc.
- **Thiếu căn cứ trong phiên:** Do chưa truy cập được 8 PDF bài tập Owner và bộ đề tuyển sinh 10 chính thức bản gốc, việc tự chọn một dạng cực trị mới (ví dụ cực trị phân thức dùng \(\Delta\) hay biến đổi tương đương đặc thù) sẽ là suy đoán không có căn cứ.
- **Điều kiện mở khóa:** Khi đối chiếu PDF nguồn chính thức chỉ rõ một dạng cực trị lặp lại phù hợp chuẩn THCS không phụ thuộc Cauchy, mới tiến hành biên soạn bản thảo B16.

---


## 4. Tóm tắt delta và yêu cầu phản biện

- B01, B02, B04, B06, B07, B11: giữ bài và kết quả toán của bản 1; chuẩn hóa metadata, hướng dẫn tự đối chiếu.
- B03: ưu tiên kẹp giá trị và xét đủ sáu trường hợp, sửa rubric tương ứng; cần nguồn cho mức vận dụng/ôn thi.
- B05: sửa công thức bán kính và mô tả đối xứng; tách hình đề/hình lời giải; đối chiếu EXAM25-02:IV khác cấu hình.
- B08: làm rõ điều kiện chữ số nguyên và số sau đổi chỗ.
- B09: dùng phương trình một ẩn và chênh lệch chi phí, không yêu cầu học trước phương pháp giải hệ; B10 giữ bài NotebookLM, giải độ dài bằng Pythagore và không làm lộ đáp án.
- B12: nói rõ khoảng cách đường thẳng; loại dẫn chiếu trang chưa xác minh. B13: ghi nhận cấu trúc tăng/giảm đã có EXAM25-02:II.2, mục đích bài mới là rèn thêm tỉ lệ thay đổi tổng và lý do khác gốc.
- B14: rubric chấp nhận hai biểu diễn đúng khác nhau, kể cả cách dùng \(50=5^2+5^2\).
- B15 và B16: HOLD, không tính là đã phủ. Chỉ mở nếu có căn cứ đúng yêu cầu R1. Không chuyển sang chia hết số nguyên hoặc lặp lại cực trị đã có.

Tự kiểm: 14/14 bài đủ đề, đáp án, lời giải, rubric, gợi ý và lỗi; tổng điểm mỗi bài khớp tổng các bước. Đã chạy SymPy/kiểm phân số chính xác cho phép biến đổi đại số, nghiệm, hệ, hàm số, số liệu, đẳng thức và tọa độ B04/B05. Kiểm số không thay chứng minh tổng quát; lời giải đã được đọc và đối chiếu bằng lập luận toán.

**Đề nghị phản biện độc lập trong notebook/phiên không phải tác giả R1:** chỉ xét gói R2 và căn cứ cần thiết, không mở lại toàn bộ R0. Bản 1 chưa có PASS độc lập nên cần kết luận từng B01–B14, không coi phần giữ nguyên tự động PASS. Đối chiếu SGK/SBT gốc và 8 PDF mới để xác nhận mức, vị trí, nguồn thực có; đối chiếu các bài hiện hành được trích trong R1 khi kiểm trùng. Ghi receipt nguồn đúng tên/phiên bản, mã gói và SHA256 tệp R2; từng B01–B14 trả PASS/REVISE/INSUFFICIENT_EVIDENCE/NOT_REVIEWED với lỗi cụ thể và nguồn trang. Riêng B15/B16 ghi HOLD hoặc bằng chứng đủ điều kiện mở (tên tài liệu, trang/câu, dạng, cấp độ, lý do khác bài có sẵn), không tự soạn thêm. Đặc biệt kiểm B03, B05, B09, B13, B14 và độ sâu/đúng phạm vi từng mục. Không tự cấp quyền phát hành, đổi ID, điểm, Mastery hoặc dữ liệu. Chốt OVERALL và tổng lỗi P0/P1/P2; không suy PASS cho mục không được xét.
