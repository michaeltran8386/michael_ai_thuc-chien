# E2E Verification Report — Team Profile Website (MVP)

- **Suite:** `e2e/team-website.spec.ts` (Playwright Chromium)
- **Result:** 2/2 passed

## Flows Verified
1. **Desktop (`1280x800`)**
   - Hero section displays team name (`ADLC Core Team`), slogan, description, and CTA button (`Khám phá đội ngũ`) scrolling smoothly to `#members`.
   - 4 member cards (`PM`, `BA`, `FE`, `BE`) load from `GET /api/members` in a responsive 4-column grid.
   - Role Filter (`All`, `PM`, `BA`, `FE`, `BE`) filters cards accurately and highlights the active button.
   - Member Detail Modal (`Xem chi tiết`) fetches `GET /api/members/:id`, displays experience, featured projects, `mailto:datthanh4177@gmail.com`, `LinkedIn`/`GitHub` (`rel="noopener noreferrer"`), and closes via `Esc`.
   - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Screenshots: `e2e/screenshots/desktop-home.png`, `e2e/screenshots/desktop-modal.png`.
2. **Mobile (`375x812`)**
   - Member cards stack in a 1-column layout (`BA` card `y` > `PM` card `y`).
   - Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Screenshot: `e2e/screenshots/mobile-home.png`.
