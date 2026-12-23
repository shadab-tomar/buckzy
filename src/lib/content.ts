// All copy sourced from buckzy.net (homepage, product, industry and FAQ pages).

export type NavLink = { label: string; href: string };
export type NavItem = { label: string; href?: string; items?: readonly NavLink[] };

// Mirrors the buckzy.net header menu.
export const nav: readonly NavItem[] = [
  {
    label: "Products",
    items: [
      { label: "Global Payout Network", href: "#products" },
      { label: "Global Payins Network", href: "#products" },
      { label: "Banking as a Service (BaaS)", href: "#platform" },
      { label: "Fintech as a Service", href: "#platform" },
    ],
  },
  { label: "Real-Time Network", href: "#network" },
  {
    label: "Industries",
    items: [
      { label: "Financial Institutions", href: "#industries" },
      { label: "Fintechs", href: "#industries" },
      { label: "Marketplaces (eCommerce)", href: "#industries" },
      { label: "Multinational Companies", href: "#industries" },
    ],
  },
  {
    label: "About Us",
    items: [
      { label: "Our Story", href: "https://buckzy.net/about-us/#mission-vision" },
      { label: "Leadership Team", href: "https://buckzy.net/about-us/#our-team" },
      { label: "Careers", href: "https://buckzy.net/about-us/#careers" },
      { label: "Restricted Industries", href: "https://buckzy.net/about-us/#restricted-industries" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "News", href: "https://buckzy.net/news/" },
      { label: "Insights", href: "https://buckzy.net/insights/" },
      { label: "FAQs", href: "#faq" },
    ],
  },
  { label: "Contact Us", href: "#contact" },
];

export const signIn: readonly NavLink[] = [
  { label: "Buckzy Direct Login", href: "https://direct.buckzy.net/sign-in" },
  { label: "Developer Portal", href: "https://buckzy.net/signup/" },
];

export const clients = [
  { name: "MSBB Money", src: "/images/clients/msbb.webp", w: 79, h: 53, size: "h-11" },
  { name: "Pax Credit", src: "/images/clients/pax-credit.webp", w: 268, h: 36, size: "h-7" },
  { name: "DK&K Partners", src: "/images/clients/dkk.webp", w: 77, h: 63, size: "h-12" },
  { name: "Fido Finance", src: "/images/clients/fido.webp", w: 530, h: 96, size: "h-8" },
  { name: "Able Express International", src: "/images/clients/able-express.webp", w: 232, h: 70, size: "h-10" },
  { name: "AXIA Capital Bank", src: "/images/clients/axia.webp", w: 873, h: 96, size: "h-6" },
  { name: "Privalgo", src: "/images/clients/privalgo.webp", w: 337, h: 96, size: "h-9" },
  { name: "Compass Bank & Trust", src: "/images/clients/compass.webp", w: 334, h: 96, size: "h-9" },
  { name: "Unimoni", src: "/images/clients/unimoni.webp", w: 140, h: 48, size: "h-8" },
] as const;

export const awards = {
  title: "Awards & Recognition",
  lead: "Independent recognition for the network banks and fintechs build on.",
  items: [
    { org: "CIX", title: "Top 20 Early Companies of 2021", src: "/images/awards/1.webp" },
    { org: "The Financial Technology Report", title: "Top 50 Financial Technology CEOs of 2022", src: "/images/awards/2.webp" },
    { org: "Payments Reloaded", title: "Best Cross-Border Payments Service of the Year 2021", src: "/images/awards/3.webp" },
    { org: "The Silicon Review", title: "50 Most Trustworthy Companies of 2022", src: "/images/awards/4.webp" },
  ],
} as const;

export const hero = {
  title: "Real-Time Cross Border Payment Network",
  lead: "Modernize and innovate your payments solutions on Buckzy\u2019s extensive payments ecosystem.",
};

export const capabilities = {
  title: "Move money across borders as fast as your business moves",
  lead: "Cross-border, real-time and faster settlement solutions to support B2B, B2C and P2P services, with instant payouts into bank accounts and 3rd party wallets.",
  tabs: ["Global Payouts", "Global Payins", "Multi-currency Accounts"],
};

