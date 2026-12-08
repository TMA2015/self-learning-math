# G9-SGK-CHX-B31-B32 — SGK Toán 9

PACKET_ID: G9-SGK-CHX-B31-B32
LEARNING_PATH: SGK_CHAPTER
RELEASE_SCOPE: FULL_LEARNING_PATH
HANDOFF_PROTOCOL: THPT-TWO-LANE-V2
ACADEMIC_SOURCE_FORMAT: MULTI_BLOB_SGK
SOURCE_COMMIT: bbc55d6cd17bfc0502889cc3410747b861232145
ACADEMIC_SOURCE_PATH: prototypes/thcs/content-drafts/THCS_G9_CHX_AUTHOR_SELF_QA.md
ACADEMIC_SOURCE_BLOB: ecd9483e4503d6dcb2b4e5c190eb9734981286bf
REVIEW_RECEIPT_PATH: prototypes/thcs/content-drafts/THCS_G9_CHX_AUTHOR_SELF_QA.md
REVIEW_RECEIPT_BLOB: ecd9483e4503d6dcb2b4e5c190eb9734981286bf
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
AUTHOR_HANDOFF: prototypes/thpt/release-handoffs/G9-SGK-CHX-B31-B32_HANDOFF_V2_20261208.md
REVIEW_RECEIPT: prototypes/thcs/content-drafts/THCS_G9_CHX_AUTHOR_SELF_QA.md [Git blob ecd9483e4503d6dcb2b4e5c190eb9734981286bf]
CURRENT_PR: https://github.com/TMA2015/self-learning-math/pull/1172
LESSON_SCOPE: B31, B32; 34 ID chính (14 Core, 14 Practice, 6 Written); 2 Vận dụng, 19 END reuse

Gói nguồn tự kiểm; candidate cần V2 và QA exact-head; không phải RELEASE_READY/LIVE.

## A — biên soạn
- [x] A1_SOURCE_SNAPSHOT — Receipt ecd9483e4503d6dcb2b4e5c190eb9734981286bf; tự kiểm nguồn, không độc lập. Mọi tệp con khóa blob.
- [x] A2_SGK_SBT_SCOPE — Đọc ảnh PDF gốc SGK Toán 9 KNTT tập 2 trang in 93–110, SBT tập 2 trang in 63–71. Đối chiếu kiến thức, luyện tập chung và cuối chương; ví dụ, item mới, hình tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
- [x] A3_NOTEBOOKLM_VERDICT — AUTHOR_SELF_VERIFIED, không phải independent PASS.
- [x] A4_ITEM_OUTCOME_IDS — 34 ID chính, 10 khóa bài–skill; matrix handoff.
- [x] A5_D1_D6_SCOPE — B31, B32; 34 ID chính (14 Core, 14 Practice, 6 Written); 2 Vận dụng, 19 END reuse; 2 bản thảo, 8 tab, 17 ví dụ, 2 Vận dụng/Đối chiếu; 8 SVG riêng (18 vị trí). 57 kiểm tra toán/cấu trúc và quan hệ hình; tự giải lại ví dụ và vận dụng. Hình giữ nét 1,25, nhãn 12, màu tiết chế, nét khuất đứt; dựng từ hình học, CairoSVG render và đọc trực tiếp contact sheet, chỉnh nhãn chu vi khai triển trụ, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render: 1676777113, 1499197358, 713567273, 4221484193, 1640091370, 553445629, 3321983577, 1809360645; đối chiếu 18 vị trí đúng 8 hình đó. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] A6_DELTA_RESOLVED — Giữ bằng chứng tác giả, rà cuối lớp #1205, hình #1206; chỉ thêm metadata, khóa tệp con không đổi. Pilot 47975658294 là chứng cứ kỹ thuật, không thay Q18.
- [x] A7_PUBLIC_PRIVATE_BOUNDARY — END công khai reuse, phản hồi sau nộp toàn lượt, không hint/Tutor; Written tự đối chiếu, không giả điểm; không private RD1/Readiness chính thức.

