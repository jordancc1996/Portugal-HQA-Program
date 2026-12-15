import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const dist = path.resolve("dist/client");
const failures = [];

function walk(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function skipped(file) {
  const rel = path.relative(dist, file).replaceAll("\\", "/");
  return rel.startsWith("keystatic") || rel.startsWith("api/keystatic");
}

for (const file of walk(dist)) {
  if (skipped(file)) continue;
  const html = readFileSync(file, "utf8");
  const rel = path.relative(dist, file);
  const titles = html.match(/<title>[^<]*<\/title>/gi) ?? [];
  const descriptions = html.match(/<meta\b[^>]*name=["']description["'][^>]*>/gi) ?? [];
  const h1s = html.match(/<h1\b/gi) ?? [];
  const canonicals = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi) ?? [];
  if (titles.length !== 1) failures.push(`${rel}: ${titles.length} title tags`);
  if (descriptions.length !== 1) failures.push(`${rel}: ${descriptions.length} descriptions`);
  if (h1s.length !== 1) failures.push(`${rel}: ${h1s.length} h1 tags`);
  if (canonicals.length !== 1) failures.push(`${rel}: ${canonicals.length} canonicals`);
  if (/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
    failures.push(`${rel}: public page is noindex`);
  }
  for (const block of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(block[1]);
    } catch (error) {
      failures.push(`${rel}: JSON-LD ${error.message}`);
    }
  }
}

const sitemapDir = dist;
function walkXml(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkXml(full));
    else if (entry.name.endsWith(".xml")) files.push(full);
  }
  return files;
}

for (const file of walkXml(sitemapDir)) {
  const xml = readFileSync(file, "utf8");
  if (xml.includes("/keystatic") || xml.includes("/api/keystatic")) {
    failures.push(`${path.relative(dist, file)} lists Keystatic`);
  }
}

function walkAvif(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkAvif(full));
    else if (entry.name.endsWith(".avif")) files.push(full);
  }
  return files;
}

const avifLimit = 400 * 1024;
for (const file of walkAvif(dist)) {
  const size = statSync(file).size;
  if (size > avifLimit) {
    failures.push(`${path.relative(dist, file)}: AVIF ${Math.round(size / 1024)}KB exceeds 400KB`);
  }
}

if (failures.length) {
  console.log(failures.join("\n"));
  console.log(`\n${failures.length} SEO check failure(s).`);
  process.exit(1);
}

console.log("SEO check passed. Keystatic routes are excluded.");
