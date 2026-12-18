# Vishal Saraswat — Founder & Technology Builder

Personal portfolio website for **Vishal Saraswat**, founder and technology builder.
Editorial, minimal, single-page static site — kept separate from the OpenSlash company site.

**Live product site:** https://openslash.vercel.app/

---

## Sections

| # | Section | Id |
|---|---------|----|
| — | Hero — headline, introduction, portrait, quick index strip | `#top` |
| 01 | About Me — positioning statement, focus tags, narrative, pull quote | `#about` |
| 02 | What I'm Building — featured **OpenSlash** dark showcase (logo, 3 elements, ring render, status note) | `#openslash` |
| 03 | Areas of Interest — 5 editorial rows | `#interests` |
| 04 | My Approach — three principles (dark) | `#approach` |
| 05 | Current Focus — focus statement + 6-point list | `#focus` |
| 06 | Beyond Technology — perspective and perspective quote | `#beyond` |
| 07 | Let's Connect — headline, contact rows (Email, LinkedIn, GitHub), sign-off | `#contact` |
| — | Footer — copyright, links, back to top | — |

## Structure

```
index.html              Single-page site
css/base.css            Design tokens, type, header, footer, buttons, reveal motion
css/site.css            Section layouts + responsive rules
js/main.js              Header state, mobile menu, scroll spy, reveals
fonts/                  Instrument Serif (display) + Inter variable — self-hosted
assets/img/             portrait.webp / .png, openslash-ring-black.webp, openslash-logo-light.png, og.jpg, favicon.svg
scripts/                Local dev server + asset preparation
src/                    (reserved)
vercel.json             Vercel headers / clean URLs
```

## Design

- **Palette:** warm paper `#F4F3EF`, ink `#101010`, muted `#78756E`, restrained lavender `#5745DD` / `#A99CFF`, dark `#0C0C0F`.
- **Type:** *Instrument Serif* for display statements + *Inter Variable* for body and UI.
- **Layout:** 1220px max content width, hairline section rules, generous vertical rhythm, large editorial hero.
- **Motion:** IntersectionObserver reveals, header blur on scroll, hover states; honours `prefers-reduced-motion`.
- **Accessibility:** skip link, semantic landmarks, alt text, visible focus states, reduced-motion support.

## Contact details used

- Email — Vishalsaraswatindia@gmail.com
- LinkedIn — https://www.linkedin.com/in/vishal-saraswat-4a4830383
- GitHub — https://github.com/Vishalsaraswat047
- X — not provided yet; add a row in the `#contact` list when the handle is available.

## Local development

```bash
npm install            # only needed for the asset scripts (sharp)
npm run dev            # http://localhost:4180
```

Re-run `node scripts/prepare-assets.mjs` to regenerate the portrait crops and OG image (it reads the source
portrait from `C:/Users/Visha/Downloads/`). `assets/img/openslash-ring-black.webp` is a transparent high-resolution
render of the OpenSlash ring (graphite-black finish) taken directly from the OpenSlash 3D scene.

## Deploy to Vercel

The repository root is the website — no build step.

1. Vercel → **Add New → Project** → import the repository.
2. Framework preset **Other**, build command empty, output directory `.`.
3. Deploy. `vercel.json` sets clean URLs, security and cache headers.
