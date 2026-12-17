import { MetadataRoute } from 'next'
import { allPages, allPosts } from 'contentlayer/generated'
import { absoluteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = allPosts.map(post => ({
    url: absoluteUrl(post.slug),
    lastModified: new Date(post.date),
  }))
  const pages = allPages.map(page => ({
    url: absoluteUrl(`/${page.slugAsParams}`),
  }))
  return [{ url: absoluteUrl('/') }, { url: absoluteUrl('/cv') }, ...pages, ...posts]
}
