import { INDUSTRIES_HUB, INDUSTRY_PAGES } from "./industries.mjs";

export const SITE_URL = "https://tenarm.com";
export const LAST_MODIFIED = "2026-12-29";

export const NAV_CONFIG = {
  bes: {
    brandHref: "/",
    brandLabel: "TenArm Home",
    productTag: "BES",
    cta: { href: "#start", label: "Preview Workflow" },
    items: [
      { key: "modules", href: "/bes/modules/", label: "Modules" },
      { key: "industries", href: "/bes/industries/", label: "Industries" },
      { key: "ai", href: "/bes/ai/", label: "TenArm AI" },
      { key: "pricing", href: "/bes/pricing/", label: "Pricing" },
      { key: "about", href: "/about/", label: "About" },
    ],
  },
  company: {
    brandHref: "/",
    brandLabel: "TenArm Home",
    productTag: null,
    cta: { href: "#start", label: "Talk With Us" },
    items: [
      { key: "directions", href: "#directions", label: "10 Principles" },
      { key: "vision", href: "#vision", label: "Vision &amp; Mission" },
      { key: "shift", href: "#shift", label: "The Shift" },
      { key: "bes", href: "/", label: "TenArm BES" },
    ],
  },
};

export const COMPANY_FOOTER_CONFIG = {
  tagline: "Software built for how real companies actually operate.",
  statusText: "Partnering with early organizations",
  linkedinUrl: "https://www.linkedin.com/company/145230578/",
  copyrightYear: "2026",
  columns: [
    {
      title: "TenArm",
      links: [
        { href: "/about/", label: "About TenArm" },
        { href: "/about/#directions", label: "10 Principles" },
        { href: "/about/#vision", label: "Vision &amp; Mission" },
        { href: "/about/#shift", label: "The Shift" },
      ],
    },
    {
      title: "Flagship",
      links: [
        { href: "/", label: "TenArm BES" },
        { href: "/bes/ai/", label: "TenArm AI" },
        { href: "/bes/modules/", label: "Modules" },
        { href: "/bes/industries/", label: "Industries" },
      ],
    },
    {
      title: "Connect",
      links: [
        { href: "/bes/how-we-build/", label: "How We Build" },
        { href: "#start", label: "Start a Conversation" },
      ],
    },
  ],
};

export const BES_FOOTER_CONFIG = {
  tagline: "Faster operations. Exact fit. Zero ERP chaos.",
  statusText: "Partnering with early organizations",
  linkedinUrl: "https://www.linkedin.com/company/145230578/",
  copyrightYear: "2026",
  columns: [
    {
      title: "TenArm",
      links: [
        { href: "/", label: "TenArm BES" },
        { href: "/about/", label: "About TenArm" },
        { href: "/about/#vision", label: "Vision &amp; Mission" },
        { href: "/about/#directions", label: "10 Principles" },
      ],
    },
    {
      title: "Modules",
      links: [
        { href: "/bes/modules/", label: "All Modules" },
        { href: "/bes/ai/", label: "TenArm AI" },
        { href: "/bes/crm/", label: "CRM" },
        { href: "/bes/sales/", label: "Sales" },
        { href: "/bes/procurement/", label: "Procurement" },
        { href: "/bes/inventory/", label: "Inventory" },
        { href: "/bes/finance/", label: "Finance" },
        { href: "/bes/hr-payroll/", label: "HR &amp; Payroll" },
        { href: "/bes/india-pack/", label: "India Pack" },
      ],
    },
    {
      title: "Industries",
      links: [
        { href: "/bes/industries/", label: "All Industries" },
        { href: "/bes/real-estate-software/", label: "Real Estate" },
        { href: "/bes/medical-healthcare-software/", label: "Medical &amp; Healthcare" },
        { href: "/bes/manufacturing-software/", label: "Manufacturing" },
        { href: "/bes/it-services-software/", label: "IT &amp; Services" },
        { href: "/bes/retail-wholesale-software/", label: "Retail &amp; Wholesale" },
        { href: "/bes/food-restaurant-software/", label: "Food &amp; Restaurants" },
        { href: "/bes/clothes-apparel-software/", label: "Clothes &amp; Apparel" },
        { href: "/bes/education-software/", label: "Education" },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "/bes/pricing/", label: "Pricing" },
        { href: "/bes/how-we-build/", label: "How We Build" },
        { href: "/bes/replace-spreadsheets/", label: "Replace Spreadsheets" },
        { href: "/bes/custom-software-vs-erp/", label: "Custom Software vs. ERP" },
        { href: "#start", label: "Preview Workflow" },
      ],
    },
  ],
};

