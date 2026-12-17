export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://code-loom-blog-io.vercel.app'
).replace(/\/$/, '')

export const SITE_NAME = 'Code Loom'

export const SITE_DESCRIPTION =
  'Architecture, full-stack, and AI-augmented delivery — by Denys Kirev, Full-Stack Developer and founder of OrchestrAI.'

export const AUTHOR = {
  name: 'Denys Kirev',
  jobTitle: 'Full-Stack Developer',
  url: `${SITE_URL}/about`,
  sameAs: ['https://www.linkedin.com/in/denys-kirev/', 'https://github.com/Den-web'],
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export function ogImageUrl(title: string, subtitle?: string): string {
  const params = new URLSearchParams({ title })
  if (subtitle) {
    params.set('subtitle', subtitle)
  }
  return `/og?${params.toString()}`
}
