# G8-SGK-CHVII-B25-B29 — SGK Toán 8

PACKET_ID: G8-SGK-CHVII-B25-B29
LEARNING_PATH: SGK_CHAPTER
RELEASE_SCOPE: FULL_LEARNING_PATH
HANDOFF_PROTOCOL: THPT-TWO-LANE-V2
ACADEMIC_SOURCE_FORMAT: MULTI_BLOB_SGK
SOURCE_COMMIT: bbc55d6cd17bfc0502889cc3410747b861232145
ACADEMIC_SOURCE_PATH: prototypes/thcs/content-drafts/THCS_G8_CHVII_AUTHOR_SELF_QA.md
ACADEMIC_SOURCE_BLOB: 95a7dac123117c7984f1b2fede6cf8d4a121d733
REVIEW_RECEIPT_PATH: prototypes/thcs/content-drafts/THCS_G8_CHVII_AUTHOR_SELF_QA.md
REVIEW_RECEIPT_BLOB: 95a7dac123117c7984f1b2fede6cf8d4a121d733
STANDARD_ID: SLM-THPT-QUALITY-ONE
STANDARD_VERSION: 3.2.0
QUALITY_EVIDENCE_SECTION: QUALITY_Q01_Q18_EVIDENCE
Q18_VERIFICATION_MODE: AUTHOR_SELF_VERIFIED
ASSESSMENT_MODE: CLIENT_SELF_CHECK_NO_MASTERY
PRIVATE_RD1_COUNT: 0
OFFICIAL_READINESS: NOT_CLAIMED
RELEASE_AUTHORIZATION: NO
BLOCKERS: NONE
STATE: CONTENT_READY
ACADEMIC_VERDICT: SELF_VERIFIED_ON_LOCKED_SNAPSHOT
PEDAGOGICAL_VERDICT: SELF_VERIFIED_ON_LOCKED_SNAPSHOT
AUTHOR_HANDOFF: prototypes/thpt/release-handoffs/G8-SGK-CHVII-B25-B29_HANDOFF_V2_20261208.md
REVIEW_RECEIPT: prototypes/thcs/content-drafts/THCS_G8_CHVII_AUTHOR_SELF_QA.md [Git blob 95a7dac123117c7984f1b2fede6cf8d4a121d733]
CURRENT_PR: https://github.com/TMA2015/self-learning-math/pull/1172
LESSON_SCOPE: B25, B26, B27, B28, B29; 54 ID chính (24 Core, 23 Practice, 7 Written); 5 Vận dụng, 11 END reuse

Gói nguồn tự kiểm; candidate cần V2 và QA exact-head; không phải RELEASE_READY/LIVE.

## A — biên soạn
- [x] A1_SOURCE_SNAPSHOT — Receipt 95a7dac123117c7984f1b2fede6cf8d4a121d733; tự kiểm nguồn, không độc lập. Mọi tệp con khóa blob.
- [x] A2_SGK_SBT_SCOPE — SGK KNTT tập 2: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-2.pdf#page=29, trang in 27–58 (mục lục, định nghĩa, quy tắc, ví dụ truy xuất được). Screenshot 28,41,52 lỗi, chưa đọc SBT gốc. Ví dụ và câu mới tự biên soạn. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
- [x] A3_NOTEBOOKLM_VERDICT — AUTHOR_SELF_VERIFIED, không phải independent PASS.
- [x] A4_ITEM_OUTCOME_IDS — 54 ID chính, 16 khóa bài–skill; matrix handoff.
- [x] A5_D1_D6_SCOPE — B25, B26, B27, B28, B29; 54 ID chính (24 Core, 23 Practice, 7 Written); 5 Vận dụng, 11 END reuse; 5 bản thảo, 20 tab, 25 ví dụ, 5 Vận dụng giấy/Đối chiếu, 6 SVG riêng (14 lần dùng); 103 phép kiểm cấu trúc, giá trị, nghiệm và tọa độ/đường thẳng. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
- [x] A6_DELTA_RESOLVED — Giữ bằng chứng tác giả, rà cuối lớp #1194, hình #1206; chỉ thêm metadata, khóa tệp con không đổi. Pilot 47975658294 là chứng cứ kỹ thuật, không thay Q18.
- [x] A7_PUBLIC_PRIVATE_BOUNDARY — END công khai reuse, phản hồi sau nộp toàn lượt, không hint/Tutor; Written tự đối chiếu, không giả điểm; không private RD1/Readiness chính thức.

