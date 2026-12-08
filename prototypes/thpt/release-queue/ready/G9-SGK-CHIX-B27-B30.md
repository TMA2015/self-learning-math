# G9-SGK-CHIX-B27-B30 — SGK Toán 9

PACKET_ID: G9-SGK-CHIX-B27-B30
LEARNING_PATH: SGK_CHAPTER
RELEASE_SCOPE: FULL_LEARNING_PATH
HANDOFF_PROTOCOL: THPT-TWO-LANE-V2
ACADEMIC_SOURCE_FORMAT: MULTI_BLOB_SGK
SOURCE_COMMIT: bbc55d6cd17bfc0502889cc3410747b861232145
ACADEMIC_SOURCE_PATH: prototypes/thcs/content-drafts/THCS_G9_CHIX_AUTHOR_SELF_QA.md
ACADEMIC_SOURCE_BLOB: f24339cb052c4d287cf54a3fb926a64620b0c0ea
REVIEW_RECEIPT_PATH: prototypes/thcs/content-drafts/THCS_G9_CHIX_AUTHOR_SELF_QA.md
REVIEW_RECEIPT_BLOB: f24339cb052c4d287cf54a3fb926a64620b0c0ea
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
AUTHOR_HANDOFF: prototypes/thpt/release-handoffs/G9-SGK-CHIX-B27-B30_HANDOFF_V2_20261208.md
REVIEW_RECEIPT: prototypes/thcs/content-drafts/THCS_G9_CHIX_AUTHOR_SELF_QA.md [Git blob f24339cb052c4d287cf54a3fb926a64620b0c0ea]
CURRENT_PR: https://github.com/TMA2015/self-learning-math/pull/1172
LESSON_SCOPE: B27, B28, B29, B30; 44 ID chính (15 Core, 21 Practice, 8 Written); 4 Vận dụng, 24 END reuse

Gói nguồn tự kiểm; candidate cần V2 và QA exact-head; không phải RELEASE_READY/LIVE.

## A — biên soạn
- [x] A1_SOURCE_SNAPSHOT — Receipt f24339cb052c4d287cf54a3fb926a64620b0c0ea; tự kiểm nguồn, không độc lập. Mọi tệp con khóa blob.
- [x] A2_SGK_SBT_SCOPE — Đọc ảnh PDF gốc: SGK Toán 9 KNTT tập 2 trang in 67–91, SBT tập 2 trang in 49–62. Đối chiếu kiến thức, luyện tập chung và cuối chương; ví dụ, item mới, hình tự biên soạn. Giữ đúng phạm vi đối chiếu SGK/SBT gốc, không suy đã kiểm toàn bộ từng lời giải SBT.
- [x] A3_NOTEBOOKLM_VERDICT — AUTHOR_SELF_VERIFIED, không phải independent PASS.
- [x] A4_ITEM_OUTCOME_IDS — 44 ID chính, 6 khóa bài–skill; matrix handoff.
- [x] A5_D1_D6_SCOPE — B27, B28, B29, B30; 44 ID chính (15 Core, 21 Practice, 8 Written); 4 Vận dụng, 24 END reuse; 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu; 13 SVG riêng (31 vị trí). 44 phép kiểm cấu trúc, công thức, phép tính, tính toàn vẹn hình; tự giải lại các chứng minh. Hình theo yêu cầu Owner ngày 06/12 và nhắc lại trong ChIX: nét thanh 1,25, nhãn 12, màu tiết chế, đường phụ nét đứt, dấu vuông/góc đúng vị trí, không lấy hình làm chứng minh. Dựng điểm theo góc trên đường tròn, tâm ngoại tiếp/nội tiếp và chân đường vuông góc bằng tọa độ; dùng CairoSVG render 13 hình và đọc contact sheet, chỉnh vị trí nhãn a/b/k, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render (a–m): 2087071153, 549391775, 3333500629, 4153621633, 847510336, 1742546539, 2185558403, 104191874, 2313175666, 1507680501, 584557248, 3015865219, 2309731584. Đã đối chiếu tất cả 31 vị trí trong 4 bản thảo đúng một trong 13 SVG đó; bước chuyển mã có sai thứ tự thuộc tính SVG m, đã sửa về mã đã render trước khi commit. Hình ở mạch giải thích, không thêm hình làm lộ key. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] A6_DELTA_RESOLVED — Giữ bằng chứng tác giả, rà cuối lớp #1205, hình #1206; chỉ thêm metadata, khóa tệp con không đổi. Pilot 47975658294 là chứng cứ kỹ thuật, không thay Q18.
- [x] A7_PUBLIC_PRIVATE_BOUNDARY — END công khai reuse, phản hồi sau nộp toàn lượt, không hint/Tutor; Written tự đối chiếu, không giả điểm; không private RD1/Readiness chính thức.

