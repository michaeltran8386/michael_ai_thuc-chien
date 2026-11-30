# Design System — Minimal White, Orange & Blue

## 1. Visual Direction
- **Aesthetic:** Soft Minimal (nền trắng thoáng, bo góc 12–16px, viền mảnh `1px` `#e2e8f0`, bóng đổ cực nhẹ có offset & soft blur).
- **Typography:** `Be Vietnam Pro` (`next/font/google`) — tối ưu dấu tiếng Việt, nét hình học hiện đại, độ tương phản rõ ràng giữa `h1`/`h2` (`font-bold tracking-tight`) và body (`65–75ch`).

## 2. Color Palette (White + Orange + Blue)
- **Canvas & Surfaces (90% White / Neutral):**
  - Primary canvas: `#ffffff`
  - Subtle surface / hover: `#f8fafc` (`slate-50`)
  - Borders: `#e2e8f0` (`slate-200`)
  - Primary text: `#0f172a` (`slate-900`)
  - Secondary text: `#475569` (`slate-600`, contrast >= 4.5:1 on white)
- **Primary CTA — Orange:**
  - Primary button / Active filter: `#ea580c` (`orange-600`) -> hover `#c2410c` (`orange-700`) với chữ `#ffffff`
  - Selection highlight: `bg-orange-100 text-orange-950`
- **Secondary Accent — Blue:**
  - Structural headings / links / focus rings / role badges: `#1d4ed8` (`blue-700`), `#2563eb` (`blue-600`), tint nền `#eff6ff` (`blue-50`), viền `#bfdbfe` (`blue-200`)
  - Unified role badges (`PM`, `BA`, `FE`, `BE`): nền `blue-50`, viền `blue-200`, chữ `blue-700`

## 3. Browser Surfaces & Craft Rules
- Custom text selection (`selection:bg-orange-100 selection:text-orange-950`), `caret-orange-600`, `focus-visible:outline-blue-600`, `underline-offset-4`.
- Không dùng eyebrow/kicker phía trên heading, không dùng gradient text, không dùng nested cards.
