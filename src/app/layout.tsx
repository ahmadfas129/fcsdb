import './globals.css'
import type { Metadata } from 'next'
import Providers from '@/components/providers/Providers'

export const metadata: Metadata = {
  title: 'FCS API | Forex Crypto Stock Data',
  description: 'Seamless and fast REST API for Forex, Crypto & Stocks with real-time and historical market data.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
