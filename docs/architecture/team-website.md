# Architecture Design: Team Profile Website (MVP)

## 1. Overview
Website giới thiệu Team (PM, BA, FE, BE) với dữ liệu động từ Backend API đọc từ `docs/product/team-website-seed-data.json`, hỗ trợ lọc theo vai trò, xem chi tiết hồ sơ thành viên qua modal và liên hệ qua email `datthanh4177@gmail.com` trên cả Desktop và Mobile.

## 2. Components & Language Choices
- **Frontend (`src/app`, `src/components`) — TypeScript (Next.js App Router + React + Tailwind CSS)**
  - *Reason*: Sanctioned browser stack per `open-sdlc-skills/architect/design.md`; utility-first Tailwind CSS ensures responsive layout without ad-hoc CSS files.
- **Backend API (`src/app/api/**`, `src/lib/members.ts`) — TypeScript (Next.js Route Handlers)**
  - *Reason*: IO-bound seed-data API that shares `zod` schemas and strict TypeScript types directly with the frontend in a single deployable container.
- **Contract & Validation (`src/lib/schemas.ts`) — Zod**
  - *Reason*: TypeScript types vanish at runtime, so every seed payload, query parameter, and API response is parsed with `zod` (`strict: true`, `noUncheckedIndexedAccess: true`).

## 3. API Contracts
- `GET /api/members?role=PM|BA|FE|BE`
  - Returns `{ team, members }` (HTTP 200). Invalid `role` query returns HTTP 400 `{ error: string }`.
- `GET /api/members/:id`
  - Returns `{ member }` (HTTP 200) if found, or HTTP 404 `{ error: string }` if not found.

## 4. Data Flow & Failure Paths
1. Client loads `/` → renders Hero/About section immediately with smooth CTA scroll to `#members`.
2. `TeamShowcase` fetches `GET /api/members` (or `?role=...` / client filter) → shows loading skeleton while pending; renders 4 member cards on success; renders friendly error state with Retry button on failure/empty.
3. Clicking a card or "Xem chi tiết" fetches `GET /api/members/:id` and opens `MemberDetailModal` (closable via button or `Esc`), displaying experience, featured projects, and safe contact links (`mailto:datthanh4177@gmail.com`, `rel="noopener noreferrer"`).

## 5. Deployment & CI
- Multi-stage `Dockerfile` for production containerization.
- GitHub Actions CI (`.github/workflows/ci.yml`) gates every PR on `npm run typecheck` (`tsc --noEmit`), `npm test` (Vitest + Testing Library), and `npm run build`.

## 6. Test Strategy (TDD)
- **Unit & API Contract Tests (Vitest)**: Schema validation, `GET /api/members` (all & role filter & invalid role), `GET /api/members/:id` (200 & 404).
- **Component Tests (Vitest + React Testing Library)**: Hero CTA, 4 member cards, loading skeleton, error + retry, role filter (`All`, `PM`, `BA`, `FE`, `BE`), member detail modal (`Esc` & close button, safe links).
- **E2E Tests (Playwright)**: Full happy path on Desktop (`1280x800`) and Mobile (`375x812`) with no horizontal overflow.
