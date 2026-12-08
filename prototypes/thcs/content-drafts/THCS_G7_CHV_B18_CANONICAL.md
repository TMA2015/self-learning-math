# Toán 7 · Bài 18. Biểu đồ hình quạt tròn

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 7 · CHƯƠNG V · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Nhìn mỗi phần trong một tổng

    Giả sử mỗi học sinh trong nhóm chọn đúng một cách chính để đến trường. Muốn thấy phần nào chiếm nhiều nhất trong toàn nhóm, ta có thể dùng hình tròn chia thành các hình quạt.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 198" width="330" role="img" aria-label="Cách đến trường (giả định); Đi bộ 40%, Xe đạp 25%, Xe buýt 20%, Khác 15%">
    <text x="165" y="17" font-size="12" fill="currentColor" text-anchor="middle">Cách đến trường (giả định)</text><path d="M100 110 L100.000 35.000 A75 75 0 0 1 144.084 170.676 Z" fill="#80c8b4" stroke="currentColor" stroke-width="1.1"/><text x="141.84648671698676" y="100.40325224750231" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">40%</text><path d="M100 110 L144.084 170.676 A75 75 0 0 1 39.324 154.084 Z" fill="#e7ba75" stroke="currentColor" stroke-width="1.1"/><text x="93.11688353822984" y="157.45828698618607" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">25%</text><path d="M100 110 L39.324 154.084 A75 75 0 0 1 39.324 65.916 Z" fill="#a7b9e9" stroke="currentColor" stroke-width="1.1"/><text x="56" y="114" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">20%</text><path d="M100 110 L39.324 65.916 A75 75 0 0 1 100.000 35.000 Z" fill="#dc9eb8" stroke="currentColor" stroke-width="1.1"/><text x="80.02441801145994" y="74.79571293571182" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">15%</text><rect x="192" y="53" width="13" height="13" fill="#80c8b4" stroke="currentColor"/><text x="212" y="64" font-size="12" fill="currentColor" text-anchor="start">Đi bộ</text><rect x="192" y="83" width="13" height="13" fill="#e7ba75" stroke="currentColor"/><text x="212" y="94" font-size="12" fill="currentColor" text-anchor="start">Xe đạp</text><rect x="192" y="113" width="13" height="13" fill="#a7b9e9" stroke="currentColor"/><text x="212" y="124" font-size="12" fill="currentColor" text-anchor="start">Xe buýt</text><rect x="192" y="143" width="13" height="13" fill="#dc9eb8" stroke="currentColor"/><text x="212" y="154" font-size="12" fill="currentColor" text-anchor="start">Khác</text>
    </svg>

    Tiêu đề cho biết biểu đồ nói về điều gì; chú giải nối màu với nhóm; mỗi hình quạt ghi tỉ lệ của nhóm. Cả hình tròn là 100%. Hình quạt lớn hơn biểu diễn tỉ lệ lớn hơn. Từ hình, đi bộ chiếm 40%, xe đạp 25%; hai nhóm đó cộng lại 65%.

    Nếu nhóm có 80 học sinh, số đi bộ là \(80\cdot40\%=32\). Không đọc 40% thành 40 học sinh nếu chưa biết tổng.

    ### 1.2. Hoàn thiện biểu đồ hình quạt cho sẵn

    Giả định thư viện có 50 lượt mượn sách, mỗi lượt thuộc một thể loại:

    | Loại | Truyện | Khoa học | Lịch sử | Khác |
    | --- | ---: | ---: | ---: | ---: |
    | Lượt | 15 | 15 | 10 | 10 |
    | Tỉ lệ | 30% | 30% | 20% | 20% |

    Mỗi tỉ lệ bằng số lượt của nhóm chia tổng số lượt. Kiểm tổng tỉ lệ bằng 100%. Khung dưới có 10 phần bằng nhau, mỗi phần 10%; các ranh giới nhóm cũng đã được cho.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 198" width="330" role="img" aria-label="Sách mượn (khung cho sẵn); khung chia sẵn, chưa ghi tỉ lệ">
    <text x="165" y="17" font-size="12" fill="currentColor" text-anchor="middle">Sách mượn (khung cho sẵn)</text><path d="M100 110 L100.000 35.000 A75 75 0 0 1 171.329 133.176 Z" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M100 110 L171.329 133.176 A75 75 0 0 1 55.916 170.676 Z" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M100 110 L55.916 170.676 A75 75 0 0 1 28.671 86.824 Z" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M100 110 L28.671 86.824 A75 75 0 0 1 100.000 35.000 Z" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M100 110L100 35" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L144.0838939219355 49.32372542187894" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L171.3292387221365 86.82372542187895" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L171.3292387221365 133.17627457812105" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L144.0838939219355 170.67627457812105" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L100 185" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L55.91610607806452 170.67627457812105" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L28.67076127786349 133.17627457812105" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L28.670761277863477 86.82372542187895" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L55.91610607806451 49.32372542187895" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><rect x="192" y="53" width="13" height="13" fill="none" stroke="currentColor"/><text x="212" y="64" font-size="12" fill="currentColor" text-anchor="start">Truyện</text><rect x="192" y="83" width="13" height="13" fill="none" stroke="currentColor"/><text x="212" y="94" font-size="12" fill="currentColor" text-anchor="start">Khoa học</text><rect x="192" y="113" width="13" height="13" fill="none" stroke="currentColor"/><text x="212" y="124" font-size="12" fill="currentColor" text-anchor="start">Lịch sử</text><rect x="192" y="143" width="13" height="13" fill="none" stroke="currentColor"/><text x="212" y="154" font-size="12" fill="currentColor" text-anchor="start">Khác</text>
    </svg>

    Tô cùng màu ba phần cho Truyện, ba phần cho Khoa học, hai phần cho Lịch sử và hai phần cho Khác; ghi phần trăm, chú giải tương ứng.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 198" width="330" role="img" aria-label="Sách mượn (giả định); Truyện 30%, Khoa học 30%, Lịch sử 20%, Khác 20%">
    <text x="165" y="17" font-size="12" fill="currentColor" text-anchor="middle">Sách mượn (giả định)</text><path d="M100 110 L100.000 35.000 A75 75 0 0 1 171.329 133.176 Z" fill="#80c8b4" stroke="currentColor" stroke-width="1.1"/><text x="135.5967477524977" y="88.13744889913117" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">30%</text><path d="M100 110 L171.329 133.176 A75 75 0 0 1 55.916 170.676 Z" fill="#e7ba75" stroke="currentColor" stroke-width="1.1"/><text x="113.5967477524977" y="155.84648671698676" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">30%</text><path d="M100 110 L55.916 170.676 A75 75 0 0 1 28.671 86.824 Z" fill="#a7b9e9" stroke="currentColor" stroke-width="1.1"/><text x="58.15351328301325" y="127.5967477524977" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">20%</text><path d="M100 110 L28.671 86.824 A75 75 0 0 1 100.000 35.000 Z" fill="#dc9eb8" stroke="currentColor" stroke-width="1.1"/><text x="74.13744889913117" y="78.40325224750231" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">20%</text><path d="M100 110L100 35" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L144.0838939219355 49.32372542187894" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L171.3292387221365 86.82372542187895" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L171.3292387221365 133.17627457812105" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L144.0838939219355 170.67627457812105" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L100 185" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L55.91610607806452 170.67627457812105" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L28.67076127786349 133.17627457812105" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L28.670761277863477 86.82372542187895" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><path d="M100 110L55.91610607806451 49.32372542187895" stroke="currentColor" stroke-dasharray="3 3" opacity=".45"/><rect x="192" y="53" width="13" height="13" fill="#80c8b4" stroke="currentColor"/><text x="212" y="64" font-size="12" fill="currentColor" text-anchor="start">Truyện</text><rect x="192" y="83" width="13" height="13" fill="#e7ba75" stroke="currentColor"/><text x="212" y="94" font-size="12" fill="currentColor" text-anchor="start">Khoa học</text><rect x="192" y="113" width="13" height="13" fill="#a7b9e9" stroke="currentColor"/><text x="212" y="124" font-size="12" fill="currentColor" text-anchor="start">Lịch sử</text><rect x="192" y="143" width="13" height="13" fill="#dc9eb8" stroke="currentColor"/><text x="212" y="154" font-size="12" fill="currentColor" text-anchor="start">Khác</text>
    </svg>

    Ở đây một phần 10% ứng với \(360^\circ:10=36^\circ\). Nếu cần xác định độ lớn góc ở tâm để hiểu hình quạt, nhân tỉ lệ với \(360^\circ\). Việc chính trong bài SGK là đọc và hoàn thiện hình cho sẵn.

    ### 1.3. Nhận xét và lựa chọn biểu đồ

    Biểu đồ quạt tròn phù hợp khi các nhóm là những phần không chồng lặp của cùng một tổng. Nếu cho mỗi người chọn nhiều sở thích, tổng tỉ lệ tính trên số người có thể vượt 100%; không biểu diễn trực tiếp bằng một hình quạt tròn. So sánh hai biểu đồ của hai nhóm khác tổng cũng cần chú ý: tỉ lệ lớn hơn chưa chắc số lượng lớn hơn.

    **Vận dụng.** Giả định 120 bạn chọn một môn thể thao yêu thích. Cầu lông 45%, bơi 25%, bóng rổ 20%, khác là phần còn lại. Tính tỉ lệ và số bạn nhóm khác, số bạn chọn bơi.

    ??? question "Đối chiếu"

        Nhóm khác chiếm \(100\%-45\%-25\%-20\%=10\%\), tức 12 bạn. Bơi chiếm \(120\cdot25\%=30\) bạn.

