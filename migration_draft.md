# Lavendera Landing Page — Modern Web Migration Draft

> **Purpose:** Blueprint & agent-ready context for migrating the static Lavendera landing page (`landing-page/`) to a modern web tech stack without rebuilding design, copy, or interactive logic from scratch.

---

## 1. Current State Inventory

Source directory: `landing-page/`

| File | Role | Notes |
| --- | --- | --- |
| `index.html` | Semantic markup & copy (820 lines) | 8 sections (`#hero`, `#fitur`, `#alur`, `#keunggulan`, `#harga`, `#faq`, `#cta`, `footer`) + floating glass navbar |
| `styles.css` | Design tokens, layout, responsive rules, & motion | Light/dark CSS variables (`[data-theme="dark"]`), breakpoints `960px` & `720px`, `prefers-reduced-motion` |
| `script.js` | Client interactivity & animations | Theme toggle, real-time greeting, outlet switcher, workflow tabs, billing toggle, FAQ accordion, demo form, scroll-spy, `IntersectionObserver` reveals, 3D phone tilt |
| `assets/lavendera.jpeg` | Brand logo & favicon | Used in navbar brand, footer, and `<link rel="icon">` |

Related reference docs in this folder:
- `DESIGN_SYSTEM.md` — Exact color tokens, typography, shadows, radii, breakpoints, and motion specs.
- `CONTENT_AND_SECTIONS.md` — Section-by-section component breakdown, Indonesian copy, pricing tiers, and interactive data structures.

---

## 2. Recommended Target Stack

| Concern | Recommended Choice | Why |
| --- | --- | --- |
| Framework | **Next.js (App Router) + TypeScript** | SSG/SSR for SEO, fast initial load, clean component model |
| Styling | **Tailwind CSS v4** (mapped to CSS variables in `DESIGN_SYSTEM.md`) | Preserves exact Light/Dark palette (`#4A99AD`, `#7B4B94`) with utility speed |
| Theme | **`next-themes`** (`attribute="data-theme"`) | Zero-flicker SSR dark mode matching `[data-theme="dark"]` & `lavendera_theme` |
| Animation | **Motion (`motion/react`)** or CSS transitions | Replaces manual `IntersectionObserver` & `swapIn` keyframes with `whileInView`, `AnimatePresence`, and `MotionConfig reducedMotion="user"` |
| Icons | **`lucide-react`** | Matches all inline SVGs currently in `index.html` (sun, moon, arrows, checkmarks, shield, calendar) |
| Fonts | **`next/font/google`** (`Plus_Jakarta_Sans`, `JetBrains_Mono`) | Self-hosted, zero layout shift |

---

## 3. Component Mapping (`index.html` -> Modern Components)

```text
app/
├── layout.tsx                  # Fonts, metadata/SEO, ThemeProvider (data-theme)
├── page.tsx                    # Composes all landing sections
└── globals.css                 # CSS variables from DESIGN_SYSTEM.md + reduced-motion reset
components/
├── layout/
│   ├── Navbar.tsx              # Floating glass header, scroll shadow, scroll-spy, mobile drawer, ThemeToggle
│   └── Footer.tsx              # Brand info, navigation links, dynamic copyright year
├── sections/
│   ├── HeroSection.tsx         # Staged entrance, eyebrow pulse, CTA buttons, PhoneMockup
│   ├── PhoneMockup.tsx         # Client component: real-time greeting, outletSwitcher, animated KPI cards, 3D pointer tilt
│   ├── FeaturesBento.tsx       # 6-card Bento grid (#fitur)
│   ├── WorkflowSection.tsx     # Client component: 4-step interactive tabs + animated ticket preview (#alur)
│   ├── AdvantagesSection.tsx   # Why Lavendera cards (#keunggulan)
│   ├── PricingSection.tsx      # Client component: Bulanan/Tahunan toggle + 3 pricing cards (#harga)
│   ├── FaqSection.tsx          # Client component: Accessible accordion (#faq)
│   └── CtaSection.tsx          # Client component: Demo request form + validation feedback (#cta)
└── ui/
    ├── Reveal.tsx              # Reusable scroll-reveal wrapper (viewport once, staggered delay)
    └── Button.tsx              # Variants: primary, outline, ghost, cta-white + active scale(0.96)
```

---