export const HOME_PAGE = {
  slug: "",
  layout: "product",
  section: "bes",
  title: "TenArm BES — ERP Software Built Around Your Business",
  description:
    "Modern ERP software for growing businesses: CRM, sales quotes, multi-godown inventory, procurement, payroll, and GST finance—ready to use or tailored without rollout chaos.",
  keywords:
    "ERP, ERP software, ERP system, ERP software India, ERP software Hyderabad, enterprise resource planning, business ERP software, cloud ERP, modular ERP, custom ERP, best ERP for business India, TenArm, TenArm BES, Tally alternative, Zoho alternative, Odoo alternative, SAP alternative",
  softwareAppName: "TenArm BES",
  ogImageAlt: "TenArm BES — Modern ERP software built around your business.",
  twitterDescription:
    "Modern ERP software: CRM, quotes inside margin, honest warehouse stock, GST billing, and live books without ERP chaos.",
  changefreq: "weekly",
  priority: "1.0",
  hero: {
    kind: "bes-home",
    kicker: "TenArm Business Execution System",
    lines: ["Run a faster company.", "Stop chasing <em>every</em> desk."],
    sub: "All-in-one ERP where quotes hold your margin, stock never double-sells, and books balance as work happens—without a six-month rollout.",
    primaryCta: { href: "#start", label: "See Your Workflow Live" },
    secondaryCta: { href: "#outcomes", label: "What Changes Day One" },
  },
  outcomes: {
    kicker: "Monday Morning",
    heading: "What actually gets <em>better</em>.",
    sub: "Nobody buys software menus. You buy faster deals, zero guesswork, and your morning back.",
    items: [
      {
        tag: "01 · Owners & Directors",
        title: "Margins before coffee.",
        body: "Live branch profit, cash, and overdue dues—no waiting until the 15th.",
      },
      {
        tag: "02 · Sales & Counters",
        title: "Quote fast. Never double-sell.",
        body: "Dealer tiers, credit caps, and real warehouse stock appear right on screen.",
      },
      {
        tag: "03 · Godown & Floor",
        title: "Zero follow-up calls.",
        body: "Confirmed orders lock stock immediately. Arrivals verify in three taps.",
      },
      {
        tag: "04 · Finance & Accounts",
        title: "No Friday Excel marathons.",
        body: "Dispatches, vendor bills, and payroll balance silently as teams work.",
      },
    ],
  },
  moments: {
    kicker: "In Real Time",
    heading: "Pick a moment that usually <em>stalls</em> you.",
    lead: "See the chasing disappear—and every desk move in sync.",
    domainsPrefix: "Built for real operations, from 15 people to multi-branch scale ·",
    domainsLink: { href: "/bes/industries/", label: "Explore industries →" },
  },
  ease: {
    kicker: "Low-Risk Switch",
    heading: "Immediate relief. Without <em>rollout</em> trauma.",
    sub: "Teams keep Excel because switching hurts. We removed the pain from day one.",
    items: [
      [
        "01 / ONE BOTTLENECK",
        "Fix what hurts most first.",
        "Replace one risky sheet or approval loop—never uproot the whole company.",
      ],
      [
        "02 / ZERO ERP TRAINING",
        "Screens written for the desk.",
        "Storekeepers, reps, and finance each see plain steps. Adopted in hours.",
      ],
      [
        "03 / PROOF FIRST",
        "Test your own rules live.",
        "Click through a working preview of your real pricing before committing.",
      ],
    ],
  },
  foundation: {
    kicker: "Under The Hood",
    heading: "Ready today. <em>Custom</em> where you win.",
    lead: "Proven modules, TenArm AI, and custom apps share one core—nothing drifts out of sync.",
    cards: [
      [
        "/bes/modules/",
        "Core Modules",
        "CRM, Sales, Procurement, Inventory, Finance, HR & Payroll, and India Pack.",
        "Explore Modules →",
      ],
      [
        "/bes/ai/",
        "TenArm AI",
        "Plain-English answers and private alerts on low stock, over-quoting, and late vendors.",
        "Explore TenArm AI →",
      ],
      [
        "/bes/industries/",
        "Industry Solutions",
        "Real Estate, Healthcare, Manufacturing, IT Services, Retail, Food, Apparel, and Education.",
        "Explore Industries →",
      ],
      [
        "/bes/replace-spreadsheets/",
        "Replace Spreadsheets",
        "Keep Excel’s speed. Drop broken formulas, duplicate typing, and WhatsApp approvals.",
        "See How →",
      ],
      [
        "/bes/custom-software-vs-erp/",
        "Modern vs. Legacy ERP",
        "All the power of an ERP without rigid off-the-shelf boxes or year-long builds.",
        "Compare Options →",
      ],
      [
        "/bes/how-we-build/",
        "How We Roll Out",
        "One short call to a working preview in days—no 80-page spec PDFs.",
        "See The Process →",
      ],
    ],
  },
  faqs: [
    [
      "Is TenArm BES a full ERP system?",
      "Yes. TenArm BES is a modern, modular ERP (Enterprise Resource Planning) system uniting CRM, sales quoting, procurement, multi-godown inventory, HR & payroll, and GST accounting in one core—ready to run out of the box or tailored around your company’s rules.",
    ],
    [
      "Why won’t staff drift back to Excel like our last ERP?",
      "Every desk gets plain screens in your company’s own words—no 20-tab accounting menus—starting with one workflow they immediately prefer.",
    ],
    [
      "Does TenArm AI keep our margins and data private?",
      "Yes. Answers strictly follow each user’s permissions, and stock/vendor alerts run privately with zero data egress.",
    ],
    [
      "Do we have to switch every department on day one?",
      "No. Start with one costly sheet or approval loop, test a live preview first, and expand on your own schedule.",
    ],
    [
      "How is TenArm BES priced?",
      "We price based on your team size, number of branches or GSTINs, and whether you need ready modules or custom workflows—never per-login charges that push staff to share passwords. Share those basics with us and we’ll come back with a clear quote after you see a live preview.",
    ],
  ],
  closing: {
    kicker: "Start With One Win",
    heading: "See <em>your</em> workflow live before you commit.",
    copy: "Share one bottleneck. We’ll build a working preview around your rules.",
    steps: [
      { title: "01 · Share", copy: "Name the sheet, approval, or blind spot slowing you down." },
      { title: "02 · Preview", copy: "Test a live prototype built in your company’s words." },
      { title: "03 · Launch", copy: "Go live on one flow and expand whenever ready." },
    ],
    noteLabel: "Which bottleneck do you want gone first?",
    notePlaceholder: "Example: Dealer discounts sit in WhatsApp and branch stock doesn’t match billing...",
  },
};

export const ABOUT_PAGE = {
  slug: "about",
  layout: "company",
  section: "company",
  navKey: "about",
  title: "About TenArm — ERP Software & Adaptive Business Platform | Hyderabad",
  description:
    "Consumer tech bends around individuals every day; businesses were left with rigid tools. Based in Hyderabad, India, TenArm builds modern ERP and adaptive business software.",
  keywords:
    "About TenArm, TenArm Hyderabad, ERP software company Hyderabad, ERP India, Enterprise Resource Planning India, adaptive business software, TenArm ERP",
  breadcrumbLabel: "About",
  ogImageAlt: "TenArm — Software built for how real work lives.",
  twitterDescription:
    "Why TenArm exists: vision, mission, and ten principles for adaptive business software.",
  changefreq: "weekly",
  priority: "0.9",
  hero: {
    kind: "tenarm-home",
    kicker: "About TenArm",
    lines: ["Software shaped around", "how <em>real work</em> lives."],
    sub: "Every consumer app on your phone bends around you. Business software still asks fifty people to bend around a rigid screen. TenArm flips that.",
    primaryCta: { href: "#vision", label: "Vision & Mission" },
    secondaryCta: { href: "/", label: "Explore TenArm BES →" },
    thesis: [
      {
        tag: "01 · Adaptive",
        title: "Built around your edge.",
        body: "No two companies win the same way. Software should protect what sets you apart—never flatten it.",
      },
      {
        tag: "02 · Practical",
        title: "Zero wasted clicks.",
        body: "Focused tools on the floor, sharp truth for leaders, and TenArm AI when you need an answer fast.",
      },
      {
        tag: "03 · Built To Last",
        title: "Never start over.",
        body: "Run twenty people today and ten branches tomorrow on one base that never breaks.",
        isTenarm: true,
      },
    ],
  },
  vision: {
    kicker: "Vision & Mission",
    heading: "Software should never cap your <em>ambition</em>.",
    sub: "Great companies have distinct habits, pricing, and standards. Technology should protect them.",
    cards: [
      {
        tag: "01 / Vision",
        title: "Business software as personal as everyday tech.",
        body: "Systems that reflect how your organization works—and keep evolving without rebuilds.",
      },
      {
        tag: "02 / Mission",
        title: "Turn daily friction into clear, repeatable speed.",
        body: "Pair dependable execution with configurable workflows so teams focus on customers, not workarounds.",
      },
    ],
  },
  shift: {
    kicker: "The Shift",
    heading: "Outgrow rigid tools. Never your <em>foundation</em>.",
    sub: "The goal isn’t another ERP. It is software that grows with every company it serves.",
    columns: [
      {
        tag: "Old Model",
        title: "People adapt to software.",
        body: "Static menus, side spreadsheets, and teams slowed by manual workarounds.",
      },
      {
        isTenarm: true,
        tag: "TenArm Model",
        title: "Software adapts to work.",
        body: "Simple on the surface, disciplined underneath, and open to whatever comes next.",
      },
    ],
  },
  besBridge: {
    kicker: "Flagship Product",
    heading: "TenArm <em>BES</em>: this worldview live inside your company.",
    lead: "Orders, stock, approvals, payroll, and accounts in sync—with zero ERP upheaval.",
    points: [
      ["No Chasing", "Live margin, free stock, and dues ready before your first meeting."],
      ["Plain Language", "Role-focused screens teams adopt in hours, not months."],
      ["TenArm AI", "Ask plain questions and catch stock or vendor risks early."],
    ],
    primaryCta: { href: "/", label: "Explore TenArm BES →" },
    secondaryCta: { href: "/bes/ai/", label: "See TenArm AI" },
  },
  closing: {
    kicker: "Start A Conversation",
    heading: "Show us what slows <em>your</em> team down.",
    copy: "Start plain. Test a preview before you decide.",
    steps: [
      { title: "01 · Align", copy: "Walk us through how your team runs today." },
      { title: "02 · Preview", copy: "Try a working prototype shaped around your rules." },
      { title: "03 · Evolve", copy: "Launch one win first and expand anytime." },
    ],
    noteLabel: "What do you want to simplify first?",
    notePlaceholder: "Tell us briefly what slows your organization down...",
  },
};

