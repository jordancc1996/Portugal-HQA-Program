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
const userAgent = "PortugalHQAProgram/1.0 (+https://portugalhqaprogram.com; news link previews)";
const previewTimeoutMs = 8000;
const previewParallel = 3;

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

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function tagAttr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, "i"));
  return match ? decodeEntities(match[1] ?? match[2] ?? match[3] ?? "") : "";
}

function metaContent(html, key) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const wanted = key.toLowerCase();
  for (const tag of tags) {
    const prop = (tagAttr(tag, "property") || tagAttr(tag, "name") || tagAttr(tag, "itemprop")).toLowerCase();
    if (prop === wanted) return tagAttr(tag, "content").replace(/\s+/g, " ").trim();
  }
  return "";
}

function trimSummary(text) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 160) return clean;
  const slice = clean.slice(0, 160);
  const space = slice.lastIndexOf(" ");
  return (space > 0 ? slice.slice(0, space) : slice).trim();
}

function stripSourceSuffix(title, sourceNames) {
  let next = title.trim();
  for (const source of sourceNames) {
    const name = source.trim();
    if (!name) continue;
    const suffix = ` - ${name}`;
    if (next.toLowerCase().endsWith(suffix.toLowerCase())) {
      next = next.slice(0, next.length - suffix.length).trim();
    }
  }
  return next;
}

function absoluteHttpUrl(value, base) {
  if (!value) return "";
  try {
    const url = new URL(value, base);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    if (url.href === new URL(base).href) return "";
    return url.toString();
  } catch {
    return "";
  }
}

