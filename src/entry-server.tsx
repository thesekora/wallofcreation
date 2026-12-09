// Used only at build time by scripts/prerender.mjs to write each page as real
// HTML, so crawlers and AI assistants that don't run JavaScript can read it.
import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router-dom"
import App from "./App"
import { SERVICES } from "./data/services"
import { LIVE_WALLS } from "./data/walls"
import { takeSeo, fullTitle, SITE_URL, OG_IMAGE } from "./lib/seo"

export const ROUTES = [
  "/",
  "/services",
  ...SERVICES.map((s) => s.path).filter((p) => p.startsWith("/services/")),
  "/walls",
  ...LIVE_WALLS.map((w) => w.path),
  "/about",
  "/sekora",
  "/contact",
]

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
  const seo = takeSeo()
  if (!seo) throw new Error(`No SEO data for ${url}`)
  return {
    html,
    title: fullTitle(seo),
    description: seo.description,
    url: `${SITE_URL}${seo.path}`,
    image: seo.image ? `${SITE_URL}${seo.image}` : OG_IMAGE,
    jsonLd: seo.jsonLd,
  }
}
