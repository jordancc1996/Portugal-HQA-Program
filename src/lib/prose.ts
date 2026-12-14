function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function inline(value: string) {
  return value
    .split(/(\[[^\]]+\]\([^)]+\))/g)
    .map((part) => {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!match) return escapeHtml(part);
      return `<a href="${escapeHtml(match[2])}">${escapeHtml(match[1])}</a>`;
    })
    .join("");
}

export function proseHtml(markdown: string) {
  const blocks = markdown
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks
    .map((block) => {
      const lines = block.split("\n").map((line) => line.trim());
      if (lines[0].startsWith("## ")) {
        return `<h2>${inline(lines[0].slice(3))}</h2>`;
      }
      if (lines.every((line) => line.startsWith("- "))) {
        const items = lines.map((line) => `<li>${inline(line.slice(2))}</li>`).join("");
        return `<ul class="quiet-list">${items}</ul>`;
      }
      return `<p>${inline(lines.join(" "))}</p>`;
    })
    .join("");
}
