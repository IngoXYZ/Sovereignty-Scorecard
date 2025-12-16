
import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "sonner"

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'The Sovereignty Scorecard - Jung-Based Assessment for Your Liberation Journey',
  description: 'Assess your current sovereignty in the AI age. Based on Carl Jung\'s individuation process, this scorecard helps identify your shadow areas and establish a baseline for your transformation. Categories: Economic (income independence), Existential (purpose alignment), and Geographic (location freedom).',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg'
  },
  openGraph: {
    title: 'The Sovereignty Scorecard - Jung-Based Assessment',
    description: 'Assess your sovereignty across Economic, Existential, and Geographic dimensions. Based on Carl Jung\'s individuation process.',
    images: ['/og-image.png']
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
