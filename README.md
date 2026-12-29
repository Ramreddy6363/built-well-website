# Built Well website

Astro, Tailwind CSS v4 and Motion. Every page is plain HTML with a little script on top.

```sh
npm install
npm run dev       # work on it, http://localhost:4321
npm run build     # type check, then write the site to dist/
npm run preview   # look at the built site
```

## Where things are

| Change | File |
| --- | --- |
| Phones, emails, office, menu | `src/data/site.ts` |
| Services, jobs, client words | `src/data/content.ts` |
| Photos | `src/assets/photos/` (keep the file name to swap one) |
| Colours, type sizes, spacing | top of `src/styles/global.css` |
| Shared motion | `src/styles/motion.css` and `src/scripts/main.ts` |
| Interlocking shapes, drawings, map | `src/data/*.json`, exported from the design |

Sizes are in rem. On desktop the root size follows the window, so the layout keeps the design's proportions.
All hidden-until-seen styles apply only under `html.motion`, so the pages are complete without scripts or with reduced motion.

## Contact form

Set `PUBLIC_FORM_ENDPOINT` to any form service that accepts a POST. A sent request then opens `/contact/sent/`.
Without it, the form opens a ready-written email and tells the visitor to press send there.

## Publishing

`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main`.
Repository variables: `SITE_URL`, `BASE_PATH`, `PUBLIC_FORM_ENDPOINT`.
