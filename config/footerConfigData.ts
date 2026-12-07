export interface FooterLink {
  label: string
  /** Leave empty until the project has a public URL — it renders as plain text. */
  href: string
  badge?: string
  /** App icon shown before the label (Products column). */
  logo?: string
}

export interface FooterColumn {
  id: string
  title: string
  links: FooterLink[]
}

export const FOOTER_TAGLINE =
  "Software engineer building products end to end: design systems, full-stack apps and the infrastructure behind them."

export const FOOTER_EMAIL = "hilalahmadcodedev123@gmail.com"
export const FOOTER_RESUME = "/Hilal.pdf"
export const FOOTER_LOCATION = "Kupwara, Kashmir"
export const FOOTER_TIMEZONE = "Asia/Kolkata"

// External links open in a new tab; internal ones use next/link.
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "products",
    title: "Products",
    links: [
      { label: "Lokalhost.io", href: "https://lokalhost-io-eta.vercel.app/", logo: "/projects/localhosticon.svg" },
      { label: "Snaplnk", href: "https://snaplnk-gold.vercel.app/", logo: "/projects/snaplinklogo.svg" },
      { label: "PrettyBills", href: "https://pretty-bills-pro.vercel.app/", badge: "New", logo: "/projects/prettybillsicon.png" },
      { label: "SloplessUI", href: "https://slopless-ui-skills.vercel.app/", badge: "New", logo: "/projects/sloplessuiicon.webp" },
      { label: "TensorLM", href: "https://github.com/Hilal-11/TesnorLM.io", badge: "New" },
      // TODO: add the live URL when it's deployed
      { label: "KashmirValley", href: "", badge: "New" },
    ],
  },
  {
    id: "explore",
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Experience", href: "/#experience" },
      { label: "Components", href: "/components" },
      { label: "Templates", href: "/templates" },
      { label: "Blogs & case studies", href: "/blogs" },
      { label: "Lolab Valley", href: "/lolab-valley" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    links: [
      { label: "Lokalhost case study", href: "/blogs/lokalhost_ui" },
      { label: "Snaplnk case study", href: "/blogs/snaplnk" },
      { label: "PrettyBills case study", href: "/blogs/prettybills" },
      { label: "Resume (PDF)", href: FOOTER_RESUME },
      { label: "Open source", href: "https://github.com/Hilal-11?tab=repositories" },
    ],
  },
]

// Credited in the footer's bottom bar rather than as navigation.
export const DESIGN_INSPIRATION: FooterLink[] = [
  { label: "shadcn/ui", href: "https://ui.shadcn.com/" },
  { label: "shadcn studio", href: "https://shadcnstudio.com/" },
  { label: "Aceternity UI", href: "https://ui.aceternity.com/" },
  { label: "Magic UI", href: "https://magicui.design/" },
  { label: "React Bits", href: "https://www.reactbits.dev/" },
  { label: "chanhdai.com", href: "https://chanhdai.com/" },
]
