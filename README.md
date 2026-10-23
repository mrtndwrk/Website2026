# martindworak.com

Portfolio of Martin Dworak, built with React, Vite and Tailwind CSS v4 in a Material 3 Expressive style.

## Develop

```sh
npm ci
npm run dev        # local dev server
npm run typecheck  # TypeScript check
npm run build      # production build into build/
```

## Deploy

`npm run deploy` builds the site and publishes `build/` to the `gh-pages` branch. The custom domain comes from `public/CNAME`.

## Where things live

- `src/content/site.ts`: all copy (projects, testimonials, process, experience, case study text)
- `src/styles/app.css`: Material 3 color roles for light and dark, Tailwind theme mapping
- `src/components/m3/`: Material components (buttons, text fields, shapes, snackbar, icons)
- `src/components/sections/`: home page sections
- `src/pages/LifeCoach.tsx` + `work/life-coach/index.html`: the case study page
- Icons come from `@material-symbols/svg-400`. Add new ones to the list in `src/components/m3/Icon.tsx`.