## PED
- [x] PED1_MOTIVATION — Mạch Khám phá bản thảo đã rà; 5 bản thảo, 20 tab, 25 ví dụ, 5 Vận dụng giấy/Đối chiếu, 6 SVG riêng (14 lần dùng); 103 phép kiểm cấu trúc, giá trị, nghiệm và tọa độ/đường thẳng. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
- [x] PED2_PREREQUISITES — Điều kiện và tiền đề theo receipt; B25 phương trình/nghiệm, ax+b=0, quy tắc, biến đổi và khử mẫu số; B26 lập phương trình với điều kiện, đơn vị và kết luận thực tế; B27 hàm số, bảng, hệ trục, tọa độ và đồ thị; B28 hàm số bậc nhất, vẽ qua hai điểm và mô hình; B29 hệ số góc, góc với Ox, vị trí tương đối, tham số và giao điểm. Không đưa bất phương trình, PT tích/chứa ẩn ở mẫu, parabol, hệ PT vào kiến thức mới.
- [x] PED3_MEANING_FIRST — Khám phá trước tổng kết Kiến thức SGK; 5 bản thảo, 20 tab, 25 ví dụ, 5 Vận dụng giấy/Đối chiếu, 6 SVG riêng (14 lần dùng); 103 phép kiểm cấu trúc, giá trị, nghiệm và tọa độ/đường thẳng. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
- [x] PED4_EXPLAINED_VISUAL — 5 bản thảo, 20 tab, 25 ví dụ, 5 Vận dụng giấy/Đối chiếu, 6 SVG riêng (14 lần dùng); 103 phép kiểm cấu trúc, giá trị, nghiệm và tọa độ/đường thẳng. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
- [x] PED5_REASONED_EXAMPLES — 5 bản thảo, 20 tab, 25 ví dụ, 5 Vận dụng giấy/Đối chiếu, 6 SVG riêng (14 lần dùng); 103 phép kiểm cấu trúc, giá trị, nghiệm và tọa độ/đường thẳng. 306 phép kiểm lúc tạo câu và placements (toán học/đáp án, khóa nguồn, key/rubric, ID, tham chiếu, self-check); kiểm lại 36 heading sau sửa 9 tham chiếu; kiểm chính xác 17 ID/skill/grade và source hash trong kho cũ; mỗi ID có đúng một placement chính. Đọc lại nghiệm, điều kiện, đơn vị, đồ thị và vị trí tương đối. Các skill vị trí/giao điểm ở B29 chỉ là placement học liệu, không kích hoạt taxonomy/runtime. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành. Bao gồm bổ sung SBT #1192; B25 nêu rõ điều kiện xác định khi xét nghiệm, B27 dùng đại lượng liên tục phù hợp với mô hình hàm số. Cập nhật 13 source lock, không thay đề/đáp án/ID/placement.
- [x] PED6_FIRST_TRY_REMEDIATION — 5 Vận dụng reuse, Đối chiếu tự chọn, Lỗi thường gặp và đường ôn về bài nguồn.

## R — phát hành
- [ ] R1_INTEGRATED_CURRENT_MAIN — Chưa merge; xác minh bản tích hợp thường trên candidate cuối trước quyền phát hành.
- [ ] R2_EXACT_HEAD_CI — Pilot 47975658294; cần gate cuối.
- [ ] R3_CLEAN_STUDENT_UI — Chưa kiểm bản dựng tích hợp cuối, giữ yêu cầu Golden và các route bị tác động.
- [ ] R4_ASSESSMENT_SAFETY — Chưa kiểm an toàn END và bảo toàn dữ liệu trên exact-head candidate cuối.
- [ ] R5_OWNER_APPROVAL — Chưa quyền merge/deploy.

## P — sau phát hành
- [ ] P1_DEPLOY_RECEIPT — Chưa merge/deploy và chưa xác minh URL LIVE đúng bản được phép phát hành.
- [ ] P2_DEVICE_UAT — Chưa nghiệm thu thiết bị thật.
