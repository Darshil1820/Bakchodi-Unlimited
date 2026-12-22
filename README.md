# Bakchodi Unlimited

Yahan logic ki entry mana hai.

A responsive three-page React website with nickname matching, seven themed museum experiences, and seven personalized surprise zones.

## Run locally

- `npm install` — install dependencies.
- `npm run dev` — start the Vite development server.
- `npm run build` — type-check and create a production build.
- `npm run lint` — run Oxlint.

## Deploy to GitHub Pages

The repository includes a GitHub Actions deployment workflow. In **Settings → Pages**, set the build and deployment source to **GitHub Actions** (do not select `main` / `/(root)`, which serves the raw Vite source instead of its compiled output). Each push to `main` then builds the Vite site with the repository subpath and deploys `dist/`. The `public/.nojekyll` file disables Jekyll processing for the published bundle. The deploy workflow also checks the published HTML for the compiled Vite entry.

## Personalize the experiences

Edit `src/data/experience.ts` to adjust each person's theme palette, typography, layout identity, and theme labels.

Edit `src/data/museum.ts` for Page 2's person-specific museum headings, descriptions, captions, and image paths. Place each person's own WebP images in their matching `public/images/<nickname>/` folder.

Edit `src/data/surprises.ts` for Page 3's scanner, section copy, roast rotation, secret image and caption, award, and verdict. No social profile links are included.

The app accepts a registered first name, ignoring case and surrounding whitespace. Verification is a frontend-only gate, not security authentication. The active profile is held in memory and is never read from a URL parameter; refreshing the personalized view returns to the entry view.
