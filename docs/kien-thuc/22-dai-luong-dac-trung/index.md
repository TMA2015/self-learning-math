# Chuyên đề 22 – Các đại lượng đặc trưng của dữ liệu { #chuyen-e-22-cac-ai-luong-ac-trung-cua-du-lieu }

**Nhánh tự chọn chuyển tiếp Toán 10.** Trung bình cộng cơ bản đã học từ tiểu học; các số đặc trưng được hệ thống hóa ở Toán 10. Không tính CĐ22 vào Core Readiness THCS, không khóa CĐ23 và không coi là nội dung bắt buộc của đề thi vào lớp 10.

## 1. Trung bình và mốt

### 1.1. Trung bình cộng

<span id="31-so-trung-binh-cong"></span>

Với dữ liệu:

`x₁, x₂, ..., xₙ`

số trung bình cộng là:

`x̄ = (x₁ + x₂ + ... + xₙ) / n`

Số trung bình sử dụng **tất cả giá trị** trong bộ dữ liệu nên phản ánh mức chung khá tốt khi dữ liệu không có ngoại lai quá mạnh.

> **CÔNG THỨC — Trung bình**
>
> Với n>0 quan sát, lấy tổng chia n.

Dãy 6,7,8,8,9 có trung bình 38/5=7,6; không lấy trung bình mã định danh.

### 1.2. Trung bình từ bảng tần số

<span id="32-so-trung-binh-tu-bang-tan-so"></span>

Nếu giá trị `xᵢ` xuất hiện `nᵢ` lần thì:

`x̄ = (x₁n₁ + x₂n₂ + ... + xₖnₖ) / (n₁ + n₂ + ... + nₖ)`

Ví dụ:

| Điểm | 6 | 7 | 8 |
|---|---:|---:|---:|
| Tần số | 2 | 3 | 5 |

Khi đó:

`x̄ = (6×2 + 7×3 + 8×5) / 10 = 7,3`

Nếu dùng trung điểm của nhóm thay giá trị gốc trong bảng ghép nhóm thì kết quả chỉ là xấp xỉ.

### 1.3. Mốt

<span id="34-mot"></span>

Mốt là giá trị có **tần số lớn nhất** trong bộ dữ liệu.

Một bộ dữ liệu:
- có thể có một mốt;
- có thể có nhiều mốt nếu nhiều giá trị cùng có tần số lớn nhất;
- khi mọi giá trị có cùng tần số, mốt không tạo ra một giá trị nổi bật để đại diện cho mức phổ biến.

**So sánh ba đại lượng đặc trưng**

- **Trung bình cộng:** \(\bar x=\frac{x_1+x_2+\cdots+x_n}{n}\). Với bảng tần số, \(\bar x=\frac{x_1n_1+x_2n_2+\cdots+x_kn_k}{n_1+\cdots+n_k}\). Nhớ nhân giá trị với tần số trước khi cộng.
- **Trung vị:** sắp xếp dữ liệu; nếu số phần tử lẻ, lấy giá trị giữa; nếu chẵn, lấy trung bình của hai giá trị giữa. Ví dụ \(4,6,7,8,10\) có trung vị 7; \(4,6,7,8,10,12\) có trung vị \((7+8)/2=7{,}5\).
- **Mốt:** giá trị có tần số lớn nhất. Có thể có một hoặc nhiều mốt. Nếu mọi giá trị có cùng tần số, không có giá trị phổ biến nổi bật.

**Kiểm tra trước khi kết luận**

- Trung bình: đã chia đúng số quan sát hoặc tổng tần số chưa?
- Trung vị: đã sắp xếp dữ liệu chưa?
- Mốt: đã so đúng tần số chưa?
- Có ngoại lai không? Nếu có, so sánh trung bình với trung vị.

> **ĐỊNH NGHĨA — Mốt**
>
> Giá trị có tần số lớn nhất.

Ví dụ 1,1,3,3,4 có hai mốt 1 và 3. Với nhãn phân loại, có thể tìm mốt nhưng không tính trung bình nhãn.

## 2. Trung vị

### 2.1. Sắp xếp và tìm vị trí giữa

<span id="33-trung-vi"></span>

Trước tiên phải **sắp xếp dữ liệu** theo thứ tự tăng hoặc giảm.

- Nếu có số phần tử lẻ, trung vị là giá trị chính giữa.
- Nếu có số phần tử chẵn, trung vị là trung bình cộng của hai giá trị chính giữa.

Ví dụ:

`4, 6, 7, 8, 10`

→ trung vị là `7`.

Với:

`4, 6, 7, 8, 10, 12`

→ trung vị là:

