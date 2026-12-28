# Built Well Construction website

Astro 7 (static), Tailwind CSS 4, Motion, Lenis. Needs Node 24 (`nvm use`).

```
npm install
npm run dev      # http://localhost:4321
npm run build    # type check + build to dist/
npm run preview
```

Every push to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). Links to pages and public files go through `local()` in `src/data/site.ts`, so they work under a sub-path.

## Before going live
- `PUBLIC_FORM_ENDPOINT`: URL that accepts the visit form (see `.env.example`). Without it the form opens a ready-written email. The service must check file types, sizes and spam itself.
- `site` in `astro.config.mjs` and `public/robots.txt`: assumed to be `https://bwccl.co.tz`.

## Where things are
- `src/styles/tokens.css`: design tokens, one block each for phone, tablet (768) and desktop (1120). See them live at `/design-system/`.
- Desktop sizes use `--u`, which follows window width and height, so each section fits one window (`--screen`).
- `src/styles/global.css`: Tailwind theme and type styles. `motion.css`: every hidden-until-animated state.
- `src/data/site.ts`: phones, emails, address, navigation. `scenes.ts`: the drawing + photo pairs and their stairs.
- `src/components/ui`, `layout`, `scenes`: shared parts. `sections/<page>`: one file per section.
- `src/scripts/anim`: one file per effect, loaded only by pages that use it.

## Motion rules
- `html.motion` is set only when scripts run and reduced motion is off. Without it, pages show the finished design.
- A new drawing + photo pair needs the same crop in both files, then an entry in `scenes.ts`.
