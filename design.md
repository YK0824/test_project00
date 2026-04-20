# Webstacked — Design System

A reverse-engineered design system of the portfolio template
`https://webstacked.framer.website/`, re-implemented in Remix with inline
styles and self-contained packages under `app/packages/`.

All tokens below map 1:1 to the constants exported from
`app/packages/shared/theme.ts` so every component stays consistent.

---

## 1. Brand personality

| Axis            | Direction                                                                 |
| --------------- | ------------------------------------------------------------------------- |
| Voice           | Confident, candid, studio-grade. Short sentences. First-person.           |
| Temperature     | Warm off-white canvas + near-black ink + acidic lime accent.              |
| Shape language  | Soft rounded rectangles (18–40 px) and pill pills (999 px).               |
| Motion          | Easing `cubic-bezier(0.22, 1, 0.36, 1)`; emphasised `(0.16, 1, 0.3, 1)`.  |
| Personality tag | "Pixel-perfect, playful, developer-grade."                                |

---

## 2. Color tokens

Extracted from Framer's runtime CSS variables on the original page.

| Token        | Value     | Usage                                                        |
| ------------ | --------- | ------------------------------------------------------------ |
| `colors.bg`       | `#f8f8f8` | Page canvas, alternating sections                            |
| `colors.surface`  | `#ffffff` | Cards, elevated surfaces, skills section background          |
| `colors.ink`      | `#111111` | Primary text, filled buttons, dark callouts                  |
| `colors.inkSoft`  | `#2f2f2f` | Secondary headings, body copy emphasis                       |
| `colors.muted`    | `#6b6b6b` | Captions, meta labels, disabled states                       |
| `colors.line`     | `#e6e6e6` | 1 px dividers, card outlines, chip borders                   |
| `colors.accent`   | `#8cff2e` | Lime highlight; status dots, gradient end, hover fills       |
| `colors.accentDeep` | `#73e01d` | Pressed / deep variant of accent                            |

**Rules**

- Only one accent colour (`#8cff2e`). Never introduce a secondary hue.
- Text on dark callouts uses `#f6f6f6`, not pure white, to avoid harsh contrast.
- Gradients are always ink→accent diagonal (`linear-gradient(120deg, #111, #2f2f2f, #8cff2e)`).

---

## 3. Typography

| Role     | Family                        | Weights     | Tracking | Leading |
| -------- | ----------------------------- | ----------- | -------- | ------- |
| Display  | Manrope                       | 700 / 800   | -0.03em  | 0.96–1.1 |
| Body     | Inter                         | 400 / 500 / 600 | normal | 1.5–1.6 |
| Mono/tag | Inter + tabular `fontFamily: mono` | 500 | 0.08em  | 1.3     |

### Type scale

| Name          | Size (fluid)               | Weight | Usage                          |
| ------------- | -------------------------- | ------ | ------------------------------ |
| Hero          | `clamp(48px, 8.2vw, 128px)` | 800    | "turning your ideas..."        |
| Section       | `clamp(32px, 5vw, 64px)`   | 700    | `{02} — Tools & Skills`        |
| Display lg    | 40–48 px                   | 800    | Stat numerals                  |
| Display md    | 28 px                      | 700    | Accordion titles               |
| Title         | 22 px                      | 700    | Card headings                  |
| Body          | 16 px                      | 400    | Paragraph                      |
| Small         | 14 px                      | 500    | Captions, UI copy              |
| Micro         | 12–13 px                   | 500    | Labels, meta tags              |

**Rules**

- Headlines animate word-by-word with a 0.08 s stagger.
- One word per hero line gets the ink→accent gradient (`pixel-perfect`).
- Section labels are wrapped in a 1 px pill with a pulsing accent dot.

---

## 4. Spacing

Re-use these values rather than arbitrary numbers:

```
xs  =  8 px
sm  = 12 px
md  = 20 px
lg  = 32 px
xl  = 56 px
xxl = 96 px
section = 120 px (top + bottom of every Section)
```

Content width is capped to `1200 px` and padded `24 px` on each side.

---

## 5. Radii & elevation

| Token      | Value   | Where                                             |
| ---------- | ------- | ------------------------------------------------- |
| `radii.xs`   | 8 px   | Icon chips                                        |
| `radii.sm`   | 12 px  | FAQ items                                         |
| `radii.md`   | 18 px  | Inputs, compact cards                             |
| `radii.lg`   | 28 px  | Project cards, skills cards, social tiles        |
| `radii.xl`   | 40 px  | Large callout blocks ("Let’s create something…") |
| `radii.pill` | 999 px | Buttons, tags, status dots                        |

Shadows:

```
soft : 0 6px 24px rgba(17,17,17,0.06)
card : 0 18px 50px -20px rgba(17,17,17,0.22)
hover: 0 30px 70px -30px rgba(17,17,17,0.35)
ring : inset 0 0 0 1px rgba(17,17,17,0.08)
```

---

## 6. Components

All components live in `app/packages/[name]/` and export a named React
function. They only use inline styles and shared tokens from `shared/theme.ts`.

### 6.1 `shared/Button`

- Variants: `primary` (ink → accent on hover), `ghost` (outlined ink), `outline` (white w/ neutral border).
- Sizes: `sm` (10×16), `md` (14×22), `lg` (18×28).
- Hover lifts `translateY(-2px)` and the optional `ArrowRight` icon slides 4 px right.
- Always a pill (`radii.pill`).

### 6.2 `shared/Section`

Standard layout wrapper:

```
<label pill>  title (left)       aside (right)
---------------------------------------------
               children
```

Every section automatically handles `120 px` top/bottom padding and the max-width container.

### 6.3 `header/Header`

