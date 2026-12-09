import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ScrollSmoother } from '@/lib/gsap'
import type { Faq } from '@/data/services'
import { BUILDING_WALLS, LIVE_WALLS } from '@/data/walls'

export const pad2 = (n: number) => String(n).padStart(2, '0')

/** Smooth-scroll to an element on the current page. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const sm = ScrollSmoother.get()
  if (sm) sm.scrollTo(el, true, 'top top')
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3.4 12h16M12.9 5.5 19.4 12l-6.5 6.5" />
    </svg>
  )
}

export function Btn({ to, children, tone = 'light' }: { to: string; children: ReactNode; tone?: 'light' | 'dark' | 'accent' | 'ghost' }) {
  return (
    <Link to={to} className={`wc-btn wc-btn--${tone}`}>
      <span>{children}</span>
      <Arrow />
    </Link>
  )
}

/** Full-bleed image hero used by every inner page. */
export function Hero({
  image, alt, eyebrow, title, lead, crumbs, children, size = 'tall',
}: {
  image: string
  alt: string
  eyebrow: string
  title: string
  lead?: string
  crumbs?: { name: string; path?: string }[]
  children?: ReactNode
  size?: 'tall' | 'short'
}) {
  return (
    <section className={`wc-hero wc-hero--${size}`} data-cursor-color="#FFFFFF">
      <img className="wc-hero__img" src={image} alt={alt} fetchPriority="high" />
      <div className="wc-hero__shade" />
      <div className="wc-hero__body lp-wrap">
        {crumbs && (
          <nav className="wc-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.name}>
                <i aria-hidden="true">/</i>
                {c.path ? <Link to={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              </span>
            ))}
          </nav>
        )}
        <p className="wc-eyebrow">{eyebrow}</p>
        <h1 className="wc-hero__title">{title}</h1>
        {lead && <p className="wc-hero__lead">{lead}</p>}
        {children && <div className="wc-hero__actions">{children}</div>}
      </div>
    </section>
  )
}

/** A question as the heading, the direct answer right under it. */
export function Answer({ question, answer, children }: { question: string; answer: string; children?: ReactNode }) {
  return (
    <section className="wc-answer">
      <div className="lp-wrap wc-answer__grid">
        <h2 className="wc-answer__q fade-anim">{question}</h2>
        <div className="fade-anim">
          <p className="wc-answer__a">{answer}</p>
          {children}
        </div>
      </div>
    </section>
  )
}

/** All answers stay in the DOM so crawlers and assistants can read them. */
export function FaqList({ faqs, title = 'Questions, answered.', dark = false }: { faqs: Faq[]; title?: string; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className={`wc-faq${dark ? ' wc-faq--dark' : ''}`}>
      <div className="lp-wrap wc-faq__grid">
        <h2 className="wc-h2 fade-anim">{title}</h2>
        <div className="wc-faq__list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`wc-faq__item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                    <span>{f.q}</span>
                    <i aria-hidden="true">+</i>
                  </button>
                </h3>
                <div className="wc-faq__panel"><div><p>{f.a}</p></div></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/** Tall image doorways: one per open Wall, then nameless ones for Walls still being built. */
export function WallDoors({ exclude, heading = 'h3' }: { exclude?: string; heading?: 'h2' | 'h3' }) {
  const H = heading
  return (
    <div className="wc-doors">
      {LIVE_WALLS.filter((w) => w.slug !== exclude).map((w) => (
        <Link key={w.slug} to={w.path} className="wc-door" style={{ ['--accent' as string]: w.accent }} data-cursor-text="Enter">
          <img src={w.image} alt={w.alt} loading="lazy" />
          <div className="wc-door__body">
            <H>{w.name}</H>
            <p>{w.tagline}</p>
          </div>
        </Link>
      ))}
      {BUILDING_WALLS.map((b) => (
        <div key={b.image} className={`wc-door wc-door--building wc-door--${b.stage}`}>
          <img src={b.image} alt={b.alt} loading="lazy" />
          <div className="wc-door__body">
            <span className="wc-door__tag">{b.tag}</span>
            <H>{b.title}</H>
            <p>A new Wall is on its way.</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function CtaBand({
  title, text, to = '/contact', label = 'Start a conversation', image = '/img/v2/contact.webp',
}: { title: string; text?: string; to?: string; label?: string; image?: string }) {
  return (
    <section className="wc-cta">
      <div className="wc-cta__copy">
        <h2 className="fade-anim">{title}</h2>
        {text && <p className="fade-anim">{text}</p>}
        <div className="fade-anim"><Btn to={to} tone="dark">{label}</Btn></div>
      </div>
      <div className="wc-cta__img wc-parallax">
        <img src={image} alt="" loading="lazy" />
      </div>
    </section>
  )
}
