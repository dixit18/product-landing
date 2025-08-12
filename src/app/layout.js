import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'SHOP.CO - Find Clothes That Match Your Style',
  description: 'Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.',
  keywords: 'fashion, clothing, style, shirts, t-shirts, online shopping',
  openGraph: {
    title: 'SHOP.CO - Find Clothes That Match Your Style',
    description: 'Browse through our diverse range of meticulously crafted garments.',
    url: 'https://shop.co',
    siteName: 'SHOP.CO',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}