export function splitAtHeadings(markdown: string) {
  const body = markdown.replace(/^---[\s\S]*?---\s*/, "").trim();
  const chunks = body.split(/\n(?=## )/);
  const preamble = chunks[0].startsWith("## ") ? "" : chunks[0].trim();
  const sectionChunks = chunks[0].startsWith("## ") ? chunks : chunks.slice(1);
  const sections = sectionChunks
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const breakAt = chunk.indexOf("\n");
      const title = (breakAt === -1 ? chunk : chunk.slice(0, breakAt)).replace(/^## /, "").trim();
      const text = breakAt === -1 ? "" : chunk.slice(breakAt + 1).trim();
      return { title, text };
    });
  return { preamble, sections };
}

export function firstBlock(markdown: string) {
  const parts = markdown.trim().split(/\n\s*\n/);
  return { first: parts[0] ?? "", rest: parts.slice(1).join("\n\n") };
}
