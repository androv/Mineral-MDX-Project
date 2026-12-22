import fs from "node:fs";
import path from "node:path";

const SITE_URL="https://androvDEV.com";
const DIST_DIR = path.resolve("dist");
const CONTENT_DIR = path.resolve("src/content");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function toAbsoluteUrl(value = "") {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? "" : "/"}${value}`;
}

function extractExportedObject(source, exportName) {
  const regex = new RegExp(`export\\s+const\\s+${exportName}\\s*=\\s*({[\\s\\S]*?})\\s*(?=export\\s+const|import\\s+|#|$)`);
  const match = source.match(regex);
  if (!match) return null;

  try {
    // Evalúa solo el literal del objeto exportado en el MDX
    return Function(`"use strict"; return (${match[1]});`)();
  } catch {
    return null;
  }
}

function walkMdxFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkMdxFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      files.push(fullPath);
    }
  }
  return files;
}

function buildMetaTags({ title, description, image, url, type = "article" }) {
  return [
    `    <title>${escapeHtml(title)}</title>`,
    `    <meta name="description" content="${escapeHtml(description)}" />`,
    `    <link rel="canonical" href="${escapeHtml(url)}" />`,
    `    <meta property="og:type" content="${escapeHtml(type)}" />`,
    `    <meta property="og:url" content="${escapeHtml(url)}" />`,
    `    <meta property="og:title" content="${escapeHtml(title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(description)}" />`,
    image ? `    <meta property="og:image" content="${escapeHtml(image)}" />` : "",
    image ? `    <meta property="og:image:alt" content="${escapeHtml(title)}" />` : "",
    `    <meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" />`,
    `    <meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(description)}" />`,
    image ? `    <meta name="twitter:image" content="${escapeHtml(image)}" />` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function injectHeadMeta(templateHtml, metaBlock) {
  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<meta\s+(?:property="og:|name="twitter:)[^>]*>\s*/gi, "");

  return html.replace("</head>", `${metaBlock}\n  </head>`);
}

if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error("No se encontró dist/index.html. Ejecuta vite build primero.");
  process.exit(1);
}

const templateHtml = fs.readFileSync(TEMPLATE_PATH, "utf8");
const mdxFiles = walkMdxFiles(CONTENT_DIR);

let generated = 0;
for (const filePath of mdxFiles) {
  const source = fs.readFileSync(filePath, "utf8");
  const meta = extractExportedObject(source, "meta") || {};
  const hero = extractExportedObject(source, "hero") || {};

  const relFromContent = path.relative(CONTENT_DIR, filePath).replace(/\.mdx$/, "");
  const parts = relFromContent.split(path.sep);
  const section = meta.section || parts[0] || "";
  const slug = meta.slug || parts.slice(1).join("/") || "index";

  const routePath = slug === "index" ? `/${section}` : `/${section}/${slug}`;
  const url = `${SITE_URL}${routePath}`;
  const title = meta.title || hero.title || "androvDEV.com";
  const description = meta.description || hero.subtitle || "";
  const image = toAbsoluteUrl(meta.ogImage || hero.imageSrc || "");
  const type = meta.ogType || "article";

  const outDir = path.join(DIST_DIR, section, slug === "index" ? "" : slug);
  const outFile = path.join(outDir, "index.html");

  fs.mkdirSync(outDir, { recursive: true });
  const metaBlock = buildMetaTags({ title, description, image, url, type });
  fs.writeFileSync(outFile, injectHeadMeta(templateHtml, metaBlock), "utf8");
  generated += 1;
}

console.log(`Generados ${generated} archivos HTML con SEO/OG en dist/.`);