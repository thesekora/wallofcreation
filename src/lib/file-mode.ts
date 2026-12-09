// Lets the built site work when index.html is opened straight from a folder
// (a file:// address), with no web server. On a normal web address none of
// this runs.
//
// From a folder, the browser cannot follow root paths like /img/photo.webp,
// and it cannot change the address bar to /services. So here:
//   • root paths in src, poster and inline styles are pointed at the folder,
//   • pages are chosen with the part after # (HashRouter), see main.tsx.

export const IS_FILE = typeof window !== "undefined" && window.location.protocol === "file:"

/** Absolute address of the site's root folder, taken from where this script was loaded. */
function siteRoot(): string {
  const script = document.currentScript as HTMLScriptElement | null
  const src = script?.src || document.querySelector<HTMLScriptElement>("script[src*='assets/']")?.src || ""
  return src ? new URL("../", src).href : new URL("./", window.location.href).href
}

export function installFileMode() {
  if (!IS_FILE) return
  const root = siteRoot()
  const fix = (v: string) => (v.startsWith("/") && !v.startsWith("//") ? root + v.slice(1) : v)
  const fixStyle = (v: string) => v.replace(/url\((["']?)\/(?!\/)/g, (_m, q) => `url(${q}${root}`)

  // Point root paths (/img/x.webp) at the folder as soon as they appear.
  // Covers src and poster, and inline styles with url(/...).
  const fixEl = (el: Element) => {
    for (const name of ["src", "poster"]) {
      const v = el.getAttribute(name)
      if (v && v.startsWith("/") && !v.startsWith("//")) el.setAttribute(name, fix(v))
    }
    const s = el.getAttribute("style")
    if (s && /url\(["']?\/(?!\/)/.test(s)) el.setAttribute("style", fixStyle(s))
  }
  const SELECTOR = "[src^='/'],[poster^='/'],[style*='url(']"
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "attributes") fixEl(r.target as Element)
      r.addedNodes.forEach((n) => {
        if (n.nodeType !== 1) return
        fixEl(n as Element)
        ;(n as Element).querySelectorAll(SELECTOR).forEach(fixEl)
      })
    }
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["src", "poster", "style"],
  })
  document.querySelectorAll(SELECTOR).forEach(fixEl)

  // Opened a page file directly (e.g. services/index.html)? Show that page.
  if (!window.location.hash) {
    const here = new URL("./", window.location.href).pathname
    const base = new URL(root).pathname
    const route = here.startsWith(base) ? here.slice(base.length).replace(/\/$/, "") : ""
    if (route) window.history.replaceState(null, "", `${window.location.pathname}#/${route}`)
  }
}
