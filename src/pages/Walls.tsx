import { Link } from 'react-router-dom'
import { Arrow, CtaBand, FaqList, Hero, pad2 } from '@/components/site/blocks'
import { BUILDING_WALLS, LIVE_WALLS } from '@/data/walls'
import { useSeo, webPageLd, breadcrumbLd, faqLd, SITE_URL } from '@/lib/seo'

const FAQ = [
  {
    q: 'What is a Wall?',
    a: 'A Wall is a specialized business within the Wall of Creation ecosystem, with its own expertise, identity and purpose.',
  },
  {
    q: 'Which Walls are open today?',
    a: 'Wall of Finance is open today. More Walls are being built, and we will announce each one when it opens.',
  },
  {
    q: 'Which Wall should I choose?',
    a: 'Choose Wall of Finance for accounting, tax and money decisions. For design, marketing, events, web, product or IT work, Wall of Creation’s own teams can help; start with a message to us.',
  },
]

export default function Walls() {
  useSeo({
    title: 'Our Walls: Wall of Finance Is Open',
    description:
      'Wall of Finance is open, and more Walls are being built. Explore the specialized businesses of Wall of Creation, each focused on one kind of work.',
    path: '/walls',
    image: '/img/v2/walls.webp',
    jsonLd: [
      {
        ...webPageLd('/walls', 'The Walls of Wall of Creation', 'CollectionPage'),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: LIVE_WALLS.map((w, i) => ({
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
        alt="Tall arched openings glowing warmly in a long deep teal wall"
        eyebrow="Explore our Walls"
        title="The first door is open."
        lead="Wall of Finance is open. More Walls are being built."
        crumbs={[{ name: 'Walls' }]}
      />

      {LIVE_WALLS.map((w, i) => (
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

      <section className="wc-wallrow wc-wallrow--building" style={{ ['--accent' as string]: '#D9A46A' }}>
        <div>
          <div className="wc-wallrow__img wc-parallax"><img src={BUILDING_WALLS[0].image} alt={BUILDING_WALLS[0].alt} loading="lazy" /></div>
          <div className="wc-wallrow__body lp-wrap">
            <span>Under construction</span>
            <h2 className="fade-anim">More Walls are being built.</h2>
            <p className="fade-anim">Each new Wall opens with its own name and purpose. We will announce them here as they are ready.</p>
          </div>
        </div>
      </section>

      <section className="wc-split">
        <div className="wc-split__img wc-parallax">
          <img src="/img/v2/svc-product.webp" alt="A terracotta lamp prototype being refined by hand" loading="lazy" />
        </div>
        <div className="wc-split__body">
          <p className="wc-eyebrow">Also under the roof</p>
          <h2 className="fade-anim">Sekora</h2>
          <p className="fade-anim">Our manufacturing division: premium desk essentials 3D printed in PLA made from plants, plus corporate gifting, white label products and rapid prototyping.</p>
          <div className="fade-anim"><Link to="/sekora" className="wc-btn wc-btn--dark"><span>Visit Sekora</span><Arrow /></Link></div>
        </div>
      </section>

      <FaqList faqs={FAQ} />

      <CtaBand title="The wall is still being built." text="Have a problem none of these cover? Tell us about it." />
    </>
  )
}
