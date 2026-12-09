import { Link } from 'react-router-dom'
import { Arrow, CtaBand, FaqList, Hero, pad2 } from '@/components/site/blocks'
import { WALLS } from '@/data/walls'
import { useSeo, webPageLd, breadcrumbLd, faqLd, SITE_URL } from '@/lib/seo'

const FAQ = [
  {
    q: 'What is a Wall?',
    a: 'A Wall is a specialized business within the Wall of Creation ecosystem, with its own expertise, identity and purpose.',
  },
  {
    q: 'Which Walls are open today?',
    a: 'Wall of Finance, Wall of IoT and Wall of Asset Management. More Walls are being built.',
  },
  {
    q: 'Which Wall should I choose?',
    a: 'Choose Wall of Finance for accounting, tax and money decisions, Wall of IoT for connected devices and automation, and Wall of Asset Management for tracking and managing what your business owns.',
  },
]

export default function Walls() {
  useSeo({
    title: 'Our Walls: Finance, IoT & Asset Management',
    description:
      'Explore the Walls of Wall of Creation: Wall of Finance, Wall of IoT and Wall of Asset Management. Specialized businesses, one ecosystem.',
    path: '/walls',
    image: '/img/v2/walls.webp',
    jsonLd: [
      {
        ...webPageLd('/walls', 'The Walls of Wall of Creation', 'CollectionPage'),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: WALLS.map((w, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'Organization', name: w.name, description: w.desc, url: `${SITE_URL}${w.path}`, parentOrganization: { '@id': `${SITE_URL}/#organization` } },
          })),
        },
      },
      breadcrumbLd([{ name: 'Walls', path: '/walls' }]),
      faqLd(FAQ),
    ],
  })

  return (
    <>
      <Hero
        image="/img/v2/walls.webp"
        alt="Three tall arched openings glowing warmly in a long deep teal wall"
        eyebrow="Explore our Walls"
        title="Three doors. Pick yours."
        lead="Different problems. Different expertise. One ecosystem."
        crumbs={[{ name: 'Walls' }]}
      />

      {WALLS.map((w, i) => (
        <section key={w.slug} className="wc-wallrow" style={{ ['--accent' as string]: w.accent }}>
          <Link to={w.path} data-cursor-text="Enter" data-cursor-color="#FFFFFF">
            <div className="wc-wallrow__img wc-parallax"><img src={w.image} alt={w.alt} loading="lazy" /></div>
            <div className="wc-wallrow__body lp-wrap">
              <span>{pad2(i + 1)}</span>
              <h2 className="fade-anim">{w.name}</h2>
              <p className="fade-anim">{w.desc}</p>
              <em className="fade-anim">Enter the Wall <Arrow /></em>
            </div>
          </Link>
        </section>
      ))}

      <section className="wc-split">
        <div className="wc-split__img wc-parallax">
          <img src="/img/v2/svc-product.webp" alt="A terracotta lamp prototype being refined by hand" loading="lazy" />
        </div>
        <div className="wc-split__body">
          <p className="wc-eyebrow">Also under the roof</p>
          <h2 className="fade-anim">Sekora</h2>
          <p className="fade-anim">Our manufacturing division: premium desk essentials 3D-printed in plant-based PLA, plus corporate gifting, white-label products and rapid prototyping.</p>
          <div className="fade-anim"><Link to="/sekora" className="wc-btn wc-btn--dark"><span>Visit Sekora</span><Arrow /></Link></div>
        </div>
      </section>

      <FaqList faqs={FAQ} />

      <CtaBand title="The wall is still being built." text="Have a problem none of these cover? Tell us about it." />
    </>
  )
}
