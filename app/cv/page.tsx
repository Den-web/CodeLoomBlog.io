import { CvDocument } from '@/components/cv-document'
import { CvToolbar } from '@/components/cv-toolbar'
import { CV_PDF_PATH, cvPdfExists, getCvMarkdown } from '@/lib/cv'
import type { Metadata } from 'next'
import { ogImageUrl } from '@/lib/site'

export const metadata: Metadata = {
  title: 'CV — Denys Kirev',
  description:
    'Full-Stack Developer · AI systems · Founder of OrchestrAI. 8+ years with React, Next.js, TypeScript, Node.js. View online or download the PDF.',
  alternates: { canonical: '/cv' },
  openGraph: {
    url: '/cv',
    title: 'Denys Kirev — Full-Stack Developer CV',
    description: 'AI-focused full-stack · OrchestrAI · React, Next.js, TypeScript, LLM workflows.',
    images: [
      {
        url: ogImageUrl(
          'Denys Kirev — Full-Stack Developer CV',
          'React · Next.js · TypeScript · LLM workflows'
        ),
        width: 1200,
        height: 630,
      },
    ],
  },
}

export default function CvPage() {
  const markdown = getCvMarkdown()
  const pdfAvailable = cvPdfExists()

  return (
    <div className="py-4">
      <CvToolbar pdfUrl={CV_PDF_PATH} pdfAvailable={pdfAvailable} />
      <CvDocument markdown={markdown} />
    </div>
  )
}
