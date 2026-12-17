import Link from 'next/link'
import { LinkedInPostCard } from '@/components/linkedin-post-card'
import { LINKEDIN_TOPIC, PostSummary, getPopularPosts, homeHref } from '@/lib/posts'

interface PopularPostsSidebarProps {
  posts: PostSummary[]
}

export function PopularPostsSidebar({ posts }: PopularPostsSidebarProps) {
  const popular = getPopularPosts(posts, 4)

  if (!popular.length) {
    return null
  }

  return (
    <aside className="mt-10 pt-8 border-t lg:mt-0 lg:w-64 lg:shrink-0 lg:pl-6 lg:pt-12 lg:border-t-0 lg:border-l border-zinc-100 dark:border-zinc-800/80">
      <section>
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Popular on LinkedIn
          </h2>
          <Link
            href={homeHref(LINKEDIN_TOPIC)}
            className="text-xs text-pink-600 dark:text-pink-400 hover:underline shrink-0"
          >
            All →
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {popular.map(post => (
            <li key={post._id}>
              <LinkedInPostCard post={post} variant="compact" />
            </li>
          ))}
        </ul>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-4 leading-relaxed">
          Proof of reach — reactions, comments, discovery.{' '}
          <Link
            href={homeHref(LINKEDIN_TOPIC)}
            className="text-pink-600 dark:text-pink-400 hover:underline"
          >
            Open LinkedIn topic
          </Link>
        </p>
      </section>
    </aside>
  )
}
