# THPT-G10-CHVII-W22-ELLIPSE-TR01 — Mặt cắt elip — độ hở mái vòm

- Nguồn lịch sử: blob ccad1c7885094ebccf29236d6a89aa7c86c1f5ea; projection trước cutover: ccad1c7885094ebccf29236d6a89aa7c86c1f5ea.
- Canonical candidate thay tham chiếu lịch sử đúng ID này; giữ dữ kiện, đáp án, rubric, vai trò Written/Anchor. Không tự chấm hoặc ghi Mastery.

## THPT-G10-CHVII-W22-ELLIPSE-TR01

**Đề bài:** Một khu triển lãm có mặt cắt mái vòm dạng nửa trên của elip đối xứng qua đường thẳng đứng đi qua tâm nền. Mái rộng 20 m giữa hai chân và cao 6 m tại điểm giữa. Một khối trưng bày hình chữ nhật được đặt chính giữa, bề rộng 14 m, cao 4 m. Quy định yêu cầu độ hở thẳng đứng ít nhất 0,8 m tại mọi điểm trên đỉnh khối (bỏ qua độ dày mái và tính tới mặt cắt phẳng). Đặt \(O\) ở tâm nền, \(Ox\) dọc nền (m), \(Oy\) thẳng đứng.

(a) Lập phương trình elip và ghi rõ phần nào là mái thực.
(b) Tính độ cao mái nhỏ nhất ngay phía trên khối rộng 14 m và khoảng hở nhỏ nhất giữa mái với đỉnh khối.
(c) Khối có đạt yêu cầu 0,8 m không? Nếu không, với chiều cao giữ nguyên 4 m và đặt chính giữa, tìm bề rộng tối đa để đạt yêu cầu (làm tròn tới 0,1 m nếu cần).
(d) Giải thích vì sao không thể kiểm độ hở chỉ tại tâm \(x=0\).

**Gợi ý từng bước (chỉ mở sau tự làm):** Bán trục ngang 10, đứng 6. Khối rộng 14 nên hai mép \(x=\pm7\). Trên mái \(y\ge0\), chiều cao giảm theo \(|x|\). Để độ hở ít nhất 0,8 m với khối cao 4 m, cần \(y_{\text{mái}}\ge4{,}8\) m trên toàn bề rộng.

**Lời giải:**

(a) Bán trục ngang 10 m, dọc 6 m. Phương trình elip \(\frac{x^2}{100}+\frac{y^2}{36}=1\), chỉ lấy \(y\ge0\) và \(|x|\le10\) cho mái.

(b) Khối đặt giữa có \(x\) chạy từ \(-7\) đến 7; mái cao nhất ở \(x=0\) và thấp nhất trên phạm vi khối tại \(x=\pm7\):

\[
y(7)=6\sqrt{1-\frac{49}{100}}=\frac{3\sqrt{51}}5\approx4{,}285\,\mathrm m.
\]

Độ hở nhỏ nhất \(\frac{3\sqrt{51}}5-4\approx0{,}285\) m. Vì \(0{,}285>0\) nên khối không va mái trong mô hình, nhưng độ hở chưa đạt 0,8 m.

(c) Yêu cầu \(y_{\text{mái}}\ge4+0{,}8=4{,}8\) m tại mép \(x=\pm\frac w2\). Từ

\[
\frac{4{,}8^2}{36}+\frac{(w/2)^2}{100}\le1
\iff0{,}64+\frac{w^2}{400}\le1
\iff w^2\le144.
\]

Suy ra \(0<w\le12\) m. Bề rộng tối đa 12 m (mô hình còn đủ chỗ).

(d) Tại tâm \(y(0)=6\) m, độ hở 2 m, nhưng càng ra hai mép mái càng thấp; đánh giá ở \(x=0\) sẽ bỏ sót chỗ nguy hiểm nhất. Bằng lập luận đơn điệu của hàm \(y(x)=6\sqrt{1-\frac{x^2}{100}}\) theo \(|x|\) trong \([0;10]\), hai mép khối là vị trí quyết định.

**Rubric 4 điểm — tự đối chiếu, không ghi Mastery**
- 1,0 điểm: Dựng đúng \(\frac{x^2}{100}+\frac{y^2}{36}=1\), miền nửa trên và tọa độ chân mái.
- 1,0 điểm: Chọn đúng hai mép \(x=\pm7\), tính mái \(\frac{3\sqrt{51}}5\) và độ hở khoảng 0,285 m.
- 1,0 điểm: Phân biệt không va chạm với không đạt độ hở 0,8 m; giải đúng bề rộng tối đa 12 m.
- 1,0 điểm: Giải thích vì sao phải xét độ cao tại mép khối chứ không chỉ tại tâm.

**Lỗi điển hình:** Dùng \(a=20\) thay vì bán trục 10; dùng \(x=14\) thay vì \(x=7\); chọn nghiệm \(y\) âm; thấy không va chạm nên đáp “đạt chuẩn”; dùng \(y(0)=6\) cho toàn bề rộng.

**Khắc phục:** HELP-G10-CHVII-ELLIPSE-TR01 → B22 THPT-G10-B22-P01 (dựng phương trình), THPT-G10-B22-P05 (thế vị trí vào elip), D2 mới.
