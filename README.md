# Suraj Laxman Shanbhag — portfolio

A seven-route personal site for a security engineer: home, project index, a full case study, research,
experience, about and contact. React 18 + Vite + TypeScript, no CSS framework, no runtime dependencies
beyond React Router.

Live content is real: one documented project (Microsoft Sentinel detection lab), two NSS roles, a
2026 B.Tech from Presidency University, Bangalore.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build it

```bash
npm run build      # typecheck + build into dist/
npm run preview    # serve the built site locally
```

`npm run build` runs `tsc --noEmit` first, so a typing mistake fails the build rather than shipping.

## Deploy

**Vercel** — import the repo, framework preset **Vite**, build `npm run build`, output `dist`.
`vercel.json` already contains the SPA rewrite, so `/work/sentinel-detection-lab` and `/experience`
resolve on a hard refresh instead of 404-ing.

For any other static host, add an equivalent rewrite of `/*` to `/index.html`.

---

## Routes

| Route | File | What it is |
| --- | --- | --- |
| `/` | `src/pages/Home.tsx` | Hero, stats, featured project, leadership strip, skills, "now", CTA |
| `/work` | `src/pages/Work.tsx` | Project index — featured block when there is one project, cards when there are more |
| `/work/:slug` | `src/pages/Project.tsx` | Case study: overview, what I built, detections, event IDs, skills, outcomes, limits, keywords |
| `/research` | `src/pages/Research.tsx` | Papers — currently an honest empty state |
| `/experience` | `src/pages/Experience.tsx` | NSS role cards, plus a professional-experience section |
| `/about` | `src/pages/About.tsx` | Personal introduction, facts, what I work on, tools, skills, repositories |
| `/contact` | `src/pages/Contact.tsx` | Email card with copy button, mailto form, links, status |
| `*` | `src/pages/NotFound.tsx` | 404 |

The **Work** nav item is a parent with three children — Projects, Research Papers, Experience — handled
in `src/components/Layout.tsx` with hover, click, Escape and outside-click support.

---

## Where to edit content

**Everything readable lives in `src/content.ts`.** Nothing else needs touching for a copy change.

| Export | Drives |
| --- | --- |
| `profile` | Name, role, email, location, status, intro, socials, "currently" list |
| `projects` | Project cards, case studies, featured block, home stats |
| `papers` | Research page — add an object and the empty state disappears |
| `experience` | NSS role cards |
| `professionalExperience` | The professional section below NSS — empty until there are roles |
| `experienceStats` | The 80+ / 40+ / 40 / 15+ figures |
| `about` | About page: intro, paragraphs, work areas, tools, facts, skills split |
| `colophon` | Footer date and note |

### Adding a project

Copy an existing object in `projects` and change the fields. `slug` becomes the URL, `figures` drives
the number row, and every section of the case study is optional except `overview`, `steps` and
`learned`.

### Adding an experience entry

Add to `professionalExperience` using the same shape as the NSS entries — `role`, `org`, `period`,
`location`, `summary`, `points`, `stack`. The page renders it with the same card automatically.

---

## Design system

Tokens are the first block of `src/styles.css`.

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#FCFCFC` | page ground |
| `--surface` | `#FFFFFF` | cards and panels |
| `--surface-2` | `#F5F5F5` | subtle fills, pills |
| `--ink` | `#1F1F1F` | headings and body |
| `--ink-2` | `#3D3D3D` | secondary text |
| `--muted` | `#666666` | labels, captions |
| `--line` | `#E6E6E6` | every hairline |
| `--indigo` | `#4250D5` | accent, links, primary buttons |
| `--peach` / `--peri` | `#F1C5AA` / `#C1CCF5` | the gradient wash and card headers |
| `--dark` | `#2A2C33` | footer |

Depth comes from hairline borders and inset highlights, not drop shadows. Corners are 12–24px.

**Type** — Instrument Serif for display, Schibsted Grotesk for body, IBM Plex Mono for labels and
numerals. All three self-hosted through `@fontsource`, so there are no third-party font requests.

---

## Accessibility and behaviour

- Semantic headings on every page: one `h1`, `h2` per section.
- All content is text, so it survives copy-paste and reads correctly in an ATS.
- `prefers-reduced-motion` disables the scroll reveals.
- The nav submenu responds to keyboard (`Escape` closes) and touch (click toggles).
- Every interactive element has a visible focus ring.

## Known gaps

- No `og:image`, so link previews on LinkedIn and WhatsApp show text only.
- No skip-to-content link.
- Research page has no entries yet.
- No `resume.pdf` in the repo, and no link to one.

## Project structure

```
src/
├── content.ts            all copy and data
├── styles.css            tokens, layout, every component
├── App.tsx               routes
├── main.tsx              fonts + mount
├── components/
│   ├── Layout.tsx        nav, submenu, footer, reveal observer
│   └── bits.tsx          featured project, cards, page head
├── lib/seo.ts            per-route title and description
└── pages/                one file per route
```

---

© 2026 Suraj Laxman Shanbhag. Content and design are personal work.
