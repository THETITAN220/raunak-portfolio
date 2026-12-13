import './globals.css'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import Ghost from '@/components/Ghost'
import Nav from '@/components/Nav'
import Palette from '@/components/Palette'
import Terminal from '@/components/Terminal'

const sans = Space_Grotesk({ subsets: ['latin'], variable: '--f-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono', display: 'swap' })

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),
  title: 'Raunak Rose · Software Developer',
  description:
    'Portfolio of Raunak Rose: distributed backends, graph & telemetry systems, and applied AI search.',
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <Ghost />
          <Nav />
          <Palette />
          <Terminal />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
