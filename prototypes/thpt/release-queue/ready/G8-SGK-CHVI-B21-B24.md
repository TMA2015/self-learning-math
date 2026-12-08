# G8-SGK-CHVI-B21-B24 — SGK Toán 8

PACKET_ID: G8-SGK-CHVI-B21-B24
LEARNING_PATH: SGK_CHAPTER
RELEASE_SCOPE: FULL_LEARNING_PATH
HANDOFF_PROTOCOL: THPT-TWO-LANE-V2
ACADEMIC_SOURCE_FORMAT: MULTI_BLOB_SGK
SOURCE_COMMIT: bbc55d6cd17bfc0502889cc3410747b861232145
ACADEMIC_SOURCE_PATH: prototypes/thcs/content-drafts/THCS_G8_CHVI_AUTHOR_SELF_QA.md
ACADEMIC_SOURCE_BLOB: 79bef233d75bcf67453e0a172982cf919d8d04c0
REVIEW_RECEIPT_PATH: prototypes/thcs/content-drafts/THCS_G8_CHVI_AUTHOR_SELF_QA.md
REVIEW_RECEIPT_BLOB: 79bef233d75bcf67453e0a172982cf919d8d04c0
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
AUTHOR_HANDOFF: prototypes/thpt/release-handoffs/G8-SGK-CHVI-B21-B24_HANDOFF_V2_20261208.md
REVIEW_RECEIPT: prototypes/thcs/content-drafts/THCS_G8_CHVI_AUTHOR_SELF_QA.md [Git blob 79bef233d75bcf67453e0a172982cf919d8d04c0]
CURRENT_PR: https://github.com/TMA2015/self-learning-math/pull/1172
LESSON_SCOPE: B21, B22, B23, B24; 47 ID chính (20 Core, 21 Practice, 6 Written); 4 Vận dụng, 24 END reuse

Gói nguồn tự kiểm; candidate cần V2 và QA exact-head; không phải RELEASE_READY/LIVE.

## A — biên soạn
- [x] A1_SOURCE_SNAPSHOT — Receipt 79bef233d75bcf67453e0a172982cf919d8d04c0; tự kiểm nguồn, không độc lập. Mọi tệp con khóa blob.
- [x] A2_SGK_SBT_SCOPE — SGK KNTT tập 2: văn bản PDF https://thuvienhoclieu.com/wp-content/uploads/2023/02/thuvienhoclieu.com-SGK-Toan-8-KNTT-tap-2.pdf (mục lục, B21 trang 4–7, B22 8–12, B23 15–19, B24 20–22, luyện tập 13–14 và 23–25); đọc các đoạn định nghĩa, quy tắc, ví dụ và bài tập truy xuất được. Screenshot 4,8,15,20 lỗi; chỉ mục SBT https://toan8.edu.vn/sbt-toan-tap-2-ket-noi-tri-thuc-voi-cuoc-song-22795, chưa đọc đầy đủ ảnh SGK và SBT gốc. Ví dụ và bài tập mới tự biên soạn. Bổ sung #1192: đã đọc ảnh SGK các trang mở bài B01–32 và các mục A/B, ví dụ đầu SBT tập 1–2 theo danh sách trang in ghi tại Issue; đối chiếu mục tiêu và họ dạng với bản thảo, sửa đúng bốn khoảng trống B09/B19/B21/B26; không tuyên bố đã đọc toàn bộ từng trang. SBT_REFERENCE_GAP_DOCUMENTED — chỉ xác nhận phạm vi đã đọc tại #1192; các trang chưa truy xuất không coi đã đọc.
- [x] A3_NOTEBOOKLM_VERDICT — AUTHOR_SELF_VERIFIED, không phải independent PASS.
- [x] A4_ITEM_OUTCOME_IDS — 47 ID chính, 18 khóa bài–skill; matrix handoff.
- [x] A5_D1_D6_SCOPE — B21, B22, B23, B24; 47 ID chính (20 Core, 21 Practice, 6 Written); 4 Vận dụng, 24 END reuse; 4 bản thảo, 16 tab, 21 ví dụ, 4 Vận dụng giấy/Đối chiếu; bảng nhân tử phụ, không dùng hình trang trí. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
- [x] A6_DELTA_RESOLVED — Giữ bằng chứng tác giả, rà cuối lớp #1194, hình #1206; chỉ thêm metadata, khóa tệp con không đổi. Pilot 47975658294 là chứng cứ kỹ thuật, không thay Q18.
- [x] A7_PUBLIC_PRIVATE_BOUNDARY — END công khai reuse, phản hồi sau nộp toàn lượt, không hint/Tutor; Written tự đối chiếu, không giả điểm; không private RD1/Readiness chính thức.

