# NextBites

A responsive recipe collection built with Next.js, TypeScript, and the App Router.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the home page.

Recipe content lives in `app/data/recipes.ts`, including the ingredients and
steps used by each `/recipe/[id]` page. The home page filters recipes as you
type with `app/components/RecipeGrid.tsx`, and the reusable typed cards link to
their matching recipe pages.

## Checks

```bash
npm run lint
npm run build
```

## Deploy to GitHub Pages

The `polish-and-deploy` branch builds the site with the `/nextbites` base path
and publishes the `out` directory using GitHub Actions. The live site is
available at <https://tace-x.github.io/nextbites/>.
