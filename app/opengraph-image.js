import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#284b63',
          color: '#ffffff',
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: '#d9d9d9',
            letterSpacing: 2,
          }}
        >
          PORTFOLIO · BENGALURU
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700 }}>Raunak Rose</div>
          <div style={{ fontSize: 36, color: '#d9d9d9', marginTop: 14 }}>
            Software Developer · Distributed Systems &amp; Applied AI
          </div>
        </div>
      </div>
    ),
    size
  )
}
