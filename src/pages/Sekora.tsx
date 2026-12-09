import { useEffect, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useSeo, SITE_URL } from '@/lib/seo'

// ─── Sekora — the manufacturing division of Wall of Creation ────────────────
// Deliberately a different world from the rest of the site: its own dark,
// cinematic system (see sekora.css), its own nav and footer (Layout hides the
// WOC chrome on this route), and almost no body copy — the page is meant to be
// felt, not read.

const OFFERINGS = [
  { num: '01', title: 'Corporate Gifting', line: 'Branded desk kits, produced in batches' },
  { num: '02', title: 'White Label', line: 'Your brand on the Sekora product line' },
  { num: '03', title: 'Rapid Prototyping', line: 'Small batch printing, samples in days' },
  { num: '04', title: 'Sustainable Parts', line: 'Components with a smaller carbon footprint, in PLA made from plants' },
]

const NUMBERS = [
  { value: '60%', label: 'Lower carbon' },
  { value: '6+', label: 'Months of stress testing' },
  { value: '4.9★', label: 'Average product rating' },
]

const STEPS = [
  { num: '01', title: 'Brief', line: 'Volume, use case, brand specs.' },
  { num: '02', title: 'Spec', line: 'Material, finish and tolerance, locked.' },
  { num: '03', title: 'Sample', line: 'A physical sample, before production.' },
  { num: '04', title: 'Ship', line: 'Printed, packed, on your timeline.' },
]

const STRIP = ['PLA made from plants', 'Our own printing', 'Made in India', 'Designed for order']

type EnquiryData = { name: string; email: string; company: string; volume: string; message: string }
const EMPTY: EnquiryData = { name: '', email: '', company: '', volume: '', message: '' }
const VOLUMES = ['1 to 50', '51 to 250', '251 to 1,000', '1,000+']

