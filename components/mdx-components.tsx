'use client'

import Image from 'next/image'
import { useMDXComponent } from 'next-contentlayer/hooks'

// The post/page template already renders the title as the page's only <h1>,
// so a `# Heading` inside MDX is demoted to <h2> to keep one h1 per page.
const components = {
  Image,
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h2 {...props} />,
  // Wide tables scroll inside their own box instead of widening the page on mobile.
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
}

interface MdxProps {
  code: string
}

export function Mdx({ code }: MdxProps) {
  const Component = useMDXComponent(code)

  return <Component components={components} />
}
