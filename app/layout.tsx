import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Nordic Team Solutions | Bemanning og Rekruttering',
  description: 'Vi finner de beste medarbeiderne for din bedrift. Bemanning og rekruttering i Norge, Sverige og Finland.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="no">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
