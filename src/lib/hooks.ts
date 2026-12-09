import { useEffect, useRef, useState } from "react"

// ─── Hook: scroll reveal ──────────────────────────────────────────────────────
// Queries the DOM on mount for the current page's .reveal elements, so call
// this from each page component (not the persistent Layout) — a page's own
// elements don't exist yet until that page has mounted.
//
// Toggles .visible on every intersection change rather than just adding it
// once — text animates in on every entry AND back out on every exit, so
// scrolling back up through a page replays the same reveal instead of
// finding everything already permanently shown.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right",
    )
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          e.target.classList.toggle("visible", e.isIntersecting)
        }),
      { threshold: 0.12 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

// ─── Hook: counter animation ──────────────────────────────────────────────────
export function useCounter(target: number, duration = 1800) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const step = (now: number) => {
            const p = Math.min((now - start) / duration, 1)
            const ease = 1 - Math.pow(1 - p, 3)
            setCount(Math.round(ease * target))
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.5 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration])

  return { count, ref }
}
