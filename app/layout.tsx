import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Temporary stand-in for Gilroy — swap fontFamily.gilroy in tailwind.config.ts
// back to ['Gilroy', 'var(--font-inter)', 'sans-serif'] once Gilroy files are in /public/fonts/
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: 'Medicorex | Healthcare Advisory', template: '%s | Medicorex' },
  description: 'International healthcare advisory — MedTech, public health systems, medical business consulting, and institutional development projects.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://medicorex.com'),
  openGraph: {
    type: 'website',
    siteName: 'Medicorex',
    locale: 'en_US',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