export const platform = {
  title: "Fintech-as-a-Service to power your financial service business",
  lead: "Buckzy\u2019s Embedded Finance platform and infrastructure provide everything you need to launch your digital banking and fintech business faster than ever before.",
  banner: {
    title: "One-stop Shop for embedded finance",
    lead: "Account verification, card issuing and acquiring, multi-currency accounts and so much more, through 200+ APIs.",
  },
  cards: [
    {
      title: "Real-time cross-border settlements",
      lead: "Instant and timely payouts into bank accounts, wallets, billers and cards.",
    },
    {
      title: "Pay in bulk or in a single transaction",
      lead: "Send to multiple recipients in the same or different currencies, 24 x 7.",
    },
    {
      title: "FX spot and forward contracts",
      lead: "Book and manage foreign exchange deals across 50+ currency pairs.",
    },
  ],
};

export const bento = {
  title: "Comprehensive, cost-effective, cutting edge",
  lead: "Build your own banking and payment services on our platform with pre-built composable services.",
  security: {
    title: "Regulated and secure by design",
    lead: "FINTRAC-registered in Canada, FCA Authorized Payment Institution in the UK, and PSD2-compliant transfers.",
  },
  cards: [
    { title: "Collect from 40+ countries", lead: "In-country alternative schemes and card acquiring." },
    { title: "Self-Service Model", lead: "Buckzy provides the tools, you do the build." },
    { title: "Multi-experience platform", lead: "Open Banking APIs that power your digital transformation." },
  ],
};

export const industries = {
  title: "Built for businesses that move money globally",
  lead: "Trusted by leading fintechs and financial institutions, Buckzy puts customers at the forefront of innovation.",
  items: [
    { label: "Financial Institutions", img: "/images/gen/ind-fi.webp", note: "Neobanks and traditional FIs" },
    { label: "Fintechs", img: "/images/gen/ind-fintech.webp", note: "Launch faster, stand out" },
    { label: "Marketplaces", img: "/images/gen/ind-market.webp", note: "Collect and pay sellers" },
    { label: "Multinationals", img: "/images/gen/ind-multi.webp", note: "Salaries in 70+ countries" },
  ],
  cta: {
    title: "Build your own banking and payment services on our platform",
    lead: "Leverage our pre-built composable services for domestic and cross-border transaction banking.",
  },
};

export const benefits = {
  title: "The Buckzy benefit: our platform, your success",
  lead: "Staying relevant in an ever-changing market matters. Buckzy can be your partner of choice.",
  items: [
    {
      tab: "Faster time to market",
      title: "Faster time to market",
      body: "Launch solutions quickly with pre-built composable services instead of building payments infrastructure from scratch.",
    },
    {
      tab: "One-stop shop",
      title: "One-stop shop",
      body: "Buckzy\u2019s Embedded Finance Marketplace offers account verification, card issuing and acquiring, multi-currency accounts and more.",
    },
    {
      tab: "White-label anything",
      title: "White-label anything",
      body: "Give your customers what they need through your branded experience, with white-labelled portals and accounts.",
    },
    {
      tab: "Integrate and customize",
      title: "Integrate and customize",
      body: "Our robust platform with 200+ APIs lets you create customized solutions and stay ahead of the competition.",
    },
  ],
};

export const plans = {
  title: "Choose how you build with Buckzy",
  lead: "Start with a portal, integrate with APIs, or launch your own branded offering.",
  audiences: ["Businesses", "Financial institutions"] as const,
  tiers: {
    Businesses: [
      {
        name: "Buckzy Direct",
        stat: "24 x 7",
        statLabel: "single and bulk payouts",
        desc: "A centralized portal to send, collect and convert.",
        highlight: false,
        cta: "Sign in to Direct",
        features: ["Single and bulk payouts", "Multi-currency wallets", "Real-time exchange rates", "Payment tracker", "Email and chat support"],
      },
      {
        name: "Global Payments API",
        stat: "40+",
        statLabel: "countries to collect from",
        desc: "Embed real-time payouts and payins in your product.",
        highlight: true,
        cta: "Open Developer Portal",
        features: ["Everything in Direct", "Payout and payin APIs", "Account validation", "Collections in 40+ countries", "Webhooks and statements"],
      },
      {
        name: "Enterprise Treasury",
        stat: "70+",
        statLabel: "countries for salary payments",
        desc: "For multinationals with a global workforce.",
        highlight: false,
        cta: "Talk to Sales",
        features: ["Everything in API", "Salary payments in 70+ countries", "FX spot and forwards", "50+ currency pairs", "Dedicated support"],
      },
    ],
    "Financial institutions": [
      {
        name: "Banking as a Service",
        stat: "12+",
        statLabel: "currencies per master account",
        desc: "Master and sub multi-currency accounts in 12+ currencies.",
        highlight: false,
        cta: "Talk to Sales",
        features: ["Digital ledger", "Treasury management", "Global liquidity management", "FX management", "Cross-border payments"],
      },
      {
        name: "Fintech as a Service",
        stat: "200+",
        statLabel: "Open Banking APIs",
        desc: "Composable modules to scale your digital bank.",
        highlight: true,
        cta: "Talk to Sales",
        features: ["Everything in BaaS", "200+ Open Banking APIs", "Customer onboarding", "Billing and statements", "Data analytics"],
      },
      {
        name: "White-label Platform",
        stat: "50+",
        statLabel: "currency pairs under your brand",
        desc: "Your brand on Buckzy\u2019s infrastructure.",
        highlight: false,
        cta: "Talk to Sales",
        features: ["Everything in FaaS", "White-labelled portals", "Card issuing and acquiring", "Banking relationships", "Network expansion support"],
      },
    ],
  },
};

