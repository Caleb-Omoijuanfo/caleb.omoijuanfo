export const site = {
  name: "Caleb Omoijuanfo",
  role: "Product Engineer",
  yearsExperience: "7+",
  availability: "Open to full-time roles and contract work",
  email: "c.omoijuanfo@gmail.com",
  linkedin: "https://www.linkedin.com/in/caleb-u-omoijuanfo-b2a313151/",
  headline: "I turn messy problems into products people actually use.",
  intro:
    "For more than seven years I've shipped web and mobile products, mostly in fintech: lending, trading and banking. I work across the whole product, from understanding the problem to shipping the fix.",
  about: [
    "I'm Caleb, a product engineer with more than seven years of building web and mobile products. Most of that work has been in fintech, where software has to be fast, secure and easy to trust.",
    "I care less about which framework is in fashion and more about whether what I build solves the problem it was meant to. I work closely with founders and teams to understand what matters, cut scope to what proves it, and ship.",
  ],
  /** Optional: path under /public, e.g. "/caleb.jpg". Leave empty to hide the photo. */
  photo: "",
};

export type Service = {
  title: string;
  description: string;
  icon: "spark" | "wrench" | "lock" | "team";
};

export const services: Service[] = [
  {
    title: "Idea to launched MVP",
    description:
      "Turn a rough idea into a working web or mobile product in real users' hands.",
    icon: "spark",
  },
  {
    title: "Rescue a stalled product",
    description:
      "Untangle a project that's slow, buggy or stuck, and get it moving again.",
    icon: "wrench",
  },
  {
    title: "Secure fintech products",
    description:
      "Payments, lending and trading flows that users trust and regulators accept.",
    icon: "lock",
  },
  {
    title: "Product engineering partner",
    description:
      "Join your team to own features end to end, from spec to shipped.",
    icon: "team",
  },
];

export const process = [
  {
    title: "Understand",
    description: "Talk to the people with the problem. Find what really hurts.",
  },
  {
    title: "Scope",
    description: "Agree on the smallest thing that proves it works.",
  },
  {
    title: "Build",
    description: "Ship in small, visible steps you can review every week.",
  },
  {
    title: "Ship",
    description: "Launch to real users with monitoring in place.",
  },
  {
    title: "Iterate",
    description: "Measure what changed and improve what matters.",
  },
];

export type Note = { title: string; date: string; href: string };

/** Short write-ups. The Notes section is hidden until this has entries. */
export const notes: Note[] = [];

export type Role = {
  period: string;
  title: string;
  company: string;
  summary: string;
};

/** Past roles. The Experience list is hidden until this has entries. */
export const experience: Role[] = [];
