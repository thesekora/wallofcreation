// The Walls of Wall of Creation. Menus, the Home page, the Walls hub, each
// Wall page and structured data all read from this list.
//
// Wall of Finance has its own page design (pages/FinanceWall.tsx, content in
// data/finance.ts). Other Walls use pages/WallPage.tsx with the `page` fields.
import type { Faq } from "./services"

export type Wall = {
  slug: string
  name: string
  path: string
  /** Short positioning line. */
  tagline: string
  /** One-sentence description, answer-first. */
  desc: string
  image: string
  alt: string
  /** The Wall's own accent, from the WOC family. */
  accent: string
  page?: {
    seoTitle: string
    meta: string
    headline: string
    answer: string
    question: string
    flowTitle: string
    flow: { title: string; text: string }[]
    capabilities: { title: string; text: string }[]
    images: { src: string; alt: string }[]
    faqs: Faq[]
    contactNeed: string
  }
}

export const WALLS: Wall[] = [
  {
    slug: "finance",
    name: "Wall of Finance",
    path: "/walls/finance",
    tagline: "Books in order. Decisions made clear.",
    desc: "Accounting, tax and compliance support and CFO advisory for businesses that want their books in order.",
    image: "/img/v2/wall-finance.webp",
    alt: "A figure walking through a tall golden doorway in a monumental deep teal wall",
    accent: "#D9A46A",
  },
]

export const getWall = (slug: string) => WALLS.find((w) => w.slug === slug)

/** Walls that are open today. Walls still being built live in walls-upcoming.ts, which the site does not import,
    so their names and text are not in the published files. To open one, move its entry from that file into WALLS above. */
export const LIVE_WALLS = WALLS

/** Doors for Walls still being built. Deliberately nameless. */
export const BUILDING_WALLS = [
  { image: "/img/v2/building-1.webp", alt: "A tall stone arch framed by scaffolding, with warm light beyond", stage: "construction", tag: "Under construction", title: "Being built" },
  { image: "/img/v2/blueprint-1.webp", alt: "A blueprint drawing of a tall stone arch with a grid and dimension lines", stage: "planning", tag: "In planning", title: "Being planned" },
]

