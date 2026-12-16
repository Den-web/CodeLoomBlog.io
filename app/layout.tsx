import Link from 'next/link'
import Image from 'next/image'
import './globals.css'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { ModeToggle } from '@/components/mode-toggle'
import { AnalyticsWrapper } from '@/components/analytics-wrapper'
import type { Metadata } from 'next'
import { AUTHOR, SITE_DESCRIPTION, SITE_NAME, SITE_URL, ogImageUrl } from '@/lib/site'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Code Loom — Denys Kirev, Full-Stack Developer & AI systems',
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': [{ url: '/rss.xml', title: SITE_NAME }] },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
    url: '/',
    title: 'Code Loom — Denys Kirev',
    description: SITE_DESCRIPTION,
    images: [{ url: ogImageUrl('Code Loom', SITE_DESCRIPTION), width: 1200, height: 630 }],
  },
  // Twitter/X falls back to the og:* tags for title, description and image.
  twitter: { card: 'summary_large_image' },
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`antialiased min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 ${inter.className}`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="max-w-7xl mx-auto py-6 lg:py-10 px-4">
            <header className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="flex items-center gap-2 italic">
                <Link href="https://github.com/Den-web" target="_blank" rel="noopener noreferrer">
                  <Image
                    alt="Denys Kirev on GitHub"
                    src="https://avatars.githubusercontent.com/Den-web"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                </Link>
                by Denys Kirev
              </span>

              <div className="ml-auto flex items-center gap-4 sm:gap-6">
                <nav aria-label="Main" className="flex gap-4 sm:gap-6 text-sm font-medium">
                  <Link href="/">Home</Link>
                  <Link href="/about">About</Link>
                  <Link href="/cv">CV</Link>
                  <Link
                    href="https://www.linkedin.com/in/denys-kirev/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </Link>
                </nav>
                <ModeToggle />
              </div>
            </header>
            <main>{children}</main>
          </div>
          <AnalyticsWrapper />
        </ThemeProvider>
      </body>
    </html>
  )
}