`(7 + 8)/2 = 7,5`

> **QUY TẮC — Vị trí trung vị**
>
> Sau khi sắp xếp, với n lẻ lấy vị trí (n+1)/2; với n chẵn lấy trung bình hai vị trí n/2 và n/2+1. Với bảng tần số, cộng dồn để xác định vị trí.

## 3. Độ phân tán và ngoại lai

### 3.1. Khoảng biến thiên

<span id="35-khoang-bien-thien"></span>

Một cách đơn giản để mô tả độ phân tán của dữ liệu là:

`R = giá trị lớn nhất - giá trị nhỏ nhất`

Khoảng biến thiên càng lớn thì dữ liệu trải rộng hơn.

Ví dụ:

`5, 6, 7, 8, 9`

có:

`R = 9 - 5 = 4`

> **CÔNG THỨC — Khoảng biến thiên**
>
> R = lớn nhất − nhỏ nhất. Không cho biết cách phân bố các quan sát ở giữa.

### 3.2. Ngoại lai

<span id="36-gia-tri-ngoai-lai"></span>

Ở mức trực quan, một giá trị khác biệt rõ rệt so với phần lớn dữ liệu có thể được xem là giá trị ngoại lai. Giá trị như vậy có thể làm số trung bình thay đổi mạnh.

Ví dụ:

`7, 8, 8, 9, 30`

trung bình là `12,4`, nhưng trung vị vẫn là `8`.

Vì vậy, trong dữ liệu có ngoại lai, **trung vị thường mô tả mức điển hình tốt hơn trung bình**.

Không tự loại giá trị bất thường trước khi kiểm tra nguyên nhân đo, ghi hoặc ngữ cảnh.

### 3.3. Phương sai và độ lệch chuẩn (mở rộng)

<span id="36a-phuong-sai-va-o-lech-chuan-nhin-sau-hon-so-trung-binh-mo-rong-toan-10"></span>

**Khoảng biến thiên** chỉ dùng hai giá trị lớn nhất và nhỏ nhất. Để xét các giá trị phân tán quanh trung bình \(\bar x\) đến đâu, ta có thể dùng **phương sai** và **độ lệch chuẩn**.

Với toàn bộ bộ dữ liệu \(x_1,\ldots,x_n\), \(n>0\), đặt:

\[
s^2=\frac{(x_1-\bar x)^2+\cdots+(x_n-\bar x)^2}{n},\qquad s=\sqrt{s^2}.
\]

- **Phương sai** là trung bình của các bình phương độ lệch so với \(\bar x\), nên không âm và có đơn vị bình phương.
- **Độ lệch chuẩn** lấy căn bậc hai của phương sai; nó có **cùng đơn vị** với dữ liệu ban đầu. Khi so sánh dữ liệu cùng thang đo, độ lệch chuẩn lớn hơn thường có nghĩa là dữ liệu phân tán hơn.

**Ví dụ — hai bộ dữ liệu có cùng số trung bình:**

| Nhóm | Bốn quan sát | Trung bình | Phương sai | Độ lệch chuẩn |
|---|---|---:|---:|---:|
| A | \(5,5,7,7\) | \(6\) | \((1+1+1+1)/4=1\) | \(1\) |
| B | \(4,4,8,8\) | \(6\) | \((4+4+4+4)/4=4\) | \(2\) |

Cả hai có **trung bình 6**, nhưng các quan sát trong nhóm B cách trung bình xa hơn. Do đó, **chỉ biết số trung bình chưa đủ** để mô tả đặc điểm phân tán của dữ liệu.

> **Phân tầng:** Đây là kiến thức **tự chọn chuẩn bị Toán 10**, không phải yêu cầu bắt buộc của phần ôn thi vào lớp 10. Công thức chia cho \(n\) dùng để mô tả **toàn bộ bộ dữ liệu đang xét**, không phải công thức ước lượng phương sai mẫu chia \(n-1\).

## 4. Chọn số đặc trưng

### 4.1. Chọn theo ngữ cảnh

<span id="37-chon-ai-luong-nao"></span>

| Mục tiêu | Đại lượng ưu tiên |
|---|---|
| Mức chung của dữ liệu ổn định | Trung bình |
| Giá trị điển hình khi có ngoại lai | Trung vị |
| Giá trị phổ biến nhất | Mốt |
| Mức trải rộng đơn giản | Khoảng biến thiên |

Không nên chỉ tính toán; cần giải thích vì sao đại lượng đó phù hợp với ngữ cảnh.


Nếu một bạn đi học rất xa, nên báo cả trung bình và trung vị để diễn tả khác biệt.

### 4.2. Tự áp dụng

