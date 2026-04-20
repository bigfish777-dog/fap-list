import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FAP List — What are you working on?',
  description: 'A public list of what you\'re fucking actually pursuing.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
