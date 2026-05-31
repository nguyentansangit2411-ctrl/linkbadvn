import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/react'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-headline',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title:       'Kinetic Shuttle — Trang bị cầu lông đỉnh cao',
  description: 'Tổng hợp vợt, giày, áo, quần và phụ kiện cầu lông chất lượng từ Shopee và TikTok Shop. Yonex, Victor, Lining, Kawasaki — tất cả tại một nơi.',
  keywords:    'cầu lông, vợt cầu lông, giày cầu lông, yonex, victor, lining, kinetic shuttle',
  openGraph: {
    title:       'Kinetic Shuttle — Trang bị cầu lông đỉnh cao',
    description: 'Vợt, giày, áo, phụ kiện cầu lông chính hãng từ Shopee & TikTok Shop.',
    locale:      'vi_VN',
    type:        'website',
    siteName:    'Kinetic Shuttle',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={`${plusJakartaSans.variable} ${inter.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
