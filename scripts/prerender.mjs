// Writes one static HTML file per page so search engines see real content.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { render, routes, pageTitle, pageDescription } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const site = (process.env.SITE_URL || "").replace(/\/$/, "");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const route of routes) {
  const head = site ? `<link rel="canonical" href="${site}${route}" />` : "";
  const html = template
    .replace(/<title>.*<\/title>/, () => `<title>${esc(pageTitle(route))}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, a) => a + esc(pageDescription(route)))
    .replace("</head>", () => `${head}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`);
  const file = route === "/" ? "dist/index.html" : `dist${route}.html`;
  mkdirSync(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  writeFileSync(file, html);
}
if (site) {
  writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((r) => `<url><loc>${site}${r}</loc></url>`).join("")}</urlset>`);
  writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
}
rmSync("dist-ssr", { recursive: true });
console.log(`Prerendered ${routes.length} pages`);
