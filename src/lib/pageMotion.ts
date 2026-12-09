import { gsap, ScrollTrigger, SplitText } from "./gsap"

/**
 * Scroll-driven page motion, driven entirely by class / data-attribute hooks
 * so any page opts in with markup alone:
 *
 *   .fade-anim     fade + rise on enter   (data-direction/-offset/-duration/-delay/-ease)
 *   .char-anim     per-character slide-in (data-stagger/-translateX/-duration/-delay)
 *   .moving-text   headline that travels sideways as you scroll (scrubbed)
 *   .zoom-full     media that starts small and zooms to fill the screen as you scroll
 *   .rx-scale      media frame that settles from 0.9 → 1 (inner img 1.3 → 1)
 *   .hs            pinned section whose .hs-track scrolls sideways (≥ 992px)
 *   [data-speed]   parallax, handled by ScrollSmoother effects
 *
 * Everything is created inside a gsap.context so a route change can revert
 * the lot in one call.
 */
export function initPageMotion(
  root: HTMLElement,
  smoother: ScrollSmoother | null,
): () => void {
  let mm: gsap.MatchMedia | null = null
  const ctx = gsap.context(() => {
    const q = <T extends HTMLElement = HTMLElement>(sel: string) =>
      gsap.utils.toArray<T>(sel, root)

    // ── fade-anim ────────────────────────────────────────────────────────
    q(".fade-anim").forEach((item) => {
      const dir = item.dataset.direction || "bottom"
      const offset = Number(item.dataset.offset ?? 50)
      const vars: gsap.TweenVars = {
        opacity: 0,
        ease: item.dataset.ease || "power2.out",
        duration: Number(item.dataset.duration ?? 1.15),
        delay: Number(item.dataset.delay ?? 0.15),
      }
      if (dir === "top") vars.y = -offset
      if (dir === "bottom") vars.y = offset
      if (dir === "left") vars.x = -offset
      if (dir === "right") vars.x = offset
      if (item.dataset.onScroll !== "0") {
        vars.scrollTrigger = { trigger: item, start: "top 90%" }
      }
      gsap.from(item, vars)
    })

    // ── char-anim ────────────────────────────────────────────────────────
    q(".char-anim").forEach((item) => {
      const split = new SplitText(item, { type: "chars,words" })
      const vars: gsap.TweenVars = {
        duration: Number(item.dataset.duration ?? 1),
        delay: Number(item.dataset.delay ?? 0.1),
        autoAlpha: 0,
        stagger: Number(item.dataset.stagger ?? 0.05),
        ease: item.dataset.ease || "power2.out",
      }
      if (item.dataset.translatey) vars.y = Number(item.dataset.translatey)
      else vars.x = Number(item.dataset.translatex ?? 20)
      if (item.dataset.onScroll !== "0") {
        vars.scrollTrigger = { trigger: item, start: "top 90%" }
      }
      gsap.from(split.chars, vars)
    })

    // ── moving-text (horizontal travel tied to scroll) ───────────────────
    q(".moving-text").forEach((section, index) => {
      const w = section.querySelector<HTMLElement>(".wrapper-text")
      if (!w) return
      const dist = () => section.offsetWidth - w.scrollWidth
      const odd = index % 2 === 1
      gsap.fromTo(
        w,
        { x: () => (odd ? dist() : 0) },
        {
          x: () => (odd ? 0 : dist()),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            scrub: 0.5,
            start: "20% bottom",
            end: "80% top",
            invalidateOnRefresh: true,
          },
        },
      )
    })

    // ── zoom-full (starts small, scrubs up to full screen) ───────────────
    q(".zoom-full").forEach((el) => {
      const wrap = el.parentElement as HTMLElement // un-scaled trigger
      const img = el.querySelector("img, video")
      gsap.set(el, { scale: 0.4, borderRadius: 28 })
      gsap.to(el, {
        scale: 1,
        borderRadius: 0,
        ease: "none",
        scrollTrigger: { trigger: wrap, start: "top 85%", end: "top 5%", scrub: 0.6 },
      })
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.35 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top 85%", end: "top 5%", scrub: 0.6 } },
        )
      }
    })

    // ── rx-scale (media frame settles in, image counter-zooms) ───────────
    q(".rx-scale").forEach((frame) => {
      gsap.set(frame, { scale: 0.9 })
      gsap.to(frame, {
        scale: 1,
        duration: 1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: frame,
          start: "top bottom",
          end: "bottom top",
          toggleActions: "play reverse play reverse",
        },
      })
      const img = frame.querySelector("img")
      if (img) {
        gsap.set(img, { scale: 1.3 })
        gsap.to(img, {
          scale: 1,
          duration: 1,
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            toggleActions: "play reverse play reverse",
          },
        })
      }
    })

    // ── wc-parallax (image drifts inside its frame) ──────────────────────
    q(".wc-parallax").forEach((frame) => {
      const img = frame.querySelector("img")
      if (!img) return
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.14 },
        {
          yPercent: 6,
          scale: 1.14,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        },
      )
    })

    // ── hs: pinned horizontal scroll ─────────────────────────────────────
    if (root.querySelector(".hs")) {
      mm = gsap.matchMedia()
      mm.add("(min-width: 992px)", () => {
        q(".hs").forEach((sec) => {
          const track = sec.querySelector<HTMLElement>(".hs-track")
          if (!track) return
          const dim = sec.querySelector<HTMLElement>(".hs-dim")
          const dist = () => Math.max(0, track.scrollWidth - window.innerWidth)
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: sec,
              start: "top top",
              end: () => "+=" + dist(),
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          tl.to(track, { x: () => -dist(), duration: 1 }, 0)
          if (dim) tl.to(dim, { opacity: 0.7, duration: 0.3 }, 0)

          // Panels arrive empty; their content rises in once they have mostly settled,
          // and tucks away again when you scroll back.
          sec.querySelectorAll<HTMLElement>(".hs-panel").forEach((panel) => {
            const items = panel.querySelectorAll<HTMLElement>(".hs-panel__info > *")
            const img = panel.querySelector<HTMLElement>(".hs-panel__img")

            // The colour block starts tall (half the panel) and settles down to its
            // resting size as the panel travels across the screen — tied to scroll.
            if (img) {
              gsap.set(img, { height: "50%" })
              gsap.to(img, {
                height: "68%",
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tl,
                  start: "left 92%",
                  end: "left 42%",
                  scrub: true,
                },
              })
            }

            gsap.set(items, { opacity: 0, y: 36 })
            gsap.to(items, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.09,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tl,
                start: "left 64%",
                toggleActions: "play none none reverse",
              },
            })
          })
        })
      })
    }

    // ── parallax via ScrollSmoother effects ──────────────────────────────
    if (smoother && root.querySelector("[data-speed]")) {
      smoother.effects(root.querySelectorAll("[data-speed]"))
    }
  }, root)

  return () => {
    mm?.revert()
    ctx.revert()
  }
}

export { ScrollTrigger }
