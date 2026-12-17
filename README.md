# Code Loom

Blog and CV of **Denys Kirev** — Full-Stack Developer · AI systems · Founder of OrchestrAI.
Writing on software architecture, full-stack delivery and AI in production.

**Live:** [code-loom-blog-io.vercel.app](https://code-loom-blog-io.vercel.app) ·
**CV:** [/cv](https://code-loom-blog-io.vercel.app/cv) ·
**LinkedIn:** [denys-kirev](https://www.linkedin.com/in/denys-kirev/)

## What is inside

- **Posts** — MDX in `content/posts/`, rendered with Contentlayer. Series with navigation
  (OrchestrAI build-in-public, Software Design & Architecture), topic filters, pagination.
- **CV** — one source, `data/cv.md`: rendered at `/cv`, and a PDF rebuilt by GitHub Actions on every
  change (`.github/workflows/cv-pdf.yml`), then deployed through a Vercel deploy hook.
- **SEO** — server-rendered pages, canonical URLs, sitemap, robots.txt, RSS (`/rss.xml`),
  generated Open Graph images (`/og`), `BlogPosting` JSON-LD.
- **Accessibility** — one `h1` per page, alt text, visible focus, AA contrast, mobile layout.

## Stack

Next.js (App Router) · TypeScript · Contentlayer · MDX · Tailwind CSS · Vercel

## Local development

```bash
pnpm install
pnpm dev
```

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `pnpm build`      | Production build                              |
| `pnpm check:tags` | Checks every post's tags and frontmatter YAML |
| `pnpm cv:pdf`     | Builds the CV PDF locally (needs Chrome)      |

## Writing a post

Frontmatter fields: `title`, `description`, `date`, `tags`, and optionally `featured`,
`series` + `seriesOrder`, `linkedinUrl` and LinkedIn stats, `blogFirst`.
Tags come from the vocabulary in `lib/taxonomy.json`; quote values that contain an apostrophe
with double quotes.
