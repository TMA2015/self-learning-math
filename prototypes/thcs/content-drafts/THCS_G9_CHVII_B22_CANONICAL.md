# Toán 9 · Bài 22. Bảng tần số và biểu đồ tần số

<div class="thpt-r4-screen" data-thpt-r4>
<p class="thpt-r4-eyebrow">TOÁN 9 · CHƯƠNG VII · KIẾN THỨC SGK KNTT</p>
</div>

=== "Khám phá kiến thức"

    ### 1.1. Từ danh sách dài đến bảng dễ đọc

    Một nhóm khảo sát 12 bạn về số lần đến thư viện trong tuần. Kết quả là 2, 0, 1, 2, 3, 1, 2, 0, 1, 2, 3, 1. Nếu chỉ đọc danh sách, khó biết số lần nào phổ biến. Gạch đếm theo từng giá trị cho kết quả: 0 xuất hiện 2 lần, 1 xuất hiện 4 lần, 2 xuất hiện 4 lần, 3 xuất hiện 2 lần.

    | Số lần | 0 | 1 | 2 | 3 |
    |---|---:|---:|---:|---:|
    | Tần số | 2 | 4 | 4 | 2 |

    Tổng tần số 2+4+4+2=12 bằng số quan sát. Mẫu dữ liệu là các kết quả đã thu được; cỡ mẫu là số kết quả đó. Mẫu 12 bạn không tự đại diện chính xác cho toàn trường. Hai giá trị 1 và 2 cùng xuất hiện nhiều nhất. Tần số cũng áp dụng được cho dữ liệu không phải số, như màu yêu thích.

    ### 1.2. Biểu diễn bằng cột và đoạn thẳng

    Một mẫu khác gồm 20 bạn có số cuốn sách đọc trong tháng lần lượt theo bảng:

    | Số cuốn | 0 | 1 | 2 | 3 | 4 |
    |---|---:|---:|---:|---:|---:|
    | Số bạn | 2 | 5 | 8 | 4 | 1 |

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" width="400" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Số cuốn sách đọc trong tháng. 0: 2; 1: 5; 2: 8; 3: 4; 4: 1"><title>Số cuốn sách đọc trong tháng</title><g font-size="13" fill="currentColor"><text x="200" y="16" text-anchor="middle" font-weight="bold">Số cuốn sách đọc trong tháng</text><text x="53" y="31">Tần số</text></g><path d="M53 181H375" stroke="currentColor" opacity=".17"/><text x="45" y="185" text-anchor="end" font-size="13" fill="currentColor">0</text><path d="M53 152.8H375" stroke="currentColor" opacity=".17"/><text x="45" y="156.8" text-anchor="end" font-size="13" fill="currentColor">2</text><path d="M53 124.6H375" stroke="currentColor" opacity=".17"/><text x="45" y="128.6" text-anchor="end" font-size="13" fill="currentColor">4</text><path d="M53 96.4H375" stroke="currentColor" opacity=".17"/><text x="45" y="100.4" text-anchor="end" font-size="13" fill="currentColor">6</text><path d="M53 68.2H375" stroke="currentColor" opacity=".17"/><text x="45" y="72.2" text-anchor="end" font-size="13" fill="currentColor">8</text><path d="M53 40H375" stroke="currentColor" opacity=".17"/><text x="45" y="44" text-anchor="end" font-size="13" fill="currentColor">10</text><path d="M53 35V181H380" fill="none" stroke="currentColor"/><rect x="67.49" y="152.8" width="35.42000000000001" height="28.19999999999999" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="85.2" y="146.8" text-anchor="middle" font-size="13" fill="currentColor">2</text><text x="85.2" y="199" text-anchor="middle" font-size="13" fill="currentColor">0</text><rect x="131.89" y="110.5" width="35.42000000000001" height="70.5" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="149.6" y="104.5" text-anchor="middle" font-size="13" fill="currentColor">5</text><text x="149.6" y="199" text-anchor="middle" font-size="13" fill="currentColor">1</text><rect x="196.29" y="68.2" width="35.42000000000001" height="112.8" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="214" y="62.2" text-anchor="middle" font-size="13" fill="currentColor">8</text><text x="214" y="199" text-anchor="middle" font-size="13" fill="currentColor">2</text><rect x="260.69" y="124.6" width="35.42000000000001" height="56.400000000000006" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="278.4" y="118.6" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="278.4" y="199" text-anchor="middle" font-size="13" fill="currentColor">3</text><rect x="325.09000000000003" y="166.9" width="35.42000000000001" height="14.099999999999994" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="342.8" y="160.9" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="342.8" y="199" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="215" y="226" text-anchor="middle" font-size="13" fill="currentColor">Số cuốn sách</text></svg>

    Cột càng cao thì giá trị xuất hiện càng nhiều. Có thể thay mỗi cột bằng một điểm có tung độ bằng tần số rồi nối các điểm liên tiếp.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" width="400" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Số cuốn sách đọc trong tháng. 0: 2; 1: 5; 2: 8; 3: 4; 4: 1"><title>Số cuốn sách đọc trong tháng</title><g font-size="13" fill="currentColor"><text x="200" y="16" text-anchor="middle" font-weight="bold">Số cuốn sách đọc trong tháng</text><text x="53" y="31">Tần số</text></g><path d="M53 181H375" stroke="currentColor" opacity=".17"/><text x="45" y="185" text-anchor="end" font-size="13" fill="currentColor">0</text><path d="M53 152.8H375" stroke="currentColor" opacity=".17"/><text x="45" y="156.8" text-anchor="end" font-size="13" fill="currentColor">2</text><path d="M53 124.6H375" stroke="currentColor" opacity=".17"/><text x="45" y="128.6" text-anchor="end" font-size="13" fill="currentColor">4</text><path d="M53 96.4H375" stroke="currentColor" opacity=".17"/><text x="45" y="100.4" text-anchor="end" font-size="13" fill="currentColor">6</text><path d="M53 68.2H375" stroke="currentColor" opacity=".17"/><text x="45" y="72.2" text-anchor="end" font-size="13" fill="currentColor">8</text><path d="M53 40H375" stroke="currentColor" opacity=".17"/><text x="45" y="44" text-anchor="end" font-size="13" fill="currentColor">10</text><path d="M53 35V181H380" fill="none" stroke="currentColor"/><polyline points="85.2,152.8 149.6,110.5 214,68.2 278.4,124.6 342.8,166.9" fill="none" stroke="#25845c" stroke-width="2.3"/><circle cx="85.2" cy="152.8" r="3.7" fill="#25845c"/><text x="85.2" y="146.8" text-anchor="middle" font-size="13" fill="currentColor">2</text><text x="85.2" y="199" text-anchor="middle" font-size="13" fill="currentColor">0</text><circle cx="149.6" cy="110.5" r="3.7" fill="#25845c"/><text x="149.6" y="104.5" text-anchor="middle" font-size="13" fill="currentColor">5</text><text x="149.6" y="199" text-anchor="middle" font-size="13" fill="currentColor">1</text><circle cx="214" cy="68.2" r="3.7" fill="#25845c"/><text x="214" y="62.2" text-anchor="middle" font-size="13" fill="currentColor">8</text><text x="214" y="199" text-anchor="middle" font-size="13" fill="currentColor">2</text><circle cx="278.4" cy="124.6" r="3.7" fill="#25845c"/><text x="278.4" y="118.6" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="278.4" y="199" text-anchor="middle" font-size="13" fill="currentColor">3</text><circle cx="342.8" cy="166.9" r="3.7" fill="#25845c"/><text x="342.8" y="160.9" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="342.8" y="199" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="215" y="226" text-anchor="middle" font-size="13" fill="currentColor">Số cuốn sách</text></svg>

    Cả hai biểu đồ biểu diễn cùng mẫu. Cột cao nhất và điểm cao nhất đều ở số cuốn 2, với 8 bạn. Đoạn nối chỉ giúp nhìn hình dạng phân bố, không có nghĩa tồn tại số cuốn sách bằng 1,5. Một biểu đồ nhiệt độ theo ngày không phải biểu đồ tần số nếu trục đứng là nhiệt độ chứ không phải số lần xuất hiện.

    **Vận dụng.** Từ bảng số cuốn sách, có bao nhiêu bạn đọc ít nhất 2 cuốn?

    ??? question "Đối chiếu"

        Ít nhất 2 gồm 2, 3, 4 cuốn, nên có 8+4+1=13 bạn.

