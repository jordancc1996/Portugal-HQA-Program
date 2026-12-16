# CMS

Keystatic edits the files in this repository. Locally it writes them on disk. In production it commits them to GitHub.

## Open it locally

1. From the project folder, run `npm run dev`.
2. Open http://127.0.0.1:4321/keystatic.

Keystatic forces the dev server onto `127.0.0.1`. Use that host, not `localhost`, if the admin page does not load.

Local storage is on during `npm run dev` unless `KEYSTATIC_STORAGE=github` is set. Production always uses GitHub storage. Saving in local mode updates the file in the repo. The public pages are still static: refresh the page you changed to see it.

## What each section edits

- **Key figures** edits `src/data/facts.json`. The site still reads those values through `src/data/facts.ts`, so the home Facts row and the other pages that import the constants pick up the change. Each field says to confirm the figure with Portuguese counsel before changing it. A sentence on a page that quotes a figure in its own paragraphs is part of that page's copy. Change the sentence on the page as well if the figure changes.
- **Site settings** edits `src/data/site.json`: the enquiry email, the specialist name, the Formcarry endpoint, the office address, and the social links. `src/data/site.ts` re-exports them. The footer disclaimer is not in this form. It stays in `site.ts`.
- **Insights** edits the essays in `src/content/insights`. The files stay `.md`. The title, description, category, read time, updated date, and optional figure mentions are the frontmatter. The URL is the file name. Do not add a slug field. The image field is a photo key from `src/data/photos.ts`, such as `lisbonSkylineAlfama`, not a file path or a web address. The alt text on the page is the alt stored with that photo. The body is the markdown under the frontmatter. Photographs inside an essay are not in the markdown. The essays render as Markdown, so `src/pages/insights/[slug].astro` splits the body at each H2 and inserts the photographs there. Markdoc tags are not used.
- **Pages** edits the body copy of `/programme`, `/eligibility`, `/process`, `/costs-and-tax`, `/families`, `/about`, and `/editorial-policy` in `src/content/pages`. The page layout, the Facts row, the process steps, the eligibility accordion, and the photographs stay in the `.astro` files. Those photographs also come from `src/data/photos.ts`.

`/keystatic` and `/api/keystatic` are not in the sitemap. `robots.txt` disallows both. The admin response adds `noindex`.

## Production GitHub setup

Production storage in `keystatic.config.ts` is the GitHub repository `jordancc1996/Portugal-HQA-Program`. The default branch is `main`.

1. The project is pushed to https://github.com/jordancc1996/Portugal-HQA-Program.
2. `keystatic.config.ts` already names that owner and repository.
3. Install the Keystatic GitHub App on that repository: https://github.com/apps/keystatic. Give it access to the repository contents.
4. Deploy the site on Vercel. The `@astrojs/vercel` adapter is already configured. Public pages stay prerendered. Only the Keystatic admin and its API routes run on the server. Set `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, and `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` for Production. The API route reads the first three from `process.env` on each request. The admin UI receives the app slug from `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` when the site is built.
5. Open `https://portugalhqaprogram.com/keystatic` and sign in with GitHub. Saving there commits to the repository. Vercel deploys that commit in the usual way.

The daily news job is separate. `.github/workflows/refresh-news.yml` runs at 06:00 UTC, commits `src/data/news.json` when it changed, and pushes. That push is what deploys the new headlines.
