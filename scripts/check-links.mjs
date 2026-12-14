import { readdir, readFile, access } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist/client");

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

function candidates(urlPath) {
  const clean = urlPath.replace(/\/index\.html$/, "").replace(/\.html$/, "") || "/";
  if (clean === "/") return [path.join(dist, "index.html")];
  const rel = clean.replace(/^\//, "");
  return [
    path.join(dist, rel, "index.html"),
    path.join(dist, `${rel}.html`),
    path.join(dist, rel),
  ];
}

const files = await htmlFiles(dist);
const broken = [];

for (const file of files) {
  const html = await readFile(file, "utf8");
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (!href.startsWith("/")) continue;
    if (href.startsWith("//")) continue;
    const pathname = href.split("#")[0].split("?")[0];
    if (!pathname || pathname === "/") continue;
    if (pathname === "/keystatic" || pathname.startsWith("/keystatic/") || pathname.startsWith("/api/keystatic")) continue;
    const found = await Promise.all(candidates(pathname).map((item) => exists(item)));
    if (!found.some(Boolean)) {
      broken.push(`${path.relative(dist, file)} -> ${href}`);
    }
  }
}

if (broken.length) {
  console.log(broken.join("\n"));
  console.log(`\n${broken.length} broken internal link(s).`);
  process.exit(1);
}

console.log(`Checked ${files.length} HTML files. No broken internal links.`);
