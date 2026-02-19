import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'ALKOWTHER SHOPPING MALL | Premium Shopping Destination in Mogadishu',
  description: 'Alkowther Center Shop - Your premier high fashion shopping destination on Makka Al-Mukarama Road, Mogadishu, Somalia. Open daily 7 AM - 9:30 PM.',
  keywords: ['shopping mall', 'Mogadishu', 'Somalia', 'fashion', 'Alkowther', 'retail'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${_playfair.variable} ${_inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
