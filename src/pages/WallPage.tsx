import { Navigate } from 'react-router-dom'
import { Answer, Btn, CtaBand, FaqList, Hero, pad2, WallDoors } from '@/components/site/blocks'
import { getWall } from '@/data/walls'
import { useSeo, webPageLd, breadcrumbLd, faqLd, serviceLd, SITE_URL } from '@/lib/seo'

export default function WallPage({ slug }: { slug: string }) {
  const wall = getWall(slug)
  const p = wall?.page

  useSeo({
    title: p?.seoTitle ?? 'Walls',
    description: p?.meta ?? '',
    path: wall?.path ?? '/walls',
    image: wall?.image,
    jsonLd: wall && p
      ? [
          webPageLd(wall.path, wall.name),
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
          serviceLd(wall.path, wall.name, p.answer, p.capabilities.map((c) => c.title)),
          faqLd(p.faqs),
        ]
      : undefined,
  })

  if (!wall || !p) return <Navigate to="/walls" replace />
  const contact = `/contact?need=${encodeURIComponent(p.contactNeed)}`

  return (
    <div style={{ ['--accent' as string]: wall.accent }}>
      <Hero
        image={wall.image}
        alt={wall.alt}
        eyebrow={wall.name}
        title={p.headline}
        lead={wall.desc}
        crumbs={[{ name: 'Walls', path: '/walls' }, { name: wall.name }]}
      >
        <Btn to={contact} tone="accent">{`Talk to ${wall.name}`}</Btn>
      </Hero>

      <Answer question={p.question} answer={p.answer} />

      <section className="wc-flow">
        <div className="lp-wrap">
          <h2 className="wc-h2 fade-anim">{p.flowTitle}</h2>
          <ol style={{ ['--n' as string]: p.flow.length }}>
            {p.flow.map((f, i) => (
              <li key={f.title} className="fade-anim">
                <span aria-hidden="true">{pad2(i + 1)}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wc-mosaic">
        <div className="wc-mosaic__img wc-mosaic__img--a wc-parallax">
          <img src={p.images[0].src} alt={p.images[0].alt} loading="lazy" />
        </div>
        {p.capabilities.map((c, i) => (
          <div key={c.title} className={`wc-mosaic__tile wc-mosaic__tile--${i}`}>
            <h2 className="fade-anim">{c.title}</h2>
            <p className="fade-anim">{c.text}</p>
          </div>
        ))}
        <div className="wc-mosaic__img wc-mosaic__img--b wc-parallax">
          <img src={p.images[1].src} alt={p.images[1].alt} loading="lazy" />
        </div>
      </section>

      <FaqList faqs={p.faqs} />

      <section className="wc-more">
        <div className="lp-wrap">
          <h2 className="wc-h2 fade-anim">The other Walls.</h2>
          <WallDoors exclude={wall.slug} />
        </div>
      </section>

      <CtaBand title={`Start with ${wall.name}.`} text="Tell us what you want to see, connect or control." to={contact} />
    </div>
  )
}
