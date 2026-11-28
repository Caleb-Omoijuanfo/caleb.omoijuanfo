export type Stat = { value: string; label: string };

export type Project = {
  slug: string;
  name: string;
  client: string;
  category: string;
  role: string;
  platforms: string;
  /** Optional, e.g. "2022 — 2023". Hidden when empty. */
  timeline?: string;
  stack: string[];
  liveUrl: string;
  liveLabel: string;
  /** The big highlight on the homepage card. Swap for a real metric when you have one. */
  highlight: Stat;
  problem: string;
  whatIDid: string;
  outcome: string;
  caseStudy: {
    headline: string;
    intro: string;
    results: Stat[];
    problem: string[];
    constraints?: string[];
    decisions: { title: string; detail: string }[];
    outcome: string[];
    quote?: { text: string; name: string; title: string };
    next?: string;
    /** Optional, path under /public. Hidden when empty. */
    image?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "advancly",
    name: "Advancly",
    client: "Advancly",
    category: "Fintech · Mobile app",
    role: "Mobile frontend engineer",
    platforms: "iOS and Android",
    stack: ["React Native", "TypeScript"],
    liveUrl: "https://apps.apple.com/us/app/advancly/id1609750373",
    liveLabel: "View app",
    highlight: { value: "iOS + Android", label: "One app, live on both stores" },
    problem:
      "Advancly's customers needed a fast, reliable mobile app that felt the same on iPhone and Android.",
    whatIDid:
      "As mobile frontend engineer, I designed and built the core features, connected them to the backend APIs, and tuned performance on both platforms.",
    outcome: "The app is live on the App Store.",
    caseStudy: {
      headline: "Advancly: one fast, reliable app for iPhone and Android",
      intro:
        "Advancly's customers needed to manage their finances on the go. I built the core of the mobile app so it works the same, and works well, on both platforms.",
      results: [
        { value: "2 platforms", label: "iOS and Android from one codebase" },
        { value: "Live", label: "Available on the App Store" },
      ],
      problem: [
        "Advancly's customers expect to handle their money from their phones. The app had to be fast, dependable and consistent, whether someone was on an iPhone or an Android device.",
      ],
      decisions: [
        {
          title: "Designed and built the core features",
          detail:
            "I owned the main parts of the app from design through to release.",
        },
        {
          title: "Connected the app to Advancly's backend",
          detail:
            "I integrated the REST APIs that power the app, so customers see accurate, up-to-date information.",
        },
        {
          title: "Made it fast on both iOS and Android",
          detail:
            "I optimised performance across both platforms so the experience feels the same everywhere.",
        },
      ],
      outcome: [
        "The app shipped to customers on both platforms and is live on the App Store.",
      ],
      next: "ibxp2p",
    },
  },
  {
    slug: "ibxp2p",
    name: "IBXP2P",
    client: "IBX P2P",
    category: "Fintech · Trading platform",
    role: "Frontend engineer",
    platforms: "Web",
    stack: ["React", "TypeScript"],
    liveUrl: "https://app.ibxp2p.com/",
    liveLabel: "View live",
    highlight: { value: "Real-time", label: "Peer-to-peer trading, in production" },
    problem:
      "When people trade directly with each other, every transaction has to feel safe and every update has to show up instantly.",
    whatIDid:
      "As frontend engineer, I built the production trading platform: secure transaction flows and real-time interactions between buyers and sellers.",
    outcome: "The platform runs in production.",
    caseStudy: {
      headline: "IBXP2P: real-time peer-to-peer trading people can trust",
      intro:
        "IBX P2P lets people trade directly with each other. I built the production web platform, with secure transaction flows and real-time updates.",
      results: [
        { value: "Real-time", label: "Live updates between buyers and sellers" },
        { value: "Live", label: "Running in production" },
      ],
      problem: [
        "In peer-to-peer trading there's no middleman to reassure people. The product itself has to make every step feel safe, and both sides need to see changes the moment they happen.",
      ],
      decisions: [
        {
          title: "Built secure transaction flows",
          detail:
            "Each step of a trade is clear and protected, so users always know where their money is.",
        },
        {
          title: "Made interactions real-time",
          detail:
            "Buyers and sellers see updates instantly instead of refreshing and guessing.",
        },
        {
          title: "Shipped it to production",
          detail: "I took the platform from build to a live product used by real traders.",
        },
      ],
      outcome: ["The platform is live in production."],
      next: "greenpole",
    },
  },
  {
    slug: "greenpole",
    name: "GreenPole Portal",
    client: "GreenPole",
    category: "Fintech · Web portal",
    role: "Frontend engineer",
    platforms: "Web",
    stack: ["React", "TypeScript"],
    liveUrl: "https://portal.mygreenpole.com/",
    liveLabel: "View live",
    highlight: { value: "2 portals", label: "Admin and customer, built as one product" },
    problem:
      "GreenPole needed a secure place where both its team and its users could manage their accounts and see what's going on.",
    whatIDid:
      "As frontend engineer, I built the full admin and user portal, with secure sign-in and dashboards for each.",
    outcome: "The portal is live.",
    caseStudy: {
      headline: "GreenPole: one secure portal for the team and its users",
      intro:
        "GreenPole needed a single place for administrators and users to manage accounts. I built the full portal, with secure sign-in and dashboards for both.",
      results: [
        { value: "2 portals", label: "Admin and user, in one product" },
        { value: "Live", label: "In use at portal.mygreenpole.com" },
      ],
      problem: [
        "Administrators and users need very different things from the same system. Both need it to be secure, and both need to find what they're looking for quickly.",
      ],
      decisions: [
        {
          title: "Built the admin and user portals together",
          detail: "One product with two experiences, so data and rules stay consistent.",
        },
        {
          title: "Secured sign-in",
          detail: "Authentication protects every account and every admin action.",
        },
        {
          title: "Designed clear dashboards",
          detail: "Each audience sees the information that matters to them first.",
        },
      ],
      outcome: ["The portal is live and in use."],
      next: "fcmb-credit-alert",
    },
  },
  {
    slug: "fcmb-credit-alert",
    name: "FCMB Credit Alert",
    client: "FCMB",
    category: "Banking · Web dashboard",
    role: "Frontend engineer",
    platforms: "Web",
    stack: ["React", "Vite", "TypeScript"],
    liveUrl: "https://fcmbddsloan.fcmb.com/",
    liveLabel: "View live",
    highlight: { value: "End to end", label: "From credit alert to approval to notification" },
    problem:
      "A bank's credit alerts have to be processed securely, approved by the right people and reach customers reliably.",
    whatIDid:
      "As frontend engineer, I built the dashboard that processes credit alerts, with secure authorisation and notification workflows.",
    outcome: "The dashboard is in use at FCMB.",
    caseStudy: {
      headline: "FCMB: credit alerts processed securely, end to end",
      intro:
        "FCMB needed a dependable way to process credit alerts. I built the dashboard that handles them, with secure authorisation and notification workflows.",
      results: [
        { value: "End to end", label: "Alert, authorisation and notification" },
        { value: "Live", label: "In use at FCMB" },
      ],
      problem: [
        "In banking, a credit alert isn't just a message. It has to be processed correctly, approved by the right people, and reach the customer every time.",
      ],
      decisions: [
        {
          title: "Built the alert processing dashboard",
          detail: "Staff can see and act on credit alerts in one place.",
        },
        {
          title: "Added secure authorisation",
          detail: "Only the right people can approve each step.",
        },
        {
          title: "Wired up notification workflows",
          detail: "Customers are kept informed once an alert is processed.",
        },
      ],
      outcome: ["The dashboard is live and in use at FCMB."],
      next: "advancly",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
