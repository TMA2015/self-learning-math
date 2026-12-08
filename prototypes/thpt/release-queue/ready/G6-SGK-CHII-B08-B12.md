# G6-SGK-CHII-B08-B12 — SGK Toán 6, Bài 8–12

PACKET_ID: G6-SGK-CHII-B08-B12
LEARNING_PATH: SGK_CHAPTER
RELEASE_SCOPE: FULL_LEARNING_PATH
HANDOFF_PROTOCOL: THPT-TWO-LANE-V2
ACADEMIC_SOURCE_FORMAT: MULTI_BLOB_SGK
SOURCE_COMMIT: e891354f270f04a679815abc38f0d9a156b9e794
ACADEMIC_SOURCE_PATH: prototypes/thcs/content-drafts/THCS_G6_CHII_AUTHOR_SELF_QA.md
ACADEMIC_SOURCE_BLOB: bcdfd28f656d23e15fca4cb06546a1aa2d0dc3c6
REVIEW_RECEIPT_PATH: prototypes/thcs/content-drafts/THCS_G6_CHII_AUTHOR_SELF_QA.md
REVIEW_RECEIPT_BLOB: bcdfd28f656d23e15fca4cb06546a1aa2d0dc3c6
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
AUTHOR_HANDOFF: prototypes/thpt/release-handoffs/G6-SGK-CHII-B08-B12_HANDOFF_V2_20261206.md
REVIEW_RECEIPT: prototypes/thcs/content-drafts/THCS_G6_CHII_AUTHOR_SELF_QA.md [Git blob bcdfd28f656d23e15fca4cb06546a1aa2d0dc3c6]; S1 bổ sung #1170
CURRENT_PR: https://github.com/TMA2015/self-learning-math/issues/1170
LESSON_SCOPE: Bài 8–12; 33 public canonical items; 10 public END placements

**Phạm vi:** gói nguồn tự kiểm, không phải RELEASE_READY hoặc LIVE. Chỉ mục nguồn nhiều blob được kiểm theo V2 mở rộng trên candidate; chưa có quyền phát hành. Không độc lập RD1, không đổi ID hoặc thuật toán Mastery.

## A — biên soạn
- [x] A1_SOURCE_SNAPSHOT — Chỉ mục receipt bcdfd28f656d23e15fca4cb06546a1aa2d0dc3c6, từng tệp Markdown/JSON và nguồn legacy khóa Git blob.
- [x] A2_SGK_SBT_SCOPE — SGK trang in 29–53; trang 42 đã mở bổ sung. SBT tr.30,33,35,38,41,44–46 (kiến thức/kỹ năng đầu bài và ôn chương). Bằng chứng bổ sung #1170, không suy đọc toàn bộ SBT.
- [x] A3_NOTEBOOKLM_VERDICT — AUTHOR_SELF_VERIFIED theo Q18 hiện hành, receipt tự kiểm không phải NotebookLM hay independent PASS.
- [x] A4_ITEM_OUTCOME_IDS — 33 ID canonical, 9 khóa bài/skill placement; ma trận đầy đủ trong V2 handoff, không tạo skill mới.
- [x] A5_D1_D6_SCOPE — Bốn tab mỗi bài; 31 câu tương tác, 2 Written, 5 Vận dụng, 10 END, hướng dẫn sửa lỗi.
- [x] A6_DELTA_RESOLVED — Đã sửa cách chứng minh 23 nguyên tố và điều kiện độ dài nguyên ở bài cắt dây trước source lock. Bằng chứng S1 và item/placement cũ giữ nguyên; nguồn bài giảng đã cập nhật theo receipt 1.0.1, cần kiểm delta tích hợp.
- [x] A7_PUBLIC_PRIVATE_BOUNDARY — Không private RD1; END public nộp toàn lượt, Written tự đối chiếu; không tự cấp quyền phát hành.

## PED
- [x] PED1_MOTIVATION — B8 chia thẻ vào túi; B9 giá trị chữ số cuối và tổng; B10 chia bánh/tách thừa số; B11 chia túi đều; B12 hai chu kì.
- [x] PED2_PREREQUISITES — Ước/bội, chia hết, dấu hiệu 2/3/5/9, nguyên tố/hợp số, ƯCLN, BCNN, rút gọn, quy đồng/cộng trừ phân số. Điều kiện và tiền đề giải thích trong hai tab đầu.
- [x] PED3_MEANING_FIRST — Mỗi bài mở bằng tình huống hoặc suy luận trực giác trước khi tổng kết formal trong tab Kiến thức.
- [x] PED4_EXPLAINED_VISUAL — B8 bảng ước/bội, B9 bảng điều kiện, B10 bảng phân tích cột, B12 bảng chọn ƯCLN/BCNN.
- [x] PED5_REASONED_EXAMPLES — B8 cặp ước/tổng/hiệu; B9 điền chữ số; B10 phân tích cây/cột; B11 rút gọn; B12 quy đồng/cộng trừ.
- [x] PED6_FIRST_TRY_REMEDIATION — 5 Vận dụng tương tác, 7 Vận dụng giấy, Đối chiếu chủ động và mục Lỗi thường gặp; không khóa Core.

## R — phát hành
- [ ] R1_INTEGRATED_CURRENT_MAIN — Nguồn cuối e891354; candidate mới chưa build/merge.
- [ ] R2_EXACT_HEAD_CI — Run 47647056590 PASS preview; candidate cuối cần gate PR/deploy hiện hành.
- [ ] R3_CLEAN_STUDENT_UI — Preview Golden 12/12 cấu hình hai chương PASS; bản release chưa xác minh.
- [ ] R4_ASSESSMENT_SAFETY — Preview chấm, dedup, protected END PASS; gate release vẫn bắt buộc.
- [ ] R5_OWNER_APPROVAL — Chưa có quyền merge/deploy cụ thể cho lô này; không tự phát hành.

## P — sau phát hành
- [ ] P1_DEPLOY_RECEIPT — Chưa merge/deploy và chưa xác minh URL LIVE.
- [ ] P2_DEVICE_UAT — Chưa có nghiệm thu thiết bị thật của Owner.
