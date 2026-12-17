import { PostSummary } from '@/lib/posts'

/** Known series (frontmatter `series` value → display info). Parts are ordered by `seriesOrder`. */
export const SERIES: Record<string, { title: string; description: string }> = {
  orchestrai: {
    title: 'OrchestrAI: building in public',
    description: 'AI architecture for OrchestrAI — from an Instagram DM to an order.',
  },
  'software-design': {
    title: 'Software Design & Architecture',
    description:
      'From the designer/architect role and requirements to object-oriented modelling principles and architectural trade-offs.',
  },
}

export function seriesTitle(series: string): string {
  return SERIES[series]?.title ?? series
}

export function getSeriesParts<T extends PostSummary>(posts: T[], series: string): T[] {
  return posts
    .filter(post => post.series === series)
    .sort(
      (a, b) =>
        (a.seriesOrder ?? 99) - (b.seriesOrder ?? 99) ||
        new Date(a.date).getTime() - new Date(b.date).getTime()
    )
}
