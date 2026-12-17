# Code Loom blog audit — 2026-12-16

Scope: `origin/main` at `e88af47`, live site https://code-loom-blog-io.vercel.app, production build
(`pnpm build`, Next 13.5.8 + contentlayer 0.3.4), checks on the live site in a browser (desktop and
375 px mobile), and every post's frontmatter.

Branch `audit/site-audit` already contains fixes for the items marked **✅ fixed on this branch**.
Nothing is pushed or deployed.

## Contract with the decision-desk app (unchanged)

The media-container app writes `content/posts/*.mdx` and reads `data/cv.md` from `main`. This branch
does **not** change the post path, frontmatter field names or `data/cv.md`. One thing the publisher
must do, though (see F1): escape `'` as `''` inside single-quoted YAML values, or use double quotes
when a value contains an apostrophe. Otherwise the post silently disappears from the build.

---

## Fix now

### F1. Four posts were silently missing from the live site — ✅ fixed on this branch

- `content/posts/angular-internals.mdx:2`, `how-react-works.mdx:3`,
  `prompt-engineering-course.mdx:2`, `typescript-evolution.mdx:3`
- Apostrophes inside single-quoted YAML (`'Angular's …'`) are a YAML parse error. Contentlayer logs
  `Invalid markdown in 4 documents (Skipping documents)` and the build still passes, so
  `/posts/angular-internals`, `/posts/how-react-works`, `/posts/prompt-engineering-course` and
  `/posts/typescript-evolution` return **404 in production**.
- Why it matters: lost content and lost search traffic, and the same failure will hit any post the
  decision-desk app generates with an apostrophe in the title or description.
- Fix: the values are now quoted correctly (Prettier normalised them to double quotes). Follow-ups:
  - make the build fail on skipped documents (e.g. a `prebuild` script that runs
    `contentlayer build` and exits non-zero when the output contains `Skipping documents`), so this
    can never ship silently again;
  - escape quotes in the media-container publisher.
- Also fixed: the "React 19s" typo in `react-view-transitions.mdx:3`.

### F2. The home page ships no content to crawlers or link previews — ✅ fixed on this branch

- `app/page.tsx:6`, `components/home-page.tsx:1-3,33`
- `HomePage` is a client component that calls `useSearchParams()` inside `<Suspense>`. Next bails
  out of static rendering, so the HTML at `/` contains only `Loading…`, **no `<h1>` and zero links to
  posts** (checked with `curl` on the live site). Before this branch there was also no sitemap, so
  crawlers could reach posts only by running JavaScript.
- It also imports `allPosts` — the full compiled MDX body of every post — into the client bundle:
  `/` first-load JS is **228 kB gzipped** (the page chunk is ~680 kB raw) versus ~97 kB for a post
  page, and it grows with every post.
- Why it matters: the home page is what recruiters and clients see first; it is slow on mobile and
  invisible to anything that does not run JS.
- Fixed: `app/page.tsx` is a server component that reads `?topic=` and `?page=`, maps posts to
  `PostSummary` (no MDX body, `lib/posts.ts`) and renders the list on the server. Topics, tags and
  pagination are plain links (`/?topic=next-js&page=2`), so they work without JS and are crawlable;
  existing `?topic=linkedin` / `?topic=orchestrai` links keep working. `/` first-load JS dropped
  from 228 kB to 91 kB. The page is now rendered per request (it reads search params), which is
  cheap for this size.

### F3. Home page does not say who the author is or how to reach them — ✅ fixed on this branch

- `components/home-page.tsx:72`, `app/layout.tsx:50-66`
- Within 10 seconds a visitor sees "by Denys Kirev", a tag list and post cards. Nothing on `/` says
  "full-stack developer", "AI systems" or "founder of OrchestrAI / Adminly", and there is no contact
  link (email exists only on `/about`; the header has LinkedIn and CV only). The page has no `<h1>`.
- Fixed: `components/author-intro.tsx` is shown above the list on `/` (unfiltered view, every
  page) as the page's `<h1>`: "Denys Kirev — full-stack developer building AI systems", one
  paragraph on OrchestrAI and the stack, availability (remote/hybrid EU), and buttons **View CV**,
  **Email me**, **LinkedIn**, **GitHub**. Filtered topic views go straight to the posts.
- Also fixed: the same block (as an `h2`, "About the author") closes every post page.
- Still open: a "book a call" link if wanted.
- Naming (open): the CV says "OrchestrAI / Adminly"; the blog, including the new intro, says only
  "OrchestrAI". Decide which name the public sees and use it everywhere (header, About, OG image text in `app/og/route.tsx`).

