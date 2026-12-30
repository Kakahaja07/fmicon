import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Inline an SVG from icons/<style>/<name>.svg so it takes the page's text colour.
function renderIcon(name, size = 24, label = "") {
  if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(name)) {
    throw new Error(`Invalid icon name: ${name}`);
  }
  const svg = readFileSync(join(root, "icons", `${name}.svg`), "utf8");
  const attrs = label
    ? `role="img" aria-label="${escapeHtml(label)}"`
    : 'aria-hidden="true"';
  return svg.replace(/<svg[^>]*>/, (tag) =>
    tag
      .replace(/\s(?:width|height)="[^"]*"/g, "")
      .replace("<svg", `<svg width="${size}" height="${size}" ${attrs}`),
  );
}

// Replace {{icon "linear/home" 24 "Home"}} with an inline SVG.
function renderTemplate(file) {
  const template = readFileSync(join(root, "templates", file), "utf8");
  return template.replace(
    /\{\{icon\s+"([^"]+)"(?:\s+(\d+))?(?:\s+"([^"]*)")?\s*\}\}/g,
    (_, name, size, label) => renderIcon(name, Number(size) || 24, label || ""),
  );
}

const server = createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (url.pathname === "/" || url.pathname === "/index.html") {
    const html = renderTemplate("index.html");
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(html);
    return;
  }

  if (url.pathname === "/fragment") {
    const html = renderTemplate("fragment.html");
    res.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    });
    res.end(html);
    return;
  }

  res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

server.listen(port, "127.0.0.1", () => {
  console.log(`fmicon HTMX example at http://127.0.0.1:${port}`);
});
