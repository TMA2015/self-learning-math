# G9-SGK-CHII-B04-B06 — SGK Toán 9

PACKET_ID: G9-SGK-CHII-B04-B06
LEARNING_PATH: SGK_CHAPTER
RELEASE_SCOPE: FULL_LEARNING_PATH
HANDOFF_PROTOCOL: THPT-TWO-LANE-V2
ACADEMIC_SOURCE_FORMAT: MULTI_BLOB_SGK
SOURCE_COMMIT: bbc55d6cd17bfc0502889cc3410747b861232145
ACADEMIC_SOURCE_PATH: prototypes/thcs/content-drafts/THCS_G9_CHII_AUTHOR_SELF_QA.md
ACADEMIC_SOURCE_BLOB: b84f1342b4d4c54c0c4b75ac7104111a289be977
REVIEW_RECEIPT_PATH: prototypes/thcs/content-drafts/THCS_G9_CHII_AUTHOR_SELF_QA.md
REVIEW_RECEIPT_BLOB: b84f1342b4d4c54c0c4b75ac7104111a289be977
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
AUTHOR_HANDOFF: prototypes/thpt/release-handoffs/G9-SGK-CHII-B04-B06_HANDOFF_V2_20261208.md
REVIEW_RECEIPT: prototypes/thcs/content-drafts/THCS_G9_CHII_AUTHOR_SELF_QA.md [Git blob b84f1342b4d4c54c0c4b75ac7104111a289be977]
CURRENT_PR: https://github.com/TMA2015/self-learning-math/pull/1172
LESSON_SCOPE: B04, B05, B06; 40 ID chính (17 Core, 17 Practice, 6 Written); 3 Vận dụng, 20 END reuse

Gói nguồn tự kiểm; candidate cần V2 và QA exact-head; không phải RELEASE_READY/LIVE.

## A — biên soạn
- [x] A1_SOURCE_SNAPSHOT — Receipt b84f1342b4d4c54c0c4b75ac7104111a289be977; tự kiểm nguồn, không độc lập. Mọi tệp con khóa blob.
- [x] A2_SGK_SBT_SCOPE — Đọc ảnh PDF gốc Drive: SGK Toán 9 KNTT tập 1, trang in 26–43, https://drive.google.com/file/d/1qrqud76DlGOlcZ1TIC4RDoil2120G69p/view ; SBT tập 1, trang in 20–29, https://drive.google.com/file/d/1h4IE444WPOpIBTSHHN8IR7--Bvd-Mj4Y/view . Đối chiếu mục kiến thức, luyện tập chung và cuối chương. Ví dụ, câu hỏi và hình tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
- [x] A3_NOTEBOOKLM_VERDICT — AUTHOR_SELF_VERIFIED, không phải independent PASS.
- [x] A4_ITEM_OUTCOME_IDS — 40 ID chính, 10 khóa bài–skill; matrix handoff.
- [x] A5_D1_D6_SCOPE — B04, B05, B06; 40 ID chính (17 Core, 17 Practice, 6 Written); 3 Vận dụng, 20 END reuse; 3 bản thảo, 12 tab, 19 ví dụ, 3 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và kiểm hình (kích thước phần đất, thứ tự trục số, đảo chiều khi nhân số âm và đầu mút miền nghiệm); 33 kiểm tra cấu trúc/phép tính khi tạo. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] A6_DELTA_RESOLVED — Giữ bằng chứng tác giả, rà cuối lớp #1205, hình #1206; chỉ thêm metadata, khóa tệp con không đổi. Pilot 47975658294 là chứng cứ kỹ thuật, không thay Q18.
- [x] A7_PUBLIC_PRIVATE_BOUNDARY — END công khai reuse, phản hồi sau nộp toàn lượt, không hint/Tutor; Written tự đối chiếu, không giả điểm; không private RD1/Readiness chính thức.

