# Self-Learning Math

**Nền tảng tự học Toán THCS–THPT của G Learning**, bổ trợ việc học trên lớp theo Kết nối tri thức. Hai hành trình SGK và Chuyên đề cùng dùng nguồn bài tập canonical; không phải hai luồng giao việc.

- [Website LIVE](https://tma2015.github.io/self-learning-math/) · MkDocs Material / GitHub Pages.
- [Issue đang mở](https://github.com/TMA2015/self-learning-math/issues?q=is%3Aissue+is%3Aopen) · [PR đang mở](https://github.com/TMA2015/self-learning-math/pulls?q=is%3Apr+is%3Aopen) · [Actions](https://github.com/TMA2015/self-learning-math/actions).

## Bắt đầu công việc

Đọc [AGENTS.md trên main](https://github.com/TMA2015/self-learning-math/blob/main/AGENTS.md), kiểm tra nhiệm vụ đang mở và phiên bản thực. Chỉ mở nguồn đúng phạm vi:

| Cần làm | Nguồn điều hành |
|---|---|
| Mục tiêu, chương trình, kế hoạch | [Master Plan](governance/TOAN_THCS_MASTER_PLAN.md) |
| Biên soạn, ký hiệu, chất lượng học liệu | [Chuẩn học liệu](governance/SLM_CONTENT_STANDARD.md) |
| Tích hợp, QA, phát hành, dữ liệu | [Chuẩn kỹ thuật](governance/SLM_TECHNICAL_STANDARD.md) |
| Đồng bộ hướng dẫn Project | [Project Instructions](governance/SLM_PROJECT_INSTRUCTIONS.md) |
| Phản biện độc lập | [NotebookLM workflow](governance/NOTEBOOKLM_REVIEW_WORKFLOW.md), trong phạm vi chuẩn hiện hành |
| Tra cứu mốc cũ, hợp đồng tương thích, provenance | [Hồ sơ chuyển tiếp](governance/SLM_TRANSITION.md) (không phải backlog hoặc quyền mới) |

## Bản đồ mã nguồn và học liệu

| Phần | Đường dẫn bắt đầu |
|---|---|
| THCS · học theo SGK | [Trang theo lớp](docs/hoc-theo-lop/), [ma trận KNTT 6–9](docs/assets/data/curriculum/kntt-coverage-matrix-6-9-v1.json) |
| THCS · Chuyên đề | [Kiến thức/Core/bài tập theo chuyên đề](docs/kien-thuc/), [dữ liệu luyện tập](docs/assets/data/practice/), [tự kiểm tra](docs/assets/data/assessment/) |
| THCS · tự luận, bài mẫu | [Thư viện](docs/luyen-tap/), [kho Written canonical](docs/assets/data/written-exercises/written-exercise-library-v1.json) |
| THPT · SGK và Chuyên đề | [SGK](docs/thpt-preview/sgk/), [Chuyên đề](docs/thpt-preview/chuyen-de/), [Thư viện tự luận](docs/thpt-preview/thu-vien/) |
| THPT · câu hỏi, ID, placement, references | [Kho canonical](prototypes/thpt/shared-items/exercise-bank/README.md) — tên thư mục `prototypes` không làm kho này thành bản nháp |
| Math Lab · THCS và THPT | [Danh mục](docs/thpt-preview/math-lab/index.md), [mô hình HTML](docs/assets/math-lab/models/) |
| Giao diện và runtime | [JS](docs/assets/javascripts/), [CSS](docs/assets/stylesheets/), [build hooks](hooks/), [MkDocs](mkdocs.yml), [THPT preview](mkdocs.thpt-preview.yml) |
| Build, QA và CI | [Assembler](scripts/assemble-thpt-site.cjs), [QA driver hiện hành cho PR/deploy](scripts/qa-current-product.cjs), [workflows](.github/workflows/) |

Với checkout Git, giới hạn tra cứu theo đường dẫn trong bảng. Ví dụ:

```sh
git grep -n -F 'WX09-SYS-009' -- docs/assets/data/written-exercises docs/luyen-tap
git grep -n -F 'THPT-G11-B07-P03' -- prototypes/thpt/shared-items/exercise-bank
```

## Hồ sơ và nhánh lịch sử

- `review-packets/`, `content-staging/`, các thư mục bản thảo, handoff, review và UX trong `prototypes/`: mở đúng hồ sơ liên quan khi cần provenance, nguồn hoặc kiểm chứng; không đọc toàn bộ khi bắt đầu việc mới. Một số tệp vẫn là đầu vào QA/build, không dọn theo tên thư mục. Các script phân loại QA cũ không phải điểm vào chạy CI; xem workflow đang hoạt động để biết công cụ thực tế.
- `docs/collaboration/`, `docs/roadmap/` và Project Context cũ: không phải nguồn giao việc hiện hành. Giữ nguyên đường dẫn và các consumer đang dùng.
- `main` là nguồn làm việc canonical, `gh-pages` là bản xuất bản. Truy nguyên trạng thái cũ bằng commit/PR đã khóa; không dùng branch/checkpoint cũ như chỉ dẫn mới, không chép hồ sơ sang thư mục archive thứ hai.
- Mốc THPT 1.0 / Visual R3: [#1091](https://github.com/TMA2015/self-learning-math/pull/1091). Sáu chương bổ trợ THPT R5: [#1249](https://github.com/TMA2015/self-learning-math/pull/1249). Các mốc đã đóng không tự mở lại.

Giữ nguyên URL, ID, dữ liệu học sinh, scoring và Mastery; chỉ sửa trong phạm vi nhiệm vụ và quyền Owner.
