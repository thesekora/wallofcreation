import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Link, useSearchParams } from 'react-router-dom'
import { RxButton } from '@/components/site/parts'
import { Hero } from '@/components/site/blocks'
import { SERVICES } from '@/data/services'
import { useSeo, webPageLd, breadcrumbLd } from '@/lib/seo'

// ─── Contact form data ───────────────────────────────────────────────────────
type ContactFormData = { name: string; email: string; company: string; service: string; message: string }
const CONTACT_EMPTY: ContactFormData = { name: '', email: '', company: '', service: '', message: '' }
const CONTACT_OPTIONS = [...SERVICES.map((s) => s.title), 'Wall of IoT', 'Wall of Asset Management', 'Not sure yet']
const CONTACT_STEPS = ['name', 'email', 'company', 'service', 'message', 'summary'] as const
type ContactStep = typeof CONTACT_STEPS[number]

// ─── Contact page — details (left) + a one-question-at-a-time form (right). ──
export default function Contact() {
  useSeo({
    title: 'Contact Wall of Creation: Start a Project',
    description:
      'Tell Wall of Creation what you need: design, marketing, events, web, product, finance, IT or one of our Walls. Email hello@wallofcreation.com.',
    path: '/contact',
    image: '/img/v2/contact.webp',
    jsonLd: [webPageLd('/contact', 'Contact Wall of Creation', 'ContactPage'), breadcrumbLd([{ name: 'Contact', path: '/contact' }])],
  })

  return (
    <>
      <Hero
        size="short"
        image="/img/v2/contact.webp"
        alt="An open terracotta door with warm light and a teal chair beside it"
        eyebrow="Contact"
        title="The door is open."
        lead="Tell us what you’re working on. We’ll connect you with the right team or Wall."
        crumbs={[{ name: 'Contact' }]}
      />
      <section className="wc-contact">
        <div className="rx-wrap">
          <div className="rx-contact__grid" style={{ marginTop: 0 }}>
            <ContactDetails />
            <InteractiveContactForm />
          </div>
        </div>
      </section>
    </>
  )
}

function ContactDetails() {
  return (
    <div className="rx-contact__facts fade-anim" style={{ alignSelf: 'start' }}>
      <div><small>Email</small><a href="mailto:hello@wallofcreation.com">hello@wallofcreation.com</a></div>
      <div><small>Based in</small><span>India, working worldwide</span></div>
      <div><small>The Walls</small><Link to="/walls">See all Walls →</Link></div>
      <div><small>Sekora</small><Link to="/sekora">Business orders and enquiries →</Link></div>
    </div>
  )
}

