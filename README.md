# alexjowilson.com

My personal site. Built with Astro and Tailwind CSS, tested with Playwright, hosted on GitHub Pages.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
```

## Change the content

| To change | Edit |
| --- | --- |
| Links, email, skills line-up, interests | `src/data/site.ts` |
| Projects | Add or edit a Markdown file in `src/content/projects/` |
| Headline and about text | `src/pages/index.astro` |
| Colors and font | `src/styles/global.css` |

A project's `tier` decides where it shows: `lead`, `featured` or `archive`.

## Test it

```bash
npm run build
npx playwright install chromium   # first time only
npm test
```

## Deploy

Every push to the default branch runs the tests and, if they pass, deploys. In the repo's **Settings, Pages**, the source must be set to **GitHub Actions**.
