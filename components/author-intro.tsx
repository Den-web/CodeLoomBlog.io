import Link from 'next/link'

const EMAIL = 'kirevden@gmail.com'

const secondaryLink =
  'inline-flex items-center rounded-md border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors'

interface AuthorIntroProps {
  /** `home`: the page's h1 at the top of `/`. `post`: an h2 box at the end of an article. */
  variant?: 'home' | 'post'
}

/** Who the author is and how to reach them. */
export function AuthorIntro({ variant = 'home' }: AuthorIntroProps) {
  const Heading = variant === 'home' ? 'h1' : 'h2'

  return (
    <section
      aria-labelledby="author-intro-title"
      className={`not-prose ${variant === 'home' ? 'mb-10' : 'mt-8'} rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-5 sm:p-6`}
    >
      {variant === 'post' && (
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-2">
          About the author
        </p>
      )}
      <Heading
        id="author-intro-title"
        className={`${variant === 'home' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'} font-bold tracking-tight text-zinc-900 dark:text-zinc-50`}
      >
        Denys Kirev — full-stack developer building AI systems
      </Heading>
      <p className="mt-3 text-base text-zinc-700 dark:text-zinc-300 max-w-2xl">
        Founder of <strong>OrchestrAI</strong> (since 2024) — AI SaaS that turns Instagram DMs into
        structured orders. I take LLM features from demo to production inside real businesses. 8+
        years with React, TypeScript, Python, Node.js and LLM agents. Here I write about
        architecture, full-stack delivery and AI in production.
      </p>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Open to Forward Deployed Engineer, AI Engineer and senior full-stack roles — remote or
        hybrid (EU). Based in Rijeka, Croatia.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href="/cv"
          className="inline-flex items-center rounded-md bg-pink-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-pink-700 transition-colors"
        >
          View CV
        </Link>
        <a href={`mailto:${EMAIL}`} className={secondaryLink}>
          Email me
        </a>
        <a
          href="https://www.linkedin.com/in/denys-kirev/"
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryLink}
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/Den-web"
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryLink}
        >
          GitHub
        </a>
      </div>
    </section>
  )
}
