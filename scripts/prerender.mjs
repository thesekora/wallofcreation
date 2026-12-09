// Runs after `vite build`: writes dist/<route>/index.html for every page with
// its own title, description, canonical, social tags, structured data and
// content, then writes the sitemap.
import { mkdir, readFile, writeFile, rm } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const { render, ROUTES } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href)

// The built shell loads a module script; swap it for a plain deferred script
// (module scripts do not run from a double-clicked file) and drop the
// crossorigin flags that also fail there.
const template = (await readFile(path.join(dist, "index.html"), "utf8"))
  .replace(/<script type="module" crossorigin src=/g, "<script defer src=")
  .replace(/(<link rel="stylesheet") crossorigin/g, "$1")
  // Paths are made root based here, then each page gets its own relative form below.
  .replace(/(src|href)="\.\//g, '$1="/')

// Every page points at its files by a path from its own folder (../assets/...),
// so the same file works on a web address and when opened from a folder.
const rel = (html, route) => {
  const up = route === "/" ? "./" : "../".repeat(route.split("/").filter(Boolean).length)
  return html
    .replace(/(<(?:script|img|video|source|link)\b[^>]*?\s(?:src|poster|href)=")\/(?!\/)([^"]*")/g, (m, a, b) =>
      /rel="(?:canonical|alternate)"/.test(m) ? m : `${a}${up}${b}`)
    .replace(/\b(poster|src)="\/(?!\/)/g, `$1="${up}`)
    .replace(/url\((["']?)\/(?!\/)/g, `url($1${up}`)
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

// Remove the shell's site-wide tags so each page carries only its own.
const shell = template
  .replace(/<title>[\s\S]*?<\/title>/, "")
  .replace(/\s*<meta (?:name|property)="(?:description|og:[a-z_]+|twitter:[a-z]+)"[^>]*>/g, "")
  .replace(/\s*<link rel="canonical"[^>]*>/g, "")
  .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, "")

for (const route of ROUTES) {
  const page = render(route)
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${page.url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Wall of Creation" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${page.url}" />`,
    `<meta property="og:image" content="${page.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${page.image}" />`,
    `<noscript><style>.rx-preloader{display:none}</style></noscript>`,
    page.jsonLd
      ? `<script type="application/ld+json" data-page="true">${JSON.stringify(page.jsonLd).replace(/</g, "\\u003c")}</script>`
      : "",
  ].join("\n    ")

  const out = rel(
    shell
      .replace("</head>", () => `    ${head}\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${page.html}</div>`),
    route,
  )

  const dir = path.join(dist, route)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, "index.html"), out)
  console.log("prerendered", route, "—", page.title)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>https://wallofcreation.com${r}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`
await writeFile(path.join(dist, "sitemap.xml"), sitemap)
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true })
