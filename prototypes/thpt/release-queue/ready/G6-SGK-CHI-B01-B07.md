# G6-SGK-CHI-B01-B07 — SGK Toán 6, Bài 1–7

PACKET_ID: G6-SGK-CHI-B01-B07
LEARNING_PATH: SGK_CHAPTER
RELEASE_SCOPE: FULL_LEARNING_PATH
HANDOFF_PROTOCOL: THPT-TWO-LANE-V2
ACADEMIC_SOURCE_FORMAT: MULTI_BLOB_SGK
SOURCE_COMMIT: e891354f270f04a679815abc38f0d9a156b9e794
ACADEMIC_SOURCE_PATH: prototypes/thcs/content-drafts/THCS_G6_CHI_AUTHOR_SELF_QA.md
ACADEMIC_SOURCE_BLOB: e2e449a7b0eea67c36010616c65e548a3b52d70d
REVIEW_RECEIPT_PATH: prototypes/thcs/content-drafts/THCS_G6_CHI_AUTHOR_SELF_QA.md
REVIEW_RECEIPT_BLOB: e2e449a7b0eea67c36010616c65e548a3b52d70d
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
AUTHOR_HANDOFF: prototypes/thpt/release-handoffs/G6-SGK-CHI-B01-B07_HANDOFF_V2_20261206.md
REVIEW_RECEIPT: prototypes/thcs/content-drafts/THCS_G6_CHI_AUTHOR_SELF_QA.md [Git blob e2e449a7b0eea67c36010616c65e548a3b52d70d]; S1 bổ sung #1170
CURRENT_PR: https://github.com/TMA2015/self-learning-math/issues/1170
LESSON_SCOPE: Bài 1–7; 49 public canonical items; 14 public END placements

**Phạm vi:** gói nguồn tự kiểm, không phải RELEASE_READY hoặc LIVE. Chỉ mục nguồn nhiều blob được kiểm theo V2 mở rộng trên candidate; chưa có quyền phát hành. Không độc lập RD1, không đổi ID hoặc thuật toán Mastery.

## A — biên soạn
- [x] A1_SOURCE_SNAPSHOT — Chỉ mục receipt e2e449a7b0eea67c36010616c65e548a3b52d70d, từng tệp Markdown/JSON và nguồn legacy khóa Git blob.
- [x] A2_SGK_SBT_SCOPE — SGK trang in 5–26; các trang 12/21 đã mở bổ sung. SBT tr.5,7,11,14,17,21,24,27–29 (kiến thức/kỹ năng đầu bài và ôn chương). Bằng chứng bổ sung #1170, không suy đọc toàn bộ SBT.
- [x] A3_NOTEBOOKLM_VERDICT — AUTHOR_SELF_VERIFIED theo Q18 hiện hành, receipt tự kiểm không phải NotebookLM hay independent PASS.
- [x] A4_ITEM_OUTCOME_IDS — 49 ID canonical, 7 khóa bài/skill placement; ma trận đầy đủ trong V2 handoff, không tạo skill mới.
- [x] A5_D1_D6_SCOPE — Bốn tab mỗi bài; 46 câu tương tác, 3 Written, 7 Vận dụng, 14 END, hướng dẫn sửa lỗi.
- [x] A6_DELTA_RESOLVED — Đã loại NUM02V1_025 ngoài mạch số tự nhiên và sửa distractor trùng nghĩa B1-P01 trước source lock. Bằng chứng S1 và item/placement cũ giữ nguyên; nguồn bài giảng đã cập nhật theo receipt 1.0.1, cần kiểm delta tích hợp.
- [x] A7_PUBLIC_PRIVATE_BOUNDARY — Không private RD1; END public nộp toàn lượt, Written tự đối chiếu; không tự cấp quyền phát hành.

## PED
- [x] PED1_MOTIVATION — B1 nhóm thẻ, B2 giá trị hàng, B3 tia số, B4 gộp và phần còn lại, B5 nhóm bằng nhau, B6 gấp lớp, B7 quy ước thứ tự.
- [x] PED2_PREREQUISITES — Tập hợp, ghi số, thứ tự, cộng/trừ, nhân/chia, lũy thừa, thứ tự phép tính. Điều kiện và tiền đề giải thích trong hai tab đầu.
- [x] PED3_MEANING_FIRST — Mỗi bài mở bằng tình huống hoặc suy luận trực giác trước khi tổng kết formal trong tab Kiến thức.
- [x] PED4_EXPLAINED_VISUAL — B2 bảng hàng/lớp, B3 SVG tia số có nhãn/alt, B5 bảng chia dư, B6 bảng gấp, B7 bảng mức ưu tiên.
- [x] PED5_REASONED_EXAMPLES — B3 so sánh/khoảng/bắc cầu; B5 chia dư/sức chứa; B6 cùng cơ số/điều kiện mũ 0; B7 dấu ngoặc và thay chữ.
- [x] PED6_FIRST_TRY_REMEDIATION — 7 Vận dụng tương tác, 14 Vận dụng giấy, Đối chiếu chủ động và mục Lỗi thường gặp; không khóa Core.

## R — phát hành
- [ ] R1_INTEGRATED_CURRENT_MAIN — Nguồn cuối e891354; candidate mới chưa build/merge.
- [ ] R2_EXACT_HEAD_CI — Run 47647056590 PASS preview; candidate cuối cần gate PR/deploy hiện hành.
- [ ] R3_CLEAN_STUDENT_UI — Preview Golden 12/12 cấu hình hai chương PASS; bản release chưa xác minh.
- [ ] R4_ASSESSMENT_SAFETY — Preview chấm, dedup, protected END PASS; gate release vẫn bắt buộc.
- [ ] R5_OWNER_APPROVAL — Chưa có quyền merge/deploy cụ thể cho lô này; không tự phát hành.

## P — sau phát hành
- [ ] P1_DEPLOY_RECEIPT — Chưa merge/deploy và chưa xác minh URL LIVE.
- [ ] P2_DEVICE_UAT — Chưa có nghiệm thu thiết bị thật của Owner.
