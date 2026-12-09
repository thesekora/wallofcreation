import { useEffect } from 'react'

export const SITE_URL = 'https://wallofcreation.com'
export const SITE_NAME = 'Wall of Creation'
export const OG_IMAGE = `${SITE_URL}/og.png`

export type Seo = {
  /** Page title. The site name is appended unless `raw` is set. */
  title: string
  /** 120–160 characters, answer-first. */
  description: string
  /** Route path, e.g. "/walls". */
  path: string
  /** Social share image, a path in /public. */
  image?: string
  /** Structured data (schema.org) for this page. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  raw?: boolean
}

export const fullTitle = ({ title, raw }: Seo) =>
  raw || title.includes(SITE_NAME) || title.startsWith('Wall of ') ? title : `${title} | ${SITE_NAME}`

// Filled while rendering on the server so the prerender script can write each
// page's own <head> into static HTML.
let serverSeo: Seo | null = null
export const takeSeo = () => {
  const s = serverSeo
  serverSeo = null
  return s
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/** Per-route SEO: title, description, canonical, Open Graph / Twitter and JSON-LD. */
export function useSeo(seo: Seo) {
  if (typeof document === 'undefined') serverSeo = seo

  const { description, path, jsonLd, image } = seo
  const title = fullTitle(seo)

  useEffect(() => {
    const url = `${SITE_URL}${path}`
    const og = image ? `${SITE_URL}${image}` : OG_IMAGE
    document.title = title

    setMeta('name', 'description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', og)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', og)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    // Replace whatever the prerendered HTML (or the previous page) left behind.
    document.head.querySelectorAll('script[data-page]').forEach((s) => s.remove())
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.page = 'true'
    if (jsonLd) {
      script.text = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
    return () => { script.remove() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path])
}

// ─── Structured-data helpers ────────────────────────────────────────────────

export const webPageLd = (path: string, name: string, type = 'WebPage') => ({
  '@context': 'https://schema.org',
  '@type': type,
  '@id': `${SITE_URL}${path}#webpage`,
  url: `${SITE_URL}${path}`,
  name,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en',
})

export const breadcrumbLd = (crumbs: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: `${SITE_URL}${c.path}`,
  })),
})

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

export const serviceLd = (path: string, name: string, description: string, offers: string[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType: name,
  description,
  url: `${SITE_URL}${path}`,
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: ['India', 'Worldwide'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name,
    itemListElement: offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })),
  },
})