### F4. Mobile layout is broken — ✅ fixed on this branch

- `components/home-page.tsx:69`, `components/topics-nav.tsx:29` (`w-52`),
  `components/popular-posts-sidebar.tsx:18` (`w-64`)
- The three columns have fixed widths and no breakpoints. At 375 px the page is ~624 px wide:
  titles wrap one word per line and the "Popular on LinkedIn" column is cut off.
- Fixed: below `lg` the columns stack — topics become one horizontally scrollable row of chips,
  the "Popular on LinkedIn" block moves under the list (two columns from `sm`), and the header
  wraps with the theme toggle inline instead of absolutely positioned. Checked at 375 px: no
  horizontal overflow.

### F5. No sitemap, robots.txt, RSS, canonical URLs or share images — ✅ fixed on this branch

- Live: `/robots.txt`, `/sitemap.xml`, `/rss.xml` were 404; the build warned
  `metadataBase is not set`; no `og:image`, no `twitter:card`, no canonical, no structured data;
  every page title was bare (`About`, post title) without the site name.
- Added:
  - `lib/site.ts` — site URL (`NEXT_PUBLIC_SITE_URL`, default the Vercel domain), author, helpers
  - `app/layout.tsx` — `metadataBase`, title template `%s · Code Loom`, site description, RSS
    `<link rel="alternate">`, default OG image, `twitter:card=summary_large_image`
  - `app/posts/[...slug]/page.tsx` — canonical, `og:type=article`, `publishedTime`, tags,
    per-post OG image, `BlogPosting` + `Person` JSON-LD
  - `app/[...slug]/page.tsx`, `app/cv/page.tsx` — canonical + OG image; About got a description
  - `app/og/route.tsx` — 1200×630 PNG card generated from title/subtitle (edge `ImageResponse`)
  - `app/sitemap.ts`, `app/robots.ts`, `app/rss.xml/route.ts`
- Verified locally: robots and sitemap (51 URLs) resolve, RSS validates with `xmllint`, the OG route
  returns a PNG, canonicals point at real URLs.
- After deploy: submit the sitemap in Google Search Console and Bing Webmaster Tools; test a post URL
  in the LinkedIn Post Inspector (LinkedIn caches previews).
- If a custom domain is added later, set `NEXT_PUBLIC_SITE_URL` in Vercel.

---

## Soon

### S1. Accessibility basics — ✅ partly fixed on this branch

- ✅ Two `<h1>` per page on 20 posts and on `/about` (template title + `# …` in MDX). MDX `h1` now
  renders as `h2` (`components/mdx-components.tsx`).
- ✅ 17 images had `alt="Image"` (e.g. `content/posts/design-patterns.mdx:8,48,229,425`); now
  descriptive.
- ✅ No visible focus style anywhere; added a `:focus-visible` outline in `app/globals.css`.
- ✅ The Ukrainian banner in an English page (`components/post-external-links.tsx:39`) now has
  `lang="uk"`. Consider an English version of the banner instead: the rest of the page is English.
- ✅ Contrast on the home page: topic labels and tags were `text-pink-500` on white (**3.5:1**) and
  the active topic / current page was white on `bg-pink-500` (same) — both failed WCAG AA. Now
  `pink-600`/`pink-700` (≥ 4.6:1). Other `pink-500` uses elsewhere are worth a sweep.
- ✅ `text-[10px]` in the popular sidebar and LinkedIn card is now 12 px.
- ⏳ Theme toggle (`components/mode-toggle.tsx:11`) grew from 24 to 32 px; 44×44 px is the
  comfortable target. Its label "Toggle mode" could name the target theme.
- ✅ Topic links now carry `aria-current="page"` for the active topic.
- ⏳ No "skip to content" link.

### S2. Broken image in OWASP Top 10 — ✅ fixed on this branch

- `content/posts/owasp-top-10.mdx:22` hotlinked
  `https://owasp.org/www-project-top-ten/assets/images/mapping.png`. owasp.org answers with a 308
  redirect and `Cross-Origin-Resource-Policy: same-origin`, so browsers showed a broken image.
- Fixed: replaced with a text table "2021 category ← where it came from in 2017" and a link to
  https://owasp.org/Top10/ (which has the official diagram). Text is readable by screen readers
  and search engines, and there is no image licence (CC BY-SA) to track.

### S2b. Markdown tables did not render anywhere — ✅ fixed on this branch

