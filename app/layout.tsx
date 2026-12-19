import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'
import logo from '../assets/images/logo AP.png'
import NavBarServer from '@/components/layout/NavBarServer'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/layout/ScrollToTop'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Atelier Pascale',
    template: '%s | Atelier Pascale',
  },
  description: 'Art, home decor, gifts and jewelry, chosen with care by Atelier Pascale.',
  icons: { icon: { url: logo.src, type: 'image/png' } },
  openGraph: {
    title: 'Atelier Pascale',
    description: 'Art, objects and gifts chosen to give everyday spaces character that lasts.',
  },
}

export const viewport: Viewport = { themeColor: '#1d211c' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <ScrollToTop />
        <NavBarServer />
        {children}
        <Footer />
      </body>
      {/* Counts visitors in Google Analytics */}
      <GoogleAnalytics gaId="G-8W5JEMKKC5" />
    </html>
  )
}
