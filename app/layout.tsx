import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Montréal Airbnb Analyzer',
  description: 'Visualisez les disponibilités Airbnb à Montréal avec des interfaces innovantes',
  keywords: 'Montréal, Airbnb, locations, disponibilités, visualisation, données',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  )
}