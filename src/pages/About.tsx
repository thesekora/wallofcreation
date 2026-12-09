import { Answer, Btn, CtaBand, FaqList, Hero, pad2, WallDoors } from '@/components/site/blocks'
import { useSeo, webPageLd, breadcrumbLd, faqLd } from '@/lib/seo'

const ROLE = [
  { title: 'Vision', text: 'We set the long-term direction every Wall builds toward.', bg: '#123B3A', fg: '#FFFFFF' },
  { title: 'Foundation', text: 'We provide the philosophy, standards and shared technology each Wall can build on.', bg: '#B5502E', fg: '#FFFFFF' },
  { title: 'Ecosystem', text: 'We introduce new Walls over time, each with its own name and purpose.', bg: '#EADBC8', fg: '#061919' },
  { title: 'Independence', text: 'Every Wall runs with its own expertise and identity, so it can grow at its own pace.', bg: '#5F756A', fg: '#FFFFFF' },
]

const FAQ = [
  {
    q: 'What is Wall of Creation?',
    a: 'Wall of Creation is a design, marketing and technology company based in India, and the mother company of a growing ecosystem of specialized businesses called Walls.',
  },
  {
    q: 'What services does Wall of Creation offer?',
    a: 'Design, marketing, events, web development, product development, accounting and tax services through Wall of Finance, and IT services.',
  },
  {
    q: 'Which Walls are open today?',
    a: 'Wall of Finance is open today, and more Walls are being built. Sekora, our workspace-essentials and 3D-printing division, is also part of Wall of Creation.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. Wall of Creation is based in India and works with clients anywhere.',
  },
  {
    q: 'How do I start a project?',
    a: 'Write to hello@wallofcreation.com or use the contact form and tell us what you need.',
  },
]

export default function About() {
  useSeo({
    title: 'About Wall of Creation: One Company, Many Walls',
    description:
      'Wall of Creation is a design, marketing and technology company in India and the mother company of the Walls, starting with Wall of Finance.',
    path: '/about',
    image: '/img/v2/about.webp',
    jsonLd: [webPageLd('/about', 'About Wall of Creation', 'AboutPage'), breadcrumbLd([{ name: 'About', path: '/about' }]), faqLd(FAQ)],
  })

  return (
    <>
      <Hero
        image="/img/v2/about.webp"
        alt="Intersecting teal, sand and terracotta walls with arched openings and a staircase"
        eyebrow="About"
        title="The architecture behind the Walls."
        lead="One company. Many worlds."
        crumbs={[{ name: 'About' }]}
      />

      <Answer
        question="What is Wall of Creation?"
        answer="A design, marketing and technology company based in India, and the mother company of an ecosystem of specialized Walls. We do our own client work and give each Wall the foundation to grow."
      >
        <Btn to="/services" tone="dark">See our services</Btn>
      </Answer>

      <section className="wc-blocks">
        {ROLE.map((r, i) => (
          <div key={r.title} style={{ background: r.bg, color: r.fg }}>
            <span aria-hidden="true">{pad2(i + 1)}</span>
            <h2 className="fade-anim">{r.title}</h2>
            <p className="fade-anim">{r.text}</p>
          </div>
        ))}
      </section>

      <section className="wc-full wc-parallax">
        <img src="/img/v2/why-foundation.webp" alt="A trowel resting on the first courses of terracotta bricks" loading="lazy" />
        <p className="fade-anim">Creation is stronger when it comes together.</p>
      </section>

      <section className="wc-more">
        <div className="lp-wrap">
          <h2 className="wc-h2 fade-anim">Meet the Walls.</h2>
          <WallDoors />
        </div>
      </section>

      <FaqList faqs={FAQ} />

      <CtaBand title="Let’s build what’s next." />
    </>
  )
}
