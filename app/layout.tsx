import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Learn Coding - From Beginner to Pro',
  description: 'Learn coding from industry experts with live classes, real projects, and mentorship.',
  keywords: 'coding, learn, programming, courses, web development, javascript, python, react',
  authors: [{ name: 'Learning Platform' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  )
}
