# Toán 6 · Bài 5. Phép nhân và phép chia số tự nhiên

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 6 · CHƯƠNG I · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Nhân để đếm những nhóm bằng nhau

    Một đội văn nghệ có 6 hàng, mỗi hàng 8 bạn. Thay vì cộng số 8 sáu lần, ta viết \(8\cdot6=48\). Phép nhân giúp đếm nhanh khi các nhóm có số lượng bằng nhau.

    Nếu đổi cách nhìn thành 8 cột, mỗi cột 6 bạn, số bạn vẫn là 48. Điều đó giải thích vì sao đổi chỗ hai thừa số không làm thay đổi tích.

    Để tính \(25\cdot16\), ta nhận thấy \(16=4\cdot4\). Nhóm \(25\cdot4=100\) trước rồi nhân 4, được 400. Ta cũng có thể tách \(16=10+6\), tính \(25\cdot10+25\cdot6=250+150=400\). Hai cách đều dựa trên tính chất của phép nhân. Nếu một thừa số gần số tròn chục, ta cũng có thể tách thành hiệu: \(21\cdot49=21\cdot(50-1)=1050-21=1029\). Hãy nghĩ đến 50 nhóm rồi bớt một nhóm.

    **Vận dụng trên giấy.** Một trường có 12 lớp, mỗi lớp mua 25 quyển vở. Tính tổng số vở bằng cách nhóm thuận tiện.

    ??? question "Đối chiếu"

        \(12\cdot25=3\cdot(4\cdot25)=3\cdot100=300\) quyển.

    ### 1.2. Chia đều và phần còn dư

    Có 53 quả cam, mỗi túi chứa đúng 8 quả. Em đóng được 6 túi đầy vì \(8\cdot6=48\), còn 5 quả. Nếu cố đóng túi đầy thứ bảy thì cần 56 quả, vượt quá số cam đang có.

    | Số cam | Số cam mỗi túi | Số túi đầy | Số cam còn lại |
    | ---: | ---: | ---: | ---: |
    | 53 | 8 | 6 | 5 |

    Ta viết \(53=8\cdot6+5\). Số dư 5 nhỏ hơn số chia 8; nếu số dư còn từ 8 trở lên thì vẫn đóng thêm được một túi đầy. Khi số dư bằng 0, phép chia là chia hết.

    Cần phân biệt hai câu hỏi: có bao nhiêu túi **đầy**, và cần ít nhất bao nhiêu túi để chứa **tất cả** cam? Trong tình huống này, câu đầu có đáp án 6, câu sau có đáp án 7 vì cần thêm một túi cho 5 quả còn lại.

    **Vận dụng trên giấy.** Một nhóm có 71 học sinh, mỗi xe chở tối đa 12 học sinh. Cần ít nhất bao nhiêu xe?

    ??? question "Đối chiếu"

        \(71=12\cdot5+11\). Năm xe chưa đủ; cần \(5+1=6\) xe.

=== "Kiến thức SGK"

    ### 2.1. Phép nhân

    Trong \(a\cdot b=c\), \(a,b\) là các thừa số, \(c\) là tích. Với \(b>0\), tích \(a\cdot b\) là tổng của \(b\) số hạng đều bằng \(a\).

    Khi các thừa số đều viết bằng chữ, hoặc chỉ có một thừa số viết bằng số, có thể bỏ dấu nhân: \(a\cdot b=ab,\ 3\cdot m=3m\).

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Tính chất của phép nhân:</strong> Với \(a,b,c\in\mathbb N\), giao hoán \(ab=ba\); kết hợp \((ab)c=a(bc)\); phân phối đối với phép cộng \(a(b+c)=ab+ac\).</div>

    Với \(b\ge c\), có thể dùng \(a(b-c)=ab-ac\) để tính thuận tiện; điều kiện này giữ các phép trừ trong tập số tự nhiên.

    Ta có \(a\cdot1=1\cdot a=a\) và \(a\cdot0=0\cdot a=0\). Nhờ tính kết hợp, viết tích ba thừa số gọn thành \(abc\).

    Để tính nhẩm, có thể ghép các thừa số thành 10, 100, 1 000; hoặc tách một thừa số thành tổng (hay đặt thừa số chung).

    ### 2.2. Phép chia hết và phép chia có dư

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Quy tắc — Phép chia:</strong> Với hai số tự nhiên \(a,b\), \(b\ne0\), tồn tại duy nhất hai số tự nhiên \(q,r\) sao cho \(a=bq+r\) và \(0\le r&lt;b\).</div>

    | Thành phần | Ý nghĩa |
    | --- | --- |
    | \(a\) | Số bị chia |
    | \(b\) | Số chia |
    | \(q\) | Thương |
    | \(r\) | Số dư |

    Nếu \(r=0\), ta có phép chia hết \(a:b=q\). Nếu \(r>0\), ta viết \(a:b=q\) (dư \(r\)). Không chia cho 0. Với \(b>0\), \(0:b=0\); khi \(0<a<b\), thương bằng 0 và số dư bằng \(a\).

    Kiểm tra phép chia bằng cách nhân thương với số chia rồi cộng số dư; đồng thời kiểm tra số dư nhỏ hơn số chia.

