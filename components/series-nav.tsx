import Link from 'next/link'
import { PostSummary } from '@/lib/posts'
import { SERIES, getSeriesParts, seriesTitle } from '@/lib/series'

interface SeriesNavProps {
  posts: PostSummary[]
  current: PostSummary
  /** `top`: one line under the post header. `bottom`: full table of contents with prev/next. */
  variant: 'top' | 'bottom'
}

export function SeriesNav({ posts, current, variant }: SeriesNavProps) {
  if (!current.series) {
    return null
  }
  const parts = getSeriesParts(posts, current.series)
  const index = parts.findIndex(part => part._id === current._id)
  if (parts.length < 2 || index === -1) {
    return null
  }
  const title = seriesTitle(current.series)

  if (variant === 'top') {
    return (
      <p className="not-prose mb-6 text-sm text-zinc-600 dark:text-zinc-400">
        Part {index + 1} of {parts.length} in the series{' '}
        <a href="#series" className="font-medium text-pink-700 dark:text-pink-300 hover:underline">
          {title}
        </a>
      </p>
    )
  }

  const prev = parts[index - 1]
  const next = parts[index + 1]

  return (
    <nav
      id="series"
      aria-label={`Series: ${title}`}
      className="not-prose mt-12 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Series · {parts.length} parts
      </p>
      <h2 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
      {SERIES[current.series]?.description && (
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {SERIES[current.series].description}
        </p>
      )}

      <ol className="mt-4 space-y-1.5 text-sm">
        {parts.map((part, i) => {
          const isCurrent = i === index
          return (
            <li key={part._id} className="flex gap-2">
              <span className="w-6 shrink-0 text-right text-zinc-500 dark:text-zinc-400">
                {i + 1}.
              </span>
              {isCurrent ? (
                <span aria-current="page" className="font-semibold text-zinc-900 dark:text-zinc-50">
                  {part.title}
                </span>
              ) : (
                <Link href={part.slug} className="text-pink-700 dark:text-pink-300 hover:underline">
                  {part.title}
                </Link>
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={prev.slug}
            rel="prev"
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-3 hover:border-pink-300 dark:hover:border-pink-800"
          >
            <span className="block text-xs text-zinc-500 dark:text-zinc-400">← Previous</span>
            <span className="block text-sm font-medium">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={next.slug}
            rel="next"
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-3 text-right hover:border-pink-300 dark:hover:border-pink-800"
          >
            <span className="block text-xs text-zinc-500 dark:text-zinc-400">Next →</span>
            <span className="block text-sm font-medium">{next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  )
}