## PED
- [x] PED1_MOTIVATION — Mạch Khám phá bản thảo đã rà; 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu; 13 SVG riêng (31 vị trí). 44 phép kiểm cấu trúc, công thức, phép tính, tính toàn vẹn hình; tự giải lại các chứng minh. Hình theo yêu cầu Owner ngày 06/12 và nhắc lại trong ChIX: nét thanh 1,25, nhãn 12, màu tiết chế, đường phụ nét đứt, dấu vuông/góc đúng vị trí, không lấy hình làm chứng minh. Dựng điểm theo góc trên đường tròn, tâm ngoại tiếp/nội tiếp và chân đường vuông góc bằng tọa độ; dùng CairoSVG render 13 hình và đọc contact sheet, chỉnh vị trí nhãn a/b/k, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render (a–m): 2087071153, 549391775, 3333500629, 4153621633, 847510336, 1742546539, 2185558403, 104191874, 2313175666, 1507680501, 584557248, 3015865219, 2309731584. Đã đối chiếu tất cả 31 vị trí trong 4 bản thảo đúng một trong 13 SVG đó; bước chuyển mã có sai thứ tự thuộc tính SVG m, đã sửa về mã đã render trước khi commit. Hình ở mạch giải thích, không thêm hình làm lộ key. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED2_PREREQUISITES — Điều kiện và tiền đề theo receipt; B27: nhận dạng góc nội tiếp/cung bị chắn, định lí ba trường hợp, cùng chắn cung, nửa đường tròn, góc từ dây/cung và đồng dạng. B28: dựng tâm ngoại tiếp/nội tiếp, trường hợp vuông/đều, phân giác, trung trực, tiếp điểm, S=pr, tính bán kính và ứng dụng; bàng tiếp chỉ đọc thêm. B29: tứ giác nội tiếp, hai góc đối bù, hai góc vuông cùng đường kính, chữ nhật/vuông và ứng dụng, dấu hiệu tứ giác lồi theo CĐ19. B30: đa giác lồi/đều, góc tâm/góc trong, cạnh từ bán kính, phép quay thuận/ngược, ảnh điểm, phép quay giữ nguyên hình. Không mở rộng định lí hai dây cắt nhau/tiếp tuyến–cát tuyến ngoài map.
- [x] PED3_MEANING_FIRST — Khám phá trước tổng kết Kiến thức SGK; 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu; 13 SVG riêng (31 vị trí). 44 phép kiểm cấu trúc, công thức, phép tính, tính toàn vẹn hình; tự giải lại các chứng minh. Hình theo yêu cầu Owner ngày 06/12 và nhắc lại trong ChIX: nét thanh 1,25, nhãn 12, màu tiết chế, đường phụ nét đứt, dấu vuông/góc đúng vị trí, không lấy hình làm chứng minh. Dựng điểm theo góc trên đường tròn, tâm ngoại tiếp/nội tiếp và chân đường vuông góc bằng tọa độ; dùng CairoSVG render 13 hình và đọc contact sheet, chỉnh vị trí nhãn a/b/k, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render (a–m): 2087071153, 549391775, 3333500629, 4153621633, 847510336, 1742546539, 2185558403, 104191874, 2313175666, 1507680501, 584557248, 3015865219, 2309731584. Đã đối chiếu tất cả 31 vị trí trong 4 bản thảo đúng một trong 13 SVG đó; bước chuyển mã có sai thứ tự thuộc tính SVG m, đã sửa về mã đã render trước khi commit. Hình ở mạch giải thích, không thêm hình làm lộ key. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED4_EXPLAINED_VISUAL — 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu; 13 SVG riêng (31 vị trí). 44 phép kiểm cấu trúc, công thức, phép tính, tính toàn vẹn hình; tự giải lại các chứng minh. Hình theo yêu cầu Owner ngày 06/12 và nhắc lại trong ChIX: nét thanh 1,25, nhãn 12, màu tiết chế, đường phụ nét đứt, dấu vuông/góc đúng vị trí, không lấy hình làm chứng minh. Dựng điểm theo góc trên đường tròn, tâm ngoại tiếp/nội tiếp và chân đường vuông góc bằng tọa độ; dùng CairoSVG render 13 hình và đọc contact sheet, chỉnh vị trí nhãn a/b/k, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render (a–m): 2087071153, 549391775, 3333500629, 4153621633, 847510336, 1742546539, 2185558403, 104191874, 2313175666, 1507680501, 584557248, 3015865219, 2309731584. Đã đối chiếu tất cả 31 vị trí trong 4 bản thảo đúng một trong 13 SVG đó; bước chuyển mã có sai thứ tự thuộc tính SVG m, đã sửa về mã đã render trước khi commit. Hình ở mạch giải thích, không thêm hình làm lộ key. Rà mạch và delta #1205; kiểm hình nguồn #1206 (62/62 hình lớp 9 theo bài, không suy render site).
- [x] PED5_REASONED_EXAMPLES — 4 bản thảo, 16 tab, 25 ví dụ, 4 Vận dụng/Đối chiếu; 13 SVG riêng (31 vị trí). 44 phép kiểm cấu trúc, công thức, phép tính, tính toàn vẹn hình; tự giải lại các chứng minh. Hình theo yêu cầu Owner ngày 06/12 và nhắc lại trong ChIX: nét thanh 1,25, nhãn 12, màu tiết chế, đường phụ nét đứt, dấu vuông/góc đúng vị trí, không lấy hình làm chứng minh. Dựng điểm theo góc trên đường tròn, tâm ngoại tiếp/nội tiếp và chân đường vuông góc bằng tọa độ; dùng CairoSVG render 13 hình và đọc contact sheet, chỉnh vị trí nhãn a/b/k, render lại. Fingerprint FNV-1a theo chuỗi SVG đã render (a–m): 2087071153, 549391775, 3333500629, 4153621633, 847510336, 1742546539, 2185558403, 104191874, 2313175666, 1507680501, 584557248, 3015865219, 2309731584. Đã đối chiếu tất cả 31 vị trí trong 4 bản thảo đúng một trong 13 SVG đó; bước chuyển mã có sai thứ tự thuộc tính SVG m, đã sửa về mã đã render trước khi commit. Hình ở mạch giải thích, không thêm hình làm lộ key. 36 phép kiểm đáp án, 206 kiểm dữ liệu khi tạo, 234 kiểm đọc lại source/heading, key/rubric, placement, grade/skill, hình chính xác theo fingerprint, thứ tự và trùng stem chuẩn hóa. Written tự đối chiếu, chấp nhận cách giải tương đương; Self-check phản hồi sau nộp toàn lượt, không hint trước nộp. Đọc lại delta, đối chiếu kiến thức và phép tính liên quan. Chỉ cập nhật source.blob của item trỏ tới bản thảo đã đổi; giữ toàn bộ ID, content_version, stem, đáp án, lời giải, rubric, placement và kho CĐ. Kế thừa chứng cứ của phần không đổi. Delta #1205: - B27: hai cung tổng 360°; B28: tên ví dụ đúng yêu cầu; B29: sửa nhãn/aria-label đáy hình chữ nhật nằm trên đường kính (không trùng đường kính), không đổi hình học. Fingerprint cũ là chứng cứ bản trước rà soát.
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