=== "Kiến thức SGK"

    ### 2.1. Đọc và mô tả

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Biểu đồ hình quạt tròn biểu diễn các phần của một tổng thể; toàn hình tròn tương ứng 100%, mỗi hình quạt tương ứng tỉ lệ của một nhóm. Các thành phần chính là tiêu đề, hình tròn chia quạt, nhãn và chú giải.</div>

    Đọc tiêu đề, tìm nhóm trong chú giải rồi đọc tỉ lệ; có thể lập bảng, so sánh phần lớn nhất, nhỏ nhất, các phần bằng nhau và tổng các nhóm.

    ### 2.2. Biểu diễn dữ liệu vào hình cho sẵn

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Công thức:</strong> Với tổng \(N>0\), nhóm có \(n\) phần tử chiếm \(p\%=\frac nN\cdot100\%\). Số phần tử của nhóm là \(n=N\cdot p/100\).</div>

    Nếu hình chia sẵn các phần bằng nhau, xác định tỉ lệ mỗi phần, tô/ghép số phần phù hợp. Nếu hình đã có các quạt khác nhau, ghép tỉ lệ theo kích thước, điền nhãn và chú giải. Tổng tỉ lệ chính xác là 100%; các tỉ lệ làm tròn có thể lệch nhẹ, cần ghi rõ nếu dùng số làm tròn.

    Góc ở tâm tương ứng \(p\%\) là \(360^\circ\cdot p/100\); đây là cách kiểm kích thước hình quạt.

    ### 2.3. Phân tích

    Đổi phần trăm ra số lượng khi biết tổng, cộng các tỉ lệ của nhóm không chồng lặp, so sánh chênh lệch tỉ lệ theo điểm phần trăm. Chỉ kết luận điều dữ liệu hỗ trợ.

