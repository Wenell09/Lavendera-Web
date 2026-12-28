# Lavendera Landing Page — Design System & Motion Spec

Extracted from `landing-page/styles.css` so the migrated website matches the Flutter app (`AppColors`, `AppTheme`) and existing landing page pixel-for-pixel.

---

## 1. Color Tokens

### Brand & Semantic Colors

| Token | Light Mode | Dark Mode | Usage |
| --- | --- | --- | --- |
| `--primary` | `#4A99AD` | `#5EB8CE` | Primary CTA, active nav, brand accent |
| `--primary-dark` | `#377D8F` | `#4A99AD` | Hover states |
| `--primary-deep` | `#185863` | `#8FD5E5` | High-contrast teal text |
| `--primary-soft` | `rgba(74, 153, 173, 0.11)` | `rgba(94, 184, 206, 0.13)` | Pills, soft badges |
| `--lavender` | `#7B4B94` | `#B78AD9` | Secondary brand accent, popular badge |
| `--lavender-deep` | `#5B3370` | `#D8B9F0` | High-contrast lavender text |
| `--lavender-soft` | `rgba(123, 75, 148, 0.11)` | `rgba(183, 138, 217, 0.14)` | Accent highlights |
| `--amber` / `--amber-bg` | `#D97706` / `rgba(245, 158, 11, 0.12)` | `#FBBF24` / `rgba(245, 158, 11, 0.15)` | Workflow step: Menunggu |
| `--blue` / `--blue-bg` | `#2563EB` / `rgba(59, 130, 246, 0.12)` | `#60A5FA` / `rgba(59, 130, 246, 0.15)` | Workflow step: Diproses |
| `--emerald` / `--emerald-bg` | `#059669` / `rgba(16, 185, 129, 0.12)` | `#34D399` / `rgba(16, 185, 129, 0.15)` | Workflow step: Selesai / LIVE |
| `--indigo` / `--indigo-bg` | `#4F46E5` / `rgba(99, 102, 241, 0.12)` | `#818CF8` / `rgba(99, 102, 241, 0.16)` | Workflow step: Diambil |
| `--red` / `--red-bg` | `#DC2626` / `rgba(239, 68, 68, 0.12)` | `#F87171` / `rgba(239, 68, 68, 0.15)` | Cancelled / error states |

### Neutral Surfaces & Borders

| Token | Light Mode | Dark Mode |
| --- | --- | --- |
| `--bg` | `#FAFAFB` | `#0A0E10` |
| `--surface` | `#FFFFFF` | `#11171A` |
| `--surface-alt` | `#F4F6F8` | `#0E1316` |
| `--surface-subtle` | `#EEF2F5` | `#182126` |
| `--text` | `#0F172A` | `#F1F5F9` |
| `--text-muted` | `#475569` | `#94A3B8` |
| `--text-faint` | `#94A3B8` | `#64748B` |
| `--border` | `#E2E8F0` | `#1E2930` |
| `--border-subtle` | `#EEF2F6` | `#172026` |
| `--nav-bg` | `rgba(250, 250, 251, 0.78)` | `rgba(10, 14, 16, 0.78)` |

---

## 2. Typography, Radii, Shadows & Breakpoints

- **Primary Font**: `Plus Jakarta Sans` (weights `400, 500, 600, 700, 800`)
- **Monospace Font**: `JetBrains Mono` (weights `500, 600`) — used for `.mono` currency values, step numbers (`01`–`04`), and counters.
- **Border Radii**: `--radius-sm: 10px`, `--radius-md: 16px`, `--radius-lg: 22px`, device frame `38px`, pills `999px`.
- **Responsive Breakpoints**:
  - `<= 960px` (Tablet): 2-column workflow tabs / highlights, single-column stacked pricing grid (`max-width: 500px`).
  - `<= 720px` (Mobile): hamburger menu (`#menuToggle`), single-column bento & workflow grids, compact hero/section padding (`64px`).

---

## 3. Motion & Interaction Tokens

- **Primary Easing**: `cubic-bezier(0.2, 0, 0, 1)` (fast, crisp deceleration, no overshoot).
- **Button Press**: `transform: scale(0.96)` over `150ms`.
- **Hero Staged Entrance**: `opacity: 0 -> 1`, `translateY(12px -> 0)`, `blur(4px -> 0)` over `420ms` (`80ms` stagger per child).
- **Scroll Reveal**: `opacity: 0 -> 1`, `translateY(14px -> 0)`, `blur(3px -> 0)` over `400ms` with `70ms` grid stagger (`IntersectionObserver`, `threshold: 0.12`).
- **Content Swaps** (Workflow tabs, Billing toggle, Outlet switcher): `opacity: 0 -> 1`, `translateY(5px -> 0)` over `240ms`.
- **Phone Mockup 3D Tilt**: Desktop fine-pointer only, max `±4deg` (`rotateX` / `rotateY`), `perspective: 1100px`.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables all animations & forces `.reveal` elements visible immediately.
