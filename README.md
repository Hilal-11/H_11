# Hilal_11

**A home for the products I build, the case studies behind them, and the components and templates I share.**

[Live site](https://hila-11.com) · [Products](https://hila-11.com/products) · [Blogs & case studies](https://hila-11.com/blogs)

<!-- Screenshot: add a picture of the home page here, for example
<img src="public/screenshot-home.png" alt="Hilal_11 home page" width="100%" />
-->

---

## What's inside

| Page | What it shows |
|---|---|
| `/` | Intro, projects, experience, skills, components, templates, certificates, writing and FAQ |
| `/products` | Every product I've built: Lokalhost.io, PrettyBills, SloplessUI, Snaplnk and TensorLM |
| `/blogs` | Case studies of those products, and posts on what I learned building them |
| `/blogs/[slug]` | One case study or post, generated statically |
| `/components` | UI components with previews and CLI install steps |
| `/templates` | Landing pages, SaaS starters and portfolio themes, plus a custom work FAQ |
| `/contact` | Ways to reach me |
| `/lolab-valley` | A small page about the Lolab Valley in Kashmir |

Two API routes:

- `POST /api/feedback` saves a feedback message to MongoDB.
- `GET /api/fetch-contributions?year=2026` returns my GitHub contribution calendar for a year, cached for an hour.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- [Tailwind CSS 4](https://tailwindcss.com), Radix UI, shadcn-style components, Magic UI patterns
- [Motion](https://motion.dev) for animation, next-themes for light and dark mode
- MongoDB with Mongoose for feedback
- Hosted on [Vercel](https://vercel.com)

## Run it locally

You need **Node.js 20+**.

```bash
git clone https://github.com/Hilal-11/H_11.git
```

```bash
cd H_11 && npm install
```

Create `.env.local` in the project root. Only the feedback form needs it:

```bash
MONGODB_URI=your-mongodb-connection-string
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
app/                  pages (home, products, blogs, components, templates, contact)
  api/feedback/       saves feedback to MongoDB
  api/fetch-contributions/  GitHub contribution data
components/
  Landing/            home page sections (intro, projects, experience, skills…)
  case-studies/       one case study per product
  Products/           the products catalog
  ui/, magicui/       shared UI pieces
config/               site content: posts, experience, footer links
lib/                  database connection, Mongoose models, helpers
public/               images, case study screenshots, CV
```

Most of the text on the site lives in [`config/GeneralConfigH_11.tsx`](config/GeneralConfigH_11.tsx). To add a blog post or case study, add an entry to `POSTS` there; its `slug` becomes the `/blogs/[slug]` address.

## Connect

[GitHub](https://github.com/Hilal-11) · [X](https://x.com/Hilal3884871845) · [Instagram](https://instagram.com/hilal_11_n) · [LinkedIn](https://www.linkedin.com/in/hilal-ab5466347/)