=== "Ví dụ"

    ### 3.1. Đọc biểu đồ thành bảng

    **Đề bài.** Đọc biểu đồ cách đến trường dưới đây, lập bảng tỉ lệ và tìm nhóm nhỏ nhất.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 198" width="330" role="img" aria-label="Cách đến trường (giả định); Đi bộ 40%, Xe đạp 25%, Xe buýt 20%, Khác 15%">
    <text x="165" y="17" font-size="12" fill="currentColor" text-anchor="middle">Cách đến trường (giả định)</text><path d="M100 110 L100.000 35.000 A75 75 0 0 1 144.084 170.676 Z" fill="#80c8b4" stroke="currentColor" stroke-width="1.1"/><text x="141.84648671698676" y="100.40325224750231" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">40%</text><path d="M100 110 L144.084 170.676 A75 75 0 0 1 39.324 154.084 Z" fill="#e7ba75" stroke="currentColor" stroke-width="1.1"/><text x="93.11688353822984" y="157.45828698618607" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">25%</text><path d="M100 110 L39.324 154.084 A75 75 0 0 1 39.324 65.916 Z" fill="#a7b9e9" stroke="currentColor" stroke-width="1.1"/><text x="56" y="114" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">20%</text><path d="M100 110 L39.324 65.916 A75 75 0 0 1 100.000 35.000 Z" fill="#dc9eb8" stroke="currentColor" stroke-width="1.1"/><text x="80.02441801145994" y="74.79571293571182" fill="#152c36" font-size="12" font-weight="600" text-anchor="middle">15%</text><rect x="192" y="53" width="13" height="13" fill="#80c8b4" stroke="currentColor"/><text x="212" y="64" font-size="12" fill="currentColor" text-anchor="start">Đi bộ</text><rect x="192" y="83" width="13" height="13" fill="#e7ba75" stroke="currentColor"/><text x="212" y="94" font-size="12" fill="currentColor" text-anchor="start">Xe đạp</text><rect x="192" y="113" width="13" height="13" fill="#a7b9e9" stroke="currentColor"/><text x="212" y="124" font-size="12" fill="currentColor" text-anchor="start">Xe buýt</text><rect x="192" y="143" width="13" height="13" fill="#dc9eb8" stroke="currentColor"/><text x="212" y="154" font-size="12" fill="currentColor" text-anchor="start">Khác</text>
    </svg>

    **Lời giải.**

    | Cách đến trường | Đi bộ | Xe đạp | Xe buýt | Khác | Tổng |
    |---|---:|---:|---:|---:|---:|
    | Tỉ lệ | 40% | 25% | 20% | 15% | 100% |

    Nhóm khác có tỉ lệ nhỏ nhất (15%).

    ### 3.2. Đổi số lượng thành tỉ lệ

    **Đề bài.** Trong 60 cây giống giả định, 24 cây cam, 18 cây bưởi, 12 cây ổi, 6 cây khác. Tính tỉ lệ và số phần phải tô trên khung 10 phần bằng nhau.

    **Lời giải.** Lần lượt \(40\%,30\%,20\%,10\%\). Mỗi phần 10%, nên tô lần lượt 4, 3, 2, 1 phần; đặt tên và chú giải.

    ### 3.3. Tính số lượng và chênh lệch

    **Đề bài.** Giả định một đợt quyên góp có 240 cuốn sách, sách khoa học chiếm 35%, sách truyện 25%. Hai loại có tất cả bao nhiêu cuốn? Tỉ lệ chênh nhau bao nhiêu điểm phần trăm?

    **Lời giải.** Hai loại chiếm \(35\%+25\%=60\%\), số cuốn \(240\cdot0,6=144\). Chênh \(35-25=10\) điểm phần trăm.

    ### 3.4. So sánh hai tổng khác nhau

    **Đề bài.** Lớp A có 30 bạn, 60% chọn trò chơi X; lớp B có 40 bạn, 50% chọn X. Lớp nào có nhiều bạn chọn X hơn?

    **Lời giải.** A có \(30\cdot0,6=18\), B có \(40\cdot0,5=20\). B nhiều hơn 2 bạn dù tỉ lệ thấp hơn.

=== "Lỗi thường gặp"

    ### 4.1. Nhầm phần trăm và độ

    25% ứng với một phần tư hình tròn, tức \(90^\circ\), không phải \(25^\circ\).

    ### 4.2. Quên tổng thể

    30% của 50 khác 30% của 100. Muốn tính số lượng phải biết tổng phù hợp.

    ### 4.3. Tô số phần theo số lượng thô

    15 lượt trong 50 lượt là 30%, nên tô 3 phần của khung 10 phần, không tô 15 phần.

    ### 4.4. Dùng quạt tròn cho các nhóm chồng lặp

    Một người có thể thuộc nhiều nhóm khi chọn nhiều đáp án. Cần xem lại tổng và cách phân nhóm trước khi dùng quạt tròn.

*Nguồn kiến thức: SGK Toán 7 Kết nối tri thức với cuộc sống, tập một, Bài 18. Các số liệu minh họa là giả định.*

<!-- AUTHORING SOURCE: SGK KNTT Toán 7 tập một, trang in 93–99; https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/10/8/sgk-toan-7-tap-1-kntt-1759918349699672634174.pdf ; trích văn bản, screenshot không truy cập; lời giảng/biểu đồ/ví dụ tự biên soạn. -->