- Sticky below the host's 48 px bar (`top: 48px`).
- Scroll-aware: turns translucent white with backdrop-blur and a 1 px border at `scrollY > 12`.
- Logo monogram (28 × 28, ink, accent "W").
- Primary CTA "Contact me" in `sm` size.

### 6.4 `hero/Hero`

- Decorative dotted background with radial mask.
- Available-for-freelance pill with three stacked avatars (negative margin overlap).
- Word-by-word animated headline (`ws-fade-up` keyframes).
- Right column: green 3-D blob SVG that floats (`ws-blob-float`) + rotates (`ws-blob-rotate`) and parallaxes with the cursor position.
- Bottom card summarises "Hi! I'm · a · from".
- 4-stat horizontal strip separated by 1 px rules.

### 6.5 `projects/Projects`

- 4-col grid (`repeat(4, 1fr)`), first and last card span 2 (landscape), middle two span 1 (portrait).
- Card anatomy: image → `{ title } date` chip + circular arrow badge → meta footer.
- On hover the image zooms to 1.06, the card lifts 6 px, the arrow badge rotates -45 deg and fills with accent.
- Entrance: each card fades up with a 60 ms stagger via `IntersectionObserver`.

### 6.6 `skills/Skills`

- 3-col grid of tool cards; each has a coloured icon tile, a name + tagline, and a progress bar.
- Progress bar animates from 0 → score (`width` transition) with a 120 ms per-card stagger.
- Score numeral counts up over 1.4 s using a cubic ease-out.
- Two marquee rows underneath scroll in opposite directions (32 s linear, infinite).

### 6.7 `process/Process`

- Accordion of 4 steps (Discovery, Design, Build, Launch).
- Header: numbered chip, title, `/duration/` mono label, +/× icon that rotates 45 deg on open.
- Body uses `grid-template-rows` animation (`0fr` → `1fr`, 0.45 s).
- Followed by a dark hero strip with three jumbo stats; middle number uses white → accent vertical gradient text fill.

### 6.8 `testimonials/Testimonials`

- Single horizontal marquee (45 s linear), duplicated content for seamless loop.
- Each card: rating display (large numeral + "/ 5" + 5 stars) → quote → avatar + name.
- Edges fade with a CSS mask for elegance.

### 6.9 `faq/Faq`

- Five-row accordion, one open by default (`open=0`).
- Row header: `01/` mono counter, question, + icon.
- Answer paragraph animates via grid row expansion with left padding `78 px` to align with title.

### 6.10 `contact/Contact`

- 4-column grid of social tiles; on hover tile fills ink, text goes white, lifts 4 px.
- Closing CTA: dark round-corner block with dotted noise + glowing accent halo at the bottom; two-line eyeline headline "Let’s create something / extraordinary . together.".
- Footer: slim bar with copyright + availability dot.

---

## 7. Motion system

| Trigger                | Effect                                                                 | Duration |
| ---------------------- | ---------------------------------------------------------------------- | -------- |
| On load (hero)         | Word-by-word fade-up, 0.08 s stagger                                   | 0.9 s    |
| Viewport enter         | `.ws-reveal` → `.is-in` (opacity 0 → 1, translateY 32 → 0)             | 0.9 s    |
| Cursor move (hero)     | 18 px parallax on the blob, 0.4 s easing                               | 0.4 s    |
| Hover button           | `translateY(-2 px)` + icon `translateX(4 px)`                           | 0.35 s   |
| Hover card             | Lift + scale image to 1.06 + rotate arrow badge 45 deg                 | 0.5 s    |
| Accordion              | `grid-template-rows: 0fr → 1fr`                                        | 0.45 s   |
| Progress bar           | Width 0 → N %, ease `(0.16, 1, 0.3, 1)`                                | 1.4 s    |
| Marquee                | `translateX(0 → -50%)` linear                                          | 32–45 s  |
| Idle blob              | Float + rotate (`ws-blob-float`, `ws-blob-rotate`)                     | 6 s / 22 s |
| Accent dot             | Opacity pulse (`ws-pulse`)                                             | 1.6 s    |

All keyframes and the `.ws-reveal` base rule are declared once in `app/root.tsx`.

---

## 8. Assets

Everything the UI references lives under `public/images/` and is addressed
with absolute paths:

```
/images/project-1.jpg … project-4.jpg   ← featured projects
/images/avatar-*.jpg                    ← hero pill & testimonials
/images/hero-blob.svg                   ← custom 3-D style gradient blob
/favicon.svg                            ← brand mark
```

External dependency: Google Fonts (Manrope + Inter) loaded from
`fonts.googleapis.com` via `root.tsx` `<link>` tags.

---

## 9. Layout rules (host app integration)

- The host page reserves the top `48 px` for a global header (`HEADER_HEIGHT`).
- Every route must have `padding-top: 48px` and `min-height: calc(100vh - 48px)`; `root.tsx` already enforces this, so package components do **not** set their own full-viewport heights.
- Maximum content width is `1200 px`; every horizontal layout uses the `Section` wrapper to inherit that cap.

---

## 10. Conventions & compliance

- **No Tailwind.** All styling is inline via `style={{ }}` or `<style>` tags using tokens.
- **No Next.js-only APIs.** No `"use client"`, no `app/api/*`; routing is standard Remix.
- **Package per feature.** A new section → a new folder under `app/packages/[name]/` with its own `.tsx`.
- **Absolute asset paths.** All `src="/images/…"`, never relative.
- **English in code.** Variable / component / file names stay English; copy matches the original site.
- Coverity-friendly C/C++ style conventions (from openbmc) are not applicable to this TypeScript-only project, but the same defensive mindset (null checks, explicit lifecycles, no implicit globals) is followed — e.g. `IntersectionObserver` guards, effect cleanups, no uncontrolled side-effects on render.
