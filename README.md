# test_project00 — Webstacked Portfolio (Remix)

A reverse-engineered implementation of the
[`webstacked.framer.website`](https://webstacked.framer.website/) portfolio
template, rebuilt with **Remix + TypeScript + Vite**, inline styles only, and a
file-based Markdown CMS for projects.

---

## 1. Tech stack

| Layer       | Choice                                                    |
| ----------- | --------------------------------------------------------- |
| Framework   | [Remix](https://remix.run/) `^2.13` (Vite plugin)         |
| Language    | TypeScript `^5.6` (`strict`)                              |
| Bundler     | Vite `^5.4` + `vite-tsconfig-paths`                       |
| UI          | React `^18.3`                                             |
| Animation   | `framer-motion` + hand-rolled CSS keyframes               |
| Content     | Markdown (`gray-matter` + `marked`) under `content/`      |
| Styling     | **Inline styles only** (`style={{ }}`) — no Tailwind      |
| Server      | `@remix-run/serve` for production                         |

> This project is intentionally **not** a Next.js app. No `"use client"`
> directives, no `app/api/*`; routing and data loading follow the Remix
> conventions (`loader`, `action`, `useLoaderData`).

---

## 2. Requirements

- **Node.js** `>= 20.0.0` (see `engines` in `package.json`)
- npm (or a compatible package manager)

---

## 3. Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173 by default)
npm run dev

# 3. Type-check
npm run typecheck

# 4. Production build
npm run build

# 5. Run the production server
npm start
```

---

## 4. Project structure

```
test_project00/
├─ app/
│  ├─ entry.client.tsx       # Remix browser entry
│  ├─ entry.server.tsx       # Remix SSR entry
│  ├─ root.tsx               # HTML shell, global keyframes, <Links>, fonts
│  ├─ routes/
│  │  ├─ _index.tsx          # Landing page (hero + sections)
│  │  ├─ projects._index.tsx # Project listing
│  │  └─ projects.$slug.tsx  # Markdown-driven project detail
│  └─ packages/              # One folder per UI feature (see §5)
│     ├─ shared/             # Button, Section, theme tokens, useReveal
│     ├─ header/
│     ├─ hero/
│     ├─ projects/           # Grid + cms.server.ts (Markdown loader)
│     ├─ skills/
│     ├─ process/
│     ├─ testimonials/
│     ├─ faq/
│     └─ contact/
├─ content/
│  ├─ README.md              # CMS authoring guide (繁中)
│  └─ projects/*.md          # One file per project (slug = filename)
├─ public/
│  ├─ favicon.svg
│  └─ images/                # All referenced with absolute paths (/images/…)
├─ design.md                 # Full design system spec (tokens, motion, rules)
├─ package.json
├─ tsconfig.json
└─ vite.config.ts
```

---

## 5. Conventions (must follow)

These rules are enforced across every component and match the design system
captured in [`design.md`](./design.md):

1. **No Tailwind.** Style everything with `style={{ }}` or a local `<style>`
   block, pulling tokens from `app/packages/shared/theme.ts`.
2. **No Next.js-only APIs.** No `"use client"`, no `app/api/*` — use Remix
   `loader` / `action` for data.
3. **One package per feature.** New section → new folder
   `app/packages/<feature>/` with its own `.tsx`.
4. **Absolute asset paths.** All images live in `public/images/` and are
   referenced as `/images/xxx.jpg`.
5. **Host reserves the top 48 px.** Pages must not set
   `height: 100vh`; `root.tsx` already applies
   `padding-top: 48px` and `min-height: calc(100vh - 48px)`.
6. **English in code, Traditional Chinese in docs.** File, component, and
   variable names stay English; copy may match the original site.
7. **Defensive coding.** Even though Coverity is C/C++ focused and does not
   apply directly to TypeScript, the same discipline is followed —
   `IntersectionObserver` guards, cleanup in `useEffect`, explicit null
   checks, no uncontrolled side-effects during render.

Full design tokens (colours, typography, spacing, radii, shadows, motion) are
documented in [`design.md`](./design.md).

---

## 6. Content / CMS

Project detail pages at `/projects/:slug` are rendered from Markdown files
under `content/projects/`. Adding a new case study is a one-file operation —
no code changes required.

- Authoring guide: [`content/README.md`](./content/README.md)
- Loader: `app/packages/projects/cms.server.ts`
- Route: `app/routes/projects.$slug.tsx`

Each `.md` file contains frontmatter (title, slug, date, client, meta,
cover/thumb paths, gallery, …) followed by the body. The dev server
hot-reloads on save.

---

## 7. Scripts

| Command            | What it does                                           |
| ------------------ | ------------------------------------------------------ |
| `npm run dev`      | Starts Remix + Vite in development mode (HMR)          |
| `npm run build`    | Builds client + server bundles into `build/`          |
| `npm start`        | Serves the production build via `@remix-run/serve`    |
| `npm run typecheck`| Runs `tsc --noEmit` against the whole project          |

---

## 8. Deployment notes

`npm run build` produces:

```
build/
├─ client/   # Static assets (shipped to CDN / served from /)
└─ server/   # Node handler consumed by @remix-run/serve
```

Any Node 20+ host that can run `node ./build/server/index.js` (Render, Fly,
Railway, a plain VM, etc.) works. No database or external service is
required; `content/` is bundled at build time.

---

## 9. Reference

- Design system spec — [`design.md`](./design.md)
- CMS authoring guide — [`content/README.md`](./content/README.md)
- Original template — <https://webstacked.framer.website/>