export default function Sekora() {
  useSeo({
    raw: true,
    title: 'Sekora for Business: Corporate Gifting & Prototyping',
    description:
      'Sekora, the manufacturing division of Wall of Creation, prints premium desk essentials in 3D using PLA made from plants. Order in bulk for corporate gifting, white label products and rapid prototyping.',
    path: '/sekora',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${SITE_URL}/sekora#webpage`,
      url: `${SITE_URL}/sekora`,
      name: 'Sekora for Business',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: {
        '@type': 'Brand',
        name: 'Sekora',
        url: 'https://thesekora.com',
        slogan: 'Designed for order',
        description: 'Premium workspace essentials, 3D printed in PLA made from plants, in India.',
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
      },
    },
  })
  const [intro, setIntro] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    setIntro(!document.querySelector('.rx-preloader'))
  }, [])
  const fxRef = useRef<HTMLDivElement>(null)

  // Page-wide ember glow that follows the cursor
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = fxRef.current
      if (!el) return
      el.style.setProperty('--mx', `${e.clientX}px`)
      el.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  // Entry iris plays once, then unmounts
  useEffect(() => {
    if (!intro) return
    const t = setTimeout(() => setIntro(false), 2000)
    return () => clearTimeout(t)
  }, [intro])

  return (
    <div className="sk">
      {mounted && createPortal(
        <>
          <div ref={fxRef} className="sk-fx" aria-hidden="true" />
          <SkNav />
          {intro && <div className="sk-iris" aria-hidden="true" />}
        </>,
        document.body,
      )}

      {/* ── Hero ── */}
      <section className="sk-hero">
        <video className="sk-hero__video" src="/sekora/hero.mp4" autoPlay loop muted playsInline preload="auto" aria-hidden="true" />
        <div className="sk-hero__shade" />
        <div className="sk-hero__inner">
          <p className="sk-eyebrow fade-anim" data-delay="0.6">For business</p>
          <img className="sk-hero__mark fade-anim" data-delay="0.7" src="/sekora/mark.svg" alt="" />
          <h1 className="sk-hero__word char-anim" data-delay="0.8" data-translatey="40" data-stagger="0.06">SEKORA</h1>
          <p className="sk-sr">Sekora for Business: corporate gifting, white label products, rapid prototyping and sustainable PLA components made from plants, from Wall of Creation.</p>
          <p className="sk-hero__tag fade-anim" data-delay="1.2">Designed for order</p>
          <div className="sk-hero__cta fade-anim" data-delay="1.4">
            <Link to="/sekora#sk-enquire" className="sk-btn sk-btn--solid">Request a quote</Link>
            <a href="https://thesekora.com" target="_blank" rel="noopener noreferrer" className="sk-btn sk-btn--ghost">Visit the store ↗</a>
          </div>
        </div>
        <div className="sk-hero__scroll" aria-hidden="true"><i /></div>
      </section>

      {/* ── Strip ── */}
      <section className="sk-strip" aria-hidden="true">
        <div className="sk-strip__track">
          {[...STRIP, ...STRIP, ...STRIP, ...STRIP].map((w, i) => (
            <span key={i} className={i % 2 ? 'is-solid' : ''}>{w}<b>✦</b></span>
          ))}
        </div>
      </section>

      {/* ── Offerings ── */}
      <section id="sk-offerings" className="sk-block">
        <div className="sk-wrap">
          <h2 className="sk-h fade-anim">Built for <br /><span className="o">business</span></h2>
          <ul className="sk-rows">
            {OFFERINGS.map((o) => (
              <li key={o.num} className="sk-row fade-anim">
                <Link to="/sekora#sk-enquire">
                  <span className="sk-row__num">{o.num}</span>
                  <span className="sk-row__title">{o.title}</span>
                  <span className="sk-row__line">{o.line}</span>
                  <span className="sk-row__go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17 17 7M8.5 7H17v8.5" /></svg></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Numbers ── */}
      <section className="sk-block sk-numbers">
        <div className="sk-wrap sk-numbers__grid">
          {NUMBERS.map((n) => (
            <div key={n.label} className="fade-anim">
              <strong>{n.value}</strong>
              <span>{n.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Process ── */}
      <section id="sk-process" className="sk-block">
        <div className="sk-wrap">
          <h2 className="sk-h fade-anim">Brief to <br /><span className="o">box</span></h2>
          <ol className="sk-steps">
            {STEPS.map((s) => (
              <li key={s.num} className="fade-anim">
                <span className="sk-steps__num">{s.num}</span>
                <strong>{s.title}</strong>
                <span>{s.line}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Enquiry ── */}
      <Enquiry />

      {/* ── Footer ── */}
      <footer className="sk-foot">
        <div className="sk-wrap sk-foot__row">
          <img src="/sekora/mark.svg" alt="Sekora" />
          <Link to="/">← Wall of Creation</Link>
          <a href="https://thesekora.com" target="_blank" rel="noopener noreferrer">thesekora.com ↗</a>
          <span>© 2026 Sekora · A division of Wall of Creation™</span>
        </div>
      </footer>
    </div>
  )
}

function SkNav() {
  return (
    <nav className="sk-nav" aria-label="Sekora">
      <Link to="/" className="sk-nav__back" aria-label="Back to Wall of Creation">← WOC</Link>
      <Link to="/sekora" className="sk-nav__mark" aria-label="Sekora"><img src="/sekora/mark.svg" alt="" /></Link>
      <Link to="/sekora#sk-offerings">Offerings</Link>
      <Link to="/sekora#sk-process">Process</Link>
      <Link to="/sekora#sk-enquire" className="sk-nav__cta">Request a quote</Link>
    </nav>
  )
}

function Enquiry() {
  const [data, setData] = useState<EnquiryData>(EMPTY)
  const [sent, setSent] = useState(false)
  const set = (k: keyof EnquiryData) => (e: { target: { value: string } }) => setData((d) => ({ ...d, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
    const subject = encodeURIComponent(`Sekora business inquiry: ${data.company || data.name}`)
    const body = encodeURIComponent(
      `Name: ${data.name}\nWork email: ${data.email}\nCompany: ${data.company || 'Not given'}\nEstimated volume: ${data.volume || 'Not given'}\n\nWhat they need:\n${data.message || 'Not given'}`,
    )
    window.location.href = `mailto:hello@wallofcreation.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="sk-enquire" className="sk-block sk-enquire">
      <div className="sk-wrap">
        <h2 className="sk-h sk-h--xl fade-anim">Let’s print <br /><span className="o">something.</span></h2>

        {sent ? (
          <p className="sk-sent fade-anim">Your email app should be open. Hit send and we’ll be in touch. ✓</p>
        ) : (
          <form className="sk-form fade-anim" onSubmit={submit}>
            <label><span>Name</span><input required value={data.name} onChange={set('name')} placeholder="Your name" /></label>
            <label><span>Work email</span><input required type="email" value={data.email} onChange={set('email')} placeholder="you@company.com" /></label>
            <label><span>Company</span><input value={data.company} onChange={set('company')} placeholder="Company" /></label>
            <div className="sk-form__vol">
              <span>Volume</span>
              <div>
                {VOLUMES.map((v) => (
                  <button key={v} type="button" className={data.volume === v ? 'is-on' : ''} onClick={() => setData((d) => ({ ...d, volume: v }))}>{v}</button>
                ))}
              </div>
            </div>
            <label className="sk-form__wide"><span>What do you need?</span><textarea rows={3} value={data.message} onChange={set('message')} placeholder="A line or two." /></label>
            <button type="submit" className="sk-btn sk-btn--solid sk-form__send">Send inquiry →</button>
          </form>
        )}
      </div>
    </section>
  )
}
