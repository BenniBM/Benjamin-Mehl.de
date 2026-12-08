# benjamin-mehl.de

Personal portfolio site. Astro 5, static, no client framework, self-hosted fonts, no third-party requests. Hosted on Netlify.

## Commands

| Command           | What it does                                                                         |
| ----------------- | ------------------------------------------------------------------------------------ |
| `npm run dev`     | Dev server at `localhost:4321`; `[TODO]` placeholders are highlighted yellow         |
| `npm run build`   | Production build to `dist/`; hides `[TODO]` in project content, warns about any left |
| `npm run preview` | Serve the build locally                                                              |
| `npm run todos`   | List every open `[TODO …]` with file and line                                        |
| `npm run check`   | Type check and formatting check                                                      |

## Where things live

- **Projects:** `src/content/projects/<de|en>/<slug>.md`. Frontmatter: `title`, `subtitle`, `year`, `role`, `team`, `stack`, `links`, `cover`, `coverAlt`, `coverFrame`, `focus`, `summary` (`problem`, `role`, `result`), `visual`, `monogram`, `order`, `featured`. `featured: true` gets a large card on the home page; `featured: false` sits behind "Alle Projekte anzeigen". Every featured project, and every other one with body text, gets its own page (`/projekte/<slug>`, `/en/projects/<slug>`). Add a project in both languages with the same file name.
- **Company icons in "Erfahrung":** `public/logos/`, referenced in `src/i18n/ui.ts`. Entries without a logo show their first letter.
- **Home page texts (DE/EN):** `src/i18n/ui.ts`
- **Images:** `src/assets/` (optimised to AVIF/WebP at build time)
- **CV PDFs:** `public/cv/`
- **Legal pages:** `src/components/legal/`
- **Old URLs → new:** `public/_redirects`
- **Open Graph images:** generated at build time by `src/pages/og/[...path].png.ts`