=== "Kiến thức SGK"

    ### 2.1. Bảng tần số

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Định nghĩa:</strong> Tần số của một giá trị là số lần giá trị đó xuất hiện trong mẫu dữ liệu. Bảng tần số liệt kê các giá trị khác nhau và tần số tương ứng.</div>

    | Giá trị | x₁ | x₂ | … | xₖ |
    |---|---|---|---|---|
    | Tần số | m₁ | m₂ | … | mₖ |

    Nếu cỡ mẫu là n thì \(n=m_1+m_2+\cdots+m_k\). Giá trị có thể là số hoặc loại dữ liệu phân loại. Có thể trình bày bảng ngang hoặc dọc. Khi lập bảng từ danh sách, xác định các giá trị khác nhau, đếm số lần từng giá trị, đối chiếu tổng. Khi đọc bảng, dùng tần số để tìm giá trị phổ biến nhất, ít nhất hoặc cộng các tần số theo điều kiện.

    ### 2.2. Biểu đồ tần số

    <div class="thpt-r4-knowledge-conclusion" role="note"><strong>Khái niệm:</strong> Biểu đồ biểu diễn bảng tần số gọi là biểu đồ tần số; thường dùng dạng cột và dạng đoạn thẳng (đa giác tần số).</div>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" width="400" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Số cuốn sách đọc trong tháng. 0: 2; 1: 5; 2: 8; 3: 4; 4: 1"><title>Số cuốn sách đọc trong tháng</title><g font-size="13" fill="currentColor"><text x="200" y="16" text-anchor="middle" font-weight="bold">Số cuốn sách đọc trong tháng</text><text x="53" y="31">Tần số</text></g><path d="M53 181H375" stroke="currentColor" opacity=".17"/><text x="45" y="185" text-anchor="end" font-size="13" fill="currentColor">0</text><path d="M53 152.8H375" stroke="currentColor" opacity=".17"/><text x="45" y="156.8" text-anchor="end" font-size="13" fill="currentColor">2</text><path d="M53 124.6H375" stroke="currentColor" opacity=".17"/><text x="45" y="128.6" text-anchor="end" font-size="13" fill="currentColor">4</text><path d="M53 96.4H375" stroke="currentColor" opacity=".17"/><text x="45" y="100.4" text-anchor="end" font-size="13" fill="currentColor">6</text><path d="M53 68.2H375" stroke="currentColor" opacity=".17"/><text x="45" y="72.2" text-anchor="end" font-size="13" fill="currentColor">8</text><path d="M53 40H375" stroke="currentColor" opacity=".17"/><text x="45" y="44" text-anchor="end" font-size="13" fill="currentColor">10</text><path d="M53 35V181H380" fill="none" stroke="currentColor"/><rect x="67.49" y="152.8" width="35.42000000000001" height="28.19999999999999" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="85.2" y="146.8" text-anchor="middle" font-size="13" fill="currentColor">2</text><text x="85.2" y="199" text-anchor="middle" font-size="13" fill="currentColor">0</text><rect x="131.89" y="110.5" width="35.42000000000001" height="70.5" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="149.6" y="104.5" text-anchor="middle" font-size="13" fill="currentColor">5</text><text x="149.6" y="199" text-anchor="middle" font-size="13" fill="currentColor">1</text><rect x="196.29" y="68.2" width="35.42000000000001" height="112.8" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="214" y="62.2" text-anchor="middle" font-size="13" fill="currentColor">8</text><text x="214" y="199" text-anchor="middle" font-size="13" fill="currentColor">2</text><rect x="260.69" y="124.6" width="35.42000000000001" height="56.400000000000006" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="278.4" y="118.6" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="278.4" y="199" text-anchor="middle" font-size="13" fill="currentColor">3</text><rect x="325.09000000000003" y="166.9" width="35.42000000000001" height="14.099999999999994" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="342.8" y="160.9" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="342.8" y="199" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="215" y="226" text-anchor="middle" font-size="13" fill="currentColor">Số cuốn sách</text></svg>

    Biểu đồ cột: trục ngang ghi các giá trị, trục đứng ghi tần số, cột có chiều cao đúng tần số; ghi tên trục, thang đo và tiêu đề.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" width="400" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Số cuốn sách đọc trong tháng. 0: 2; 1: 5; 2: 8; 3: 4; 4: 1"><title>Số cuốn sách đọc trong tháng</title><g font-size="13" fill="currentColor"><text x="200" y="16" text-anchor="middle" font-weight="bold">Số cuốn sách đọc trong tháng</text><text x="53" y="31">Tần số</text></g><path d="M53 181H375" stroke="currentColor" opacity=".17"/><text x="45" y="185" text-anchor="end" font-size="13" fill="currentColor">0</text><path d="M53 152.8H375" stroke="currentColor" opacity=".17"/><text x="45" y="156.8" text-anchor="end" font-size="13" fill="currentColor">2</text><path d="M53 124.6H375" stroke="currentColor" opacity=".17"/><text x="45" y="128.6" text-anchor="end" font-size="13" fill="currentColor">4</text><path d="M53 96.4H375" stroke="currentColor" opacity=".17"/><text x="45" y="100.4" text-anchor="end" font-size="13" fill="currentColor">6</text><path d="M53 68.2H375" stroke="currentColor" opacity=".17"/><text x="45" y="72.2" text-anchor="end" font-size="13" fill="currentColor">8</text><path d="M53 40H375" stroke="currentColor" opacity=".17"/><text x="45" y="44" text-anchor="end" font-size="13" fill="currentColor">10</text><path d="M53 35V181H380" fill="none" stroke="currentColor"/><polyline points="85.2,152.8 149.6,110.5 214,68.2 278.4,124.6 342.8,166.9" fill="none" stroke="#25845c" stroke-width="2.3"/><circle cx="85.2" cy="152.8" r="3.7" fill="#25845c"/><text x="85.2" y="146.8" text-anchor="middle" font-size="13" fill="currentColor">2</text><text x="85.2" y="199" text-anchor="middle" font-size="13" fill="currentColor">0</text><circle cx="149.6" cy="110.5" r="3.7" fill="#25845c"/><text x="149.6" y="104.5" text-anchor="middle" font-size="13" fill="currentColor">5</text><text x="149.6" y="199" text-anchor="middle" font-size="13" fill="currentColor">1</text><circle cx="214" cy="68.2" r="3.7" fill="#25845c"/><text x="214" y="62.2" text-anchor="middle" font-size="13" fill="currentColor">8</text><text x="214" y="199" text-anchor="middle" font-size="13" fill="currentColor">2</text><circle cx="278.4" cy="124.6" r="3.7" fill="#25845c"/><text x="278.4" y="118.6" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="278.4" y="199" text-anchor="middle" font-size="13" fill="currentColor">3</text><circle cx="342.8" cy="166.9" r="3.7" fill="#25845c"/><text x="342.8" y="160.9" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="342.8" y="199" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="215" y="226" text-anchor="middle" font-size="13" fill="currentColor">Số cuốn sách</text></svg>

    Biểu đồ đoạn thẳng: vẽ trục ngang cho các giá trị, trục đứng cho tần số; biểu diễn điểm ứng với từng cặp (giá trị, tần số) rồi nối các điểm liên tiếp theo thứ tự đã chọn. Ghi chú và tiêu đề. Khi đọc biểu đồ, đọc đúng thang chia trên trục đứng; nếu là biểu đồ tranh, nhân số hình với số quan sát mỗi hình đại diện.

