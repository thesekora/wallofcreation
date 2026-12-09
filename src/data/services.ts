// What Wall of Creation offers. The Home strip, menu, footer, Services hub,
// service pages, contact form and structured data all read from this list.
//
// To add or change a service, edit this list. A new entry gets its own page at
// /services/<slug> automatically (unless `path` points somewhere else).
export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  title: string
  /** Where "explore" links go. */
  path: string
  /** One line, used in lists. */
  summary: string
  /** Short label used on panels. */
  tagline: string
  /** Page headline. */
  headline: string
  /** Answer-first paragraph: what this is, for whom. */
  answer: string
  /** Meta description, 120–160 characters. */
  meta: string
  /** Title tag, without the site name. */
  seoTitle: string
  /** What's included. */
  scope: { name: string; text: string }[]
  /** Who should pick this. */
  forYou: string[]
  faqs: Faq[]
  image: string
  alt: string
  /** Panel colours from the WOC palette. */
  bg: string
  fg: string
}

export const SERVICES: Service[] = [
  {
    slug: "design",
    title: "Design",
    path: "/services/design",
    summary: "Brand identities, interfaces and visual systems people recognize and remember.",
    tagline: "Brand and product design",
    headline: "Be recognized before you speak.",
    answer:
      "Wall of Creation designs brand identities, user interfaces, visual systems and motion for businesses that need to look as good as they are and stay consistent everywhere they appear.",
    seoTitle: "Brand Identity & UI/UX Design Company in India",
    meta: "Brand identity, UI/UX design, visual systems and motion from Wall of Creation. Based in India, designing for businesses worldwide.",
    scope: [
      { name: "Brand identity", text: "Logo, colour, type and voice that belong to you and nobody else." },
      { name: "UI / UX design", text: "Screens and journeys people understand the first time they use them." },
      { name: "Visual systems", text: "Rules and templates so every touchpoint looks like one company." },
      { name: "Motion and animation", text: "Movement that explains, guides attention and gives the brand life." },
    ],
    forYou: [
      "You are launching and need an identity from the first day.",
      "Your brand looks different on every channel.",
      "People struggle to find their way around your product.",
    ],
    faqs: [
      {
        q: "What does brand identity design include?",
        a: "Brand identity covers the logo, colour palette, typography, imagery style and tone of voice, plus the rules for using them together.",
      },
      {
        q: "What is the difference between UI and UX design?",
        a: "UX design decides how a product works and what the user does at each step. UI design decides how each screen looks and responds.",
      },
      {
        q: "Can you redesign an existing brand?",
        a: "Yes. We start by looking at what people already recognize, keep what works and rebuild the rest into a consistent system.",
      },
    ],
    image: "/img/v2/svc-design.webp",
    alt: "Terracotta and sand colour swatches, brass drafting tools and a glass prism on a deep teal surface",
    bg: "#123B3A",
    fg: "#FFFFFF",
  },
  {
    slug: "marketing",
    title: "Marketing",
    path: "/services/marketing",
    summary: "Digital marketing built around clear goals, from strategy to measurable results.",
    tagline: "Growth you can measure",
    headline: "Attention that turns into demand.",
    answer:
      "Wall of Creation plans and runs digital marketing that starts with a goal and ends with numbers you can read: strategy, content, SEO, social media and analytics working as one.",
    seoTitle: "Digital Marketing & SEO Agency in India",
    meta: "Growth strategy, content, SEO, social media and analytics from Wall of Creation. Digital marketing from India for brands worldwide.",
    scope: [
      { name: "Growth strategy", text: "Who you want to reach, what you want them to do and where to find them." },
      { name: "Content creation", text: "Words, images and video made for the people you are trying to win." },
      { name: "SEO and search marketing", text: "Be the answer on Google and in AI assistants when buyers are looking." },
      { name: "Social media", text: "A consistent presence that earns attention instead of interrupting it." },
      { name: "Performance analytics", text: "Plain reporting on what worked, what did not and what changes next." },
    ],
    forYou: [
      "You have a good product and too few people know it.",
      "You post and advertise but cannot tell what is working.",
      "Competitors show up in search and you do not.",
    ],
    faqs: [
      {
        q: "What is SEO and why does it matter?",
        a: "SEO is the work of making a website easy for search engines to understand and useful enough to rank, so people find you without paying for each click.",
      },
      {
        q: "What is AEO (answer engine optimization)?",
        a: "AEO structures your content so AI assistants and search answer boxes can quote it correctly: direct answers, clear facts and structured data.",
      },
      {
        q: "How do you measure marketing results?",
        a: "We agree the goal first, such as enquiries, signups or sales, then report the numbers that move it.",
      },
    ],
    image: "/img/v2/svc-marketing.webp",
    alt: "A woman in a sand coloured coat walking past large terracotta posters on a deep teal wall",
    bg: "#B5502E",
    fg: "#FFFFFF",
  },
  {
    slug: "events",
    title: "Events",
    path: "/services/events",
    summary: "Events that bring a brand to life, planned and delivered end to end.",
    tagline: "Brands, in person",
    headline: "Rooms people remember.",
    answer:
      "Wall of Creation conceives, designs and manages brand events end to end: the idea, the look, the production and the detail on the day.",
    seoTitle: "Brand Event Management & Design in India",
    meta: "Event concept, design, branding, production and event day management from Wall of Creation. One team for your brand's events in India.",
    scope: [
      { name: "Event concept and planning", text: "The reason to gather, the running order and the plan to deliver it." },
      { name: "Event design and branding", text: "Stage, space, signage and collateral that look like your brand." },
      { name: "Production and event day management", text: "Vendors, setup and show day, so you can focus on your guests." },
    ],
    forYou: [
      "You are launching a product and want people to feel it.",
      "Your team is stretched and the event date is fixed.",
      "You want the event, the design and the promotion to match.",
    ],
    faqs: [
      {
        q: "What kind of events do you handle?",
        a: "Events built around your brand, such as launches, gatherings, activations and exhibitions. Tell us the occasion and we will tell you how we would run it.",
      },
      {
        q: "Can you also design and market the event?",
        a: "Yes. Design and marketing sit under the same roof, so the invitation, the space and the promotion come from one team.",
      },
      {
        q: "When should we contact you?",
        a: "As soon as you have a date in mind. Venue and production choices narrow quickly as the date gets closer.",
      },
    ],
    image: "/img/v2/svc-events.webp",
    alt: "Guests at a long candlelit table in an arched hall draped in terracotta fabric",
    bg: "#EADBC8",
    fg: "#061919",
  },
  {
    slug: "web-development",
    title: "Web Development",
    path: "/services/web-development",
    summary: "Fast, accessible websites and web platforms, built to be found and easy to maintain.",
    tagline: "Fast, findable, accessible",
    headline: "Websites that get found and load fast.",
    answer:
      "Wall of Creation builds websites and web applications that load quickly, work on every device and are structured so search engines and AI assistants can read them.",
    seoTitle: "Website & Web Application Development in India",
    meta: "Fast, accessible websites and web applications built for search from Wall of Creation. Web development from India for clients worldwide.",
    scope: [
      { name: "Websites", text: "Company, product and campaign sites with design that matches your brand." },
      { name: "Web applications", text: "Portals, dashboards and tools your customers or team log in to." },
      { name: "Performance and SEO foundations", text: "Speed, accessibility, metadata and structured data from the start." },
    ],
    forYou: [
      "Your site is slow, dated or hard to update.",
      "You need a web tool that standard software does not cover.",
      "Your website brings in no search traffic.",
    ],
    faqs: [
      { q: "Will the website work on mobile?", a: "Yes. We design and test for phones, tablets and desktops." },
      {
        q: "Do you build SEO into the website?",
        a: "Yes. Clean page structure, titles, descriptions, structured data, a sitemap and fast loading are part of the build.",
      },
      {
        q: "What is the difference between a website and a web application?",
        a: "A website mainly presents information. A web application lets people do things, such as log in, submit data or manage an account.",
      },
    ],
    image: "/img/v2/svc-web.webp",
    alt: "A slim monitor showing a website layout in terracotta, sand and teal on a stone desk",
    bg: "#5F756A",
    fg: "#FFFFFF",
  },
  {
    slug: "product-development",
    title: "Product Development",
    path: "/services/product-development",
    summary: "From idea to a working product, ready for the market.",
    tagline: "From idea to market",
    headline: "From a sketch to something people use.",
    answer:
      "Wall of Creation turns ideas into products: shaping the concept, designing and prototyping it, and building it into something your customers can actually use.",
    seoTitle: "Product Design & Development Company in India",
    meta: "Product strategy, design, prototyping, build and launch from Wall of Creation. Take your idea to market with one team based in India.",
    scope: [
      { name: "Concept and product strategy", text: "The problem, the user and the smallest version worth building." },
      { name: "Design and prototyping", text: "Test how it looks and works before you spend on the full build." },
      { name: "Build and launch", text: "A working product, released with the design and marketing to match." },
    ],
    forYou: [
      "You have an idea and no team to build it.",
      "You want to test demand before a large investment.",
      "Your prototype works but is not ready to sell.",
    ],
    faqs: [
      {
        q: "What is a prototype?",
        a: "A prototype is an early working model of a product, used to test the idea and fix problems before building the final version.",
      },
      {
        q: "Do you build physical products too?",
        a: "Our manufacturing division, Sekora, offers 3D printed rapid prototyping and white label products in PLA made from plants.",
      },
      {
        q: "Where should we start?",
        a: "With the problem you want to solve and who has it. We help you decide what the first version needs and what can wait.",
      },
    ],
    image: "/img/v2/svc-product.webp",
    alt: "A designer's hands refining a terracotta lamp prototype among foam models and sketches",
    bg: "#E3BFA6",
    fg: "#061919",
  },
  {
    slug: "finance",
    title: "Finance",
    path: "/walls/finance",
    summary: "Accounting, tax and compliance support and CFO advisory through Wall of Finance.",
    tagline: "Accounting and tax",
    headline: "Books in order. Tax under control.",
    answer:
      "Wall of Finance keeps your books current, supports your indirect tax, income tax and withholding tax filings and advises on cash flow and planning.",
    seoTitle: "Accounting and Tax Services",
    meta: "Accounting, tax and compliance support and CFO advisory from Wall of Finance, part of Wall of Creation.",
    scope: [
      { name: "Accounting and bookkeeping", text: "Bookkeeping, reconciliations and month end close." },
      { name: "Global taxation", text: "Indirect, income and withholding tax estimates and returns prepared." },
      { name: "Compliance and reporting", text: "Due dates tracked and reports prepared on a set calendar." },
      { name: "Financial advisory", text: "Virtual CFO support for planning, cash flow and forecasting." },
    ],
    forYou: [],
    faqs: [],
    image: "/img/v2/svc-finance.webp",
    alt: "Columns of brass, stone and terracotta rising like a chart on green marble",
    bg: "#0B2C27",
    fg: "#EADBC8",
  },
  {
    slug: "it-services",
    title: "IT Services",
    path: "/services/it-services",
    summary: "Software, cloud and integrations that keep your business running and ready to scale.",
    tagline: "Software that scales",
    headline: "Technology that stays up and keeps up.",
    answer:
      "Wall of Creation builds and runs the technology behind your business: custom software, cloud infrastructure and the integrations that connect your tools, with security in mind.",
    seoTitle: "IT Services: Custom Software, Cloud & Security in India",
    meta: "Custom software, cloud and DevOps, API integration and cybersecurity from Wall of Creation. IT services from India for businesses worldwide.",
    scope: [
      { name: "Custom software", text: "Software shaped around how your business actually works." },
      { name: "Cloud and DevOps", text: "Infrastructure, deployment and monitoring that grow with you." },
      { name: "API integration", text: "Connect your tools so data moves without being typed twice." },
      { name: "Cybersecurity", text: "Access, backups and safeguards for the systems you depend on." },
    ],
    forYou: [
      "Your team works around software that does not fit.",
      "Your tools do not talk to each other.",
      "Nobody clearly owns uptime, backups or security.",
    ],
    faqs: [
      { q: "What is API integration?", a: "API integration connects separate software systems so they can exchange data automatically." },
      {
        q: "What does DevOps mean?",
        a: "DevOps is the practice of building, releasing and monitoring software as one continuous process, so changes ship safely and often.",
      },
      {
        q: "Can you take over an existing system?",
        a: "Yes. We begin by reviewing the code, hosting and access, then agree what to keep, fix or replace.",
      },
    ],
    image: "/img/v2/svc-it.webp",
    alt: "A calm server corridor with deep teal cabinets and warm overhead light",
    bg: "#1F2D2D",
    fg: "#FFFFFF",
  },
]

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug)
