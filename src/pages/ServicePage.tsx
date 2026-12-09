import { Link, Navigate, useParams } from 'react-router-dom'
import { Answer, Btn, CtaBand, FaqList, Hero, pad2 } from '@/components/site/blocks'
import { getService, SERVICES } from '@/data/services'
import { useSeo, webPageLd, breadcrumbLd, faqLd, serviceLd } from '@/lib/seo'

export default function ServicePage() {
  const { slug = '' } = useParams()
  const s = getService(slug)

  useSeo({
    title: s?.seoTitle ?? 'Services',
    description: s?.meta ?? '',
    path: s?.path ?? '/services',
    image: s?.image,
    jsonLd: s
      ? [
          webPageLd(s.path, s.title),
          breadcrumbLd([{ name: 'Services', path: '/services' }, { name: s.title, path: s.path }]),
          serviceLd(s.path, s.title, s.answer, s.scope.map((x) => x.name)),
          faqLd(s.faqs),
        ]
      : undefined,
  })

  if (!s) return <Navigate to="/services" replace />
  if (s.path !== `/services/${s.slug}`) return <Navigate to={s.path} replace />

  const contact = `/contact?need=${encodeURIComponent(s.title)}`
  const at = SERVICES.indexOf(s)
  const next = [1, 2, 3].map((n) => SERVICES[(at + n) % SERVICES.length])

  return (
    <>
      <Hero
        image={s.image}
        alt={s.alt}
        eyebrow={s.title}
        title={s.headline}
        crumbs={[{ name: 'Services', path: '/services' }, { name: s.title }]}
      >
        <Btn to={contact} tone="accent">{`Talk to us about ${s.title}`}</Btn>
      </Hero>

      <Answer question={`What does our ${s.title.toLowerCase().replace('it services', 'IT services')} work cover?`} answer={s.answer} />

      <section className="wc-tiles" style={{ ['--bg' as string]: s.bg, ['--fg' as string]: s.fg }}>
        <div className="lp-wrap">
          <h2 className="wc-h2 fade-anim">What you get.</h2>
          <ul>
            {s.scope.map((item, i) => (
              <li key={item.name} className="fade-anim">
                <span aria-hidden="true">{pad2(i + 1)}</span>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wc-fit">
        <div className="lp-wrap wc-fit__grid">
          <h2 className="wc-h2 fade-anim">This is for you if…</h2>
          <ul>
            {s.forYou.map((t) => <li key={t} className="fade-anim">{t}</li>)}
          </ul>
        </div>
      </section>

      <FaqList faqs={s.faqs} />

      <section className="wc-more">
        <div className="lp-wrap">
          <h2 className="wc-h2 fade-anim">More we can do.</h2>
          <div className="wc-cards">
            {next.map((n) => (
              <Link key={n.slug} to={n.path} className="wc-card" data-cursor-text="View">
                <div><img src={n.image} alt={n.alt} loading="lazy" /></div>
                <h3>{n.title}</h3>
                <p>{n.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Have a brief? Send it." text="A few lines is enough. We will take it from there." to={contact} />
    </>
  )
}