=== "Ví dụ"

    ### 3.1. Nhân số có nhiều chữ số

    **Đề bài.** Tính \(347\cdot26\).

    **Lời giải.** Tách \(26=20+6\). Khi nhân theo cột, tích thứ hai phải ứng với hàng chục.

    | Phép tính | Kết quả |
    | --- | ---: |
    | \(347\cdot6\) | 2 082 |
    | \(347\cdot20\) | 6 940 |
    | Tổng hai tích | 9 022 |

    Vậy \(347\cdot26=9\ 022\).

    ### 3.2. Tính hợp lí

    **Đề bài.** Tính \(125\cdot27\cdot8\) và \(46\cdot19+54\cdot19\).

    **Lời giải.**

    \[
    (125\cdot8)\cdot27=1\ 000\cdot27=27\ 000.
    \]
    \[
    46\cdot19+54\cdot19=(46+54)\cdot19=1\ 900.
    \]

    ### 3.3. Chia hết và chia có dư

    **Đề bài.** Tính \(864:24\) và \(1\ 237:36\).

    **Lời giải.** Với phép thứ nhất, \(24\cdot36=864\), nên thương là 36, số dư 0.

    Với phép thứ hai, lấy 123 chia 36 được 3, dư 15; hạ chữ số 7 được 157, chia 36 được 4, dư 13. Vậy thương 34, số dư 13.

    **Kiểm lại.** \(36\cdot34+13=1\ 224+13=1\ 237\) và \(0\le13<36\).

    ### 3.4. Chọn kết quả theo tình huống

    **Đề bài.** Một kho có 158 quyển sách, mỗi thùng chứa tối đa 15 quyển. Có thể xếp được bao nhiêu thùng đầy? Cần ít nhất bao nhiêu thùng để xếp hết?

    **Lời giải.** \(158=15\cdot10+8\). Xếp được 10 thùng đầy; còn 8 quyển nên cần thêm 1 thùng. Cần ít nhất 11 thùng.

=== "Lỗi thường gặp"

    ### 4.1. Phân phối thiếu một số hạng

    \(7(20+3)\) phải bằng \(7\cdot20+7\cdot3=161\), không phải \(7\cdot20+3=143\). Nhân với từng số hạng trong ngoặc.

    ### 4.2. Chấp nhận số dư lớn hơn hoặc bằng số chia

    \(47=9\cdot4+11\) đúng về phép tính nhưng chưa phải kết quả chia có dư, vì \(11\ge9\). Ta viết \(47=9\cdot5+2\); thương 5, dư 2.

    ### 4.3. Quên xử lí số dư trong bài toán

    Khi mỗi xe chở 10 người, 32 người cần 4 xe chứ không phải 3. Ba xe chỉ chở được 30 người. Nếu chia hết thì không cần thêm xe.

    ### 4.4. Chia cho 0

    Không có thương xác định cho \(8:0\) hoặc \(0:0\). Điều kiện số chia khác 0 phải được kiểm tra trước.

*Nguồn kiến thức: SGK Toán 6 Kết nối tri thức với cuộc sống, tập một, Bài 5.*

<!-- AUTHORING SOURCE: NXB GDVN, https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-toan-6-tap-mot.4699854777 ; trang in 17–19, đọc trực tiếp 06/12/2026. Ví dụ và Vận dụng trên giấy tự biên soạn; không item ID/điểm giả. Bản thảo, chưa tích hợp. -->
