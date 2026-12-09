import { Link } from 'react-router-dom'
import { CtaBand, Hero, pad2 } from '@/components/site/blocks'
import { SERVICES } from '@/data/services'
import { useSeo, webPageLd, breadcrumbLd, SITE_URL } from '@/lib/seo'

export default function Services() {
  useSeo({
    title: 'Services: Design, Marketing, Web, Finance & IT in India',
    description:
      'Design, marketing, events, web development, product development, finance and IT services from Wall of Creation. Based in India, working worldwide.',
    path: '/services',
    image: '/img/v2/why-possibility.webp',
    jsonLd: [
      {
        ...webPageLd('/services', 'Services', 'CollectionPage'),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: SERVICES.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'Service', name: s.title, description: s.answer, url: `${SITE_URL}${s.path}`, provider: { '@id': `${SITE_URL}/#organization` } },
          })),
        },
      },
      breadcrumbLd([{ name: 'Services', path: '/services' }]),
    ],
  })

  return (
    <>
      <Hero
        size="short"
        image="/img/v2/why-possibility.webp"
        alt="An arched doorway in a terracotta wall opening onto a calm desert"
        eyebrow="Services"
        title="Everything a growing brand needs."
        lead="One team for design, marketing, events, web, product, finance and IT."
        crumbs={[{ name: 'Services' }]}
      />

      <section className="wc-svcgrid">
        {SERVICES.map((s, i) => (
          <Link
            key={s.slug}
            id={s.slug}
            to={s.path}
            className="wc-svc"
            style={{ ['--bg' as string]: s.bg, ['--fg' as string]: s.fg }}
            data-cursor-text="View"
          >
            <div className="wc-svc__img"><img src={s.image} alt={s.alt} loading={i < 2 ? 'eager' : 'lazy'} /></div>
            <div className="wc-svc__body">
              <span>{pad2(i + 1)}</span>
              <h2>{s.title}</h2>
              <p>{s.summary}</p>
            </div>
          </Link>
        ))}
      </section>

      <CtaBand title="Not sure which one you need?" text="Describe the problem. We will point you to the right team or Wall." />
    </>
  )
}