=== "Ví dụ"

    ### 3.1. Đếm từ dữ liệu gốc

    **Đề bài.** Số bài tập hoàn thành của 15 bạn: 2, 3, 4, 2, 5, 3, 3, 4, 2, 1, 4, 3, 5, 2, 4. Lập bảng, tìm số bạn làm ít nhất 3 bài.

    **Lời giải.**

    | Số bài | 1 | 2 | 3 | 4 | 5 |
    |---|---:|---:|---:|---:|---:|
    | Tần số | 1 | 4 | 4 | 4 | 2 |

    Tổng 15. Có 4+4+2=10 bạn làm ít nhất 3 bài.

    ### 3.2. Đọc biểu đồ tranh

    **Đề bài.** Biểu đồ tranh ghi số lượt mượn: truyện ★★★★, khoa học ★★★, lịch sử ★★. Mỗi ★ là 3 lượt. Lập bảng tần số.

    **Lời giải.** Tần số lần lượt 12, 9, 6; cỡ mẫu 27 lượt. Truyện được mượn nhiều nhất. Không đồng nhất số lượt với số người.

    ### 3.3. Vẽ hai biểu đồ từ bảng

    **Đề bài.** Vẽ biểu đồ cột và đoạn thẳng cho mẫu số sách của 20 bạn (0,1,2,3,4 cuốn ứng với 2,5,8,4,1 bạn).

    **Lời giải.** Dùng trục đứng từ 0 đến 10, mỗi vạch 2 bạn. Cột có chiều cao 2,5,8,4,1; với dạng đoạn thẳng nối các điểm (0;2),(1;5),(2;8),(3;4),(4;1). Hai biểu đồ thu được như sau.

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" width="400" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Số cuốn sách đọc trong tháng. 0: 2; 1: 5; 2: 8; 3: 4; 4: 1"><title>Số cuốn sách đọc trong tháng</title><g font-size="13" fill="currentColor"><text x="200" y="16" text-anchor="middle" font-weight="bold">Số cuốn sách đọc trong tháng</text><text x="53" y="31">Tần số</text></g><path d="M53 181H375" stroke="currentColor" opacity=".17"/><text x="45" y="185" text-anchor="end" font-size="13" fill="currentColor">0</text><path d="M53 152.8H375" stroke="currentColor" opacity=".17"/><text x="45" y="156.8" text-anchor="end" font-size="13" fill="currentColor">2</text><path d="M53 124.6H375" stroke="currentColor" opacity=".17"/><text x="45" y="128.6" text-anchor="end" font-size="13" fill="currentColor">4</text><path d="M53 96.4H375" stroke="currentColor" opacity=".17"/><text x="45" y="100.4" text-anchor="end" font-size="13" fill="currentColor">6</text><path d="M53 68.2H375" stroke="currentColor" opacity=".17"/><text x="45" y="72.2" text-anchor="end" font-size="13" fill="currentColor">8</text><path d="M53 40H375" stroke="currentColor" opacity=".17"/><text x="45" y="44" text-anchor="end" font-size="13" fill="currentColor">10</text><path d="M53 35V181H380" fill="none" stroke="currentColor"/><rect x="67.49" y="152.8" width="35.42000000000001" height="28.19999999999999" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="85.2" y="146.8" text-anchor="middle" font-size="13" fill="currentColor">2</text><text x="85.2" y="199" text-anchor="middle" font-size="13" fill="currentColor">0</text><rect x="131.89" y="110.5" width="35.42000000000001" height="70.5" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="149.6" y="104.5" text-anchor="middle" font-size="13" fill="currentColor">5</text><text x="149.6" y="199" text-anchor="middle" font-size="13" fill="currentColor">1</text><rect x="196.29" y="68.2" width="35.42000000000001" height="112.8" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="214" y="62.2" text-anchor="middle" font-size="13" fill="currentColor">8</text><text x="214" y="199" text-anchor="middle" font-size="13" fill="currentColor">2</text><rect x="260.69" y="124.6" width="35.42000000000001" height="56.400000000000006" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="278.4" y="118.6" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="278.4" y="199" text-anchor="middle" font-size="13" fill="currentColor">3</text><rect x="325.09000000000003" y="166.9" width="35.42000000000001" height="14.099999999999994" fill="#367aa8" fill-opacity=".8" stroke="#367aa8" stroke-width=".8"/><text x="342.8" y="160.9" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="342.8" y="199" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="215" y="226" text-anchor="middle" font-size="13" fill="currentColor">Số cuốn sách</text></svg>

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 246" width="400" style="display:block;max-width:100%;height:auto;margin:12px auto" role="img" aria-label="Số cuốn sách đọc trong tháng. 0: 2; 1: 5; 2: 8; 3: 4; 4: 1"><title>Số cuốn sách đọc trong tháng</title><g font-size="13" fill="currentColor"><text x="200" y="16" text-anchor="middle" font-weight="bold">Số cuốn sách đọc trong tháng</text><text x="53" y="31">Tần số</text></g><path d="M53 181H375" stroke="currentColor" opacity=".17"/><text x="45" y="185" text-anchor="end" font-size="13" fill="currentColor">0</text><path d="M53 152.8H375" stroke="currentColor" opacity=".17"/><text x="45" y="156.8" text-anchor="end" font-size="13" fill="currentColor">2</text><path d="M53 124.6H375" stroke="currentColor" opacity=".17"/><text x="45" y="128.6" text-anchor="end" font-size="13" fill="currentColor">4</text><path d="M53 96.4H375" stroke="currentColor" opacity=".17"/><text x="45" y="100.4" text-anchor="end" font-size="13" fill="currentColor">6</text><path d="M53 68.2H375" stroke="currentColor" opacity=".17"/><text x="45" y="72.2" text-anchor="end" font-size="13" fill="currentColor">8</text><path d="M53 40H375" stroke="currentColor" opacity=".17"/><text x="45" y="44" text-anchor="end" font-size="13" fill="currentColor">10</text><path d="M53 35V181H380" fill="none" stroke="currentColor"/><polyline points="85.2,152.8 149.6,110.5 214,68.2 278.4,124.6 342.8,166.9" fill="none" stroke="#25845c" stroke-width="2.3"/><circle cx="85.2" cy="152.8" r="3.7" fill="#25845c"/><text x="85.2" y="146.8" text-anchor="middle" font-size="13" fill="currentColor">2</text><text x="85.2" y="199" text-anchor="middle" font-size="13" fill="currentColor">0</text><circle cx="149.6" cy="110.5" r="3.7" fill="#25845c"/><text x="149.6" y="104.5" text-anchor="middle" font-size="13" fill="currentColor">5</text><text x="149.6" y="199" text-anchor="middle" font-size="13" fill="currentColor">1</text><circle cx="214" cy="68.2" r="3.7" fill="#25845c"/><text x="214" y="62.2" text-anchor="middle" font-size="13" fill="currentColor">8</text><text x="214" y="199" text-anchor="middle" font-size="13" fill="currentColor">2</text><circle cx="278.4" cy="124.6" r="3.7" fill="#25845c"/><text x="278.4" y="118.6" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="278.4" y="199" text-anchor="middle" font-size="13" fill="currentColor">3</text><circle cx="342.8" cy="166.9" r="3.7" fill="#25845c"/><text x="342.8" y="160.9" text-anchor="middle" font-size="13" fill="currentColor">1</text><text x="342.8" y="199" text-anchor="middle" font-size="13" fill="currentColor">4</text><text x="215" y="226" text-anchor="middle" font-size="13" fill="currentColor">Số cuốn sách</text></svg>

    ### 3.4. Đọc biểu đồ và tìm giá trị thiếu

    **Đề bài.** Mẫu 36 quan sát nhận bốn giá trị 0, 1, 2, 3 với tần số tương ứng 6, 12, m, 8. Tìm m và giá trị có tần số lớn nhất.

    **Lời giải.** m=36−6−12−8=10. Tần số lớn nhất là 12, ứng với giá trị 1.

=== "Lỗi thường gặp"

    ### 4.1. Đếm nhầm giá trị với số lần

    Giá trị 5 xuất hiện 3 lần thì tần số là 3, không phải 5 hay 15.

    ### 4.2. Bỏ sót hoặc đếm trùng

    Cộng tần số và so với cỡ mẫu; nếu lệch phải kiểm lại danh sách.

    ### 4.3. Đọc sai thang đo

    Mỗi vạch tương ứng 2 bạn thì cột cao 4 vạch có tần số 8, không phải 4.

    ### 4.4. Đồng nhất mọi biểu đồ cột với tần số

    Biểu đồ cột thể hiện nhiệt độ, doanh thu hoặc chiều cao không tự là biểu đồ tần số. Phải xem đại lượng trên trục đứng.

*Nguồn kiến thức: SGK Toán 9 KNTT tập hai, Bài 22; dạng luyện tập tham khảo SBT. Số liệu, ví dụ và hình tự biên soạn.*

<!-- SOURCE: SGK Toán 9 KNTT tập 2, trang in 32–37,43–45,54–55; SBT Toán 9 KNTT tập 2, trang in 22–26,38–41; đối chiếu ảnh PDF gốc. -->
