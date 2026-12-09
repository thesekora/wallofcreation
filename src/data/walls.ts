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
  /** false hides the Wall everywhere (menus, footer, pages, search files) until it is ready. */
  live?: boolean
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
  {
    slug: "iot",
    live: false,
    name: "Wall of IoT",
    path: "/walls/iot",
    tagline: "The physical world, connected.",
    desc: "Connected systems, intelligent devices and real world technology built around data and automation.",
    image: "/img/v2/wall-iot.webp",
    alt: "Sensors among lush plants in a glass greenhouse at dusk",
    accent: "#8FB3A5",
    page: {
      seoTitle: "Wall of IoT: Connected Devices & Automation",
      meta: "Wall of IoT builds connected systems, intelligent devices and automation around real world data. Part of Wall of Creation, based in India.",
      headline: "Let the real world report in.",
      question: "What does Wall of IoT do?",
      answer:
        "Wall of IoT builds connected systems and intelligent devices that measure what is happening in the physical world, send that data where it is needed and act on it automatically.",
      flowTitle: "From signal to action.",
      flow: [
        { title: "Sense", text: "Devices and sensors measure what matters on site." },
        { title: "Connect", text: "Readings travel reliably from the device to your systems." },
        { title: "Understand", text: "Dashboards and alerts turn readings into something you can use." },
        { title: "Act", text: "Rules and automation respond without waiting for a person." },
      ],
      capabilities: [
        { title: "Connected systems", text: "Devices, networks and software working as one system." },
        { title: "Intelligent devices", text: "Hardware that senses, decides and communicates." },
        { title: "Data", text: "A live record of conditions, usage and events." },
        { title: "Automation", text: "Routine responses handled the moment they are needed." },
      ],
      images: [
        { src: "/img/v2/iot-device.webp", alt: "A machined sensor with a terracotta ring on dark stone" },
        { src: "/img/v2/iot-warehouse.webp", alt: "An autonomous cart in a quiet warehouse aisle" },
      ],
      faqs: [
        {
          q: "What is IoT?",
          a: "IoT, the Internet of Things, means physical devices fitted with sensors and connectivity so they can send data and be controlled over a network.",
        },
        {
          q: "Where is IoT useful?",
          a: "Anywhere you need to know the condition, location or use of something without checking it in person, such as equipment, buildings, stock or environments.",
        },
        {
          q: "How do I start an IoT project?",
          a: "Pick one thing you wish you could see or automate. Tell us what it is and where it is, and we will suggest a small first version.",
        },
      ],
      contactNeed: "Wall of IoT",
    },
  },
  {
    slug: "asset-management",
    live: false,
    name: "Wall of Asset Management",
    path: "/walls/asset-management",
    tagline: "Every asset, in clear view.",
    desc: "Intelligent asset visibility, management and optimization across the asset lifecycle.",
    image: "/img/v2/wall-asset.webp",
    alt: "An engineer walking through an orderly industrial hall of teal and terracotta machinery",
    accent: "#E3BFA6",
    page: {
      seoTitle: "Wall of Asset Management: Asset Tracking & Lifecycle",
      meta: "Wall of Asset Management gives businesses visibility and control across the asset lifecycle, from registration to retirement. Part of Wall of Creation.",
      headline: "Know what you own and how it is doing.",
      question: "What does Wall of Asset Management do?",
      answer:
        "Wall of Asset Management helps businesses see, manage and optimize their physical and operational assets across the whole lifecycle, from the day they arrive to the day they are retired.",
      flowTitle: "The whole lifecycle, one view.",
      flow: [
        { title: "Register", text: "Every asset recorded once, with where it is and who has it." },
        { title: "Operate", text: "Usage and condition visible while the asset is working." },
        { title: "Maintain", text: "Service planned before a fault stops the work." },
        { title: "Optimize", text: "Move, share or replace assets based on evidence." },
        { title: "Retire", text: "Close the record cleanly with its full history." },
      ],
      capabilities: [
        { title: "Visibility", text: "One accurate list instead of several spreadsheets." },
        { title: "Management", text: "Ownership, location, condition and service history together." },
        { title: "Optimization", text: "See what is idle, overused or costing too much." },
        { title: "Lifecycle", text: "Decisions that account for the asset from purchase to disposal." },
      ],
      images: [
        { src: "/img/v2/asset-inspect.webp", alt: "A technician in a terracotta jacket inspecting a teal turbine with a tablet" },
        { src: "/img/v2/asset-fleet.webp", alt: "Aerial view of teal vehicles in rows with one terracotta vehicle" },
      ],
      faqs: [
        {
          q: "What is asset lifecycle management?",
          a: "It is the practice of tracking and managing an asset from acquisition through use and maintenance to disposal, so cost and performance stay visible.",
        },
        {
          q: "Is this investment asset management?",
          a: "No. Wall of Asset Management deals with a business's physical and operational assets, not with managing investment portfolios.",
        },
        {
          q: "How do I get started?",
          a: "Tell us what kinds of assets you manage and how you track them today. We will suggest where better visibility would help first.",
        },
      ],
      contactNeed: "Wall of Asset Management",
    },
  },
]

export const getWall = (slug: string) => WALLS.find((w) => w.slug === slug)

/** Walls that are open today. To open another Wall, remove its `live: false` line above. */
export const LIVE_WALLS = WALLS.filter((w) => w.live !== false)

/** Doors for Walls still being built. Deliberately nameless. */
export const BUILDING_WALLS = [
  { image: "/img/v2/building-1.webp", alt: "A tall stone arch framed by scaffolding, with warm light beyond", stage: "construction", tag: "Under construction", title: "Being built" },
  { image: "/img/v2/blueprint-1.webp", alt: "A blueprint drawing of a tall stone arch with a grid and dimension lines", stage: "planning", tag: "In planning", title: "Being planned" },
]