const MODULE_SPECS = [
  {
    slug: "ai",
    name: "TenArm AI",
    artAlt:
      "Isometric diorama of a crimson-rimmed inspection lens hovering over a query bubble, bar chart, blank ledger sheets, and a warehouse rack flagging one low-stock slot",
    title: "TenArm AI — Operational Intelligence, Low-Stock & Over-Quote ERP Alerts",
    description:
      "Ask TenArm AI plain questions across live operations. Catch over-committed quotes, low stock, and late suppliers early—with zero data egress on alerts.",
    keywords:
      "TenArm AI, business AI assistant, ERP AI India, low stock reorder alerts, over-quote stock guard, supplier delay analytics",
    h1: "Ask a question. Catch a <em>risk</em> before it costs you.",
    lead: "Skip five report tabs when you just need a number. Beneath the surface, TenArm AI watches quotes, stock, and suppliers—so surprises reach you early.",
    flowKicker: "What TenArm AI Does",
    flowHeading: "Less digging through tabs. Fewer expensive surprises.",
    flowSub: "Built into the flow of work so problems surface before deadlines slip.",
    steps: [
      ["01 · ASK IN PLAIN WORDS", "Live numbers in seconds", "Ask about this month’s sales, open pipeline, or overdue cash without exporting a sheet."],
      ["02 · OVER-QUOTE GUARD", "Protect buyer promises", "Flags quoted demand that exceeds real free stock before your team misses a date."],
      ["03 · REORDER WATCH", "No false alarms", "Alerts only when stock falls below threshold with no open purchase order covering it."],
      ["04 · VENDOR RELIABILITY", "Spot chronic delays", "Measures late deliveries from real receipts so buyers adjust lead times in time."],
    ],
    customHeading: "Private intelligence. Strict boundaries.",
    customSub: "TenArm AI works strictly inside your access rules so sensitive margins never leak.",
    customPoints: [
      ["01 / ZERO DATA EGRESS", "Risk checks stay inside.", "Stock, quote, and supplier checks run locally—raw business records never leave."],
      ["02 / ROLE-SCOPED", "Follows every permission.", "Each user sees only the metrics and alerts their role is cleared to view."],
      ["03 / ONE LIVE TRUTH", "Reads straight from operations.", "Connected directly to Sales, CRM, Inventory, Procurement, and Finance."],
    ],
    connected: [
      ["/bes/sales/", "Sales"],
      ["/bes/inventory/", "Inventory"],
      ["/bes/procurement/", "Procurement"],
      ["/bes/finance/", "Finance"],
      ["/bes/modules/", "All Modules"],
    ],
    closingHeading: "Try <em>TenArm AI</em> on your own numbers.",
    noteLabel: "What question or risk do you wish hit your desk automatically?",
    notePlaceholder: "Example: Catching over-committed stock or checking branch revenue without Excel...",
    faqs: [
      ["Can staff see margins or figures outside their role?", "No. Both assistant answers and alerts strictly obey each user’s permissions and enabled modules."],
      ["Do proactive alerts send our data to external AI models?", "No. Reorder, over-commitment, and supplier checks evaluate deterministically inside your workspace with zero data egress."],
      ["What can leaders ask right now?", "Ask plain questions across live sales, CRM, and finance overviews—and extend with custom domain tools anytime."],
    ],
  },
  {
    slug: "crm",
    name: "CRM",
    artAlt:
      "Isometric illustration of a brushed-steel tray holding cream contact cards, a three-stage limestone and glass pipeline rail with a crimson token advancing to a wax-sealed card, and a round dial with a crimson follow-up pin",
    title: "TenArm CRM Software — Lead Tracking, Follow-Ups & Faster Quotes",
    description:
      "Stop losing warm buyers to forgotten follow-ups. Custom CRM software where every enquiry is owned, buyer history loads fast, and quotes raise in seconds.",
    keywords:
      "TenArm CRM, CRM software India, custom CRM software, sales follow-up tracking, B2B dealer CRM, CRM integrated with inventory and billing",
    h1: "Stop losing warm buyers to a <em>forgotten</em> follow-up.",
    lead: "Every enquiry gets an owner. Every call opens with full buyer context. Winning deals turn straight into quotes—with zero CRM busywork.",
    flowKicker: "What Changes For Sales",
    flowHeading: "More closed deals. Zero chasing for updates.",
    flowSub: "Reps spend their day selling instead of filling thirty boxes at 8 PM.",
    steps: [
      ["01 · ZERO LEAKS", "Every enquiry has an owner", "Calls, walk-ins, referrals, and web leads never vanish inside personal chats."],
      ["02 · CALL READY", "Buyer history in one glance", "Past orders, open quotes, and overdue dues load before you dial."],
      ["03 · ONE-STEP QUOTE", "Yes becomes a quote instantly", "Qualified interest converts straight into pricing without re-typing a line."],
      ["04 · HONEST PIPELINE", "Spot stalled deals early", "Catch stuck accounts and slow regions weeks before targets slip."],
    ],
    customHeading: "Built for real buyers—not textbook funnels.",
    customSub: "Dealer onboarding, institutional tenders, or showroom visits—your stages come first.",
    customPoints: [
      ["01 / YOUR STAGES", "Reflects how you actually sell.", "Track site visits, samples, or multi-month tenders without forced generic labels."],
      ["02 / 15-SECOND LOGS", "Made for field reps.", "Update next actions on mobile right between meetings."],
      ["03 / LIVE CONTEXT", "No impossible promises.", "Check real stock and credit limits before quoting a single unit."],
    ],
    connected: [
      ["/bes/sales/", "Sales"],
      ["/bes/inventory/", "Inventory"],
      ["/bes/ai/", "TenArm AI"],
      ["/bes/modules/", "All Modules"],
    ],
    closingHeading: "See <em>your</em> pipeline without the clutter.",
    noteLabel: "Where do enquiries slip through the cracks today?",
    notePlaceholder: "Example: Leads stay in WhatsApp and managers hear about lost deals too late...",
    faqs: [
      ["Will field reps actually keep it updated?", "Yes—each update asks only for what matters between visits: buyer, interest, and next date."],
      ["Can it fit dealer networks or long tender cycles?", "Yes. Pipeline stages, custom fields, and approvals mirror how your buyers decide."],
      ["Does a won deal flow straight into Sales and Finance?", "Yes. Buyer details, pricing tier, and items carry over with zero re-typing."],
    ],
  },
  {
    slug: "sales",
    name: "Sales",
    artAlt:
      "Isometric illustration of an approved quote clipboard with a crimson seal, calculator and price tag, strapped outbound pallet boxes, and an ascending bar chart with a crimson arrow",
    title: "TenArm Sales & Quoting Software — Close Faster With Protected Margins",
    description:
      "Sales order and B2B quoting software that enforces dealer slabs, credit limits, and live stock locking—closing deals while competitors leave Excel.",
    keywords:
      "TenArm Sales, sales order software India, B2B quoting software, dealer scheme billing ERP, credit limit enforcement software, margin protection sales",
    h1: "Close while competitors are still <em>checking</em> Excel.",
    lead: "Dealer schemes, volume tiers, credit caps, and live stock apply right on screen—so reps quote fast and margins never leak.",
    flowKicker: "What Changes When Orders Move",
    flowHeading: "Faster quotes. Zero margin leakage.",
    flowSub: "No digging through PDF price lists or waiting hours on WhatsApp discount sign-offs.",
    steps: [
      ["01 · AUTO PRICING", "Your math runs itself", "Party tiers, quantity slabs, trade schemes, and GST calculate on the spot."],
      ["02 · FAST EXCEPTIONS", "Only outliers reach you", "Special discount requests land with true cost and buyer history attached."],
      ["03 · LOCKED STOCK", "Promise only what’s free", "Confirmed orders reserve branch stock immediately and cue dispatch."],
      ["04 · EXACT BILLING", "No evening re-entry", "Dispatches, returns, and receivables update accounts right away."],
    ],
    customHeading: "Your pricing edge shouldn’t live in fragile formulas.",
    customSub: "How you tier, bundle, and extend credit is why buyers choose you. Keep it protected.",
    customPoints: [
      ["01 / COMPLEX SCHEMES", "Slabs, kits & free goods.", "Distributor deals, contracts, and milestone billing calculate accurately."],
      ["02 / REAL-ORDER PROOF", "Tested before day one.", "We run your trickiest discounts in a live preview before your desk switches."],
      ["03 / ONE RULEBOOK", "Zero branch drift.", "Inside sales, field reps, and regional desks quote from one live price list."],
    ],
    connected: [
      ["/bes/crm/", "CRM"],
      ["/bes/inventory/", "Inventory"],
      ["/bes/finance/", "Finance"],
      ["/bes/ai/", "TenArm AI"],
    ],
    closingHeading: "Quote faster without giving away <em>margin</em>.",
    noteLabel: "What slows quoting or leaks margin today?",
    notePlaceholder: "Example: Reps quote wrong dealer slabs or wait half a day for WhatsApp approvals...",
    faqs: [
      ["Can BES block orders when a buyer hits their credit cap?", "Yes. Overdue invoices or credit breaches pause confirmation automatically or route to an approver."],
      ["What if our pricing depends on weights, dimensions, or schemes?", "We build your exact calculation directly into quoting and test it on real orders first."],
      ["Do confirmed orders update Inventory and Finance automatically?", "Yes. Stock reserves instantly and invoices flow straight into accounts."],
    ],
  },
  {
    slug: "procurement",
    name: "Procurement",
    artAlt:
      "Isometric illustration of three aligned brushed-steel clipboards bound by a crimson ribbon and checkmark seal beside a strapped kraft crate, frosted-glass inspection cube, caliper, and crimson-tied spec roll",
    title: "TenArm Procurement & Purchase Order Software — Three-Way Match Control",
    description:
      "Purchase order and procurement software that stops blind vendor payouts with fast approvals, dock receiving checks, and three-way bill matching.",
    keywords:
      "TenArm Procurement, purchase order software India, procurement ERP, three way matching software, vendor bill approval workflow, goods receipt software",
    h1: "Never pay for 100 units when <em>80</em> reached the gate.",
    lead: "Approve purchases with past rate history in view, verify deliveries at the dock in three taps, and release payments only when order, receipt, and bill agree.",
    flowKicker: "What Changes In Purchasing",
    flowHeading: "Tight spend control without slowing the floor.",
    flowSub: "Every rupee out carries a trail from request to arrival to verified bill.",
    steps: [
      ["01 · BUY EARLY", "Replenish before stalls", "Branches raise structured requests; reorder points cue buying ahead of stockouts."],
      ["02 · HONEST RATES", "Past prices side by side", "Approve quotes against last paid rates and budgets—not blind chat PDFs."],
      ["03 · GATE CHECK", "Three-tap dock receiving", "Store staff log actual arrivals, shortages, and damage straight against the PO."],
      ["04 · THREE-WAY MATCH", "Zero blind payouts", "Finance clears supplier bills only when PO, receipt, and invoice match."],
    ],
    customHeading: "Controls paced for real operations.",
    customSub: "Routine stock moves fast. High-value commitments route to the right desk.",
    customPoints: [
      ["01 / SMART LIMITS", "Escalate only outliers.", "Thresholds by branch, category, and value keep urgent buys moving."],
      ["02 / GATE-READY", "Ditch paper challans.", "Receiving clerks record arrivals directly so accounts knows what landed immediately."],
      ["03 / VENDOR HISTORY", "Spot chronic delays.", "Review supplier on-time delivery records before awarding repeat orders."],
    ],
    connected: [
      ["/bes/inventory/", "Inventory"],
      ["/bes/finance/", "Finance"],
      ["/bes/ai/", "TenArm AI"],
      ["/bes/india-pack/", "India Pack"],
    ],
    closingHeading: "Keep every rupee of <em>spend</em> accountable.",
    noteLabel: "Where does purchasing leak cash or stall work today?",
    notePlaceholder: "Example: Accounts pays vendor bills without checking godown receipts...",
    faqs: [
      ["Does Finance catch rate or quantity mismatches before paying?", "Yes. Three-way matching flags any gap between approved PO, goods receipt, and invoice."],
      ["Can low stock trigger purchase requests automatically?", "Yes. Reorder rules queue purchase needs ahead of shortages."],
      ["Will warehouse receiving clerks pick it up fast?", "Yes. Clerks see expected arrivals and verify quantities in three taps."],
    ],
  },
  {
    slug: "inventory",
    name: "Inventory",
    artAlt:
      "Isometric illustration of a brushed-steel three-tier warehouse rack holding kraft boxes and frosted-glass reserved cubes with one crimson-framed bay, stacked cream-and-steel batch canisters, and a pallet crate linked by a dashed crimson transfer arrow",
    title: "TenArm Inventory & Warehouse Software — Multi-Godown Stock Control",
    description:
      "Inventory management software built to end phantom stock. Track free vs. reserved stock, branch transfers, batches, and real trade units across godowns.",
    keywords:
      "TenArm Inventory, inventory management software India, multi warehouse godown stock, end phantom stock, batch expiry FIFO inventory, reserve stock software",
    h1: "Never promise stock that was <em>already</em> sold.",
    lead: "See what is free to sell, locked for orders, or moving between branches—in the exact physical units your floor handles daily.",
    flowKicker: "What Changes In Your Godowns",
    flowHeading: "Honest counts at 2 PM—not midnight reconciliations.",
    flowSub: "When screens match how goods physically move, storekeepers actually update them.",
    steps: [
      ["01 · TRUE ARRIVALS", "Batch, bin & expiry logged", "Incoming stock tracks by branch and lot so nothing sits uncounted."],
      ["02 · FREE VS. LOCKED", "Reserved stock stays off-limits", "Reps promise only genuinely available stock—no awkward apology calls."],
      ["03 · TRACKED TRANSFERS", "Nothing vanishes in transit", "Follow every dispatch from central godown until the receiving store confirms it."],
      ["04 · LIVE VALUATION", "True cost moves with goods", "Every shipment updates stock balance and ledger cost together."],
    ],
    customHeading: "Built for physical trade—not textbook SKUs.",
    customSub: "Rolls, crates, variable weights, serials, or expiry lots—your units come first.",
    customPoints: [
      ["01 / REAL UNITS", "Zero side math.", "Buy in tons, issue in kilos, sell in packs—conversions run automatically."],
      ["02 / FLOOR-FIRST", "Built for busy docks.", "Short checklists let staff log moves as trucks load, not hours later."],
      ["03 / EARLY WARNINGS", "Catch lows ahead of rush.", "Reorder thresholds flag gaps before fast movers hit zero."],
    ],
    connected: [
      ["/bes/sales/", "Sales"],
      ["/bes/procurement/", "Procurement"],
      ["/bes/ai/", "TenArm AI"],
      ["/bes/finance/", "Finance"],
    ],
    closingHeading: "See every branch’s <em>real</em> stock in one glance.",
    noteLabel: "What causes stock surprises today?",
    notePlaceholder: "Example: Two branches promise the same stock and transfers get lost in transit...",
    faqs: [
      ["Can we see live free vs. reserved stock by godown?", "Yes. Teams see exact on-hand, reserved, and free-to-sell quantities per branch."],
      ["Does it handle variable weights, batches, serials, and expiry?", "Yes. Lots, expiry FIFO, and multi-unit conversions run natively."],
      ["Do stock moves update accounting valuation immediately?", "Yes. Receipts, transfers, and dispatches keep inventory and ledger cost synced."],
    ],
  },
  {
    slug: "finance",
    name: "Finance",
    artAlt:
      "Isometric illustration of an open cream ledger book with a crimson ribbon, a level brushed-steel balance scale with a crimson beam, coin stacks, and a rising glass bar chart",
    title: "TenArm Finance & Accounting Software — Live Branch Profit & Ledgers",
    description:
      "Business accounting software without 7 PM voucher keying. Invoices, receivables, payables, and branch P&L balance automatically as teams work.",
    keywords:
      "TenArm Finance, accounting software India, live branch profit ERP, accounts receivable payable software, automated double entry accounting",
    h1: "Know what you <em>actually</em> made—before the month ends.",
    lead: "No waiting till the 15th for reconciled sheets. Invoices, collections, vendor bills, and live branch profit update automatically from daily work.",
    flowKicker: "What Changes For Finance",
    flowHeading: "Books that match the floor. Zero 7 PM voucher keying.",
    flowSub: "Operators never see debits and credits; accounts never chases paper to close.",
    steps: [
      ["01 · AUTO INVOICING", "Bills reflect real deals", "Approved prices, taxes, and terms flow straight from Sales—never re-typed."],
      ["02 · FASTER RECOVERY", "Stop shipping to overdues", "Ageing dues and partial settlements update live before the next truck loads."],
      ["03 · ALWAYS BALANCED", "End Friday merges", "Dispatches, receipts, and payroll post balanced entries automatically."],
      ["04 · LIVE P&L", "Profit by branch anytime", "Open real cash flow, receivables, and margin whenever you make a call."],
    ],
    customHeading: "Strict control without slowing operations.",
    customSub: "Financial rigor runs underneath while every operational desk stays simple.",
    customPoints: [
      ["01 / ZERO RE-ENTRY", "One action posts both.", "Retire the nightly ritual of exporting sales sheets into accounting."],
      ["02 / FULL AUDIT TRAIL", "Every rupee explained.", "Credit notes, write-offs, and settlements carry who approved them and why."],
      ["03 / INDIA READY", "GST & TDS native.", "Add India Pack for e-invoicing, e-way bills, and CA-ready schedules."],
    ],
    connected: [
      ["/bes/india-pack/", "India Pack"],
      ["/bes/sales/", "Sales"],
      ["/bes/procurement/", "Procurement"],
      ["/bes/ai/", "TenArm AI"],
    ],
    closingHeading: "Close every month without <em>late-night</em> marathons.",
    noteLabel: "What makes billing or month-end close painful today?",
    notePlaceholder: "Example: Accounts spends days matching sales sheets against warehouse dispatches...",
    faqs: [
      ["Do sales or godown staff need to understand accounting?", "No. Staff use operational screens while balanced ledger entries post underneath."],
      ["Can Finance track profit separately by branch?", "Yes. Live margin, receivables, payables, and cash break down by branch or unit."],
      ["Is it ready for GST, TDS, and CA audits?", "Yes. Together with India Pack, statutory taxes and schedules reconcile directly."],
    ],
  },
  {
    slug: "hr-payroll",
    name: "HR & Payroll",
    artAlt:
      "Isometric illustration of three employee ID badges in a steel tray, a shift calendar board with crimson pegs, and stacked payroll envelopes tied with a crimson ribbon seal",
    title: "TenArm HR & Payroll Software India — Shifts, Attendance, PF & ESI",
    description:
      "HR and payroll software connecting shifts, biometric attendance, leave approvals, and advances straight to clean monthly salary runs and Finance.",
    keywords:
      "TenArm HR Payroll, HR and payroll software India, shift overtime payroll software, PF ESI PT TDS payroll ERP, automated monthly salary run",
    h1: "Turn three-day payroll into a <em>ten-minute</em> review.",
    lead: "Shifts, overtime, leaves, and advances flow straight from daily attendance—ending the 30th-of-the-month Excel sprint.",
    flowKicker: "What Changes For HR",
    flowHeading: "Pay everyone accurately. Zero month-end hunt.",
    flowSub: "No chasing supervisors for attendance sheets the night before salary day.",
    steps: [
      ["01 · ONE DIRECTORY", "Staff terms in one place", "Roles, sites, shift patterns, and salary structures sit securely together."],
      ["02 · DAILY EXCEPTIONS", "No 30th-day backlog", "Managers approve leaves and shift swaps in seconds as they happen."],
      ["03 · EXACT MATH", "Overtime & advances included", "Earnings, loans, and deductions compute without fragile spreadsheet formulas."],
      ["04 · BOOKS UPDATED", "Posts straight to Finance", "Salary registers, payout sheets, and ledger entries stay in sync."],
    ],
    customHeading: "Built for your shifts, sites, and incentives.",
    customSub: "Three-shift factories, clinics, campuses, and field teams each run by their own rules.",
    customPoints: [
      ["01 / REAL POLICIES", "Overtime, shifts & commissions.", "Handle night differentials, contract rosters, and sales incentives naturally."],
      ["02 / SELF-SERVICE", "Fewer HR pings.", "Staff check payslips and leave balances directly—no daily WhatsApp requests."],
      ["03 / STATUTORY READY", "PF, ESI, PT & TDS.", "Pair with India Pack for compliant monthly deductions and registers."],
    ],
    connected: [
      ["/bes/india-pack/", "India Pack"],
      ["/bes/finance/", "Finance"],
      ["/bes/modules/", "All Modules"],
    ],
    closingHeading: "Make every payday <em>predictable</em>.",
    noteLabel: "What turns attendance or payroll into chaos?",
    notePlaceholder: "Example: Reconciling biometric shift overtime and advances takes 4 days in Excel...",
    faqs: [
      ["Can BES handle multi-shift overtime and sales incentives?", "Yes. Shift rules, overtime formulas, and incentives mirror how your teams work."],
      ["Do approved pay runs update Finance automatically?", "Yes. Salary registers post balanced entries straight into your accounts."],
      ["Are PF, ESI, PT, and TDS calculated accurately?", "Yes. With India Pack, statutory deductions and registers generate automatically."],
    ],
  },
  {
    slug: "india-pack",
    name: "India Pack",
    artAlt:
      "Isometric illustration of a cream-limestone and frosted-glass split tray joined by a crimson datum bar beside an incoming steel tile, three fanned registration cards in a steel holder, and a crimson-ribbon wax-sealed ledger with a steel desk stamp",
    title: "TenArm India Pack — GST Billing, E-Invoicing & Tally Alternative ERP",
    description:
      "Ready to upgrade beyond Tally nights? Multi-GSTIN billing, CGST/SGST/IGST splits, e-invoice & e-way readiness, TDS, and PF/ESI payroll built into daily work.",
    keywords:
      "TenArm India Pack, Tally alternative ERP, multi GSTIN software India, e-invoice e-way bill ERP, GST TDS PF ESI compliance software",
    h1: "Grow across states. Leave <em>Tally nights</em> behind.",
    lead: "Run modern sales, stock, and payroll across branches while multi-GSTIN rules, e-invoicing, TDS, and statutory deductions stay exact underneath.",
    flowKicker: "What Changes For Indian Teams",
    flowHeading: "Modern operations and audit-clean GST in one system.",
    flowSub: "Stop running Excel by day and keying summaries into desktop accounting at night.",
    steps: [
      ["01 · AUTO TAX SPLITS", "CGST, SGST & IGST exact", "Branch and buyer state codes set tax splits and HSN/SAC mapping automatically."],
      ["02 · FAST DISPATCH", "E-invoice & e-way ready", "Generate compliant B2B invoices straight from Sales—zero portal re-typing."],
      ["03 · STATUTORY PAY", "PF, ESI, PT & TDS built in", "Monthly pay runs handle every Indian deduction and register accurately."],
      ["04 · CA-READY ANY DAY", "No year-end panic", "Hand your CA reconciled GST summaries and clean schedules any Tuesday."],
    ],
    customHeading: "Built for how Indian business actually trades.",
    customSub: "Multi-state GSTINs, distributor credit cycles, karigar job-work, and TDS run natively.",
    customPoints: [
      ["01 / NO NIGHTLY RE-KEYING", "Operations & books united.", "One transaction updates dispatch, inventory, GST, and ledger together."],
      ["02 / MULTI-STATE SCALE", "Branches & transfers synced.", "Run separate GST registrations and inter-branch stock moves effortlessly."],
      ["03 / TRADE REALITIES", "Schemes, advances & TDS.", "Distributor schemes, contractor retention, and supplier TDS work together."],
    ],
    connected: [
      ["/bes/finance/", "Finance"],
      ["/bes/sales/", "Sales"],
      ["/bes/procurement/", "Procurement"],
      ["/bes/hr-payroll/", "HR & Payroll"],
    ],
    closingHeading: "Built <em>native</em> for Indian growth.",
    noteLabel: "Which GST, multi-branch, or payroll step slows you down?",
    notePlaceholder: "Example: Syncing 4 branch GSTINs, e-way billing, and distributor schemes...",
    faqs: [
      ["Can BES manage multiple GSTINs under one company?", "Yes. Intra-state, inter-state, branch transfers, and separate registrations track cleanly."],
      ["Do we still need spreadsheets to feed desktop accounting?", "No. Sales, Inventory, Procurement, Payroll, and Finance already run unified with CA-ready exports."],
      ["Does India Pack work inside custom industry workflows?", "Yes. Every sector gets custom workflows with Indian tax and payroll built in."],
    ],
  },
];