- `contentlayer.config.js` had no `remark-gfm`, so every table in 9 posts (`how-dns-works`,
  `code-complexity`, `hash-cdn`, `angular-internals`, `crc-cards-…`, `linkedin-dark-side-of-nextjs`,
  `orchestrai-01`, `orchestrai-03`, `owasp-top-10`) showed as raw `| a | b |` text on the live site.
- Fixed with `remark-gfm` 3 (installed as `remark-gfm-v3`, because contentlayer 0.3 runs on
  unified 10; `react-markdown` on `/cv` keeps `remark-gfm` 4). Tables scroll inside their own box on
  small screens; long words in posts may break, and the tag list in the post header wraps — all 48
  posts fit a 375 px screen.

### S3. Wrong cover image

- `content/posts/generalization-classes-subtypes-interfaces.mdx:10` reuses
  `/blog-post-complexity.png` (the Code Complexity cover).

### S4. Tags and taxonomy — ✅ tags fixed on this branch; series and duplicates open

- Was: 12 posts with **no tags** (the 2024 software-design posts), so no topic filter reached them;
  31 tags for 48 posts, 11 used once, and `GUIDE` on 23 posts saying nothing.
- Fixed: one vocabulary in `lib/taxonomy.json` — 13 topics plus the reserved `ORCHESTRAI` and
  `LINKEDIN`, each used by at least 3 posts:
  AI systems (8), Architecture (13), Software design (8), Career (4), Frontend (8), React (4),
  Next.js (5), JavaScript (5), TypeScript (3), Backend (3), Security (4), Performance (5),
  Web platform (3). Every post has 1–3 tags. The site shows labels ("Next.js", "AI systems")
  instead of raw keys, and the topics list follows the vocabulary order. Frontmatter keeps the
  same `tags` field with upper-case keys.
- `pnpm check:tags` (`scripts/check-tags.mjs`) fails on a missing or unknown tag and on frontmatter
  that is not valid YAML (the F1 failure). It is not wired into `pnpm build` yet, so a new tag from the
  decision-desk app cannot break a deploy; add it to CI or `prebuild` when that app uses the list.
- Old `?topic=guide`-style links fall back to all posts.
- ✅ The 2024 posts are now the 12-part series `software-design` ("Software Design & Architecture"):
  career intro → whiteboards → architect's path → requirements → CRC cards → models (1.2.1) →
  abstraction (1.2.3) → encapsulation (1.2.4) → decomposition (1.2.5) → generalization →
  architecture is everything → trade-offs. Order follows the course numbering left in some
  headings. `solution-architect-role-and-responsibilities` (April 2024, different format) stays
  outside the series.
- Near-duplicates that compete in search: `design-patterns.mdx` ("TypeScript Best Practices and
  Design Patterns") vs `typescript-best-practices.mdx` ("TypeScript Best Practices and Advanced
  Patterns"); four prompt-engineering posts (`ai-prompts-improvement`, `optimizing-ai-responses`,
  `effective-prompt-writing`, `prompt-engineering-course`). Retitle or merge.
