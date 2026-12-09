import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

/** Pill button with the two-line text roll + terracotta fill sweep on hover.
 *  Renders a router link when `to` is given, otherwise a real <button>. */
export function RxButton({
  to, children, onClick, type = 'button',
}: { to?: string; children: string; onClick?: () => void; type?: 'button' | 'submit' }) {
  const inner = (
    <span className="rx-btn__wrap">
      <span className="rx-btn__one">{children}</span>
      <span className="rx-btn__two" aria-hidden="true">{children}</span>
    </span>
  )
  return to ? (
    <Link to={to} className="rx-btn">{inner}</Link>
  ) : (
    <button type={type} className="rx-btn" onClick={onClick}>{inner}</button>
  )
}

/** Text link with a rule that retracts on hover and an arrow that nudges. */
export function RxLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="rx-link">
      {children}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
        <path d="M5 19 19 5M8 5h11v11" />
      </svg>
    </Link>
  )
}

/** Section eyebrow: a bullet and a label. */
export function RxSub({ children }: { children: ReactNode }) {
  return <span className="rx-sub">{children}</span>
}

/** Standard inner-page head: label left, big title + lead right. */
export function RxPageHero({
  sub, title, lead, status, children,
}: { sub: string; title: ReactNode; lead?: ReactNode; status?: string; children?: ReactNode }) {
  return (
    <section className="rx-phero">
      <div className="rx-wrap">
        <div className="rx-head">
          <div className="rx-head__grid">
            <div className="rx-head__sub fade-anim"><RxSub>{sub}</RxSub></div>
            <div>
              {status && <div className="rx-status fade-anim"><i />{status}</div>}
              <h1 className="rx-title char-anim">{title}</h1>
              {lead && <p className="rx-text rx-phero__lead fade-anim">{lead}</p>}
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Big closing call to action; the arrow swaps and the rule retracts on hover. */
export function RxCta({ lead = 'Let’s', line, to = '/contact' }: { lead?: string; line: string; to?: string }) {
  const arrow = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  )
  return (
    <section className="rx-cta">
      <div className="rx-wrap">
        <div className="fade-anim" data-direction="left">
          <Link to={to} className="rx-cta__title" aria-label={`${lead} ${line}`}>
            <span>
              <span className="rx-cta__line" style={{ display: 'inline-flex', alignItems: 'center' }}>
                {lead}
                <span className="rx-cta__arrow" aria-hidden="true">{arrow}{arrow}</span>
              </span>
              <span className="rx-cta__line">{line}</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
