import Link from 'next/link'
import { AuthorIntro } from '@/components/author-intro'
import { LinkedInPostCard } from '@/components/linkedin-post-card'
import { PopularPostsSidebar } from '@/components/popular-posts-sidebar'
import { PostPagination } from '@/components/post-pagination'
import { TopicsNav } from '@/components/topics-nav'
import {
  LINKEDIN_TOPIC,
  ORCHESTRAI_TOPIC,
  PostSummary,
  filterPostsByTopic,
  formatLinkedInStats,
  homeHref,
  isLinkedInMirrorPost,
  paginatePosts,
  sortPostsForHome,
} from '@/lib/posts'
import { tagLabel } from '@/lib/taxonomy'
import { seriesTitle } from '@/lib/series'

interface HomePageProps {
  posts: PostSummary[]
  topic: string | null
  page: number
}

export function HomePage({ posts, topic, page }: HomePageProps) {
  const filteredPosts = filterPostsByTopic(sortPostsForHome(posts), topic)
  const pagination = paginatePosts(filteredPosts, page)
  const isLinkedInView = topic === LINKEDIN_TOPIC

  return (
    <div className="flex flex-col lg:flex-row max-w-7xl mx-auto w-full">
      <TopicsNav posts={posts} selectedTopic={topic} />

      <div className="flex-1 min-w-0 pt-6 lg:px-6 lg:pt-12">
        {topic === null && <AuthorIntro />}

        {isLinkedInView && (
          <header className="mb-8 not-prose">
            <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
              LinkedIn
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl">
              Mirrors of posts that performed in the feed — reactions, comments, discovery. Each
              card links to the <strong>original on LinkedIn</strong> and an expanded write-up here
              on Code Loom.
            </p>
          </header>
        )}

        {topic === ORCHESTRAI_TOPIC && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400 not-prose mb-6">
            Build-in-public: AI architecture for OrchestrAI (Instagram DM → order).
          </p>
        )}

        {pagination.items.length === 0 ? (
          <p className="text-zinc-500 not-prose">No posts in this topic yet.</p>
        ) : isLinkedInView ? (
          <ul className="space-y-4 not-prose">
            {pagination.items.map(post => (
              <li key={post._id}>
                <LinkedInPostCard post={post} variant="featured" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="prose prose-h2:no-underline dark:prose-invert max-w-none lg:max-w-[65ch]">
            {pagination.items.map(post => {
              const stats = formatLinkedInStats(post)
              const linkedinMirror = isLinkedInMirrorPost(post)
              return (
                <article className="prose-h2:mb-0 prose-p:mt-0 mb-8" key={post._id}>
                  {post.featured && (
                    <span className="inline-block text-xs font-medium uppercase tracking-wide text-pink-600 dark:text-pink-400 mb-1 not-prose">
                      {post.blogFirst
                        ? 'OrchestrAI series'
                        : linkedinMirror
                          ? 'LinkedIn'
                          : 'Popular'}
                    </span>
                  )}
                  <Link className="no-underline" href={post.slug}>
                    <h2 className="break-words">{post.title}</h2>
                  </Link>
                  {post.description && <p>{post.description}</p>}
                  {linkedinMirror && stats && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 not-prose">
                      LinkedIn: {stats}
                      {post.linkedinUrl && (
                        <>
                          {' · '}
                          <a
                            href={post.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-pink-600 dark:text-pink-400 hover:underline"
                          >
                            original post
                          </a>
                        </>
                      )}
                    </p>
                  )}
                  {post.series && post.blogFirst && (
                    <p className="text-sm text-amber-700 dark:text-amber-300 not-prose">
                      Part {post.seriesOrder} — blog first, LinkedIn when we launch
                    </p>
                  )}
                  {post.series && !post.blogFirst && post.seriesOrder && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 not-prose">
                      Part {post.seriesOrder} · {seriesTitle(post.series)}
                    </p>
                  )}
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2 not-prose">
                      {post.tags
                        .filter(tag => tag !== LINKEDIN_TOPIC && tag !== ORCHESTRAI_TOPIC)
                        .map(tag => (
                          <Link
                            key={tag}
                            href={homeHref(tag)}
                            className="text-sm text-pink-600 dark:text-pink-400 hover:underline"
                          >
                            #{tagLabel(tag)}
                          </Link>
                        ))}
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}

        <PostPagination
          topic={topic}
          page={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          start={pagination.start}
          end={pagination.end}
        />
      </div>

      <PopularPostsSidebar posts={posts} />
    </div>
  )
}
