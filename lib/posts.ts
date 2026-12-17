import { Post } from 'contentlayer/generated'
import { TAG_LABELS } from '@/lib/taxonomy'

/** The fields the home page needs — no MDX body, so it stays out of the HTML payload. */
export type PostSummary = Pick<
  Post,
  | '_id'
  | 'slug'
  | 'title'
  | 'description'
  | 'date'
  | 'tags'
  | 'featured'
  | 'popularityScore'
  | 'linkedinUrl'
  | 'linkedinReactions'
  | 'linkedinComments'
  | 'linkedinDiscovery'
  | 'series'
  | 'seriesOrder'
  | 'blogFirst'
  | 'linkedinMirror'
>

export function toPostSummary(post: Post): PostSummary {
  return {
    _id: post._id,
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    tags: post.tags,
    featured: post.featured,
    popularityScore: post.popularityScore,
    linkedinUrl: post.linkedinUrl,
    linkedinReactions: post.linkedinReactions,
    linkedinComments: post.linkedinComments,
    linkedinDiscovery: post.linkedinDiscovery,
    series: post.series,
    seriesOrder: post.seriesOrder,
    blogFirst: post.blogFirst,
    linkedinMirror: post.linkedinMirror,
  }
}

export const ORCHESTRAI_TOPIC = 'ORCHESTRAI'
export const LINKEDIN_TOPIC = 'LINKEDIN'
export const POSTS_PER_PAGE = 10

export function isOrchestraiPost(post: PostSummary): boolean {
  return post.series === 'orchestrai' || (post.tags?.includes(ORCHESTRAI_TOPIC) ?? false)
}

/** Mirrors of LinkedIn posts — linked original + engagement metrics on the blog. */
export function isLinkedInMirrorPost(post: PostSummary): boolean {
  if (post.blogFirst) {
    return false
  }
  if (post.linkedinMirror) {
    return true
  }
  return Boolean(post.linkedinUrl)
}

export function getPopularityScore(post: PostSummary): number {
  if (post.popularityScore && post.popularityScore > 0) {
    return post.popularityScore
  }
  if (post.linkedinReactions) {
    return post.linkedinReactions
  }
  return 0
}

export function sortPostsForHome<T extends PostSummary>(posts: T[]): T[] {
  return [...posts].sort((a, b) => {
    const aFeatured = a.featured ? 1 : 0
    const bFeatured = b.featured ? 1 : 0
    if (aFeatured !== bFeatured) {
      return bFeatured - aFeatured
    }
    const popDiff = getPopularityScore(b) - getPopularityScore(a)
    if (popDiff !== 0) {
      return popDiff
    }
    const dateDiff = new Date(b.date).getTime() - new Date(a.date).getTime()
    if (dateDiff !== 0) {
      return dateDiff
    }
    // Same day (e.g. a series published at once): keep series order.
    return (a.seriesOrder ?? 99) - (b.seriesOrder ?? 99)
  })
}

export function sortOrchestraiPosts<T extends PostSummary>(posts: T[]): T[] {
  return [...posts].sort((a, b) => {
    const orderDiff = (a.seriesOrder ?? 99) - (b.seriesOrder ?? 99)
    if (orderDiff !== 0) {
      return orderDiff
    }
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })
}

export function sortLinkedInMirrorPosts<T extends PostSummary>(posts: T[]): T[] {
  return [...posts]
    .filter(isLinkedInMirrorPost)
    .sort((a, b) => getPopularityScore(b) - getPopularityScore(a))
}

export function filterPostsByTopic<T extends PostSummary>(posts: T[], topic: string | null): T[] {
  if (!topic) {
    return posts
  }
  if (topic === ORCHESTRAI_TOPIC) {
    return sortOrchestraiPosts(posts.filter(isOrchestraiPost))
  }
  if (topic === LINKEDIN_TOPIC) {
    return sortLinkedInMirrorPosts(posts)
  }
  return posts.filter(post => post.tags?.includes(topic))
}

export function paginatePosts<T>(items: T[], page: number, perPage: number = POSTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const start = (safePage - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    page: safePage,
    totalPages,
    totalItems: items.length,
    start: items.length ? start + 1 : 0,
    end: Math.min(start + perPage, items.length),
  }
}

const RESERVED_TAGS = new Set([ORCHESTRAI_TOPIC, LINKEDIN_TOPIC])

export function getTopicList(posts: PostSummary[]): {
  orchestraiCount: number
  linkedinCount: number
  tags: string[]
} {
  const tagSet = new Set<string>()
  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      if (!RESERVED_TAGS.has(tag)) {
        tagSet.add(tag)
      }
    }
  }
  // Taxonomy order (lib/taxonomy.json), unknown tags last, alphabetically.
  const order = Object.keys(TAG_LABELS)
  const rank = (tag: string) => (order.includes(tag) ? order.indexOf(tag) : order.length)
  const tags = Array.from(tagSet).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
  return {
    orchestraiCount: posts.filter(isOrchestraiPost).length,
    linkedinCount: posts.filter(isLinkedInMirrorPost).length,
    tags,
  }
}

export function countPostsForTopic(posts: PostSummary[], topic: string): number {
  if (topic === ORCHESTRAI_TOPIC) {
    return posts.filter(isOrchestraiPost).length
  }
  if (topic === LINKEDIN_TOPIC) {
    return posts.filter(isLinkedInMirrorPost).length
  }
  return posts.filter(post => post.tags?.includes(topic)).length
}

export function getPopularPosts<T extends PostSummary>(posts: T[], limit = 5): T[] {
  return sortLinkedInMirrorPosts(posts).slice(0, limit)
}

export function formatLinkedInStats(post: PostSummary): string | null {
  const parts: string[] = []
  if (post.linkedinReactions) {
    parts.push(`${post.linkedinReactions} reactions`)
  }
  if (post.linkedinComments) {
    parts.push(`${post.linkedinComments} comments`)
  }
  if (post.linkedinDiscovery) {
    parts.push(`${post.linkedinDiscovery} discovery`)
  }
  return parts.length ? parts.join(' · ') : null
}

/** `?topic=` values are lower-case topic names: `linkedin`, `orchestrai`, `next-js`, … */
export function topicFromQuery(query: string | undefined, posts: PostSummary[]): string | null {
  if (!query) {
    return null
  }
  const topic = query.toUpperCase()
  if (topic === LINKEDIN_TOPIC || topic === ORCHESTRAI_TOPIC) {
    return topic
  }
  return getTopicList(posts).tags.includes(topic) ? topic : null
}

export function homeHref(topic: string | null, page = 1): string {
  const params = new URLSearchParams()
  if (topic) {
    params.set('topic', topic.toLowerCase())
  }
  if (page > 1) {
    params.set('page', String(page))
  }
  const query = params.toString()
  return query ? `/?${query}` : '/'
}
