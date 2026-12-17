import Link from 'next/link'
import { homeHref } from '@/lib/posts'

interface PostPaginationProps {
  topic: string | null
  page: number
  totalPages: number
  totalItems: number
  start: number
  end: number
}

const baseClass = 'px-3 py-1.5 text-sm rounded border border-zinc-200 dark:border-zinc-700'

export function PostPagination({
  topic,
  page,
  totalPages,
  totalItems,
  start,
  end,
}: PostPaginationProps) {
  if (totalItems <= 0) {
    return null
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav
      className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 not-prose"
      aria-label="Pagination"
    >
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
        Showing {start}–{end} of {totalItems}
      </p>
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          {page > 1 ? (
            <Link
              href={homeHref(topic, page - 1)}
              rel="prev"
              className={`${baseClass} hover:bg-zinc-50 dark:hover:bg-zinc-900`}
            >
              Previous
            </Link>
          ) : (
            <span aria-disabled="true" className={`${baseClass} opacity-40`}>
              Previous
            </span>
          )}

          {pages.map(p => (
            <Link
              key={p}
              href={homeHref(topic, p)}
              aria-current={p === page ? 'page' : undefined}
              aria-label={`Page ${p}`}
              className={`min-w-[2.25rem] text-center px-2 py-1.5 text-sm rounded border transition-colors ${
                p === page
                  ? 'bg-pink-600 border-pink-600 text-white'
                  : 'border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900'
              }`}
            >
              {p}
            </Link>
          ))}

          {page < totalPages ? (
            <Link
              href={homeHref(topic, page + 1)}
              rel="next"
              className={`${baseClass} hover:bg-zinc-50 dark:hover:bg-zinc-900`}
            >
              Next
            </Link>
          ) : (
            <span aria-disabled="true" className={`${baseClass} opacity-40`}>
              Next
            </span>
          )}
        </div>
      )}
    </nav>
  )
}
