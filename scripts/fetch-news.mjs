import { readFileSync, writeFileSync, existsSync } from "node:fs";
import Parser from "rss-parser";

const outputPath = "src/data/news.json";
const sources = JSON.parse(readFileSync("src/data/news-sources.json", "utf8"));
const keywords = [
  "residency",
  "residence permit",
  "golden visa",
  "hqa",
  "highly qualified",
  "aima",
  "nationality",
  "citizenship",
  "visa",
  "ifici",
  "nhr",
  "immigration",
  "digital nomad",
];
const tracked = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "fbclid",
  "gclid",
  "mc_cid",
  "mc_eid",
  "igshid",
  "_ga",
  "ref",
]);

const parser = new Parser({ customFields: { item: ["source"] } });
const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;

function cleanUrl(raw) {
  try {
    const url = new URL(raw);
    for (const key of [...url.searchParams.keys()]) {
      if (tracked.has(key) || key.startsWith("utm_")) url.searchParams.delete(key);
    }
    return url.toString();
  } catch {
    return raw;
  }
}

function publisherName(item) {
  const source = item.source;
  if (typeof source === "string" && source.trim()) return source.trim();
  if (source && typeof source === "object") {
    if (typeof source._ === "string" && source._.trim()) return source._.trim();
    if (typeof source.value === "string" && source.value.trim()) return source.value.trim();
  }
  return "";
}

function normalTitle(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const items = [];
let fetched = 0;

for (const source of sources) {
  try {
    const response = await fetch(source.url, {
      headers: { "user-agent": "PortugalHQANews/1.0" },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const feed = await parser.parseString(await response.text());
    fetched += 1;
    for (const entry of feed.items ?? []) {
      const title = (entry.title ?? "").trim();
      const link = (entry.link ?? entry.guid ?? "").trim();
      const publishedRaw = entry.isoDate || entry.pubDate;
      const publishedMs = publishedRaw ? Date.parse(publishedRaw) : NaN;
      if (!title || !link || !Number.isFinite(publishedMs) || publishedMs < cutoff) continue;
      const summary = `${entry.contentSnippet ?? ""} ${entry.content ?? ""}`;
      const haystack = `${title} ${summary}`.toLowerCase();
      const matchesKeyword = keywords.some((word) => {
        const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`(?:^|[^a-z0-9])${escaped}s?(?:[^a-z0-9]|$)`).test(haystack);
      });
      if (!matchesKeyword) continue;
      const sourceName = source.name === "Google News" ? publisherName(entry) || source.name : source.name;
      items.push({
        title,
        url: cleanUrl(link),
        source: sourceName,
        published: new Date(publishedMs).toISOString(),
      });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`Skipped ${source.name}: ${message}`);
  }
}

if (fetched === 0) {
  console.warn("Every news source failed. news.json was left unchanged.");
  if (!existsSync(outputPath)) {
    writeFileSync(outputPath, JSON.stringify({ updated: new Date().toISOString(), items: [] }, null, 2) + "\n");
  }
  process.exit(0);
}

const seenTitles = new Set();
const seenUrls = new Set();
const unique = [];
for (const item of items.sort((a, b) => Date.parse(b.published) - Date.parse(a.published))) {
  const titleKey = normalTitle(item.title);
  if (seenTitles.has(titleKey) || seenUrls.has(item.url)) continue;
  seenTitles.add(titleKey);
  seenUrls.add(item.url);
  unique.push(item);
  if (unique.length === 24) break;
}

const payload = { updated: new Date().toISOString(), items: unique };
writeFileSync(outputPath, JSON.stringify(payload, null, 2) + "\n");
console.log(`Saved ${unique.length} news item(s) from ${fetched} source(s).`);