- Short, generic descriptions (`code-complexity.mdx:3`, "Understanding code complexity and how to
  measure it"; several "Comprehensive guide to …"). These become the Google snippet and the OG
  subtitle: rewrite to say who it is for and what they will get.
- ✅ Series navigation: every post in a series shows "Part N of M" under its header and, at the end,
  the full list of parts with previous/next links (`components/series-nav.tsx`, titles in
  `lib/series.ts`). Works for OrchestrAI (1–3) and the software-design series. Home cards show
  "Part N · series title"; posts from the same day keep series order.

### S5. CV PDF can drift from `data/cv.md` — ✅ drift fixed (CI); naming and privacy open

- `lib/cv.ts:6`, `scripts/build-cv-pdf.mjs`
- Was: the PDF in `public/cv/` was generated locally (needs Chrome) and committed by hand, so a PR
  from the decision-desk app that changes `data/cv.md` updated the online CV but not the PDF.
- Fixed: `.github/workflows/cv-pdf.yml` runs on every push to `main` that touches `data/cv.md`,
  `scripts/build-cv-pdf.mjs` or `scripts/cv-pdf.css` (and by hand via "Run workflow"). It builds the
  PDF with the runner's Chrome and the Inter font (same family as the site) and commits it back to
  `main` as `github-actions[bot]`. Vercel does not deploy commits pushed by the bot, so the
  workflow then calls a Vercel deploy hook (repository secret `VERCEL_DEPLOY_HOOK_URL`; without it
  the PDF waits for the next deploy). For a minute or two after a CV merge the old PDF is still
  served. In CI the script fails if Chrome is missing instead
  of silently skipping.
- The PDF file name has the year (`…-2026.pdf`); a stable name (`Denys_Kirev-CV.pdf`) keeps old links
  working next year.
- Privacy: `data/cv.md:5` publishes a phone number and email on a public, indexable page. That is a
  choice, but scrapers will pick them up; consider email only on the web version and the phone in the
  PDF.
- `/cv` page has a good title and description; the `<h1>` is "DENYS KIREV" in capitals from
  Markdown — fine for print, screen readers spell some all-caps names letter by letter; consider
  normal case with CSS `uppercase`.

### S6. Post page details

- `app/posts/[...slug]/page.tsx:142` shows "Last updated" = publish date. Remove it or add an
  `updated` frontmatter field (also useful for `dateModified` in JSON-LD and `lastModified` in the
  sitemap).
- ✅ Author box at the end of every post. Still no "subscribe / RSS" prompt and no related posts —
  the end of an article is the best moment to convert a reader.
- Post cover images (`<Image>` in MDX) are lazy-loaded even when they are the first thing on the page
  and are requested at `w=1920` for a 718 px slot. Add `priority` for the first image and a `sizes`
  attribute (e.g. a custom MDX `Image` wrapper).

---

## Later

### L1. Source images are 1.7–4.2 MB PNGs

- `public/*.png` (17 files, ~45 MB in the repo). `next/image` converts them on the fly, so visitors
  get ~150 kB, but the repo, deploys and Vercel image-optimisation usage carry the weight. Convert
  to WebP/AVIF at 1440 px wide (~100–200 kB each).

### L2. Dependencies

- Next 13.5.8, React 18.2, contentlayer 0.3.4 (unmaintained; `contentlayer2` is the maintained
  fork). Next 13.5.8 has known advisories fixed in later releases (the middleware bypass
  CVE-2025-29927 does not apply: there is no middleware). Plan an upgrade to the current Next major
  with `contentlayer2`.
- `next.config.js:8` still sets `experimental.serverActions` (unused).
- `images.domains` is deprecated in favour of `images.remotePatterns`.
- Two lockfiles (`package-lock.json` and `pnpm-lock.yaml`); Vercel uses pnpm. Delete
  `package-lock.json`.
- `vercel.json` installs with `--no-frozen-lockfile`, so a deploy can resolve different versions
  than local. Prefer a frozen install.
- `tsconfig.tsbuildinfo` is committed and changes on every build; add it to `.gitignore`.
- Browserslist data is 23 months old (`npx update-browserslist-db@latest`).
- Husky prints a deprecation warning for `.husky/pre-commit` (remove the two `husky.sh` lines).

### L3. Leftovers

- `app/api/hello/route.ts` — template route, public at `/api/hello`. Delete.
- `components/custom-image.tsx` is unused.
- `README.md` says "Built from the Next.js + Contentlayer template"; `package.json` name is
  `next-contentlayer`.

### L4. Tooling note — ✅ fixed on this branch

- The lint-staged hook runs Prettier on `.mdx`, and Prettier reformatted code inside fenced blocks
  (it turned a list of API names in `angular-internals.mdx` into `;(setTimeout, …)`).
  `.prettierrc` now turns off embedded-language formatting for Markdown/MDX.
  Posts created through the GitHub API by the decision-desk app skip the hook, so they are not
  affected either way.

---

## Commits on `audit/site-audit`

1. Fix YAML quoting that dropped four posts from the build (F1)
2. Stop Prettier from rewriting code blocks inside MDX posts (L4)
3. Add sitemap, robots, RSS, canonical URLs, Open Graph images and JSON-LD (F5)
4. Accessibility basics: one h1 per page, real alt text, focus ring, lang=uk (S1)
5. This file
6. Render the home page on the server and make it responsive (F2, F4)
7. Add author intro with contacts to the home page (F3)
8. Add the author block to the end of every post (F3, S6)
9. Render Markdown tables in posts and stop posts overflowing on mobile (S2b)
10. Replace the broken OWASP image with a mapping table (S2)
11. One tag vocabulary for all posts, labels on the site, tag check script (S4)

On `ci/cv-pdf-autobuild` (after PR #2 was merged):

12. Rebuild the CV PDF in GitHub Actions when data/cv.md changes (S5)
13. Call a Vercel deploy hook after the PDF commit (S5)

On `content/software-design-series`:

14. Software Design & Architecture series with series navigation (S4)

`pnpm build` passes with no warnings: 48 posts generated (was 44; contentlayer reports 49 documents
including the About page).
