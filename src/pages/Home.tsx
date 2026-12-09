import { Link } from 'react-router-dom'
import { ScrollSmoother } from '@/lib/gsap'
import { Arrow, CtaBand, FaqList, pad2, WallDoors } from '@/components/site/blocks'
import { SERVICES } from '@/data/services'
import { useSeo, webPageLd, faqLd } from '@/lib/seo'

const WHY = [
  { title: 'Foundation', text: 'Every creation needs something strong to stand on.', image: '/img/v2/why-foundation.webp', alt: 'A trowel on the first courses of terracotta bricks' },
  { title: 'Focus', text: 'Every Wall exists to solve a specific problem.', image: '/img/v2/why-focus.webp', alt: 'A single blade of light crossing a floor towards a terracotta sphere' },
  { title: 'Possibility', text: 'Every Wall creates a new space for ideas to become real.', image: '/img/v2/why-possibility.webp', alt: 'An arched doorway in a terracotta wall opening onto a desert' },
]

const FAQ = [
  {
    q: 'What does Wall of Creation do?',
    a: 'Wall of Creation provides design, marketing, events, web development, product development, finance and IT services, and is the company behind the Walls.',
  },
  {
    q: 'What are the Walls?',
    a: 'Walls are specialized businesses within Wall of Creation. Wall of Finance is open today, and more Walls are being built.',
  },
  {
    q: 'Where is Wall of Creation based?',
    a: 'Wall of Creation is based in India and works with clients anywhere.',
  },
]

export default function Home() {
  useSeo({
    raw: true,
    title: 'Wall of Creation: Design, Marketing, Technology & Finance, India',
    description:
      'Design, marketing, events, web, product, finance and IT services from Wall of Creation. Based in India, working worldwide. One wall, many possibilities.',
    path: '/',
    jsonLd: [webPageLd('/', 'Wall of Creation: One Wall. Many Possibilities.'), faqLd(FAQ)],
  })

  const scrollOn = () => {
    const sm = ScrollSmoother.get()
    const y = window.innerHeight * 0.9
    if (sm) sm.scrollTo(y, true)
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <>
      {/* ── Hero + services: one pinned strip that scrolls sideways ─── */}
      <section className="hs" id="top">
        <div className="hs-track">
          {/* Hero */}
          <div className="hs-hero" data-cursor-color="#FFFFFF">
            <video src="/video/hero-walls.mp4" poster="/video/hero-walls-poster.jpg" autoPlay loop muted playsInline preload="auto" aria-hidden="true" />
            <div className="hs-hero__shade" />
            <div className="hs-dim" />
            <div className="hs-hero__body">
              <p className="hs-hero__eyebrow fade-anim" data-delay="0.7" data-offset="0">A design, marketing and technology company in India</p>
              <h1 className="hs-hero__title">
                <span className="hs-hero__line"><span>We build walls </span></span>
                <span className="hs-hero__line"><span>for what’s <em>next.</em></span></span>
              </h1>
              <div className="hs-hero__foot fade-anim" data-delay="1.3" data-offset="0">
                <p>Design, marketing, technology and finance, built on one foundation.</p>
                <div className="hs-hero__actions">
                  <Link to="/walls" className="hs-hero__btn">Explore our Walls</Link>
                  <Link to="/contact" className="hs-hero__btn hs-hero__btn--ghost">Start a project</Link>
                </div>
                <button type="button" onClick={scrollOn} className="hs-hero__scroll">
                  Scroll to explore <i aria-hidden="true"><Arrow /></i>
                </button>
              </div>
            </div>
          </div>

          {/* Service panels */}
          {SERVICES.map((s, i) => (
            <article key={s.slug} className="hs-panel" style={{ ['--bg' as string]: s.bg, ['--fg' as string]: s.fg }}>
              <Link to={s.path} className="hs-panel__img" data-cursor-text="Explore" aria-label={`Explore ${s.title}`}>
                <img src={s.image} alt={s.alt} loading="eager" />
              </Link>
              <div className="hs-panel__info">
                <ul className="hs-panel__links">
                  {s.scope.slice(0, 4).map((t) => (
                    <li key={t.name}><Link to={s.path}><span>{t.name}</span><i aria-hidden="true">›</i></Link></li>
                  ))}
                </ul>
                <Link to={s.path} className="hs-panel__plus" aria-label={`More about ${s.title}`} />
                <h2 className="hs-panel__title">{s.title}</h2>
                <p className="hs-panel__tag">{s.tagline}</p>
                <span className="hs-panel__count">{i + 1}/{SERVICES.length}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Statement ──────────────────────────────────────────────── */}
      <section className="lp-statement" id="idea">
        <div className="lp-wrap">
          <h2 className="lp-statement__title fade-anim">
            One Wall. Many Possibilities.<br />Focused Teams. Specialized Walls.
          </h2>
          <div className="lp-statement__row">
            <p className="lp-small fade-anim">Foundation. Focus.<br />Possibility.</p>
            <div className="fade-anim">
              <p className="lp-statement__text">
                Wall of Creation is a design, marketing and technology company based in India, and the company behind a growing ecosystem of specialized businesses called Walls.
              </p>
              <Link to="/about" className="lp-arrowlink"><span>More about us</span><i aria-hidden="true"><Arrow /></i></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── The Walls ──────────────────────────────────────────────── */}
      <section className="wc-more wc-more--dark" id="walls">
        <div className="lp-wrap">
          <div className="wc-more__head">
            <h2 className="wc-display fade-anim">Explore our Walls</h2>
            <Link to="/walls" className="lp-arrowlink fade-anim"><span>All Walls</span><i aria-hidden="true"><Arrow /></i></Link>
          </div>
          <WallDoors />
        </div>
      </section>

      {/* ── Why a Wall? ────────────────────────────────────────────── */}
      <section className="wc-why" id="why-wall">
        <div className="lp-wrap">
          <h2 className="wc-display fade-anim">Why a “Wall”?</h2>
          <div className="wc-why__grid">
            {WHY.map((w, i) => (
              <figure key={w.title}>
                <div className="wc-why__img wc-parallax"><img src={w.image} alt={w.alt} loading="lazy" /></div>
                <figcaption className="fade-anim">
                  <span>{pad2(i + 1)}</span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FaqList faqs={FAQ} />

      <CtaBand title="Which Wall are you looking for?" text="Tell us what you are building. We will point you to the right team." />
    </>
  )
}