Dãy 2,4,4,6,14: hãy tự tính trung bình, trung vị, mốt và khoảng biến thiên. Đối chiếu sau khi làm: tổng 30, trung bình 6, trung vị 4, mốt 4, R=12. Trung vị hoặc mốt phản ánh mức phổ biến hơn trong ví dụ này. Luyện thêm ở trang Luyện tập hiện hữu; không tạo kho Micro hay yêu cầu Core mới.

**Ôn lại:**

<span id="1-ban-o-kien-thuc"></span>
<span id="minh-hoa-truc-quan"></span>
<span id="1-so-trung-binh-cong"></span>
<span id="2-trung-vi-va-mot"></span>
<span id="3-anh-huong-cua-gia-tri-ngoai-lai"></span>
<span id="khi-nao-nen-dung-ai-luong-nao"></span>
<span id="bang-so-sanh-nhanh"></span>
<span id="meo-lam-bai"></span>
<span id="quy-trinh-xu-ly-du-lieu-trong-bai-toan-thuc-te"></span>
<span id="2-muc-tieu-can-at"></span>
<span id="3-kien-thuc-chuyen-tiep-toan-10"></span>
<span id="4-kien-thuc-lien-quan"></span>
<span id="7-loi-sai-thuong-gap"></span>
<span id="8-luyen-tap"></span>
<span id="muc-1-nhan-biet"></span>
<span id="muc-2-thong-hieu"></span>
<span id="muc-3-van-dung"></span>
<span id="muc-4-tong-hop"></span>
<span id="9-tu-kiem-tra"></span>
<span id="10-lien-ket-roadmap"></span>
<span id="11-ieu-kien-hoan-thanh"></span>

[CĐ21 – Thống kê](../21-thong-ke/index.md) · [CĐ23 – Xác suất](../23-xac-suat/index.md).

## Các dạng bài cần nắm vững { #5-cac-dang-bai-can-nam-vung }

![Infographic phân tán, ngoại lai, chọn đại lượng và lỗi sai](../../assets/infographics/22/22-03-phan-tan-ngoai-lai-loi-sai.svg)

### Dạng 1. Tính số trung bình của dữ liệu thô { #dang-1-tinh-so-trung-binh-cua-du-lieu-tho }

Cộng tất cả giá trị rồi chia đúng số phần tử.

### Dạng 2. Tính số trung bình từ bảng tần số { #dang-2-tinh-so-trung-binh-tu-bang-tan-so }

Nhân từng giá trị với tần số trước khi cộng.

### Dạng 3. Tìm trung vị { #dang-3-tim-trung-vi }

Sắp xếp dữ liệu, sau đó xác định vị trí giữa.

### Dạng 4. Tìm mốt { #dang-4-tim-mot }

Đếm tần số và chọn giá trị xuất hiện nhiều nhất.

### Dạng 5. Tính khoảng biến thiên { #dang-5-tinh-khoang-bien-thien }

Dùng:

`R = max - min`

### Dạng 6. So sánh hai bộ dữ liệu { #dang-6-so-sanh-hai-bo-du-lieu }

So sánh trung bình, trung vị, mốt hoặc khoảng biến thiên tùy câu hỏi.

### Dạng 7. Chọn đại lượng đại diện hợp lý { #dang-7-chon-ai-luong-ai-dien-hop-ly }

Đặc biệt chú ý dữ liệu có ngoại lai; không mặc định trung bình luôn là lựa chọn tốt nhất.

---

## 6. Bài tập chuyển tiếp lên Toán 10 { #6-bai-tap-chuyen-tiep-len-toan-10 }

Trong Roadmap ôn thi vào lớp 10, nhóm kiến thức này được xếp ở mức ưu tiên cao vừa phải và nên luyện cùng bảng, biểu đồ và bài toán dữ liệu thực tế.

Các kỹ năng cần chắc:
1. Tính số trung bình từ dữ liệu hoặc bảng tần số.
2. Tìm trung vị sau khi sắp xếp.
3. Nhận biết mốt.
4. So sánh các đại lượng giữa hai nhóm.
5. Giải thích ảnh hưởng của ngoại lai.
6. Chọn đại lượng đại diện phù hợp với ngữ cảnh.

**Phạm vi:** học mở rộng/chuẩn bị Toán 10; không coi các dạng này là yêu cầu bắt buộc của bài thi vào 10.

---

Tham chiếu vị trí bài luyện: đối chiếu mapping CT22 hiện hữu trong hooks/entrance10_links_r20.py; kiểm nội dung, dạng thiếu đại diện và đích mở ở bước coverage. Mức ưu tiên Roadmap không phải tần suất đề thi.