## PED
- [x] PED1_MOTIVATION — Mạch Khám phá bản thảo đã rà; 4 bản thảo, 16 tab, 21 ví dụ, 4 Vận dụng giấy/Đối chiếu; bảng nhân tử phụ, không dùng hình trang trí. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
- [x] PED2_PREREQUISITES — Điều kiện và tiền đề theo receipt; B21 khái niệm, hai phân thức bằng nhau theo tích chéo, giá trị và ĐKXĐ; B22 tính chất cơ bản, đổi dấu, rút gọn, MTC và nhân tử phụ; B23 cộng/trừ cùng/khác mẫu, phân thức đối, giao hoán/kết hợp và dấu ngoặc; B24 nhân/chia, nghịch đảo, điều kiện số chia khác 0, tính chất và phối hợp, thực tế. Không đưa tìm giá trị nguyên hay giải phương trình chứa ẩn ở mẫu vào Core.
- [x] PED3_MEANING_FIRST — Khám phá trước tổng kết Kiến thức SGK; 4 bản thảo, 16 tab, 21 ví dụ, 4 Vận dụng giấy/Đối chiếu; bảng nhân tử phụ, không dùng hình trang trí. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
- [x] PED4_EXPLAINED_VISUAL — 4 bản thảo, 16 tab, 21 ví dụ, 4 Vận dụng giấy/Đối chiếu; bảng nhân tử phụ, không dùng hình trang trí. Rà mạch và delta #1194, kiểm hình nguồn #1206 (53/53 hình lớp 8 theo bài; không suy render site).
- [x] PED5_REASONED_EXAMPLES — 84 phép đối chiếu toán học (đa thức, tích chéo, giá trị, điều kiện mẫu/số chia và số học); 232 kiểm cấu trúc/tham chiếu (tab, delimiter, Đối chiếu, key/rubric, đúng một placement chính, khóa nguồn, vai trò, self-check, ID và phân bố đáp án); không lỗi trong phép kiểm đã thực hiện. Kiểm trực tiếp sự khác nhau giữa bằng nhau theo tích chéo và giá trị tại điểm bị loại; giữ điều kiện gốc qua mọi phép biến đổi; loại điểm làm số chia bằng 0. Các số liệu và tự kiểm ở trên thuộc snapshot lịch sử. Khóa nguồn bên dưới là bản hiện hành, bao gồm bổ sung SBT tại #1192 và delta #1194. B21 sửa diễn đạt phần bài tập mở rộng. Cập nhật 7 source lock, không thay đề/đáp án/ID/placement.
- [x] PED6_FIRST_TRY_REMEDIATION — 4 Vận dụng reuse, Đối chiếu tự chọn, Lỗi thường gặp và đường ôn về bài nguồn.

## R — phát hành
- [ ] R1_INTEGRATED_CURRENT_MAIN — Chưa merge; xác minh bản tích hợp thường trên candidate cuối trước quyền phát hành.
- [ ] R2_EXACT_HEAD_CI — Pilot 47975658294; cần gate cuối.
- [ ] R3_CLEAN_STUDENT_UI — Chưa kiểm bản dựng tích hợp cuối, giữ yêu cầu Golden và các route bị tác động.
- [ ] R4_ASSESSMENT_SAFETY — Chưa kiểm an toàn END và bảo toàn dữ liệu trên exact-head candidate cuối.
- [ ] R5_OWNER_APPROVAL — Chưa quyền merge/deploy.

## P — sau phát hành
- [ ] P1_DEPLOY_RECEIPT — Chưa merge/deploy và chưa xác minh URL LIVE đúng bản được phép phát hành.
- [ ] P2_DEVICE_UAT — Chưa nghiệm thu thiết bị thật.