## 4. Interactive Logic & State Contracts to Preserve

An agent migrating this page **must** preserve these exact behaviors from `script.js`:

1. **Theme Persistence & Smooth Switch**
   - Storage key: `lavendera_theme` (`"light"` | `"dark"`).
   - Fallback to `prefers-color-scheme: dark` when no saved preference exists.
   - Suppress transitions for 1 frame during toggle (`.theme-switching`) so colors don't smear.
2. **Real-Time Greeting (`PhoneMockup`)**
   - `04:00–10:59`: `"Selamat Pagi"`
   - `11:00–14:59`: `"Selamat Siang"`
   - `15:00–17:59`: `"Selamat Sore"`
   - Otherwise: `"Selamat Malam"`
   - *(Compute on client mount / `useEffect` to avoid Next.js hydration mismatch.)*
3. **Outlet Switcher (`PhoneMockup`)**
   - Options: `all` ("Semua Outlet"), `pusat` ("Outlet Pusat"), `barat` ("Outlet Barat").
   - Updates `sales`, `cash`, `orders`, `active`, and 5 status counters (`wait`, `proc`, `done`, `pick`, `cancel`) with a subtle `swapIn` animation.
4. **Order Workflow Tabs (`WorkflowSection`)**
   - 4 steps (`0`–`3`): `MENUNGGU KONFIRMASI` (`amber`), `DIPROSES` (`blue`), `SELESAI` (`emerald`), `DIAMBIL` (`indigo`).
   - Updates both the description panel (`tag`, `title`, `desc`, `points[]`) and the live ticket pill (`Menunggu`, `Diproses`, `Selesai`, `Diambil`) with animated transition.
5. **Billing Cycle Toggle (`PricingSection`)**
   - `monthly` ("Bulanan") vs `yearly` ("Tahunan").
   - Updates **Business** (`Rp 99.000/bln` <-> `Rp 990.000/thn`) and **Multi-Cabang** (`Rp 249.000/bln` <-> `Rp 2.490.000/thn`); **Starter** stays `Rp 0`.
6. **FAQ Accordion (`FaqSection`)**
   - Single-open accordion (opening one closes others) with `aria-expanded` and smooth height transition.
7. **Demo Form (`CtaSection`)**
   - Fields: `#businessName` + `#whatsappNumber`.
   - On submit: validates non-empty, displays confirmation message in `#formFeedback` (ready to be wired to a real API endpoint or WhatsApp redirect).

---

## 5. Step-by-Step Migration Checklist

1. **Scaffold target app** (e.g. `npx create-next-app@latest`) with TypeScript & Tailwind CSS; copy `assets/lavendera.jpeg` to `public/images/lavendera.jpeg`.
2. **Port tokens** from `DESIGN_SYSTEM.md` into `globals.css` and Tailwind `@theme` / config.
3. **Set up fonts & theme** (`Plus Jakarta Sans` + `JetBrains Mono`, `ThemeProvider` with `attribute="data-theme"`).
4. **Build layout shell** (`Navbar.tsx` with scroll shadow, scroll-spy, mobile menu, and `Footer.tsx`).
5. **Migrate sections** in order using `CONTENT_AND_SECTIONS.md` for exact copy and data arrays.
6. **Add motion & accessibility**: wrap in `MotionConfig reducedMotion="user"`, verify `scale(0.96)` button press, `prefers-reduced-motion`, and keyboard navigation (`Tab`, `Enter`, `aria-expanded`, `aria-selected`).
7. **Verify**: check mobile (`<720px`), tablet (`720px–960px`), desktop (`>960px`), light/dark mode, and run `npm run build` / `npm run lint`.

---

## 6. Standalone Repo & Production Readiness

When moving `landing-page/` into its own repository, also configure:
- **Assets**: Copy `landing-page/assets/lavendera.jpeg` into `public/images/lavendera.jpeg` and generate a `1200x630` OpenGraph image (`og:image`).
- **SEO Metadata**: Set `metadataBase` (production domain), OpenGraph, Twitter card, and favicon in `app/layout.tsx`.
- **CTA / Demo Form Integration**: Decide the real submit destination for `#demoForm` — e.g. redirect to WhatsApp (`https://wa.me/<admin_number>?text=...`), POST to a backend lead endpoint, or link directly to the Lavendera web app registration URL.