function createModulePage(spec) {
  return {
    slug: `bes/${spec.slug}`,
    layout: "subpage",
    section: "bes",
    navKey: spec.slug === "ai" ? "ai" : "modules",
    title: spec.title,
    description: spec.description,
    ...(spec.keywords ? { keywords: spec.keywords } : {}),
    softwareAppName: spec.slug === "ai" ? "TenArm AI" : `TenArm BES ${spec.name}`,
    breadcrumbLabel: spec.name,
    parentCrumb: ["/bes/modules/", "Modules"],
    changefreq: "monthly",
    priority: "0.9",
    hero: {
      kind: "subpage",
      h1: spec.h1,
      lead: spec.lead,
      primaryCta: { href: "#start", label: "See Your Workflow Live" },
      secondaryCta: { href: "/bes/modules/", label: "Explore All Modules" },
      art: {
        file: `assets/${spec.slug}-art.jpg`,
        alt:
          spec.artAlt ||
          `Architectural wireframe-to-3D illustration representing ${spec.slug === "ai" ? spec.name : `TenArm BES ${spec.name}`}`,
      },
    },
    bands: [
      {
        type: "workflow",
        kicker: spec.flowKicker || "What Changes First",
        heading: spec.flowHeading,
        sub: spec.flowSub,
        steps: spec.steps,
      },
      {
        type: "ruled",
        dark: true,
        columns: 3,
        kicker: "Shaped Around Your Rules",
        heading: spec.customHeading,
        sub: spec.customSub,
        items: spec.customPoints,
      },
      {
        type: "connected",
        kicker: "Stays In Sync",
        heading: "Works with the rest of your business automatically.",
        sub: `Every change in ${spec.name} keeps stock, approvals, and accounts aligned.`,
        links: spec.connected,
      },
    ],
    closing: {
      kicker: `Start With ${spec.name}`,
      heading: spec.closingHeading,
      copy: "Tell us what slows you down. We’ll prepare a working preview around your rules.",
      noteLabel: spec.noteLabel,
      notePlaceholder: spec.notePlaceholder,
    },
    faqs: spec.faqs,
  };
}