async function readLimited(response, enough) {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let html = "";
  try {
    while (html.length < 800000) {
      const { done, value } = await reader.read();
      if (done) break;
      html += decoder.decode(value, { stream: true });
      if (enough(html)) break;
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  return html;
}

async function fetchHtml(url, enough) {
  const response = await fetch(url, {
    redirect: "follow",
    headers: {
      "user-agent": userAgent,
      accept: "text/html,application/xhtml+xml",
    },
    signal: AbortSignal.timeout(previewTimeoutMs),
  });
  if (response.status !== 200) throw new Error(`HTTP ${response.status}`);
  const html = await readLimited(response, enough);
  return { url: response.url, html };
}

function articleHeadReady(html) {
  return html.toLowerCase().includes("</head>");
}

function googleSignatureReady(html) {
  return html.includes("data-n-a-sg=") && html.includes("data-n-a-ts=");
}

async function resolveGoogleNews(articleUrl) {
  const id = new URL(articleUrl).pathname.split("/articles/")[1]?.split("?")[0];
  if (!id) return "";
  const page = await fetchHtml(`https://news.google.com/rss/articles/${id}`, googleSignatureReady);
  const signature = page.html.match(/data-n-a-sg="([^"]+)"/)?.[1];
  const timestamp = page.html.match(/data-n-a-ts="([^"]+)"/)?.[1];
  if (!signature || !timestamp) return "";
  const inner = JSON.stringify([
    "garturlreq",
    [
      ["X", "X", ["X", "X"], null, null, 1, 1, "US:en", null, 1, null, null, null, null, null, 0, 1],
      "X",
      "X",
      1,
      [1, 1, 1],
      1,
      1,
      null,
      0,
      0,
      null,
      0,
    ],
    id,
    Number(timestamp),
    signature,
  ]);
  const response = await fetch("https://news.google.com/_/DotsSplashUi/data/batchexecute?rpcids=Fbv4je", {
    method: "POST",
    headers: {
      "user-agent": userAgent,
      "content-type": "application/x-www-form-urlencoded;charset=UTF-8",
    },
    body: "f.req=" + encodeURIComponent(JSON.stringify([[["Fbv4je", inner, null, "generic"]]])),
    signal: AbortSignal.timeout(previewTimeoutMs),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text();
  const match = text.match(/https?:\/\/[^"\\]+/);
  if (!match) return "";
  const resolved = new URL(match[0]);
  if (resolved.hostname === "news.google.com" || resolved.hostname.endsWith(".google.com")) return "";
  return resolved.toString();
}

async function resolveArticleUrl(raw) {
  const cleaned = cleanUrl(raw);
  let parsed;
  try {
    parsed = new URL(cleaned);
  } catch {
    return cleaned;
  }
  if (parsed.hostname === "news.google.com" && parsed.pathname.includes("/articles/")) {
    const decoded = await resolveGoogleNews(cleaned);
    return decoded ? cleanUrl(decoded) : cleaned;
  }
  const page = await fetchHtml(cleaned, articleHeadReady);
  return cleanUrl(page.url);
}

async function readPreview(articleUrl) {
  let parsed;
  try {
    parsed = new URL(articleUrl);
  } catch {
    return {};
  }
  if (parsed.hostname === "news.google.com") return {};
  const page = await fetchHtml(articleUrl, articleHeadReady);
  const description = metaContent(page.html, "og:description") || metaContent(page.html, "description");
  const siteName = metaContent(page.html, "og:site_name");
  const image = absoluteHttpUrl(metaContent(page.html, "og:image"), page.url);
  const preview = {};
  if (image) preview.image = image;
  if (description) preview.summary = trimSummary(description);
  if (siteName && siteName.toLowerCase() !== "google news") preview.source = siteName;
  return preview;
}

async function addPreview(item) {
  const feedSource = item.source;
  try {
    const articleUrl = await resolveArticleUrl(item.url);
    let preview = {};
    try {
      preview = await readPreview(articleUrl);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`No preview for ${item.title}: ${message}`);
    }
    const source = preview.source || feedSource;
    const next = {
      title: stripSourceSuffix(item.title, [source, feedSource]),
      url: articleUrl,
      source,
      published: item.published,
    };
    if (preview.image) next.image = preview.image;
    if (preview.summary) next.summary = preview.summary;
    return next;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`Kept ${item.title} without a preview: ${message}`);
    return {
      ...item,
      title: stripSourceSuffix(item.title, [feedSource]),
    };
  }
}

async function mapPool(list, limit, worker) {
  const results = new Array(list.length);
  let cursor = 0;
  async function run() {
    while (cursor < list.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(list[index]);
    }
  }
  const workers = Math.min(limit, list.length);
  await Promise.all(Array.from({ length: workers }, () => run()));
  return results;
}

const items = [];
let fetched = 0;

for (const source of sources) {
  try {
    let response = await fetch(source.url, {
      headers: { "user-agent": "PortugalHQANews/1.0" },
      signal: AbortSignal.timeout(20000),
    });
    if (response.status === 429) {
      console.warn(`Rate limited ${source.name}. Waiting before one retry.`);
      await new Promise((resolve) => setTimeout(resolve, 25000));
      response = await fetch(source.url, {
        headers: { "user-agent": "PortugalHQANews/1.0" },
        signal: AbortSignal.timeout(20000),
      });
    }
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

if (items.length === 0) {
  const reason = fetched === 0 ? "Every news source failed." : "No matching news items were fetched.";
  console.warn(`${reason} news.json was left unchanged.`);
  if (!existsSync(outputPath)) {
    writeFileSync(outputPath, JSON.stringify({ updated: new Date().toISOString(), items: [] }, null, 2) + "\n");
  }
  process.exit(1);
}

let enriched = items;
try {
  enriched = await mapPool(items, previewParallel, addPreview);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.warn(`Preview pass stopped early: ${message}`);
}

const seenTitles = new Set();
const seenUrls = new Set();
const unique = [];
for (const item of enriched.sort((a, b) => Date.parse(b.published) - Date.parse(a.published))) {
  const titleKey = normalTitle(item.title);
  if (seenTitles.has(titleKey) || seenUrls.has(item.url)) continue;
  seenTitles.add(titleKey);
  seenUrls.add(item.url);
  unique.push(item);
  if (unique.length === 24) break;
}

const withImage = unique.filter((item) => item.image).length;
const payload = { updated: new Date().toISOString(), items: unique };
writeFileSync(outputPath, JSON.stringify(payload, null, 2) + "\n");
console.log(`Saved ${unique.length} news item(s) from ${fetched} source(s).`);
console.log(`${withImage} with a publisher image, ${unique.length - withImage} using the site photo fallback.`);
