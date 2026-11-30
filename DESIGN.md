# Design System — Minimal White, Orange & Black

## 1. Visual Direction
- **Aesthetic:** Editorial Minimal — nền trắng tinh khiết (`#ffffff`), tương phản sắc nét với đen (`#09090b`) và điểm nhấn cam (`#ea580c`), sử dụng `framer-motion` và `lucide-react`.
- **Typography:** `Be Vietnam Pro` (`next/font/google`) — tối ưu dấu tiếng Việt, nét hình học hiện đại.

## 2. Color Palette (White + Orange + Black)
- **Canvas & Surfaces (White):**
  - Primary canvas: `#ffffff`
  - Subtle surface / hover: `#fafafa` (`zinc-50`)
  - Borders: `#e4e4e7` (`zinc-200`)
- **Structure & Contrast (Black / Zinc):**
  - Primary text & dark surfaces: `#09090b` (`zinc-950`)
  - Secondary text: `#52525b` (`zinc-600`, contrast >= 4.5:1 on white)
  - Role badges (`PM`, `BA`, `FE`, `BE`): nền `#18181b` (`zinc-900`) hoặc `#f4f4f5` (`zinc-100`) viền `#d4d4d8` (`zinc-300`), chữ `#09090b`
- **Primary Accent & Actions (Orange):**
  - Primary CTA & active filter: `#ea580c` (`orange-600`) -> hover `#c2410c` (`orange-700`) với chữ `#ffffff`
  - Selection highlight: `bg-orange-100 text-orange-950`
  - Focus ring: `focus-visible:outline-orange-600`

## 3. Motion & Animation System (Emil Kowalski Philosophy)
- **Tokens:**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - Spring (Role Filter `layoutId`): `{ type: "spring", duration: 0.4, bounce: 0.15 }`
- **Rules:**
  - `<MotionConfig reducedMotion="user">` bọc toàn ứng dụng.
  - Chỉ animate `transform` và `opacity` (không dùng `transition: all`, không dùng `scale(0)`).
  - Modal vào từ `scale(0.96)` + `opacity: 0` (`duration: 0.2s`, `ease-out`).
  - Nút bấm có press feedback `active:scale-[0.97]` trong `160ms`.
  - Hover lift chỉ áp dụng qua `@media (hover: hover) and (pointer: fine)`.