export const network = {
  title: "From India to Iceland, Sweden to Sri Lanka and beyond",
  lead: "Buckzy Payments moves money around the world in real-time.",
  rows: [
    ["India", "Iceland", "Sweden", "Sri Lanka", "Canada", "United Kingdom"],
    ["Asia-Pacific", "Middle East", "Africa", "Europe", "North America"],
    ["Bank accounts", "Wallets", "Billers", "Cards", "12+ currencies", "50+ FX pairs"],
  ],
};

export const testimonials = [
  {
    name: "Robin Trehan",
    role: "SVP, Deltec Bank & Trust",
    quote:
      "Their technology platform and efficient operational procedures have enabled us to seamlessly process cross-border payments with ease and accuracy.",
  },
  {
    name: "Bob Merali",
    role: "Director, Treasury and FX Trading",
    quote:
      "Fintechs would benefit greatly from Buckzy because we eliminate borders completely for our clients. By partnering with Buckzy we can support their multi-currency collections and cross-border payments.",
  },
  {
    name: "David Granic",
    role: "VP of Technology",
    quote:
      "Multinational companies with a global workforce can tap into Buckzy\u2019s real-time salary payment solution across 70+ countries.",
  },
];

export const faqs = [
  {
    q: "How can I sign up?",
    a: "If you have relevant documents such as a passport or driving license, you can register for Buckzy service. There is no registration fee. Create a profile, answer a few easy questions and you can send money in real-time, with foreign exchange rates shown upfront.",
  },
  {
    q: "Will I be charged a fee?",
    a: "Buckzy does not charge a destination fee for the beneficiary and our foreign exchange fees are competitive.",
  },
  {
    q: "When will my funds arrive?",
    a: "Buckzy initiates the transaction as soon as the funds are collected in the sending country. Transfer time is governed by the payment scheme in the beneficiary country.",
  },
  {
    q: "What happens if my money transfer failed?",
    a: "Your money will be returned to your account and you will receive an email explaining why the transaction was unsuccessful.",
  },
  {
    q: "Are there limits on how much I can send?",
    a: "Limits vary based on the regulations of the sending and receiving country.",
  },
];

export const footer = {
  columns: [
    {
      title: "Products",
      links: ["Global Payout Network", "Global Payins Network", "Banking as a Service", "Fintech as a Service", "Real-Time Network"],
    },
    { title: "Industries", links: ["Financial Institutions", "Fintechs", "Marketplaces", "Multinational Companies"] },
    { title: "Company", links: ["Our Story", "Leadership Team", "Careers", "Restricted Industries", "Contact Us"] },
  ],
  legal:
    "Buckzy Payments Inc. is a cross-border payments network and embedded finance platform. Buckzy Payments Inc. is a registered money services business with FINTRAC (Financial Transactions and Reports Analysis Centre of Canada) number M18404307. Buckzy Payments Limited is registered as Authorized Payment Institution with FCA (Financial Conduct Authority in the UK) number: 925620.",
  custodian:
    "*When offering certain services, Buckzy uses one or more U.S. regulated banks and/or trust companies to serve as custodian with respect to the U.S. dollar payments powered by Buckzy\u2019s technology. Funds that a custodian bank or trust company holds in custody in the course of making payments are not insured by the FDIC and are not time, checking, or savings deposits.",
};
