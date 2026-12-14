# Cannibalization guard

Site: https://portugalhqaprogram.com

Updated: 2026-12-14, when the programme pages and the first eight insights were added.

The owner assigned a short hub page and a separate insight for several topics. Those pairs stay because the hub is the section page and the insight is the essay. They do not share a primary keyword. Figures stay in `src/data/facts.ts`.

## Synonym groups

guide ≈ overview ≈ explained ≈ how-it-works ≈ what-is
investment-visa ≈ investor-visa ≈ golden-visa
investment ≈ capital ≈ funding
process ≈ steps ≈ timeline ≈ application
requirements ≈ eligibility ≈ qualifications
cost ≈ fees ≈ tax
family ≈ spouse ≈ children ≈ parents
citizenship ≈ passport ≈ naturalization

## Master slugs

| Slug | Role | Primary keyword | Outcome |
|---|---|---|---|
| /programme | Hub | HQA residency route | A |
| /eligibility | Hub | HQA eligibility | A |
| /process | Hub | HQA residence process | A |
| /costs-and-tax | Hub | HQA costs and tax | A |
| /families | Hub | HQA family reunification | A |
| /insights/hqa-explained | Essay | who the HQA route is for | B, links to /programme |
| /insights/hqa-vs-golden-visa | Essay | HQA or the Golden Visa | A |
| /insights/family-members | Essay | bringing family on HQA | B, links to /families |
| /insights/tax-for-new-residents | Essay | tax residency for new residents | B, links to /costs-and-tax |
| /insights/where-to-live | Essay | where HQA families settle | A |
| /insights/timeline | Essay | HQA application timeline | B, links to /process |
| /insights/where-the-capital-goes | Essay | where HQA capital goes | B, links to /costs-and-tax |
| /insights/residence-to-citizenship | Essay | residence to Portuguese citizenship | A |

## Forbidden

- A second page must not target the same primary keyword as the row above.
- Do not publish Golden Visa amounts, tax rates, fee schedules or month counts until they are added to `src/data/facts.ts` from an official source.
- Do not add a year to a slug.

## H2 notes

The programme page owns "Who it suits" and "What it offers". The essay `hqa-explained` uses "Who it is really for" and links back rather than repeating the facts row.
The process page owns the five steps. The timeline essay does not repeat them as a second procedure.
