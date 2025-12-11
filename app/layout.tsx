import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ProposalAI - Voice to Professional Proposals',
  description: 'Transform your voice into polished PDF proposals in seconds. Speak naturally, get professional results.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="grain" />
        {children}
      </body>
    </html>
  )
}
