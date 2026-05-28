import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Google AI Business Advisor',
  description: 'AI Powered Quiz Funnel',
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