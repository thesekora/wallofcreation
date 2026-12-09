import { Link } from 'react-router-dom'
import { Arrow, Btn, FaqList, pad2, scrollToId, WallDoors } from '@/components/site/blocks'
import { FINANCE_FAQ, FINANCE_STEPS, PILLARS } from '@/data/finance'
import { getWall } from '@/data/walls'
import { useSeo, webPageLd, breadcrumbLd, faqLd, serviceLd, SITE_URL } from '@/lib/seo'

const CONTACT = '/contact?need=Finance'

const jump = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault()
  scrollToId(id)
}

export default function FinanceWall() {
  const wall = getWall('finance')!
  useSeo({
    title: 'Wall of Finance: Accounting, Tax & Virtual CFO in India',
    description:
      'Bookkeeping, GST, income tax, TDS and compliance support, with virtual CFO advisory, from Wall of Finance. Part of Wall of Creation, India.',
    path: wall.path,
    image: wall.image,
    jsonLd: [
      webPageLd(wall.path, 'Wall of Finance'),
      breadcrumbLd([{ name: 'Walls', path: '/walls' }, { name: wall.name, path: wall.path }]),
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_URL}${wall.path}#wall`,
        name: wall.name,
        url: `${SITE_URL}${wall.path}`,
        description: wall.desc,
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
      },
      ...PILLARS.map((p) => serviceLd(`${wall.path}#${p.id}`, p.title, p.line, p.items.map((i) => i.name))),
      faqLd(FINANCE_FAQ),
    ],
  })

  return (
    <div className="fin">
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="fin-hero" data-cursor-color="#FFFFFF">
        <img src={wall.image} alt={wall.alt} fetchPriority="high" />
        <div className="fin-hero__shade" />
        <div className="fin-hero__body lp-wrap">
          <nav className="wc-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span><i aria-hidden="true">/</i><Link to="/walls">Walls</Link></span>
            <span><i aria-hidden="true">/</i><span aria-current="page">Finance</span></span>
          </nav>
          <p className="fin-hero__name">Wall of Finance</p>
          <h1>Books in order.<br />Tax under control.</h1>
          <p className="fin-hero__lead">
            Accounting, tax and compliance support and CFO advisory for businesses that want clean books and fewer surprises.
          </p>
          <div className="wc-hero__actions">
            <Btn to={CONTACT} tone="accent">Talk to Wall of Finance</Btn>
          </div>
        </div>
        <div className="fin-index">
          {PILLARS.map((p, i) => (
            <a key={p.id} href={`#${p.id}`} onClick={jump(p.id)}>
              <span>{pad2(i + 1)}</span>
              <strong>{p.verb}</strong>
              <em>{p.title}</em>
              <Arrow />
            </a>
          ))}
        </div>
      </section>

      {/* ── Plain answer ───────────────────────────────────────────── */}
      <section className="fin-intro">
        <div className="lp-wrap">
          <h2 className="fin-intro__q fade-anim">What is Wall of Finance?</h2>
          <p className="fin-intro__a fade-anim">
            Wall of Creation’s accounting and tax Wall. We <b>keep</b> your books current, help you <b>file</b> what is due and help you <b>plan</b> what to do next.
          </p>
        </div>
      </section>

      {/* ── Three pillars ──────────────────────────────────────────── */}
      {PILLARS.map((p, i) => (
        <section key={p.id} id={p.id} className={`fin-pillar${i % 2 ? ' fin-pillar--flip' : ''}`}>
          <div className="fin-pillar__img wc-parallax">
            <img src={p.image} alt={p.alt} loading="lazy" />
            <span className="fin-pillar__verb" aria-hidden="true">{p.verb}</span>
          </div>
          <div className="fin-pillar__body">
            <p className="fin-pillar__num fade-anim">{pad2(i + 1)} / {pad2(PILLARS.length)}</p>
            <h2 className="fade-anim">{p.title}</h2>
            <p className="fin-pillar__line fade-anim">{p.line}</p>
            <ul className="fin-ledger">
              {p.items.map((it) => (
                <li key={it.name} className="fade-anim">
                  <h3>{it.name}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
            <p className="fin-pillar__when fade-anim">
              <span>Choose this when</span>
              {p.when}
            </p>
          </div>
        </section>
      ))}

      {/* ── Band ───────────────────────────────────────────────────── */}
      <section className="fin-band" data-cursor-color="#FFFFFF">
        <div className="wc-parallax">
          <img src="/img/v2/fin-band.webp" alt="Terracotta arches reflected in still water at sunrise" loading="lazy" />
        </div>
        <p className="fade-anim">Keep it.<br />File it.<br />Plan it.</p>
      </section>

      {/* ── Which one ──────────────────────────────────────────────── */}
      <section className="fin-pick">
        <div className="lp-wrap">
          <h2 className="wc-h2 fade-anim">Which service do you need?</h2>
          <table className="fin-table fade-anim">
            <thead>
              <tr><th scope="col">If this sounds like you</th><th scope="col">Start with</th></tr>
            </thead>
            <tbody>
              {PILLARS.map((p) => (
                <tr key={p.id}>
                  <td>{p.when}</td>
                  <td>
                    <a href={`#${p.id}`} onClick={jump(p.id)}>{p.title} <Arrow /></a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── How we work ────────────────────────────────────────────── */}
      <section className="fin-steps">
        <div className="lp-wrap">
          <h2 className="wc-h2 fade-anim">How we work with you.</h2>
          <ol>
            {FINANCE_STEPS.map((s, i) => (
              <li key={s.title} className="fade-anim">
                <span aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList faqs={FINANCE_FAQ} title="Finance questions, answered." dark />

      <section className="wc-more wc-more--dark">
        <div className="lp-wrap">
          <h2 className="wc-h2 fade-anim">The other Walls.</h2>
          <WallDoors exclude="finance" />
        </div>
      </section>

      <section className="fin-cta">
        <div className="lp-wrap">
          <h2 className="fade-anim">Bring us the books you keep putting off.</h2>
          <div className="fade-anim"><Btn to={CONTACT} tone="dark">Talk to Wall of Finance</Btn></div>
        </div>
      </section>
    </div>
  )
}
