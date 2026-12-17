import Link from 'next/link'
import {
  LINKEDIN_TOPIC,
  ORCHESTRAI_TOPIC,
  PostSummary,
  countPostsForTopic,
  getTopicList,
  homeHref,
} from '@/lib/posts'
import { tagLabel } from '@/lib/taxonomy'

interface TopicsNavProps {
  posts: PostSummary[]
  selectedTopic: string | null
}

interface TopicItem {
  topic: string | null
  label: string
  count: number
}

export function TopicsNav({ posts, selectedTopic }: TopicsNavProps) {
  const { orchestraiCount, linkedinCount, tags } = getTopicList(posts)

  const items: TopicItem[] = [
    { topic: null, label: 'All posts', count: posts.length },
    ...(linkedinCount > 0
      ? [{ topic: LINKEDIN_TOPIC, label: 'LinkedIn', count: linkedinCount }]
      : []),
    ...(orchestraiCount > 0
      ? [{ topic: ORCHESTRAI_TOPIC, label: 'OrchestrAI', count: orchestraiCount }]
      : []),
    ...tags.map(tag => ({
      topic: tag,
      label: tagLabel(tag),
      count: countPostsForTopic(posts, tag),
    })),
  ]

  return (
    <aside className="lg:w-52 lg:shrink-0 lg:pr-6 lg:pt-12 lg:border-r border-zinc-100 dark:border-zinc-800/80">
      <nav aria-label="Topics">
        <h2 className="sr-only lg:not-sr-only text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 lg:mb-3">
          Topics
        </h2>
        {/* Mobile: one scrollable row of chips; desktop: vertical list. */}
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0 lg:pb-0">
          {items.map(item => {
            const active = item.topic === selectedTopic
            return (
              <li key={item.topic ?? 'all'} className="shrink-0">
                <Link
                  href={homeHref(item.topic)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex justify-between items-center gap-2 whitespace-nowrap rounded-full lg:rounded px-3 py-1.5 lg:px-2 lg:py-1 text-sm transition-colors ${
                    active
                      ? 'bg-pink-600 text-white'
                      : 'border border-zinc-200 dark:border-zinc-800 lg:border-0 text-pink-700 dark:text-pink-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className={active ? 'text-white' : 'text-zinc-500 dark:text-zinc-400'}>
                    ({item.count})
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
