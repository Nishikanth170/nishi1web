# Nishikanth Bonthu — Portfolio

A three-page personal portfolio for **B. Nishikanth**, built in the dark editorial style of a
motorsport team site: near-black surfaces, acid-lime accents, condensed display type and a lot of
scroll-driven motion.

> Computer Science & Intelligent Systems Engineer · Full-Stack Developer
> Kukatpally, Hyderabad, India

## Live

- **Preview:** https://website-wlizkw.freebuff.site/
- **GitHub Pages:** https://nishikanth170.github.io/nishi1web/ (built and published automatically by
  `.github/workflows/pages.yml`)

## Pages

| Page             | File              | What's on it                                                                       |
| ---------------- | ----------------- | ---------------------------------------------------------------------------------- |
| Home             | `index.html`      | Opening loader, hero, marquee ticker, statement, photo rail, signature, stats, ON/OFF split, work list, contact |
| On Track         | `on-track.html`   | Education and milestones table, self-assessed skills, tool chips                   |
| Off Track        | `off-track.html`  | Side projects, hackathons, AI/ML study track, tech gallery                         |

## Stack

- [Vite 7](https://vite.dev/) for the dev server and multi-page build
- Plain HTML, CSS and JavaScript — no framework, no runtime dependencies
- Google Fonts: Anton (display), Archivo (body), Space Mono (labels), Alex Brush (signature)

## Getting started

```bash
npm install
npm run dev      # http://127.0.0.1:4321
```

```bash
npm run build    # writes the static site to dist/
npm run preview  # serves dist/ locally
```

The dev server is pinned to `127.0.0.1:4321` with `strictPort: true` in `vite.config.js`. Change the
port there if 4321 is taken on your machine.

## Structure

```
index.html            Home page
on-track.html         On Track page
off-track.html        Off Track page
src/style.css         Full design system: tokens, layout, components, responsive rules
src/main.js           Loader, scroll reveals, counters, rail drag, signature draw, menu
public/images/        Portrait, hero portrait, tech imagery
public/favicon.svg    "NB" mark
vite.config.js        Multi-page build input + dev server settings
```

## Editing

- **Text and links** live directly in the three HTML files. Email is
  `b.nishikanth170@gmail.com`; socials are GitHub, LinkedIn and LeetCode.
- **Images** are in `public/images/`. `nishikanth-hero.jpg` is the hero portrait,
  `nishikanth-desk.jpg` is the profile-at-the-desk shot, and `tech-*.jpg` are the dark tech visuals
  used on the Off Track page. Swap a file in place (keep the name) or update the `src` in the HTML.
- **Stats** use `data-count` and `data-suffix` attributes, e.g.
  `<span class="stat__num display" data-count="36" data-suffix="h">0</span>`. They count up from 0
  when scrolled into view.
- **Skills** on On Track are percentages in the markup plus a `style="width: N%"` on the fill bar.

## Motion

- The intro loader counts 0→100 and slides away, then the hero animates in.
- Sections fade and lift in on scroll (`data-reveal`).
- The signature `B.Nishikanth` writes itself left to right with a lime underline when it enters view.
- The text ticker and the spinning "open to internships" badge keep running even when the operating
  system asks for reduced motion; parallax and the custom cursor stay off in that case.

## Deployment

This repo holds the **source**, so the site needs a build step before it can be served. GitHub Pages
pointed at the repo root will not render it (the pages reference `/src/...`).

`.github/workflows/pages.yml` does that build on every push to `main` and publishes `dist/`:

1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or run the workflow manually from the **Actions** tab).
3. The site appears at `https://nishikanth170.github.io/nishi1web/`.

The workflow builds with `--base=/nishi1web/` because project pages are served from a subpath;
local `npm run build` stays at `/` so `npm run preview` works at the root.
