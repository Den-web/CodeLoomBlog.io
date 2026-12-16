import { ImageResponse } from 'next/server'

export const runtime = 'edge'

export function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = (searchParams.get('title') || 'Code Loom').slice(0, 140)
  const subtitle = (searchParams.get('subtitle') || '').slice(0, 160)

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        background: '#020617',
        color: '#f8fafc',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: '#f472b6', fontWeight: 600 }}>
        Code Loom
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: title.length > 70 ? 52 : 64, fontWeight: 700, lineHeight: 1.15 }}>
          {title}
        </div>
        {subtitle ? (
          <div style={{ marginTop: 24, fontSize: 28, color: '#cbd5e1', lineHeight: 1.3 }}>
            {subtitle}
          </div>
        ) : null}
      </div>
      <div style={{ display: 'flex', fontSize: 26, color: '#94a3b8' }}>
        Denys Kirev · Full-Stack Developer · AI systems · Founder of OrchestrAI
      </div>
    </div>,
    { width: 1200, height: 630 }
  )
}
