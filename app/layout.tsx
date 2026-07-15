import type { Metadata } from 'next'
import { Tajawal, Almarai, Playfair_Display, Inter } from 'next/font/google'
import '@/app/globals.css'

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
})

const almarai = Almarai({
  subsets: ['arabic'],
  weight: ['300', '400', '700', '800'],
  variable: '--font-almarai',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'عيادات إيفوريا | Ephoria Clinics',
  description: 'عيادات متخصصة في الجلدية والتجميل والليزر بأحدث التقنيات الطبية',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={`${tajawal.variable} ${almarai.variable} ${playfair.variable} ${inter.variable}`}
    >
      <body className={`${tajawal.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
