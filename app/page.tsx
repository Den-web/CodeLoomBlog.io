import { allPosts } from 'contentlayer/generated'
import { HomePage } from '@/components/home-page'
import { toPostSummary, topicFromQuery } from '@/lib/posts'

interface HomeProps {
  searchParams: { topic?: string | string[]; page?: string | string[] }
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

export default function Page({ searchParams }: HomeProps) {
  const posts = allPosts.map(toPostSummary)
  const topic = topicFromQuery(first(searchParams.topic), posts)
  const page = Number.parseInt(first(searchParams.page) ?? '1', 10) || 1

  return <HomePage posts={posts} topic={topic} page={page} />
}
