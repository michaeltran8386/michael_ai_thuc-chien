# ADLC Core Team — Profile Website (MVP)

Website giới thiệu Team (PM, BA, FE, BE) xây dựng theo quy trình `open-sdlc-skills` với **Next.js (App Router) + React + TypeScript + Tailwind CSS + Zod**.

## Kiến trúc & Tài liệu
- Kiến trúc hệ thống: [`docs/architecture/team-website.md`](docs/architecture/team-website.md)
- Dữ liệu mẫu (Seed Data): [`docs/product/team-website-seed-data.json`](docs/product/team-website-seed-data.json)
- Báo cáo E2E: [`e2e/E2E-REPORT.md`](e2e/E2E-REPORT.md)

## API Endpoints
- `GET /api/members` — Trả về thông tin team và danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`). Hỗ trợ lọc `?role=PM|BA|FE|BE` (HTTP 200, hoặc HTTP 400 nếu `role` không hợp lệ).
- `GET /api/members/:id` — Trả về chi tiết hồ sơ thành viên (HTTP 200) hoặc HTTP 404 nếu không tồn tại.

## Cài đặt & Chạy kiểm thử
```bash
npm ci
npm run typecheck
npm test
npm run build
npm run test:e2e
```

## Chạy ở môi trường phát triển
```bash
npm run dev
```
Mở `http://localhost:3000`.
