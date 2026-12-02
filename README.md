# Maka Fod — portfolio v6 (Sarvam-style)

Five routes, built on Sarvam AI's measured design tokens rather than a guess.

## The design system

| Token | Value | Where |
| --- | --- | --- |
| Ground | `#FCFCFC` snow | `--bg` |
| Surfaces | `#FFFFFF`, `#F5F5F5`, `#F0F0F0` | `--surface`, `--surface-2`, `--surface-3` |
| Text | `#1F1F1F` charcoal, `#3D3D3D`, `#666666` | `--ink`, `--ink-2`, `--muted` |
| Borders | `#E6E6E6` hairline | `--line` |
| Accent | `#4250D5` indigo, `#556ADC` | `--indigo`, `--indigo-2` |
| Tertiary | `#6EA335` lime | `--lime` |
| Gradient | `#F1C5AA` saffron → `#C1CCF5` periwinkle → indigo | hero wash, tiles, CTA band |
| Footer | `#2A2C33` cool graphite | `--dark` |

Rules taken from the same system: 12px corners (20px on large panels), depth from hairline borders
and inset highlights rather than drop shadows, 14–15px body, large serif headlines with tight negative
tracking, mono labels with a dot marker, pill buttons and pill nav.

## Type

Instrument Serif (display), Schibsted Grotesk (body), IBM Plex Mono (labels, numerals). All self-hosted
via `@fontsource`. These stand in for Sarvam's proprietary Season Mix and Matter, which are not
publicly licensed.

## Run

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # typecheck + build into dist/
npm run build:single   # one self-contained HTML file (hash routing)
```

## Where to edit

| What | File |
| --- | --- |
| All copy, projects, colophon | `src/content.ts` |
| Tokens, type scale, every component | `src/styles.css` (`:root` first) |
| Nav and footer | `src/components/Layout.tsx` |
| Work card, index row, page head | `src/components/bits.tsx` |

## Deploy

Vercel: preset **Vite**, build `npm run build`, output `dist`, plus the SPA rewrite in `vercel.json`.

## Before publishing

Every project, metric and date is placeholder. `profile.email` is your account address. Social handles
are guesses. `colophon.updated` is the footer date.
