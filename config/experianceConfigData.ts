export interface IExperience {
  company: string
  link?: string
  /** App icon in /public. Falls back to the first letter of the company. */
  logo?: string
  role: string
  employmentType: string
  location: string
  period: string
  current?: boolean
  description: string
  highlights: string[]
  skills: string[]
}

// Newest first. Every line here should be something you can defend in an interview.
export const EXPERIENCE_LIST: IExperience[] = [
  {
    company: "Lokalhost.io",
    link: "https://lokalhost-io-eta.vercel.app/",
    logo: "/projects/localhosticon.svg",
    role: "Founder & Full-stack Engineer",
    employmentType: "Own product",
    location: "Remote",
    period: "Jun 2026 — Present",
    current: true,
    description:
      "Solo-built a UI ecosystem for web and mobile: a component registry installable with one CLI command, templates, design kits and a paid Pro tier.",
    highlights: [
      "Shipped a shadcn-compatible registry served from /r/*.json with immutable caching, so any component installs with its dependencies via npx shadcn add",
      "Built a provider-agnostic billing layer on Razorpay (orders, subscriptions, webhooks) for monthly and yearly INR plans",
      "Made payment grants idempotent with security-definer Postgres functions, per-user advisory locks and ON CONFLICT guards, so a verify call and a webhook can never grant access twice",
      "Extended the same catalog to mobile with 26 React Native (Expo) and 26 Flutter items",
    ],
    skills: [
      "Next.js 15", "TypeScript", "Tailwind CSS v4", "Supabase", "PostgreSQL", "Razorpay", "React Native", "Flutter",
    ],
  },
  {
    company: "Snaplnk",
    link: "https://snaplnk-gold.vercel.app/",
    logo: "/projects/snaplinklogo.svg",
    role: "Creator & Full-stack Engineer",
    employmentType: "Own product",
    location: "Remote",
    period: "Jul 2026 — Nov 2026",
    description:
      "Designed and built a privacy-first URL shortener with auto-generated QR codes, click analytics, link-in-bio pages and an admin panel.",
    highlights: [
      "Built one Next.js 16 app on Vercel for the landing page, dashboard, public redirects, bio pages, admin panel and all APIs",
      "Kept redirects fast by logging clicks after the response with after(), capturing device, browser, OS, geo and referrer without storing raw IPs",
      "Enforced ownership in the database with Supabase Row-Level Security and RPC functions, plus monthly partitions for bio events",
      "Added abuse controls from day one: Upstash Redis sliding-window rate limits with an explicit fail-open / fail-closed policy, URL validation and reserved names",
    ],
    skills: [
      "Next.js 16", "TypeScript", "Supabase", "PostgreSQL", "Upstash Redis", "Cloudinary", "Vitest", "Vercel",
    ],
  },
  {
    company: "Independent",
    role: "Freelance Software Engineer",
    employmentType: "Freelance",
    location: "Remote · GMT+5:30",
    period: "Ongoing",
    current: true,
    description:
      "Building custom software for clients: UI systems, full-stack web apps, backend services and production deployments.",
    highlights: [
      "Take projects from scope to production: requirements, UI design, implementation, deployment and handoff",
      "Build design systems and reusable component libraries that keep large interfaces consistent",
      "Develop full-stack web apps with authentication, payments, real-time features and dashboards",
      "Ship responsive, accessible interfaces with attention to performance and detail",
    ],
    skills: [
      "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "React Native", "Figma",
    ],
  },
]



export const CERTIFICATIONS = [
    {
    certificate_name: "Bachlors of Computer Science",
    certificate_issuers: "@kashmir university",
    certicate_date_of_Issue: "2022 - 2025",
    certicate_link: "/degree.pdf",
    certicate_discription: "Bachlors in CS - deep knowledge of core computer science subjects and computer programming."
  },
  {
    certificate_name: "Frontend Development UI Animation",
    certificate_issuers: "@animation.dev",
    certicate_date_of_Issue: "10-05-2024",
    certicate_link: "/Certificate.pdf",
    certicate_discription: "Animation on web for react and next.js applications."
  },
  {
    certificate_name: "Frontend Developer @meta",
    certificate_issuers: "@meta",
    certicate_date_of_Issue: "05-07-2025",
    certicate_link: "",
    certicate_discription: "Animation on web for react and next.js applications."
  },
  {
    certificate_name: "Backend Developer @meta",
    certificate_issuers: "@meta",
    certicate_date_of_Issue: "05-07-2025",
    certicate_link: "",
    certicate_discription: "Animation on web for react and next.js applications."
  },
]