# DESIGN.md — Nara Living (`01-furniture-interior`)

> **Design Source of Truth:** 100% sinkron dengan FigCraft MCP (`docs/01-furniture-interior/furniture-interior.figcraft`) dan [style.css](./style.css).

## 1. Overview & Design Direction
- **Template:** `01-furniture-interior` — **Nara Living** (*Bespoke Furniture & Interior Catalog*)
- **Target Use Case:** Sistem informasi katalog furnitur & interior statis tanpa payment gateway — mencakup eksplorasi kategori ruang, pencarian & filter produk *real-time*, pemilih variasi material (*color swatches*), detail produk via `<dialog>` native, dan formulir permintaan konsultasi showroom.
- **Visual Direction:** Warm architectural editorial — memadukan tipografi kontras (*Bold Sans + Italic Serif*), permukaan *Warm Alabaster* & *Warm Stone* yang bernapas (*airy*), serta satu warna aksen dominan *Deep Forest Pine* (`#1F3A32`) pada momen aksi utama dan banner editorial.

### FigCraft Page & Frame Map
- **File:** `docs/01-furniture-interior/furniture-interior.figcraft`
- **Page `Components` (`pageId: 1`):**
  - `Nara Living - Components Board` — Frame ID `2` (`1440px` wide)
    - `01. Color Tokens` (ID `7`)
    - `02. Typography Scale` (ID `51`)
    - `03. Buttons & Actions` (ID `68`)
    - `04. Form Inputs & Controls` (ID `93`)
    - `05. Core UI Blocks` (ID `128`) — Navbar (`130`), Category Card (`140`), Product Card (`146`), Product Quick-View Dialog (`159`)
- **Page `Pages` (`pageId: 168`):**
  - `Nara Living - (Mobile 390x844)` — Frame ID `169` (`390px`)
  - `Nara Living - (Tablet 834x1194)` — Frame ID `254` (`834px`)
  - `Nara Living - (Desktop 1440x900)` — Frame ID `357` (`1440px`)

---

## 2. Color Tokens

Seluruh warna di bawah ini didefinisikan 1-to-1 sebagai CSS Custom Properties pada `:root` di [style.css](./style.css):

| CSS Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#FAF9F6` | Primary page background (*Warm Alabaster*) |
| `--surface-white` | `#FFFFFF` | Elevated cards, inputs, modal `<dialog>`, header surface |
| `--surface-card` | `#F1EFEA` | Studio product backdrop, inactive filter pills, footer surface (*Warm Stone*) |
| `--surface-forest` | `#1F3A32` | Primary CTA pill, active filter pill, editorial banner (*Deep Forest Pine*) |
| `--surface-forest-hover` | `#162B25` | Hover & pressed state for primary pine actions |
| `--surface-forest-soft` | `#2E4B41` | Secondary surface inside dark editorial banner |
| `--text-primary` | `#181A18` | Headings & primary body copy (*Charcoal Ink*, contrast ~16.5:1 on `#FAF9F6`) |
| `--text-muted` | `#5E625D` | Secondary copy & metadata (*Warm Slate*, contrast ~5.8:1 on `#FAF9F6`, WCAG AA) |
| `--text-on-dark` | `#F7F6F2` | Primary text on `#1F3A32` surfaces (contrast ~11.8:1) |
| `--text-on-dark-muted` | `#D5DDD9` | Supporting body text on `#1F3A32` surfaces |
| `--border-subtle` | `#E3E0D8` | Hairline borders, inputs, dividers (*Warm Hairline*) |
| `--accent-walnut` | `#9E6240` | Rating stars & warm walnut material accent |
| `--status-error` | `#B83B2E` | Form validation error border & helper text |

---

## 3. Typography
- **Sans-Serif (UI & Headlines):** `'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif` (Google Fonts)
- **Editorial Serif Italic (Hero Accent & Wordmark):** `'Instrument Serif', Georgia, serif` (Google Fonts)

