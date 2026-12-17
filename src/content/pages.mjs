import { INDUSTRIES_HUB, INDUSTRY_PAGES } from "./industries.mjs";

export const SITE_URL = "https://tenarm.com";
export const LAST_MODIFIED = "2026-12-16";

export const FOOTER_CONFIG = {
  tagline: "Software shaped around real organizations—built to evolve with you.",
  statusText: "Partnering with early organizations",
  linkedinUrl: "https://www.linkedin.com/company/145230578/",
  copyrightYear: "2026",
  columns: [
    {
      title: "TenArm",
      links: [
        { href: "/", label: "Overview" },
        { href: "/#directions", label: "10 Principles" },
        { href: "/#vision", label: "Vision &amp; Mission" },
        { href: "/#shift", label: "The Shift" },
      ],
    },
    {
      title: "Flagship",
      links: [
        { href: "/bes/", label: "TenArm BES" },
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
  tagline: "Custom applications on one unified platform, built to evolve with you.",
  statusText: "Partnering with early organizations",
  linkedinUrl: "https://www.linkedin.com/company/145230578/",
  copyrightYear: "2026",
  columns: [
    {
      title: "TenArm",
      links: [
        { href: "/", label: "TenArm Home" },
        { href: "/#vision", label: "Vision &amp; Mission" },
        { href: "/#directions", label: "10 Principles" },
        { href: "/bes/", label: "BES Overview" },
        { href: "/bes/ai/", label: "TenArm AI" },
      ],
    },
    {
      title: "Modules",
      links: [
        { href: "/bes/modules/", label: "All Modules" },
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
  section: "tenarm",
  title: "TenArm — Software Shaped Around How Real Organizations Work",
  description:
    "Consumer technology adapts around people every day. Organizations were left behind with rigid tools. Explore TenArm’s vision, mission, and ten guiding principles.",
  ogImageAlt: "TenArm — Software shaped around how real organizations work.",
  twitterDescription:
    "TenArm builds adaptable business software—with TenArm AI built in—designed to grow with every organization.",
  changefreq: "weekly",
  priority: "1.0",
  hero: {
    kind: "tenarm-home",
    kicker: "TenArm · Vision & Purpose",
    lines: ["Software shaped around", "how <em>real work</em> lives."],
    sub: "Everyday technology adapts smoothly to individuals. Organizations were left behind with rigid tools. TenArm builds software—and TenArm AI—that fits your rules and evolves with you.",
    primaryCta: { href: "#vision", label: "Vision & Mission" },
    secondaryCta: { href: "/bes/", label: "Explore TenArm BES →" },
    thesis: [
      {
        tag: "01 · Adaptive",
        title: "Software bends to reality.",
        body: "Every company wins differently. Systems should fit your rules—never force a template.",
      },
      {
        tag: "02 · TenArm AI",
        title: "Quiet intelligence built in.",
        body: "Software that answers plain questions and surfaces early risks inside your rules.",
      },
      {
        tag: "03 · Living",
        title: "Built to evolve with you.",
        body: "Start calm today and expand across branches without ever rebuilding from scratch.",
        isTenarm: true,
      },
    ],
  },
  vision: {
    kicker: "Vision & Mission",
    heading: "Software should never be the <em>ceiling</em> of an organization.",
    sub: "Every organization has its own culture, edge, and pace. Technology works best as a quiet partner—never a cage.",
    cards: [
      {
        tag: "01 / Our Vision",
        title: "Organizational software as personal as everyday tech.",
        body: "We envision systems that reflect how your organization operates and evolve alongside it without starting over.",
      },
      {
        tag: "02 / Our Mission",
        title: "Turn daily operational friction into calm momentum.",
        body: "Unite clean execution, configurable structure, and thoughtful automation so teams focus on growth—not workarounds.",
      },
    ],
  },
  shift: {
    kicker: "The Shift",
    heading: "Great companies outgrow rigid tools. Never a living <em>foundation</em>.",
    sub: "The goal isn’t to build another rigid ERP. It is software that grows with you.",
    columns: [
      {
        tag: "Legacy Software",
        title: "People adapt to the machine.",
        body: "Fixed menus, scattered spreadsheets, and teams slowed down by workarounds.",
      },
      {
        isTenarm: true,
        tag: "With TenArm",
        title: "Software adapts to reality.",
        body: "Plain screens for daily teams, clear visibility for leaders, and room to evolve anytime.",
      },
    ],
  },
  besBridge: {
    kicker: "Flagship Execution System",
    heading: "TenArm <em>BES</em>: this vision at work on Monday morning.",
    lead: "Run sales, warehouse stock, approvals, payroll, and accounts in calm rhythm—with TenArm AI built in and zero ERP chaos.",
    points: [
      ["Clarity Without Chasing", "True branch margin, free stock, and pending dues ready the moment you open your day."],
      ["TenArm AI Built In", "Ask plain questions across live operations and catch stock or vendor risks early."],
      ["Start With One Win", "Fix one bottleneck first and test a working preview before committing."],
    ],
    primaryCta: { href: "/bes/", label: "Explore TenArm BES →" },
    secondaryCta: { href: "/bes/ai/", label: "Explore TenArm AI" },
  },
  closing: {
    kicker: "Begin A Conversation",
    heading: "See what changes for <em>your</em> organization.",
    copy: "Share what slows your teams down today.",
    steps: [
      { title: "01 · Align", copy: "Describe how your organization operates today." },
      { title: "02 · Preview", copy: "Try a working prototype shaped around your workflow." },
      { title: "03 · Evolve", copy: "Launch calmly and expand anytime." },
    ],
    noteLabel: "What do you want to simplify or build first?",
    notePlaceholder: "Tell us briefly what slows your team down today...",
  },
};

export const BES_PAGE = {
  slug: "bes",
  section: "bes",
  title: "TenArm BES — Run A Faster Company Without Chasing Every Desk",
  description:
    "Run sales, stock, approvals, payroll, and finance around how your company actually wins—start with one bottleneck and test a preview before committing.",
  softwareAppName: "TenArm BES",
  breadcrumbLabel: "BES",
  ogImageAlt: "TenArm BES — Faster operations shaped around how your company wins.",
  twitterDescription:
    "Protect margins, lock live stock, eliminate WhatsApp approval delays, and close books cleanly without six months of ERP chaos.",
  changefreq: "weekly",
  priority: "0.98",
  hero: {
    kind: "bes-home",
    kicker: "TenArm Business Execution System",
    lines: ["Run a faster company.", "Stop chasing <em>every</em> desk."],
    sub: "Orders stay within margin, stock stays accurate, and books balance as work happens—without six months of ERP chaos.",
    primaryCta: { href: "#start", label: "See Your Workflow Live" },
    secondaryCta: { href: "#outcomes", label: "What Changes Day One" },
  },
  outcomes: {
    kicker: "What Actually Changes",
    heading: "What improves on <em>Monday morning</em>.",
    sub: "You don’t buy software menus. You buy faster deals, honest stock, and answers without chasing anyone.",
    items: [
      {
        tag: "01 · Owners & Directors",
        title: "True margin in one glance.",
        body: "Know live branch profit, cash, and pending dues every morning—no waiting till the 15th.",
      },
      {
        tag: "02 · Sales & Counters",
        title: "Quote fast. Never double-sell.",
        body: "Exact customer rates, credit caps, and genuine warehouse stock sit right in front of reps.",
      },
      {
        tag: "03 · Godown & Floor",
        title: "Work moves without phone calls.",
        body: "Confirmed orders hold stock on the spot, and storekeepers verify arrivals in three taps.",
      },
      {
        tag: "04 · Finance & Accounts",
        title: "Clean books as work happens.",
        body: "Dispatches, vendor bills, and payroll reconcile silently—ending manual evening re-entry.",
      },
    ],
  },
  moments: {
    kicker: "Your Business In Motion",
    heading: "Pick a moment that usually <em>stalls</em> your team.",
    lead: "See what disappears from your day—and how every department stays aligned on its own.",
    domainsPrefix: "Shaped for real industries, from 15 people to multi-branch scale ·",
    domainsLink: { href: "/bes/industries/", label: "Explore industries →" },
  },
  ease: {
    kicker: "Zero Rollout Trauma",
    heading: "Immediate relief. Without the <em>trouble</em> of switching.",
    sub: "Teams keep Excel because switching feels painful. BES makes the move effortless.",
    items: [
      [
        "01 / ONE HEADACHE FIRST",
        "Start small, win fast.",
        "Fix your riskiest spreadsheet or approval loop first—never disrupt the whole company on day one.",
      ],
      [
        "02 / ZERO ERP TRAINING",
        "Plain screens per role.",
        "Storekeepers, reps, and finance each see simple steps in your own words—adopted in hours.",
      ],
      [
        "03 / PROOF BEFORE COMMIT",
        "Touch your own rules first.",
        "Test a working preview of your real discounts and operations before committing to rollout.",
      ],
    ],
  },
  foundation: {
    kicker: "What TenArm BES Holds & Builds",
    heading: "Ready on day one. <em>Custom</em> wherever you win.",
    lead: "Proven modules, TenArm AI, and custom workflows share one core—so nothing drifts out of sync.",
    cards: [
      [
        "/bes/modules/",
        "Core Modules",
        "CRM, Sales, Procurement, Inventory, Finance, HR & Payroll, and India Pack—ready to run or adapt.",
        "Explore Modules →",
      ],
      [
        "/bes/ai/",
        "TenArm AI",
        "Plain-English answers across live operations and private alerts on low stock, quotes, and late vendors.",
        "Explore TenArm AI →",
      ],
      [
        "/bes/industries/",
        "Industry Solutions",
        "Real Estate, Healthcare, Manufacturing, IT Services, Retail & Wholesale, Food, Apparel, and Education.",
        "Explore Industries →",
      ],
      [
        "/bes/replace-spreadsheets/",
        "Leave Spreadsheets Behind",
        "Turn fragile Excel sheets and WhatsApp approvals into fast daily clarity.",
        "See How →",
      ],
      [
        "/bes/custom-software-vs-erp/",
        "Why Not Another ERP?",
        "Get exact custom fit without rigid ERP boxes or year-long agency builds.",
        "Compare Options →",
      ],
      [
        "/bes/how-we-build/",
        "How We Roll Out",
        "From one bottleneck conversation to a live working preview in days.",
        "See The Process →",
      ],
    ],
  },
  faqs: [
    [
      "How is TenArm BES different from an ERP our staff would abandon?",
      "Every desk gets plain screens in your company’s own words—no 20-tab accounting menus—starting with one high-relief workflow.",
    ],
    [
      "How does TenArm AI help without exposing sensitive numbers?",
      "It answers plain-language questions strictly within each user’s permissions and runs proactive stock and supplier checks privately inside your workspace.",
    ],
    [
      "Do we have to move everything on day one?",
      "No. Start with one painful spreadsheet or approval loop, test a working preview first, and expand department by department.",
    ],
  ],
  closing: {
    kicker: "Start With One Headache",
    heading: "See <em>your</em> business live before you commit.",
    copy: "Share one bottleneck slowing you down. We’ll prepare a working preview shaped around your team.",
    steps: [
      { title: "01 · Share", copy: "Tell us the sheet, approval, or blind spot hurting most." },
      { title: "02 · Preview", copy: "Test a working prototype built around your own rules." },
      { title: "03 · Launch", copy: "Go live on one workflow and expand anytime." },
    ],
    noteLabel: "Which daily bottleneck do you want gone first?",
    notePlaceholder: "Example: Dealer approvals sit in WhatsApp and branch stock doesn’t match billing...",
  },
};

const MODULE_SPECS = [
  {
    slug: "ai",
    name: "TenArm AI",
    title: "TenArm AI — Plain Answers & Silent Risk Guardrails Inside Your Business",
    description:
      "Ask TenArm AI plain questions across live operations and catch over-committed quotes, low stock, and late vendors automatically—with zero data egress.",
    h1: "<em>TenArm AI</em>: answers in seconds, guardrails underneath.",
    lead: "Ask plain questions instead of digging through reports, while silent checks catch stock, quote, and supplier risks early—without your data leaving home.",
    flowKicker: "What Changes With TenArm AI",
    flowHeading: "Less report-hunting. Fewer expensive surprises.",
    flowSub: "Built straight into daily work so problems surface early—never at month-end.",
    steps: [
      ["01 · ASK ANYTHING", "Plain answers in seconds", "Ask about weekly sales, pipeline, or overdue cash without opening five screens."],
      ["02 · CATCH OVER-QUOTING", "Protect promises to buyers", "Flags quoted demand exceeding genuine available stock before deadlines slip."],
      ["03 · STOP STOCKOUTS", "Smart reorder alerts", "Warns only when stock dips below threshold with no open purchase order covering it."],
      ["04 · WATCH VENDORS", "Spot late suppliers early", "Tracks delivery delays from real receipts so buyers adjust lead times or switch early."],
    ],
    customHeading: "Built for real business privacy and control.",
    customSub: "TenArm AI works inside strict boundaries so company numbers and margins stay yours.",
    customPoints: [
      ["01 / ZERO DATA EGRESS", "Alert checks stay inside.", "Event-driven stock, quote, and supplier checks evaluate privately without sending raw data out."],
      ["02 / ROLE-BOUND ANSWERS", "Respects every permission.", "Staff only see and ask about areas they are cleared for—margins stay protected."],
      ["03 / ONE LIVE SOURCE", "Connected to every module.", "Works across Sales, CRM, Inventory, Procurement, and Finance with zero side exports."],
    ],
    connected: [
      ["/bes/sales/", "Sales"],
      ["/bes/inventory/", "Inventory"],
      ["/bes/procurement/", "Procurement"],
      ["/bes/finance/", "Finance"],
      ["/bes/modules/", "All Modules"],
    ],
    closingHeading: "See <em>TenArm AI</em> working on your real numbers.",
    noteLabel: "What question or risk do you wish surfaced automatically?",
    notePlaceholder: "Example: Catching over-committed stock or asking branch revenue without Excel...",
    faqs: [
      ["Does TenArm AI expose sensitive margins to every employee?", "No. Both answers and risk insights strictly follow user permissions and enabled modules."],
      ["Do proactive alerts send company data to external AI models?", "No. Reorder, over-commitment, and supplier reliability checks run inside your workspace with zero data egress."],
      ["What can leaders ask the AI assistant?", "Ask plain questions across sales, CRM, and finance overviews—and add custom domain tools anytime."],
    ],
  },
  {
    slug: "crm",
    name: "CRM",
    title: "TenArm BES CRM — Never Lose A Warm Buyer To Scattered Follow-Ups",
    description:
      "Capture every enquiry, walk into calls with full buyer context, and turn yeses into quotes in seconds without bogging down reps.",
    h1: "Never lose a warm buyer to a <em>forgotten</em> follow-up.",
    lead: "Every enquiry owned, every call prepped with buyer history, and qualified deals turned into quotes cleanly—without heavy CRM data entry.",
    flowKicker: "What Changes For Sales Teams",
    flowHeading: "More closed deals. Zero nagging for status updates.",
    flowSub: "Reps spend time selling while leaders see live conversion reality.",
    steps: [
      ["01 · ZERO LOST LEADS", "Every enquiry lands with an owner", "Calls, walk-ins, referrals, and web leads never vanish inside chat threads."],
      ["02 · CALL PREPPED", "Full buyer context in seconds", "See past buys, pending quotes, and dues right before picking up the phone."],
      ["03 · FAST QUOTE", "Turns straight into an order", "Qualified deals convert into priced quotes with zero duplicate typing."],
      ["04 · REAL PIPELINE", "Catch stalled deals early", "Spot slow branches or stuck accounts before monthly targets slip."],
    ],
    customHeading: "Built around how your buyers actually decide.",
    customSub: "Dealer onboarding, long tenders, or showroom visits—your stages come first.",
    customPoints: [
      ["01 / YOUR STAGES", "Matches real buyer steps.", "Track site visits, samples, or multi-month tenders without generic CRM labels."],
      ["02 / 15-SECOND UPDATES", "Built for field reps.", "Update next follow-ups cleanly on mobile between meetings."],
      ["03 / LIVE STOCK & CREDIT", "No impossible promises.", "Reps see real stock and overdue balances before quoting."],
    ],
    connected: [
      ["/bes/sales/", "Sales"],
      ["/bes/inventory/", "Inventory"],
      ["/bes/ai/", "TenArm AI"],
      ["/bes/modules/", "All Modules"],
    ],
    closingHeading: "See <em>your</em> sales pipeline without the clutter.",
    noteLabel: "Where do enquiries slip through the cracks today?",
    notePlaceholder: "Example: Leads stay in WhatsApp and managers hear about lost deals too late...",
    faqs: [
      ["Will field reps actually keep it updated?", "Yes—screens ask only for what matters between visits: who, interest, and next follow-up."],
      ["Can it fit dealer pipelines or multi-month tenders?", "Yes. Pipeline stages, fields, and approvals mirror how your buyers decide."],
      ["Does CRM link straight into Sales quotes and Finance?", "Yes. Won deals flow directly into quotes, orders, and invoices without re-typing."],
    ],
  },
  {
    slug: "sales",
    name: "Sales",
    title: "TenArm BES Sales — Quote In Minutes & Protect Margin",
    description:
      "Quote faster than competitors while dealer schemes, credit caps, and live warehouse stock protect every order automatically.",
    h1: "Quote in minutes. Protect <em>every</em> rupee of margin.",
    lead: "Give reps speed to close fast—while your exact dealer schemes, credit limits, and margin guardrails enforce themselves quietly.",
    flowKicker: "What Changes When Orders Move",
    flowHeading: "Faster quotes for reps. Zero margin leaks for you.",
    flowSub: "No hunting Excel rate sheets or waiting hours on WhatsApp discount sign-offs.",
    steps: [
      ["01 · AUTO PRICING", "Your rules apply on screen", "Party tiers, volume slabs, schemes, and GST calculate cleanly every time."],
      ["02 · SMART APPROVALS", "Only outliers reach your desk", "Special discount requests arrive with landed cost and buyer history attached."],
      ["03 · LOCKED STOCK", "Zero double-selling", "Confirmed orders reserve branch stock immediately and alert dispatch."],
      ["04 · CLEAN BILLING", "Invoices & dues stay aligned", "Dispatches, returns, and receivables update accounts with zero evening re-entry."],
    ],
    customHeading: "Your pricing edge shouldn’t hide in fragile spreadsheets.",
    customSub: "Protect how you bundle, tier, and extend credit across teams.",
    customPoints: [
      ["01 / COMPLEX SCHEMES", "Slabs, kits & free goods.", "Custom formulas, distributor deals, and project billing run accurately."],
      ["02 / TESTED ON REAL ORDERS", "Zero launch surprises.", "Verify your trickiest discount edge cases in a live preview before switching."],
      ["03 / BRANCH DISCIPLINE", "One rulebook everywhere.", "Inside sales, field reps, and branches quote off one live price truth."],
    ],
    connected: [
      ["/bes/crm/", "CRM"],
      ["/bes/inventory/", "Inventory"],
      ["/bes/finance/", "Finance"],
      ["/bes/ai/", "TenArm AI"],
    ],
    closingHeading: "Close faster without giving away <em>margin</em>.",
    noteLabel: "What slows down quoting or leaks margin today?",
    notePlaceholder: "Example: Reps quote wrong dealer slabs or wait half a day for WhatsApp approvals...",
    faqs: [
      ["Can BES enforce credit limits before orders confirm?", "Yes. Overdue invoices or credit breaches block dispatch automatically or route to an approver."],
      ["What if pricing depends on custom dimensions, weights, or schemes?", "We build your exact math right into the quoting flow and test it on real orders."],
      ["Do confirmed orders update Inventory and Finance immediately?", "Yes. Stock reserves and invoices sync straight into Finance with zero double entry."],
    ],
  },
  {
    slug: "procurement",
    name: "Procurement",
    title: "TenArm BES Procurement — Pay Only For What Ordered & Arrived",
    description:
      "Stop blind vendor payments and emergency buying with fast approvals, gate checks, late-supplier alerts, and three-way bill matching.",
    h1: "Pay only for what was <em>ordered</em> and actually arrived.",
    lead: "End emergency buying and blind vendor payouts—bills clear only when purchase order, gate receipt, and invoice match.",
    flowKicker: "What Changes In Purchasing",
    flowHeading: "Tight spend control without slowing the floor down.",
    flowSub: "Every purchase carries a clear trail from request to arrival to verified bill.",
    steps: [
      ["01 · BUY EARLY", "Replenish before work stalls", "Branches raise clean requests and low-stock limits cue buying ahead of shortages."],
      ["02 · FAST SIGN-OFF", "Approve with past rate context", "Compare vendor quotes and last paid prices side by side instead of blind chat PDFs."],
      ["03 · GATE VERIFIED", "Three-tap arrival checks", "Store staff confirm actual quantities and shortages right against the order."],
      ["04 · LEAK-PROOF PAY", "Three-way matched bills", "Finance clears vendor invoices only when PO, physical receipt, and bill agree."],
    ],
    customHeading: "Buying controls matched to your real pace.",
    customSub: "Everyday stock moves fast while high-value commitments stay tightly reviewed.",
    customPoints: [
      ["01 / CLEAR LIMITS", "Escalate only exceptions.", "Branch and department thresholds keep urgent buys moving safely."],
      ["02 / GATE SCREENS", "No paper delivery notes.", "Receiving clerks log arrivals cleanly so accounts knows immediately what landed."],
      ["03 / VENDOR SIGNALS", "Track late deliveries clearly.", "See supplier delivery track records before awarding repeat orders."],
    ],
    connected: [
      ["/bes/inventory/", "Inventory"],
      ["/bes/finance/", "Finance"],
      ["/bes/ai/", "TenArm AI"],
      ["/bes/india-pack/", "India Pack"],
    ],
    closingHeading: "Keep every rupee of company <em>spend</em> honest.",
    noteLabel: "Where does buying leak cash or stall work today?",
    notePlaceholder: "Example: Accounts pays vendor bills without knowing if full stock reached the godown...",
    faqs: [
      ["Does Finance catch quantity or price mismatches automatically?", "Yes. Three-way matching flags any gap between PO, goods receipt, and supplier bill."],
      ["Can low stock trigger purchase requests automatically?", "Yes. Reorder thresholds feed cleanly into purchase queues ahead of shortages."],
      ["Is it easy for warehouse receiving teams to use?", "Yes. Clerks see expected arrivals and verify quantities in plain screens."],
    ],
  },
  {
    slug: "inventory",
    name: "Inventory",
    title: "TenArm BES Inventory — End Phantom Stock Across Branches",
    description:
      "Know what is free to sell, reserved, or in transit across every godown in real trade units—zero double-selling.",
    h1: "Never promise stock that was <em>already</em> sold.",
    lead: "Know what is genuinely free to sell, locked for orders, or moving between branches—in the exact physical units your floor uses daily.",
    flowKicker: "What Changes In Your Godowns",
    flowHeading: "Honest counts all day—not midnight reconciliations.",
    flowSub: "Simple floor screens mean storekeepers update moves right as trucks load.",
    steps: [
      ["01 · CLEAR ARRIVALS", "Track by batch, bin & expiry", "Incoming goods log by branch and lot so nothing sits uncounted."],
      ["02 · PROTECTED STOCK", "Reserved orders stay locked", "Sales only promises free stock—stopping awkward apology calls."],
      ["03 · CLEAN TRANSFERS", "Nothing lost between branches", "Follow goods leaving central godowns until receiving stores confirm arrival."],
      ["04 · EXACT COSTING", "Valuation moves with dispatch", "Every shipment updates stock and accounting cost cleanly in real time."],
    ],
    customHeading: "Shaped around real physical trade.",
    customSub: "Rolls, boxes, catch-weights, serials, or expiry batches—your units come first.",
    customPoints: [
      ["01 / TRUE TRADE UNITS", "Handles real conversions.", "Buy in tons, issue in kilos, sell in packs—no manual side math."],
      ["02 / FLOOR-PROOF UI", "Fast for busy storekeepers.", "Plain checklists ensure staff log stock immediately instead of skipping screens."],
      ["03 / REORDER CLARITY", "Shortfalls surfaced early.", "Reorder thresholds warn teams before fast-moving items hit zero."],
    ],
    connected: [
      ["/bes/sales/", "Sales"],
      ["/bes/procurement/", "Procurement"],
      ["/bes/ai/", "TenArm AI"],
      ["/bes/finance/", "Finance"],
    ],
    closingHeading: "See every branch’s <em>real</em> stock at a glance.",
    noteLabel: "What causes stock mismatches or surprises today?",
    notePlaceholder: "Example: Two branches promise the same stock and inter-store transfers go missing...",
    faqs: [
      ["Can we view live free vs. reserved stock across godowns?", "Yes. Teams see exact on-hand, reserved, and available quantities by branch."],
      ["Does it support variable weights, batches, serials, and expiry?", "Yes. Physical rules like lots, expiry FIFO, and multi-unit conversions run natively."],
      ["Do stock changes update Finance immediately?", "Yes. Receipts, transfers, and dispatches update accounting valuation in sync."],
    ],
  },
  {
    slug: "finance",
    name: "Finance",
    title: "TenArm BES Finance — Live Profit Without Friday Marathons",
    description:
      "End manual exports to accounting. Keep invoices, receivables, vendor bills, and books balanced automatically as teams work.",
    h1: "Know what you <em>actually</em> made—before the month ends.",
    lead: "Stop waiting weeks for reconciled Excel sheets. Invoices, collections, vendor bills, and cash flow balance automatically as daily work happens.",
    flowKicker: "What Changes For Finance & Owners",
    flowHeading: "Clean books straight from real operations.",
    flowSub: "Staff stay in plain task screens while double-entry discipline runs underneath.",
    steps: [
      ["01 · CLEAN BILLING", "Invoices match real orders", "Approved prices, taxes, and terms flow straight from Sales without re-typing."],
      ["02 · FASTER COLLECTIONS", "Ageing dues always current", "See overdue parties and partial payments clearly before dispatching more stock."],
      ["03 · ZERO RE-ENTRY", "Operations and ledger agree", "Every dispatch, vendor receipt, and payroll run balances automatically in real time."],
      ["04 · INSTANT CLARITY", "Live branch cash & margin", "Open live P&L and branch cash flow anytime instead of waiting for month-end."],
    ],
    customHeading: "Strict financial control without accounting clutter for staff.",
    customSub: "Floor teams never see debits and credits; finance never chases paper to close.",
    customPoints: [
      ["01 / ONE TRUTH", "End evening voucher keying.", "Eliminate manual exports between operational sheets and accounting."],
      ["02 / AUDIT TRAIL", "Every rupee accounted for.", "Credit notes, write-offs, and settlements carry full approval history."],
      ["03 / INDIA READY", "GST & TDS built in.", "Pair with India Pack for compliant invoicing, e-way readiness, and CA exports."],
    ],
    connected: [
      ["/bes/india-pack/", "India Pack"],
      ["/bes/sales/", "Sales"],
      ["/bes/procurement/", "Procurement"],
      ["/bes/ai/", "TenArm AI"],
    ],
    closingHeading: "Close every month without <em>late-night</em> firefighting.",
    noteLabel: "What slows billing or reconciliation down today?",
    notePlaceholder: "Example: Accounts spends days reconciling sales sheets against warehouse dispatches...",
    faqs: [
      ["Do sales or store staff need to know accounting?", "No. Teams use plain operational screens while balanced ledger entries post silently underneath."],
      ["Can Finance track P&L across branches?", "Yes. Live margin, receivables, payables, and cash break down cleanly by branch."],
      ["Does it support GST, TDS, and CA-ready summaries?", "Yes. Together with India Pack, statutory taxes and schedules reconcile directly."],
    ],
  },
  {
    slug: "hr-payroll",
    name: "HR & Payroll",
    title: "TenArm BES HR & Payroll — 3-Day Payroll In 10 Minutes",
    description:
      "Connect shifts, attendance, leave approvals, and advances straight to clean monthly salary runs and Finance.",
    h1: "Turn three-day payroll into a <em>ten-minute</em> review.",
    lead: "Shifts, overtime, leave approvals, and advances flow straight from daily attendance—so salaries pay out accurately without month-end Excel battles.",
    flowKicker: "What Changes For HR & Managers",
    flowHeading: "Accurate pay runs without chasing attendance sheets.",
    flowSub: "Shift policies, leave balances, and statutory deductions stay aligned automatically.",
    steps: [
      ["01 · ONE DIRECTORY", "Roles, shifts & docs together", "Employee profiles, branch assignments, and salary terms sit in one secure home."],
      ["02 · DAILY CLARITY", "Shifts & leaves settled fast", "Managers approve exceptions in seconds instead of sorting chats on the 30th."],
      ["03 · CLEAN SALARY MATH", "Overtime & advances synced", "Allowances, deductions, and loans calculate cleanly without broken Excel formulas."],
      ["04 · POSTED TO BOOKS", "Reconciles straight to Finance", "Approved pay runs post salary registers and accounting entries automatically."],
    ],
    customHeading: "Built around your shifts, sites, and incentives.",
    customSub: "Factories, clinics, campuses, and sales teams run differently—we match your rules.",
    customPoints: [
      ["01 / REAL POLICIES", "Overtime, shifts & incentives.", "Run multi-shift allowances, contract rosters, or commissions cleanly."],
      ["02 / STAFF SELF-SERVICE", "Fewer HR interruptions.", "Employees view payslips and leave balances directly without asking HR."],
      ["03 / INDIA STATUTORY", "PF, ESI, PT & TDS ready.", "Pair with India Pack for compliant monthly statutory deductions and registers."],
    ],
    connected: [
      ["/bes/india-pack/", "India Pack"],
      ["/bes/finance/", "Finance"],
      ["/bes/modules/", "All Modules"],
    ],
    closingHeading: "Pay every team accurately on time, <em>every</em> month.",
    noteLabel: "What makes attendance or payroll painful at month-end?",
    notePlaceholder: "Example: Reconciling biometric shift overtime and advances takes 4 days in Excel...",
    faqs: [
      ["Can BES handle multi-shift overtime and sales incentives?", "Yes. Shift policies, overtime math, and incentive rules match how your workforce runs."],
      ["Do approved pay runs update Finance automatically?", "Yes. Salary registers post cleanly into company accounts with zero re-entry."],
      ["Are PF, ESI, PT, and TDS supported?", "Yes. With India Pack, statutory calculations and compliant registers run automatically."],
    ],
  },
  {
    slug: "india-pack",
    name: "India Pack",
    title: "TenArm BES India Pack — Multi-State GST & Statutory Growth",
    description:
      "Multi-GSTIN billing, CGST/SGST/IGST splits, e-invoice & e-way readiness, TDS, and PF/ESI/PT payroll built natively into daily work.",
    h1: "Scale across states without <em>compliance</em> drag.",
    lead: "Teams sell and move goods smoothly while multi-GSTIN billing, e-invoicing, TDS, and statutory payroll stay exact underneath.",
    flowKicker: "What Changes For Indian Operations",
    flowHeading: "Modern operations and clean GST books in one place.",
    flowSub: "Leave evening desktop accounting re-entry behind without losing statutory rigor.",
    steps: [
      ["01 · AUTO GST SPLITS", "CGST, SGST & IGST exact", "Branch and customer states determine tax splits and HSN/SAC mapping quietly."],
      ["02 · DISPATCH DOCS", "E-invoice & e-way ready", "Generate compliant B2B invoices right from Sales—no manual portal re-typing."],
      ["03 · STATUTORY PAY", "PF, ESI, PT & TDS built in", "Monthly salary runs handle Indian statutory deductions and schedules accurately."],
      ["04 · CA-READY BOOKS", "Audit-clean exports anytime", "Give your CA structured GST summaries instead of reconciling mismatched sheets."],
    ],
    customHeading: "Built for real Indian trade.",
    customSub: "Multiple GSTINs, distributor credit cycles, karigar job-work, and TDS run natively.",
    customPoints: [
      ["01 / DROP DOUBLE ENTRY", "Operations & books united.", "Stop running Excel by day and keying summaries into Tally at night."],
      ["02 / MULTI-STATE SCALE", "Branches & transfers synced.", "Manage separate state registrations and inter-branch stock moves smoothly."],
      ["03 / TRADE REALITIES", "Schemes, advances & TDS.", "Handles distributor trade schemes, supplier TDS, and custom workflows together."],
    ],
    connected: [
      ["/bes/finance/", "Finance"],
      ["/bes/sales/", "Sales"],
      ["/bes/procurement/", "Procurement"],
      ["/bes/hr-payroll/", "HR & Payroll"],
    ],
    closingHeading: "Modern operations built <em>native</em> for India.",
    noteLabel: "Which GST, multi-branch, or payroll step slows you down?",
    notePlaceholder: "Example: Syncing 4 branch GSTINs, e-way billing, and distributor schemes...",
    faqs: [
      ["Can BES manage multiple GSTINs under one company?", "Yes. Intra-state, inter-state, branch transfers, and separate registrations track cleanly."],
      ["Do we still need spreadsheets alongside legacy desktop tools?", "No. Sales, Inventory, Procurement, Payroll, and Finance run unified with CA-ready exports."],
      ["Does India Pack work with custom industry apps?", "Yes. Every sector gets custom workflows with Indian tax and payroll built in."],
    ],
  },
];

function createModulePage(spec) {
  return {
    slug: `bes/${spec.slug}`,
    section: "bes",
    title: spec.title,
    description: spec.description,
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
      ...(spec.slug === "ai"
        ? {}
        : {
            art: {
              file: `assets/${spec.slug}-art.jpg`,
              alt: `Architectural wireframe-to-3D illustration representing TenArm BES ${spec.name}`,
            },
          }),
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
        kicker: "Zero Silos",
        heading: "Connected automatically across your company.",
        sub: `Every update in ${spec.name} stays aligned with stock, approvals, and books.`,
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
  BES_PAGE,
  {
    slug: "bes/modules",
    section: "bes",
    title: "TenArm BES Modules — Ready Modules, TenArm AI & Custom Apps",
    description:
      "Start with one capability—TenArm AI, CRM, Sales, Procurement, Inventory, Finance, HR & Payroll, or India Pack—or build custom workflows on the same core.",
    softwareAppName: "TenArm BES Modular Business Software",
    breadcrumbLabel: "Modules",
    changefreq: "weekly",
    priority: "0.95",
    hero: {
      kind: "subpage",
      h1: "Start with one gap. <em>Shape</em> the rest around you.",
      lead: "No thirty unused tabs on day one. Plug in TenArm AI or one core capability where work leaks today—adapt it or add custom apps on the same base.",
      primaryCta: { href: "#start", label: "See Your Workflow Live" },
      secondaryCta: { href: "/bes/how-we-build/", label: "How Rollouts Work" },
      art: {
        file: "assets/core-art.jpg",
        alt: "Architectural wireframe rising into solid modular glass and steel structures anchored by a deep crimson core spine",
      },
    },
    bands: [
      {
        type: "moduleIndex",
        kicker: "Ready Capabilities · Never Rigid Boxes",
        heading: "Pick the area costing you the most time or margin.",
        sub: "Every module runs cleanly out of the box—or reshapes around your exact rules from 15 users to multi-branch scale.",
        rows: [
          ["/bes/ai/", "TenArm AI", "Ask plain questions across live numbers and catch over-quoting, low stock, and late vendors early.", "See TenArm AI →"],
          ["/bes/crm/", "CRM", "Stop losing warm buyers to forgotten follow-ups and walk into every call prepped.", "See CRM →"],
          ["/bes/sales/", "Sales", "Quote in minutes with automated dealer tiers, credit caps, and margin guardrails.", "See Sales →"],
          ["/bes/procurement/", "Procurement", "Stop blind payouts with fast approvals, gate checks, and three-way bill matching.", "See Procurement →"],
          ["/bes/inventory/", "Inventory", "End phantom stock and double-selling with live branch availability.", "See Inventory →"],
          ["/bes/finance/", "Finance", "Know true profit before month-end with books reconciled as teams work.", "See Finance →"],
          ["/bes/hr-payroll/", "HR &amp; Payroll", "Turn three-day payroll marathons into ten-minute reviews straight from attendance.", "See HR & Payroll →"],
          ["/bes/india-pack/", "India Pack", "Grow across states with automated GST, e-invoicing, TDS, and PF/ESI payroll.", "See India Pack →"],
        ],
      },
      {
        type: "ruled",
        dark: true,
        columns: 3,
        kicker: "Zero Rollout Friction",
        heading: "Switch without the six-month ERP pain.",
        sub: "No forcing your habits into rigid templates or sitting through endless spec documents.",
        items: [
          ["01 / ONE BOTTLENECK", "Win fast without disruption.", "Fix one painful spreadsheet or approval loop first without disturbing steady teams."],
          ["02 / PLAIN SCREENS", "Staff adopt it day one.", "Every desk sees clear everyday steps—never 100 baffling ERP menus."],
          ["03 / ONE UNIFIED BASE", "Custom never means isolated.", "Tailored flows and new apps stay connected to stock, approvals, and ledgers."],
        ],
      },
    ],
    closing: {
      kicker: "Start With One Area",
      heading: "See your workflow running on <em>TenArm BES</em>.",
      copy: "Share which module—or custom headache—you want off your plate first.",
      noteLabel: "Which area or custom workflow do you want fixed first?",
      notePlaceholder: "Example: Custom dealer pricing across 4 godowns, or factory job-work tracking...",
    },
    faqs: [
      ["Can we begin with just one capability like Sales or Inventory?", "Yes. Fix one high-friction bottleneck first and turn on other capabilities anytime."],
      ["Does TenArm AI work across the modules we turn on?", "Yes. Proactive checks and assistant answers automatically adapt to your enabled apps and user roles."],
      ["What if part of our workflow doesn’t fit standard screens?", "We reshape screens or build custom modules right on the same core without breaking future updates."],
    ],
  },
  ...MODULE_SPECS.map(createModulePage),
  {
    slug: "bes/how-we-build",
    section: "bes",
    title: "How TenArm BES Rolls Out — Proof In Days, Zero ERP Drama",
    description:
      "See how BES goes from one bottleneck conversation to a tailored working preview in days—no year-long setups.",
    breadcrumbLabel: "How We Build",
    changefreq: "monthly",
    priority: "0.85",
    hero: {
      kind: "subpage",
      h1: "Touch your real workflow in days. <em>Before</em> you commit.",
      lead: "Don’t trust a slide deck today and hope it fits six months later. Test a working preview shaped around your rules first, then launch one win at a time.",
      primaryCta: { href: "#start", label: "Request Your Preview" },
      secondaryCta: { href: "/bes/modules/", label: "Explore Modules" },
    },
    bands: [
      {
        type: "ruled",
        dark: false,
        columns: 3,
        kicker: "No Endless Spec PDFs",
        heading: "Three practical steps from bottleneck to relief.",
        sub: "Whether adapting a module or building fresh, teams feel value in days.",
        items: [
          ["01 / ALIGN", "See where hours leak today.", "We walk through the real sheets, chats, and handoffs your team relies on right now."],
          ["02 / PREVIEW", "Test it in your own words.", "Click through working screens modeled on your real rules before committing to rollout."],
          ["03 / LAUNCH", "Expand one calm win at a time.", "Start with one team, prove the relief, and scale smoothly across branches."],
        ],
      },
      {
        type: "ruled",
        dark: true,
        columns: 2,
        kicker: "Custom Without Fragility",
        heading: "Bespoke where you win. Proven underneath.",
        sub: "Standard ERPs force rigid rules; scratch code breaks as you grow. BES gives you both cleanly.",
        items: [
          ["BUILT FOR SCALE", "15 users to 1,000+ across cities.", "Access control, approvals, audit trails, and accounting integrity already run underneath."],
          ["MADE TO EVOLVE", "New rules never force rebuilds.", "Add branches, custom apps, or new policies later without breaking last year’s books."],
        ],
      },
    ],
    closing: {
      kicker: "See Proof First",
      heading: "Start with one <em>bottleneck</em>.",
      copy: "Describe one process slowing you down today for a tailored working preview.",
      noteLabel: "What workflow makes the biggest difference if fixed first?",
      notePlaceholder: "Briefly describe what slows down orders, stock, approvals, or billing...",
    },
    faqs: [
      ["Do we really see a working preview before committing?", "Yes. After one short call, we build a tailored preview using your terms and rules so you can test the fit first."],
      ["Why doesn’t adoption stall like typical ERPs?", "Operators aren’t dumped into dense menus—each role gets clean screens written in everyday language."],
      ["Can we add custom apps later as our business changes?", "Yes. Custom workflows stay cleanly isolated on one shared core without disrupting existing work."],
    ],
  },
  {
    slug: "bes/replace-spreadsheets",
    section: "bes",
    title: "Outgrow Excel & WhatsApp Approvals Fast | TenArm BES",
    description:
      "Turn fragile spreadsheets and chat approvals into clean daily speed—without losing the flexibility that made Excel necessary.",
    breadcrumbLabel: "Replace Spreadsheets",
    changefreq: "monthly",
    priority: "0.85",
    hero: {
      kind: "subpage",
      h1: "Keep the speed of Excel. Lose the <em>silent</em> mistakes.",
      lead: "Companies don’t stick with spreadsheets for fun—they stick because rigid tools couldn’t match their rules. Turn your sheets and WhatsApp approvals into calm software.",
      primaryCta: { href: "#start", label: "Preview Your Sheet Live" },
      secondaryCta: { href: "/bes/custom-software-vs-erp/", label: "Compare With ERP" },
    },
    bands: [
      {
        type: "ruled",
        dark: false,
        columns: 3,
        kicker: "The Hidden Cost",
        heading: "When manual workarounds quietly tax every order.",
        sub: "Spreadsheets feel free until mismatched versions and double entry eat margins.",
        items: [
          ["01 / SPLIT TRUTH", "Desks hold different numbers.", "Sales quotes Tuesday’s sheet while the godown works off a whiteboard."],
          ["02 / CHAT APPROVALS", "Decisions lost in messages.", "Special rates happen in WhatsApp groups with zero clear audit trail."],
          ["03 / DOUBLE ENTRY", "Typing the same work twice.", "Staff record orders in sheets by day and re-key them into accounting at night."],
        ],
      },
      {
        type: "ruled",
        dark: true,
        columns: 3,
        kicker: "Zero-Friction Move",
        heading: "Leave Excel behind without losing your edge.",
        sub: "Keep every custom rule that matters—drop the manual chasing.",
        items: [
          ["01 / ONE SHEET FIRST", "Zero company-wide upheaval.", "Pick the single sheet causing costly errors today and replace it in days."],
          ["02 / FASTER THAN CELLS", "Made for everyday staff.", "Plain actions beat broken formulas and waiting for someone else to close the file."],
          ["03 / AUTO-BALANCED", "End Friday reconciliations.", "Orders, stock moves, and receipts stay synced with Finance on their own."],
        ],
      },
    ],
    closing: {
      kicker: "Retire Your Riskiest Sheet",
      heading: "See your sheet as a <em>live</em> app first.",
      copy: "Share one spreadsheet or chat loop running your day. We’ll show how cleanly BES handles it.",
      noteLabel: "Which sheet or chat loop hurts most today?",
      notePlaceholder: "Briefly describe what your team tracks manually right now...",
    },
    faqs: [
      ["Do we have to replace every spreadsheet on day one?", "No. Start with the single sheet costing you the most errors or time, and expand gradually."],
      ["Will non-technical staff adopt it easily?", "Yes. Screens mirror their exact desk words and steps—faster than hunting Excel columns."],
      ["Can it handle custom sheet formulas and conversion math?", "Yes. We model your exact commercial rules and let you test them on real scenarios first."],
    ],
  },
  {
    slug: "bes/custom-software-vs-erp",
    section: "bes",
    title: "TenArm BES vs. Off-the-Shelf ERP & Scratch Builds",
    description:
      "Stop choosing between rigid off-the-shelf ERPs and slow, brittle scratch builds. Get custom daily workflows on one proven core.",
    breadcrumbLabel: "Custom Software vs. ERP",
    changefreq: "monthly",
    priority: "0.85",
    hero: {
      kind: "subpage",
      h1: "Not another rigid ERP. <em>Faster</em> than building from scratch.",
      lead: "Generic ERPs bend your best people into someone else’s templates. Scratch builds waste a year rebuilding plumbing. BES gives you exact custom fit on one live core.",
      primaryCta: { href: "#start", label: "See Your Workflow Live" },
      secondaryCta: { href: "/bes/how-we-build/", label: "How Rollouts Work" },
    },
    bands: [
      {
        type: "compare",
        kicker: "Real-World Tradeoff",
        heading: "Why both conventional choices cost more than their quote.",
        headers: ["What Matters", "Off-the-Shelf ERP", "With TenArm BES"],
        rows: [
          ["Your Unique Edge", "Teams bend around generic screens or crawl back to Excel.", "Software shapes cleanly around how you win customers."],
          ["Staff Adoption", "Floor teams resist dense screens built for accountants.", "Each role sees plain, focused steps in everyday words."],
          ["Built-In Intelligence", "Reports only show last month’s numbers after the fact.", "Live visibility plus plain-language answers whenever needed."],
          ["Time To Relief", "Months of setup before anyone feels a difference.", "Test a working preview of your bottleneck before committing."],
        ],
      },
      {
        type: "ruled",
        dark: true,
        columns: 2,
        kicker: "Best Of Both",
        heading: "Standard speed for basics. Custom where you win.",
        sub: "Put custom energy straight into what differentiates your company.",
        items: [
          ["ADAPT", "Tailor proven modules fast.", "Start with ready Sales, Inventory, Procurement, and Finance—reshaped around your rules."],
          ["CREATE", "Launch dedicated custom apps.", "Build brand-new workflows from zero wired straight into stock and books."],
        ],
      },
    ],
    closing: {
      kicker: "Compare On Real Work",
      heading: "Test on <em>your</em> workflow—not a slide deck.",
      copy: "Tell us where rigid software holds you back for a tailored working preview.",
      noteLabel: "Where does current software slow your team down?",
      notePlaceholder: "Tell us which tool forces workarounds today...",
    },
    faqs: [
      ["Why do typical ERP customizations break during upgrades?", "Traditional ERPs tangle patches inside shared core code. BES keeps custom apps cleanly isolated on one stable core."],
      ["Can BES fix just one problem department first?", "Yes. Start with quoting, stock, or branch approvals without disturbing the rest of your setup."],
      ["Why is BES faster than agency custom software?", "Permissions, approvals, and double-entry accounting are already solved underneath."],
    ],
  },
  INDUSTRIES_HUB,
  ...INDUSTRY_PAGES,
];

export const ALL_PAGES = [HOME_PAGE, ...SUBPAGES];