function InteractiveContactForm() {
  const [stepIdx, setStepIdx] = useState(0)
  const [params] = useSearchParams()
  const need = CONTACT_OPTIONS.find((o) => o.toLowerCase() === params.get('need')?.toLowerCase()) ?? ''
  const [data, setData] = useState<ContactFormData>({ ...CONTACT_EMPTY, service: need })
  const [dir, setDir] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)
  const step = CONTACT_STEPS[stepIdx]

  useEffect(() => {
    // Not on first load: the form sits below the hero and must not pull the page down.
    if (stepIdx === 0) return
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 380)
    return () => clearTimeout(t)
  }, [stepIdx])

  const canAdvance =
    step === 'name' ? data.name.trim().length > 1 :
    step === 'email' ? /\S+@\S+\.\S+/.test(data.email) :
    step === 'service' ? data.service !== '' :
    true

  const goNext = useCallback(() => {
    setDir(1)
    setStepIdx((i) => Math.min(i + 1, CONTACT_STEPS.length - 1))
  }, [])
  const goBack = useCallback(() => {
    setDir(-1)
    setStepIdx((i) => Math.max(i - 1, 0))
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (canAdvance) goNext()
    }
  }

  const handleSubmit = () => {
    setSubmitted(true)
    const subject = encodeURIComponent(`Enquiry via wallofcreation.com — ${data.name}`)
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nOrganization: ${data.company || '—'}\nLooking for: ${data.service || '—'}\n\nMessage:\n${data.message || '—'}`
    )
    window.location.href = `mailto:hello@wallofcreation.com?subject=${subject}&body=${body}`
  }

  const resetForm = () => {
    setData(CONTACT_EMPTY)
    setSubmitted(false)
    setDir(-1)
    setStepIdx(0)
  }

  const stepLabels: Record<ContactStep, string> = {
    name: 'First, what should we call you?',
    email: `Thanks${data.name ? `, ${data.name.split(' ')[0]}` : ''}. Where can we reach you?`,
    company: 'Which organization are you with?',
    service: 'What do you need?',
    message: 'Anything we should know?',
    summary: 'Here’s your message. Ready to send?',
  }

  const inputStyle = { fontSize: 'clamp(22px, 2.4vw, 30px)', fontWeight: 400, letterSpacing: '-0.03em' }

  return (
    <div className="rx-form fade-anim">
      <div className="rx-form__progress">
        {CONTACT_STEPS.slice(0, 5).map((s, i) => (
          <i key={s} className={i <= stepIdx ? 'is-on' : ''} />
        ))}
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 260 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 18 * dir }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 * dir }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          >
            {step !== 'summary' && (
              <>
                <p className="rx-form__eyebrow">
                  Step {stepIdx + 1} of 5{step === 'company' || step === 'message' ? ' · optional' : ''}
                </p>
                <h3 className="rx-form__q">{stepLabels[step]}</h3>
              </>
            )}

            {step === 'name' && (
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                className="contact-input" style={inputStyle}
                value={data.name} onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))} onKeyDown={handleKeyDown}
                placeholder="Your name" aria-label="Your name"
              />
            )}
            {step === 'email' && (
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                className="contact-input" style={inputStyle}
                type="email" value={data.email} onChange={(e) => setData((d) => ({ ...d, email: e.target.value }))} onKeyDown={handleKeyDown}
                placeholder="you@company.com" aria-label="Your email"
              />
            )}
            {step === 'company' && (
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                className="contact-input" style={inputStyle}
                value={data.company} onChange={(e) => setData((d) => ({ ...d, company: e.target.value }))} onKeyDown={handleKeyDown}
                placeholder="Organization" aria-label="Your organization"
              />
            )}
            {step === 'service' && (
              <div className="rx-form__choices">
                {CONTACT_OPTIONS.map((opt) => (
                  <button
                    key={opt} type="button"
                    className={`rx-form__choice${data.service === opt ? ' is-on' : ''}`}
                    onClick={() => { setData((d) => ({ ...d, service: opt })); setTimeout(goNext, 280) }}
                  >{opt}</button>
                ))}
              </div>
            )}
            {step === 'message' && (
              <textarea
                ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                className="contact-input" rows={3}
                style={{ fontSize: 'clamp(18px, 1.8vw, 22px)', fontWeight: 400, resize: 'none', lineHeight: 1.5 }}
                value={data.message} onChange={(e) => setData((d) => ({ ...d, message: e.target.value }))} onKeyDown={handleKeyDown}
                placeholder="A few lines about what you need…" aria-label="Your message"
              />
            )}

            {step === 'summary' && (
              submitted ? (
                <div>
                  <h3 className="rx-form__q">Thanks, {data.name.split(' ')[0] || 'there'}!</h3>
                  <p className="rx-text" style={{ color: 'var(--rx-mute)', marginBottom: 28 }}>
                    Your email app should be opening with everything filled in. Press send and we’ll reply as soon as we can.
                  </p>
                  <button type="button" onClick={resetForm} className="rx-chip">Send another message</button>
                </div>
              ) : (
                <>
                  <p className="rx-form__eyebrow">Step 5 of 5</p>
                  <h3 className="rx-form__q">{stepLabels.summary}</h3>
                  <div className="rx-brief">
                    <small><span>Your message</span><b>{data.service || 'General'}</b></small>
                    <h4>{data.name || 'Anonymous'}</h4>
                    <p>{data.company ? `${data.company} · ` : ''}{data.email}</p>
                    {data.message && <p style={{ marginTop: 16, color: 'var(--rx-ink)', fontStyle: 'italic' }}>“{data.message}”</p>}
                  </div>
                  <RxButton type="button" onClick={handleSubmit}>Send message</RxButton>
                </>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {!(step === 'summary' && submitted) && (
        <div className="rx-form__nav">
          <button type="button" onClick={goBack} disabled={stepIdx === 0}>← Back</button>
          {step !== 'summary' && (step !== 'service' || data.service) && (
            <button type="button" onClick={goNext} disabled={!canAdvance}>
              {step === 'company' || step === 'message' ? 'Skip / next' : 'Next'} <span style={{ color: 'var(--rx-accent)' }}>↵</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