## PED
- [x] PED1_MOTIVATION — Mạch Khám phá bản thảo đã rà; 3 bản thảo, 12 tab, 19 ví dụ, 3 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và kiểm hình (kích thước phần đất, thứ tự trục số, đảo chiều khi nhân số âm và đầu mút miền nghiệm); 33 kiểm tra cấu trúc/phép tính khi tạo. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED2_PREREQUISITES — Điều kiện và tiền đề theo receipt; B04: phương trình tích, đưa về tích bằng nhóm/hằng đẳng thức, điều kiện xác định, quy đồng/khử mẫu, lọc nghiệm, mẫu bậc ba, trường hợp đẳng thức sau khử mẫu, kích thước và chuyển động. B05: thứ tự số thực, bất đẳng thức cùng/ngược chiều, bắc cầu, cộng, nhân dương/âm, c=0, chứng minh bằng bắc cầu và bình phương không âm. AM–GM là phần đọc thêm cuối chương, gợi đọc lại sau căn bậc hai, không đưa vào Core. B06: nhận diện, nghiệm, bốn dấu, quy về bậc nhất, biểu diễn nghiệm trên trục số, giới hạn nguyên và thực tế. Không mở rộng sang biện luận tham số tổng quát hay giao tập nghiệm.
- [x] PED3_MEANING_FIRST — Khám phá trước tổng kết Kiến thức SGK; 3 bản thảo, 12 tab, 19 ví dụ, 3 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và kiểm hình (kích thước phần đất, thứ tự trục số, đảo chiều khi nhân số âm và đầu mút miền nghiệm); 33 kiểm tra cấu trúc/phép tính khi tạo. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED4_EXPLAINED_VISUAL — 3 bản thảo, 12 tab, 19 ví dụ, 3 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và kiểm hình (kích thước phần đất, thứ tự trục số, đảo chiều khi nhân số âm và đầu mút miền nghiệm); 33 kiểm tra cấu trúc/phép tính khi tạo. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED5_REASONED_EXAMPLES — 3 bản thảo, 12 tab, 19 ví dụ, 3 Vận dụng/Đối chiếu, 4 SVG riêng (6 vị trí). Tự giải và kiểm hình (kích thước phần đất, thứ tự trục số, đảo chiều khi nhân số âm và đầu mút miền nghiệm); 33 kiểm tra cấu trúc/phép tính khi tạo. 30 phép kiểm đáp án/quan hệ toán học, 179 kiểm dữ liệu khi tạo, 123 kiểm đọc lại source/heading/key/rubric/placement/grade/skill. Skill bất đẳng thức đã có trong CĐ08, map G9 vẫn ghi proposed; chỉ sử dụng làm metadata học liệu, không thay taxonomy. Written chấp nhận lời giải tương đương, không giả chấm; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Giữ chứng cứ bản không đổi theo #1205.
- [x] PED6_FIRST_TRY_REMEDIATION — 3 Vận dụng reuse, Đối chiếu tự chọn, Lỗi thường gặp và đường ôn về bài nguồn.

## R — phát hành
- [ ] R1_INTEGRATED_CURRENT_MAIN — Chưa merge; xác minh bản tích hợp thường trên candidate cuối trước quyền phát hành.
- [ ] R2_EXACT_HEAD_CI — Pilot 47975658294; cần gate cuối.
- [ ] R3_CLEAN_STUDENT_UI — Chưa kiểm bản dựng tích hợp cuối, giữ yêu cầu Golden và các route bị tác động.
- [ ] R4_ASSESSMENT_SAFETY — Chưa kiểm an toàn END và bảo toàn dữ liệu trên exact-head candidate cuối.
- [ ] R5_OWNER_APPROVAL — Chưa quyền merge/deploy.

## P — sau phát hành
- [ ] P1_DEPLOY_RECEIPT — Chưa merge/deploy và chưa xác minh URL LIVE đúng bản được phép phát hành.
- [ ] P2_DEVICE_UAT — Chưa nghiệm thu thiết bị thật.