| Role | Desktop | Tablet | Mobile | Weight / Style | Line Height | Letter Spacing |
| :--- | :---: | :---: | :---: | :--- | :---: | :---: |
| `H1` (Display Sans) | `50px` | `40px` | `26px` | `500` Medium | `1.08` | `-0.025em` |
| `H1` (Italic Serif Accent) | `55px` | `44px` | `30px` | `400` Italic | `1.08` | `-0.01em` |
| `H2` (Section Heading) | `36px` | `32px` | `26px` | `500` Medium | `1.15` | `-0.02em` |
| `H3` (Card / Modal Title) | `22px` | `20px` | `18px` | `500` Medium | `1.25` | `-0.01em` |
| `H4` (Product Title) | `16px` | `16px` | `15px` | `500` Medium | `1.35` | `0` |
| `Body` | `16px` | `16px` | `15px` | `400` Regular | `1.6` | `0` |
| `Small` | `14px` | `14px` | `13px` | `400` / `500` | `1.5` | `0` |
| `Caption / Label` | `12px` | `12px` | `12px` | `500` / `600` | `1.4` | `0.06em` |

---

## 4. Layout & Grid System
- **Max Container Width:** `1280px` (`width: min(100% - 2.5rem, 1280px)` on desktop, `100% - 2.5rem` on mobile/tablet).
- **Breakpoints (Mobile-First Reflow):**
  - **Mobile (`< 640px`, target `390px`):** Single-column hero & showroom form, 2-column compact category cards, 1-to-2 column catalog grid, mobile drawer navigation.
  - **Tablet (`640px – 1023px`, target `834px`):** 2-column categories & catalog grid, horizontal split editorial banner & showroom section.
  - **Desktop (`>= 1024px`, target `1440px`):** 4-column staggered categories (`Seating`, `Tables`, `Storage`, `Lighting`), 4-column studio product grid, spacious editorial padding (`72px` vertical rhythm).
- **Radii Scale:**
  - `--radius-sm`: `10px` (text/search inputs, textarea)
  - `--radius-md`: `16px` (category & product image surfaces)
  - `--radius-lg`: `24px` (hero showcase, editorial banner, quick-view modal)
  - `--radius-pill`: `999px` (primary CTA, outline buttons, filter pills, circular arrow icons)

---

## 5. Component Specifications
- **Sticky Header:** Height `68px` (mobile) / `80px` (desktop), solid `--bg-canvas` with hairline `--border-subtle` bottom border. Mobile collapses nav links into a labelled `Menu` button (`>= 44×44px`) opening an accessible slide-over drawer (`Escape` closes & returns focus).
- **Primary Pill Button:** `#1F3A32` fill, `#F7F6F2` text, `999px` radius, `32–34px` white circular arrow icon `↗` on the right. Hover shifts to `#162B25` with subtle `translateY(-1px)` and arrow nudge.
- **Category Card (Staggered):** Rounded `16px` editorial photo, bottom-right `36×36px` circular white `↗` badge; clicking filters the catalog to that category and scrolls smoothly to `#catalog`.
- **Product Card + Swatches:** `#F1EFEA` warm-stone studio photo frame (`aspect-ratio: 5 / 4`), optional `New` pill badge, title, price + dimensions, and interactive swatch dots (`>= 28px` hit target wrapper) that update the active finish label in real time. Clicking the card opens the native `<dialog>` Quick-View.
- **Product Quick-View (`<dialog>`):** Native HTML5 `<dialog>` with `closedby="any"` fallback click-outside handler, displaying full product photo, category, estimated price, dimensions, selected material, lead time (`2–4 weeks`), and **Request Quote for This Piece** CTA (prefills Showroom form & scrolls smoothly).
- **Showroom Inquiry Form:** Native HTML5 validation (`required`, `type="email"`, `minlength="2"`), visible focus rings (`2px solid #1F3A32`), error border (`#B83B2E`), and inline confirmation message without page reload.

---

## 6. Motion & Accessibility
- **GPU-Only Transitions:** Strictly `transform` and `opacity` (150–280ms cubic-bezier) for hover lifts, arrow nudges, `@starting-style` modal entry, and one-shot `IntersectionObserver` scroll-reveal.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables all transitions, animations, and reveal transforms immediately.
- **Accessibility:**
  - WCAG AA contrast (`>= 4.5:1`) across all text/surface pairs.
  - Visible `:focus-visible` outline (`2px solid #1F3A32`, `outline-offset: 3px`) on every interactive element.
  - Minimum `44 × 44px` touch targets on mobile navigation, filter pills, form controls, and dialog close button.
  - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), skip-to-content link, and `aria-live="polite"` catalog count & form status updates.
