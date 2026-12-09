// Content for the Wall of Finance page. Scope set by the owner (2026-12-09):
// accounting and tax services lead; technology only supports them.
// Wall of Finance does not provide fundraising services.
import type { Faq } from "./services"

export const PILLARS = [
  {
    id: "accounting",
    verb: "Keep it",
    title: "Financial accounting",
    line: "Books that are current, matched and ready when you need them.",
    when: "Your books are months behind and you are deciding from the bank balance.",
    items: [
      { name: "Bookkeeping", text: "Sales, purchases and expenses recorded and kept current." },
      { name: "Reconciliations", text: "Bank, customer and vendor balances checked and matched." },
      { name: "Month end close", text: "Profit and loss, balance sheet and cash position on a set date." },
      { name: "Accounting software setup", text: "Your tools set up and connected, so less is typed twice." },
    ],
    image: "/img/v2/fin-accounting.webp",
    alt: "Hands writing in an open ledger with a brass pen on a green marble desk",
  },
  {
    id: "tax",
    verb: "File it",
    title: "Tax and compliance",
    line: "Know what is due, when it is due and that it is being prepared.",
    when: "Due dates arrive as surprises and paperwork is scattered.",
    items: [
      { name: "Indirect tax", text: "VAT, GST and sales tax registration support, returns and credit reconciliation." },
      { name: "Income tax", text: "Tax estimates, instalments and return preparation." },
      { name: "Withholding tax", text: "Deductions worked out, deposits tracked and returns prepared." },
      { name: "Compliance calendar", text: "Every due date in one place, with who does what." },
    ],
    image: "/img/v2/fin-tax.webp",
    alt: "A hand drawing one folder from an orderly row with terracotta index tabs",
  },
  {
    id: "advisory",
    verb: "Plan it",
    title: "CFO advisory",
    line: "A finance head's judgement before you hire one full time.",
    when: "Big money decisions are landing and nobody owns finance.",
    items: [
      { name: "Virtual CFO", text: "Planning, budgets and cash flow with someone accountable." },
      { name: "Management reporting", text: "A clear monthly picture for founders, boards and teams." },
      { name: "Forecasting and scenarios", text: "Cash and growth under different assumptions, before you commit." },
      { name: "Finance dashboards", text: "Cash, receivables and spend on one screen." },
    ],
    image: "/img/v2/fin-advisory.webp",
    alt: "An advisor and a founder in conversation at a stone table by a window",
  },
]

export const FINANCE_STEPS = [
  { title: "Review", text: "A first conversation and a look at your books, filings and tools." },
  { title: "Set right", text: "We agree the scope and bring your records up to date." },
  { title: "Run monthly", text: "Entries, reconciliations and filings follow a set calendar." },
  { title: "Advise", text: "A regular review of the numbers and the decisions they point to." },
]

export const FINANCE_FAQ: Faq[] = [
  {
    q: "What is Wall of Finance?",
    a: "Wall of Finance is Wall of Creation's accounting and tax Wall. It offers accounting, tax and compliance support and CFO advisory to businesses.",
  },
  {
    q: "What services does Wall of Finance offer?",
    a: "Bookkeeping, reconciliations and month end close; indirect tax, income tax, withholding tax and compliance support; and virtual CFO, management reporting and forecasting.",
  },
  {
    q: "Who is Wall of Finance for?",
    a: "Founders, business owners and finance teams who want their books in order, their due dates under control and sound advice before large decisions.",
  },
  {
    q: "My books are behind. Can you still help?",
    a: "Yes. We start by reviewing what exists, agree what needs to be brought up to date and then move to a monthly routine.",
  },
  {
    q: "What is a virtual CFO?",
    a: "A virtual CFO is a finance leader you engage part time or on retainer to handle planning, reporting and cash flow, without hiring a full time CFO.",
  },
  {
    q: "Do you help with fundraising, loans, insurance or investments?",
    a: "No. Wall of Finance provides accounting, tax and advisory support. It does not provide fundraising services, lend money, sell insurance or manage investments.",
  },
  {
    q: "How do I start?",
    a: "Send us a short note about your business and where your books and filings stand today. We reply and set up a first conversation.",
  },
]
