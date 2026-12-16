# Portugal HQA Program — SEO status

Last updated: 2026-12-16. Main: origin/main.

## Site facts
- Preferred host: https://portugalhqaprogram.com · Stack: Astro static, Tailwind CSS v4 · Staging: not set
- Business details (this site only): independent editorial site about Portugal's HQA residency route. Office: Tv. das Pedras Negras 1, 2nd Floor, 1100-404 Lisboa, Portugal. Stored in src/data/site.ts.
- Facts file: src/data/facts.ts · Navigation data: src/data/navigation.ts · Photo registry: src/data/photos.ts

## Protected facts and wording
- Footer disclaimer, keep it exactly: "portugalhqaprogram.com is an independent information resource. It is not affiliated with the Portuguese government, AIMA or any public agency, and does not provide legal, tax or immigration advice."
- Front-page figures in src/data/facts.ts (€175k, 7 days, 10 years, Schengen) are marked VERIFY. They are indicative. The citizenship note is 7 years for EU and Portuguese-speaking (CPLP) nationals. Do not treat them as confirmed until an official source is stored with them.
- The timeline value is the phrase "varies by case". Do not replace it with a month count.
- The incentive-regime name (IFICI) is marked VERIFY. Do not add tax rates.

## Waiting on
- Official sources for the VERIFY figures before they are described as rules.
- Real LinkedIn, Instagram and YouTube profile URLs. The footer currently links to those networks' homepages.
- A real inbox to replace hello@portugalhqaprogram.com, and the name of the specialist who receives enquiries.
- Lawyer review of the privacy, terms and disclaimer drafts before launch.
- Owner confirmation before any merge.

## Baseline and target keywords (dated, from Search Console)
| Page | Keyword | Monthly searches | Baseline position (date) |
|---|---|---|---|
| — | — | — | No Search Console data yet |

## Change log
| Date | Change | Result | PR / SHA |
|---|---|---|---|
| 2026-12-11 | First design system, then Cobalt & Cream. Both replaced. | Not merged | — |
| 2026-12-12 | Magazine restyle: white page, Nunito Sans, home front page, drawer menu. Style guide removed. | Build passed. Not merged. | — |
| 2026-12-14 | Inner pages and eight insights. Home story links point at the new essays. | Build passed. 22 pages. Link check clean. Not merged. | — |
| 2026-12-14 | Office address added to the footer, contact page, privacy draft and Organization JSON-LD. | Not merged. | — |
| 2026-12-14 | Timeline and Golden Visa comparison now state the May 2026 nationality law, using the year counts from facts.ts. | Not merged. | — |
| 2026-12-14 | Keystatic for figures, site settings, insights and pages. Daily news feed. | Not merged. | — |
| 2026-12-15 | Site photographs replaced with the local library in src/assets/photos. | Not merged. | — |
| 2026-12-15 | Full-size 2800px photographs. Large slots request up to 2400px. | Not merged. | — |
| 2026-12-15 | Large photographs serve AVIF with a WebP fallback. The 400KB check covers AVIF only. | Not merged. | — |
| 2026-12-15 | Story cards, column, wide and pair images also serve a WebP fallback. | Not merged. | — |
| 2026-12-15 | Logo, favicons and a JPG social image. Social meta no longer uses AVIF. | Not merged. | — |
| 2026-12-15 | Footer wordmark uses the dark logo. Favicon and social image rebuilt from the brand vectors. | Not merged. | — |
| 2026-12-15 | Header and footer use the original logo vectors. Favicon and social image rebuilt from those files. | Not merged. | — |
| 2026-12-15 | News rows show a publisher image or a site photo, plus a short summary. | Not merged. | — |
| 2026-12-15 | News fallback photos rotate so the same site photo is not used within four rows. | Not merged. | — |
| 2026-12-15 | Keystatic points at jordancc1996/Portugal-HQA-Program. Default branch is main. | Pushed to origin/main. | — |
| 2026-12-15 | Dev uses GitHub Keystatic storage when KEYSTATIC_STORAGE=github. | Local commit. | — |
| 2026-12-16 | Keystatic API reads GitHub credentials from the server environment on each request. | Build and checks passed. | — |
| 2026-12-16 | Insight URLs come from the file name. The slug field is no longer in the frontmatter. | Build and checks passed. | — |
| 2026-12-16 | News workflow uses Node 22 and npm install. Lockfile includes the missing @emnapi packages. | Workflow only. | — |
| 2026-12-16 | News workflow requests the newest Node 22.x so it meets engines >=22.23.4. | Workflow only. | — |
| 2026-12-16 | News workflow drops the lockfile change from npm install before it commits, and fails only when no news items were fetched. | Workflow only. | — |

## Open items (in order)
1. The repository is on GitHub as main. Owner approval is still needed before a production deploy.
2. Social profile URLs, the enquiry inbox, the specialist's name, and official sources for the VERIFY figures are still open.
3. Legal pages are drafts and are indexable, as requested. They need a lawyer before launch.

## Known exceptions
- Category labels use #969696, as specified. That grey is below WCAG AA for small text on white.
- The consultation form validates in the browser, then sends the enquiry through Formcarry.