## PED
- [x] PED1_MOTIVATION — Mạch Khám phá bản thảo đã rà; 2 bản thảo, 8 tab, 17 ví dụ, 2 Vận dụng/Đối chiếu; 8 SVG riêng (18 vị trí). 57 kiểm tra toán/cấu trúc và quan hệ hình; tự giải lại ví dụ và vận dụng. Hình giữ nét 1,25, nhãn 12, màu tiết chế, nét khuất đứt; dựng từ hình học, CairoSVG render và đọc trực tiếp contact sheet, chỉnh nhãn chu vi khai triển trụ, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render: 1676777113, 1499197358, 713567273, 4221484193, 1640091370, 553445629, 3321983577, 1809360645; đối chiếu 18 vị trí đúng 8 hình đó. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED2_PREREQUISITES — Điều kiện và tiền đề theo receipt; B31: hình trụ/nón tạo bởi phép quay, yếu tố, hình khai triển, diện tích xung quanh/toàn phần, thể tích, đường sinh qua Pythagore, đổi đơn vị, vật ghép/rỗng, trục lăn, cuộn giấy. B32: mặt cầu/hình cầu, phép quay, mặt cắt và đường tròn lớn, công thức S/V, bán cầu, hộp vừa khít, bồn ghép, nước dâng/tràn, giới hạn của tỉ lệ dung tích.
- [x] PED3_MEANING_FIRST — Khám phá trước tổng kết Kiến thức SGK; 2 bản thảo, 8 tab, 17 ví dụ, 2 Vận dụng/Đối chiếu; 8 SVG riêng (18 vị trí). 57 kiểm tra toán/cấu trúc và quan hệ hình; tự giải lại ví dụ và vận dụng. Hình giữ nét 1,25, nhãn 12, màu tiết chế, nét khuất đứt; dựng từ hình học, CairoSVG render và đọc trực tiếp contact sheet, chỉnh nhãn chu vi khai triển trụ, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render: 1676777113, 1499197358, 713567273, 4221484193, 1640091370, 553445629, 3321983577, 1809360645; đối chiếu 18 vị trí đúng 8 hình đó. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED4_EXPLAINED_VISUAL — 2 bản thảo, 8 tab, 17 ví dụ, 2 Vận dụng/Đối chiếu; 8 SVG riêng (18 vị trí). 57 kiểm tra toán/cấu trúc và quan hệ hình; tự giải lại ví dụ và vận dụng. Hình giữ nét 1,25, nhãn 12, màu tiết chế, nét khuất đứt; dựng từ hình học, CairoSVG render và đọc trực tiếp contact sheet, chỉnh nhãn chu vi khai triển trụ, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render: 1676777113, 1499197358, 713567273, 4221484193, 1640091370, 553445629, 3321983577, 1809360645; đối chiếu 18 vị trí đúng 8 hình đó. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED5_REASONED_EXAMPLES — 2 bản thảo, 8 tab, 17 ví dụ, 2 Vận dụng/Đối chiếu; 8 SVG riêng (18 vị trí). 57 kiểm tra toán/cấu trúc và quan hệ hình; tự giải lại ví dụ và vận dụng. Hình giữ nét 1,25, nhãn 12, màu tiết chế, nét khuất đứt; dựng từ hình học, CairoSVG render và đọc trực tiếp contact sheet, chỉnh nhãn chu vi khai triển trụ, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render: 1676777113, 1499197358, 713567273, 4221484193, 1640091370, 553445629, 3321983577, 1809360645; đối chiếu 18 vị trí đúng 8 hình đó. 25 kiểm đáp án và kiểm lại phần đổi, 154 kiểm dữ liệu ban đầu, 172 kiểm đọc lại source/heading, key/rubric, skill/placement, hình, thứ tự và trùng stem. Written tự đối chiếu, chấp nhận lời giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi. Delta #1205: - B31: ví dụ 3.4 quạt đúng góc 120°/bán kính 15 cm, không có hình đáy; hình mới render CairoSVG và kiểm trực tiếp, 9 SVG riêng/18 vị trí sau rà soát. Ví dụ 3.6 ghi rõ sơ đồ ghép tổng quát. B32: thí nghiệm nước và tách d=0 khỏi tam giác vuông suy biến. Fingerprint cũ là chứng cứ bản trước rà soát.
- [x] PED6_FIRST_TRY_REMEDIATION — 2 Vận dụng reuse, Đối chiếu tự chọn, Lỗi thường gặp và đường ôn về bài nguồn.

## R — phát hành
- [ ] R1_INTEGRATED_CURRENT_MAIN — Chưa merge; xác minh bản tích hợp thường trên candidate cuối trước quyền phát hành.
- [ ] R2_EXACT_HEAD_CI — Pilot 47975658294; cần gate cuối.
- [ ] R3_CLEAN_STUDENT_UI — Chưa kiểm bản dựng tích hợp cuối, giữ yêu cầu Golden và các route bị tác động.
- [ ] R4_ASSESSMENT_SAFETY — Chưa kiểm an toàn END và bảo toàn dữ liệu trên exact-head candidate cuối.
- [ ] R5_OWNER_APPROVAL — Chưa quyền merge/deploy.

## P — sau phát hành
- [ ] P1_DEPLOY_RECEIPT — Chưa merge/deploy và chưa xác minh URL LIVE đúng bản được phép phát hành.
- [ ] P2_DEVICE_UAT — Chưa nghiệm thu thiết bị thật.