export const SUBPAGES = [
  ABOUT_PAGE,
  {
    slug: "bes/modules",
    layout: "subpage",
    section: "bes",
    navKey: "modules",
    title: "ERP Modules — CRM, Sales, Inventory, Finance, Payroll & AI | TenArm",
    description:
      "Complete ERP modules ready out of the box or tailored for your business: CRM, Sales, Procurement, Inventory, Finance, HR & Payroll, India Pack GST, and TenArm AI.",
    keywords:
      "ERP modules, ERP software modules India, modular ERP, CRM, sales software, procurement, inventory management, finance accounting, HR payroll, India Pack GST",
    softwareAppName: "TenArm BES Modular ERP",
    breadcrumbLabel: "Modules",
    changefreq: "weekly",
    priority: "0.95",
    hero: {
      kind: "subpage",
      h1: "Start with one gap. <em>Shape</em> the rest around you.",
      lead: "No thirty unused tabs on day one. Plug in the single area leaking hours or margin today—adapt it or add custom apps on the same base.",
      primaryCta: { href: "#start", label: "See Your Workflow Live" },
      secondaryCta: { href: "/bes/how-we-build/", label: "How Rollouts Work" },
      art: {
        file: "assets/core-art.jpg",
        alt: "Isometric modular docking tray with a crimson central spine holding miniature warehouse, finance ledger, CRM cards, shipping crate, calendar, and hovering bar-chart tiles",
      },
    },
    bands: [
      {
        type: "moduleIndex",
        kicker: "Ready Blocks · Never Rigid Boxes",
        heading: "Pick what hurts most right now.",
        sub: "Every capability runs out of the box—or reshapes around your exact rules from 15 users to multi-branch scale.",
        rows: [
          ["/bes/ai/", "TenArm AI", "Ask plain questions across live numbers. Catch over-quoting, low stock, and late vendors early.", "See TenArm AI →"],
          ["/bes/crm/", "CRM", "Stop losing warm buyers to forgotten follow-ups. Open every call with full context.", "See CRM →"],
          ["/bes/sales/", "Sales", "Close before competitors leave Excel—with slabs, credit caps, and margins enforced.", "See Sales →"],
          ["/bes/procurement/", "Procurement", "Never pay for 100 units when 80 reached the gate. Three-way matching built in.", "See Procurement →"],
          ["/bes/inventory/", "Inventory", "End phantom stock. Free vs. reserved balances stay honest across every godown.", "See Inventory →"],
          ["/bes/finance/", "Finance", "Know real profit before month-end. Books balance as daily work happens.", "See Finance →"],
          ["/bes/hr-payroll/", "HR &amp; Payroll", "Turn three-day payroll marathons into ten-minute reviews straight from shifts.", "See HR & Payroll →"],
          ["/bes/india-pack/", "India Pack", "Grow across states. Leave Tally nights behind with native GST, TDS, and PF/ESI.", "See India Pack →"],
        ],
      },
      {
        type: "ruled",
        dark: true,
        columns: 3,
        kicker: "Zero Rollout Friction",
        heading: "Switch without the six-month ERP hangover.",
        sub: "No bending habits to rigid menus. No 80-page specification PDFs.",
        items: [
          ["01 / ONE GAP FIRST", "Win fast without disruption.", "Replace one risky sheet or approval loop while steady desks stay untouched."],
          ["02 / BUILT FOR THE DESK", "Adopted in hours.", "Every role sees only its real steps—never a hundred baffling ERP menus."],
          ["03 / ONE LIVE CORE", "Custom never means siloed.", "Tailored screens and new apps share stock, approvals, and ledgers from day one."],
        ],
      },
    ],
    closing: {
      kicker: "Start With One Area",
      heading: "See your workflow live on <em>TenArm BES</em>.",
      copy: "Name the module—or custom headache—you want off your desk first.",
      noteLabel: "Which area or custom workflow should we preview first?",
      notePlaceholder: "Example: Custom dealer pricing across 4 godowns, or factory job-work tracking...",
    },
    faqs: [
      ["Can we begin with just one capability like Sales or Inventory?", "Yes. Fix one high-friction bottleneck first and turn on more whenever ready."],
      ["Does TenArm AI adapt to the modules we turn on?", "Yes. Alerts and assistant answers automatically match your enabled apps and user roles."],
      ["What if part of our workflow doesn’t fit standard screens?", "We reshape screens or build bespoke modules on the same core without breaking future updates."],
    ],
  },
  ...MODULE_SPECS.map(createModulePage),
  {
    slug: "bes/how-we-build",
    layout: "subpage",
    section: "bes",
    title: "How TenArm Builds Custom ERP Software — Working Preview In Days",
    description:
      "Test a live custom ERP working preview shaped around your rules in days—never wait six months on blind software rollouts or 80-page specs.",
    keywords:
      "custom ERP implementation, ERP rollout in days, business software prototype, low risk ERP switch India",
    breadcrumbLabel: "How We Build",
    changefreq: "monthly",
    priority: "0.85",
    hero: {
      kind: "subpage",
      h1: "Touch your real workflow in days. <em>Before</em> you commit.",
      lead: "Don’t buy on a slide deck today and hope it fits six months later. Test a live preview built around your rules first—then roll out one win at a time.",
      primaryCta: { href: "#start", label: "Request Your Preview" },
      secondaryCta: { href: "/bes/modules/", label: "Explore Modules" },
      art: {
        file: "assets/how-we-build-art.jpg",
        alt: "Three stepped isometric bays evolving from wireframe blueprint to glass prototype to solid modular structure along a crimson datum rail",
      },
    },
    bands: [
      {
        type: "ruled",
        dark: false,
        columns: 3,
        kicker: "No 80-Page Spec PDFs",
        heading: "Three steps from bottleneck to live relief.",
        sub: "Whether adapting a module or building fresh, value shows up fast.",
        items: [
          ["01 / ALIGN", "Walk through real work.", "Look straight at the sheets, chats, and handoffs your team relies on today."],
          ["02 / PREVIEW", "Click it in your own terms.", "Test working screens built around your exact discounts, units, and roles."],
          ["03 / LAUNCH", "One win at a time.", "Go live with one team first, prove the relief, then scale across branches."],
        ],
      },
      {
        type: "ruled",
        dark: true,
        columns: 2,
        kicker: "Custom Without Fragility",
        heading: "Bespoke where you win. Proven underneath.",
        sub: "Rigid ERPs break your business; scratch code breaks at scale. BES avoids both.",
        items: [
          ["SCALE READY", "15 users to 1,000+ across cities.", "Access control, approvals, audit trails, and double-entry books already run underneath."],
          ["CHANGE SAFE", "New rules never force rebuilds.", "Add branches, custom apps, or new policies without touching last year’s data."],
        ],
      },
    ],
    closing: {
      kicker: "See Proof First",
      heading: "Start with one <em>bottleneck</em>.",
      copy: "Describe one process slowing you down for a working preview.",
      noteLabel: "Which workflow makes the biggest difference if fixed first?",
      notePlaceholder: "Briefly describe what slows down orders, stock, approvals, or billing...",
    },
    faqs: [
      ["Do we really test a working preview before committing?", "Yes. After one focused call, we build a working preview using your terms and rules so your team judges the fit firsthand."],
      ["Why doesn’t adoption stall like typical ERPs?", "Operators never face crowded accounting menus—each desk gets sharp, role-specific steps."],
      ["Can we add custom apps later as our business shifts?", "Yes. Custom workflows sit cleanly isolated on one shared core without disturbing existing work."],
    ],
  },
  {
    slug: "bes/replace-spreadsheets",
    layout: "subpage",
    section: "bes",
    title: "Replace Excel, Google Sheets & WhatsApp Approvals | TenArm BES ERP",
    description:
      "Outgrew spreadsheets, Google Sheets, and WhatsApp approvals? Move off Excel version chaos into fast custom ERP software without losing your rules.",
    keywords:
      "replace Excel with web app, outgrew spreadsheets ERP, move business off Excel, WhatsApp approval workflow software, Google Sheets ERP alternative",
    breadcrumbLabel: "Replace Spreadsheets",
    changefreq: "monthly",
    priority: "0.85",
    hero: {
      kind: "subpage",
      h1: "Keep the speed of Excel. Lose the <em>silent</em> mistakes.",
      lead: "Nobody stays on spreadsheets for fun—they stay because rigid software couldn’t keep up. Turn fragile sheets and WhatsApp approvals into fast, reliable software.",
      primaryCta: { href: "#start", label: "Preview Your Sheet Live" },
      secondaryCta: { href: "/bes/custom-software-vs-erp/", label: "Compare With ERP" },
      art: {
        file: "assets/replace-spreadsheets-art.jpg",
        alt: "Scattered wireframe grid sheets converging along drafting lines into one unified glass-and-limestone stack anchored by a crimson spine",
      },
    },
    bands: [
      {
        type: "ruled",
        dark: false,
        columns: 3,
        kicker: "The Hidden Tax",
        heading: "Spreadsheets look free until they cost an order.",
        sub: "Mismatched versions and double entry drain margins silently every week.",
        items: [
          ["01 / SPLIT TRUTH", "Three desks, three numbers.", "Sales quotes Tuesday’s sheet while the godown loads off a whiteboard."],
          ["02 / CHAT APPROVALS", "Zero decision memory.", "Special rates vanish inside WhatsApp groups with no trail to review."],
          ["03 / EVENING RE-TYPING", "Paid to type it twice.", "Orders land in Excel by day and get re-keyed into accounting at night."],
        ],
      },
      {
        type: "ruled",
        dark: true,
        columns: 3,
        kicker: "Zero-Upheaval Move",
        heading: "Leave Excel without losing your edge.",
        sub: "Keep every custom rule that matters. Drop the manual chasing.",
        items: [
          ["01 / ONE SHEET FIRST", "No big-bang switch.", "Retire the single sheet causing the costliest errors in days."],
          ["02 / FASTER THAN CELLS", "Built for everyday staff.", "One tap beats broken formulas and waiting for someone to close the file."],
          ["03 / AUTO-BALANCED", "No Friday merges.", "Orders, stock, and receipts stay reconciled with Finance on their own."],
        ],
      },
    ],
    closing: {
      kicker: "Retire Your Riskiest Sheet",
      heading: "See your sheet as a <em>live</em> app first.",
      copy: "Share one spreadsheet or WhatsApp loop. Watch how cleanly BES runs it.",
      noteLabel: "Which sheet or chat loop costs you the most today?",
      notePlaceholder: "Briefly describe what your team tracks manually right now...",
    },
    faqs: [
      ["Do we have to ditch every spreadsheet on day one?", "No. Start with the single sheet costing you the most errors or hours, then expand."],
      ["Will non-technical staff prefer it over Excel?", "Yes—screens mirror their exact terms and beat scrolling formulas or locked files."],
      ["Can it handle custom formulas and unit conversions?", "Yes. We model your exact commercial math and test it live before you switch."],
      ["What if our whole company currently runs on Excel and WhatsApp groups?", "That is the exact bottleneck BES replaces—preserving the speed and custom rules you need in Excel while removing broken formulas, buried chat approvals, and nightly re-keying."],
    ],
  },
  {
    slug: "bes/pricing",
    layout: "subpage",
    section: "bes",
    navKey: "pricing",
    title: "ERP Pricing India — TenArm BES Cost vs. TallyPrime, Zoho, Odoo & ERPNext",
    description:
      "Tell us your team size, branches/GSTINs, and fit for clear ERP pricing. Compare honest 3-year software costs against TallyPrime, Zoho One, Odoo, ERPNext, and agency builds.",
    keywords:
      "ERP pricing India, ERP software cost, TallyPrime vs Zoho One vs Odoo vs ERPNext cost, custom ERP pricing, no per user license fee ERP",
    softwareAppName: "TenArm BES Pricing",
    breadcrumbLabel: "Pricing",
    changefreq: "monthly",
    priority: "0.9",
    hero: {
      kind: "subpage",
      h1: "Software built for you. <em>Priced</em> for your size.",
      lead: "A 15-person shop and a 300-person group shouldn’t pay the same bill. Pick your basics below, and we’ll send a clear quote after understanding your work.",
      primaryCta: { href: "#start", label: "Get Your Quote" },
      secondaryCta: { href: "#financials", label: "See 3-Year Comparison" },
      art: {
        file: "assets/pricing-art.jpg",
        alt: "Isometric illustration of three interlocking cream-limestone and frosted-glass modular blocks on a brushed-steel tray, with a cream artisan hang tag tied by a crimson silk cord and wax seal around the middle block beside a clear frosted-glass cube",
      },
    },
    bands: [
      {
        type: "quoteRequest",
        id: "start",
        kicker: "One Simple Step",
        heading: "Three quick picks. One honest quote.",
        sub: "No guessing before we know your setup—select your size and send a note right here.",
        noteLabel: "Anything slowing your team down today? (optional)",
        notePlaceholder: "Example: Dealer pricing sits in WhatsApp, branch stock doesn’t match billing...",
        submitLabel: "Send My Setup",
      },
      {
        type: "financialCompare",
        id: "financials",
        dark: true,
        kicker: "Typical 3-Year Cost",
        heading: "What businesses <em>actually</em> spend over 3 years.",
        sub: "A plain-English example for a 30-person, 2-branch Indian business needing more than just accounting—before 18% GST.",
        footnote:
          "Example only—smaller teams spend less, and larger multi-plant companies spend more. TallyPrime is shown as a one-time license plus 2 years of renewals (accounting only). Zoho One reflects its All-Employee plan (the Flexible plan costs more). Odoo Custom includes typical setup fees from a partner. ERPNext has no software fee, though setup, custom changes, and yearly support are billed separately.",
      },
      {
        type: "positioningLens",
        kicker: "Beyond Price",
        heading: "What changes day to day.",
        sub: "Five simple questions worth asking before you choose any business software.",
      },
      {
        type: "ruled",
        dark: true,
        columns: 3,
        kicker: "How We Charge",
        heading: "Simple rules. No surprises.",
        sub: "Whether you start small or run ten branches, our promise stays the same.",
        items: [
          ["01 / TEAM, NOT SEATS", "Stop sharing passwords.", "We size pricing by team band—so storekeepers, reps, and cashiers each get their own login."],
          ["02 / PAY AFTER PROOF", "See it working first.", "Before you commit to custom work, test a live preview built in your company’s own words."],
          ["03 / YOUR DATA, ALWAYS", "Never feel trapped.", "Your business data stays 100% yours with export access anytime, and updates never break custom flows."],
        ],
      },
    ],
    faqs: [
      [
        "Why don’t you show a fixed price list upfront?",
        "Every business runs differently—a small trader using ready modules needs far less than a multi-branch factory with custom workflows. Sharing your team size, branches, and fit helps us give you an accurate quote instead of a misleading guess.",
      ],
      [
        "Why mention TallyPrime, Zoho One, Odoo, and ERPNext?",
        "Because those are the real options most Indian owners compare. TallyPrime is great for accounting and GST; Zoho One, Odoo, and ERPNext are strong suites. The 3-year chart simply helps you see total cost side by side before choosing.",
      ],
      [
        "Do we pay extra every time we add a staff member?",
        "No. Pricing works in team-size bands rather than charging for every individual login—so your whole floor can use the system with proper permissions and tracking.",
      ],
      [
        "Are figures before GST, and can we start small?",
        "Yes—all comparison figures are before 18% GST. You can start with one bottleneck or ready modules today and grow into custom workflows or a private server later without starting over.",
      ],
    ],
  },
  {
    slug: "bes/custom-software-vs-erp",
    layout: "subpage",
    section: "bes",
    title: "TenArm ERP vs. Legacy ERP (Odoo, Zoho, SAP, Tally) & Scratch Builds",
    description:
      "Comparing ERP software or an alternative to Odoo, Zoho One, SAP Business One, ERPNext, or Tally? See how TenArm BES avoids rigid ERP menus and brittle upgrades.",
    keywords:
      "ERP comparison India, custom software vs ERP, Odoo alternative India, Zoho One alternative, SAP Business One alternative, ERPNext alternative, Tally upgrade ERP, best ERP software India",
    breadcrumbLabel: "Custom Software vs. ERP",
    changefreq: "monthly",
    priority: "0.85",
    hero: {
      kind: "subpage",
      h1: "Not another rigid ERP. <em>Faster</em> than building from scratch.",
      lead: "Generic ERPs bend your best people into someone else’s templates. Scratch builds burn a year on plumbing. BES gives you exact fit on one live core.",
      primaryCta: { href: "#start", label: "See Your Workflow Live" },
      secondaryCta: { href: "/bes/pricing/", label: "See Pricing & Model" },
      art: {
        file: "assets/custom-software-vs-erp-art.jpg",
        alt: "Rigid monolithic concrete cube contrasted with an airy modular crimson-framed core with interchangeable glass and limestone wings",
      },
    },
    bands: [
      {
        type: "compare",
        kicker: "Real-World Tradeoff",
        heading: "Why both conventional picks cost more than their quote.",
        headers: ["What Matters", "Off-the-Shelf ERP (Odoo, Zoho, ERPNext)", "Scratch Agency Build", "With TenArm BES"],
        rows: [
          ["Your Competitive Edge", "Bend around generic screens—or crawl back to Excel.", "Exact fit, once you write an exhaustive spec.", "Software shapes around how you win buyers."],
          ["Staff Adoption", "Floor teams dodge dense menus built for accountants.", "UI quality varies with whoever gets assigned.", "Each desk sees focused steps in everyday words."],
          ["Decision Speed", "Reports arrive weeks after the month has closed.", "Reporting is usually pushed to phase two.", "Live truth plus plain-word answers anytime."],
          ["Upgrades &amp; Change", "Custom patches break on major version upgrades.", "Every new rule risks regressions and dev lock-in.", "Custom apps stay isolated on one stable core."],
          ["Time To Relief", "Months of setup before anyone saves an hour.", "6 to 12 months before the first live order.", "Test a working preview before committing."],
        ],
      },
      {
        type: "ruled",
        dark: true,
        columns: 2,
        kicker: "Best Of Both",
        heading: "Standard speed for basics. Custom where you win.",
        sub: "Spend custom energy solely on what differentiates your business.",
        items: [
          ["ADAPT", "Shape proven modules fast.", "Use ready Sales, Inventory, Procurement, and Finance—tailored to your rules."],
          ["CREATE", "Launch dedicated custom apps.", "Build fresh workflows from zero wired straight into stock and books."],
        ],
      },
      {
        type: "connected",
        kicker: "Explore Further",
        heading: "See how our delivery and pricing reflect this model.",
        sub: "Transparent team bands, fixed-scope custom modules, and zero blind commitments.",
        links: [
          ["/bes/pricing/", "Pricing &amp; Model"],
          ["/bes/how-we-build/", "How We Build"],
          ["/bes/replace-spreadsheets/", "Replace Spreadsheets"],
          ["/bes/modules/", "All Modules"],
        ],
      },
    ],
    closing: {
      kicker: "Compare On Real Work",
      heading: "Test on <em>your</em> workflow—not a slide deck.",
      copy: "Show us where current tools force workarounds. Judge the preview yourself.",
      noteLabel: "Where does current software slow your team down?",
      notePlaceholder: "Tell us which tool forces workarounds today...",
    },
    faqs: [
      ["Why do typical ERP customizations break during upgrades?", "Traditional ERPs patch inside shared core screens. BES keeps custom apps isolated on one stable core."],
      ["Can BES replace just one problem area first?", "Yes. Fix quoting, stock, or branch approvals without disturbing the rest of your stack."],
      ["Why is BES faster than agency scratch builds?", "Permissions, approvals, and double-entry accounting are already solved underneath."],
      ["When should a growing company switch from Tally, Odoo, Zoho, or SAP to a custom-fit platform?", "When staff start running side spreadsheets or WhatsApp approvals to work around your current tool, switching one workflow onto BES gives you exact operational fit without six-month ERP disruption."],
    ],
  },
  INDUSTRIES_HUB,
  ...INDUSTRY_PAGES,
];

export const ALL_PAGES = [HOME_PAGE, ...SUBPAGES];
