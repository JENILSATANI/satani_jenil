import type { Metadata } from 'next'
import { Inter, Poppins, Space_Mono, Nunito } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/context/ThemeContext'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
})

const nunito = Nunito({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-nunito',
})

export const metadata: Metadata = {
  title: 'Jenil Satani | Senior Full Stack Developer',
  description: 'Portfolio of Jenil Satani, a Senior Full Stack Developer specializing in scalable backend systems, Node.js, React, and modern web platforms.',
}

import ScrollProgress from '@/components/ScrollProgress'
import ParticleBackground from '@/components/ParticleBackground'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} ${spaceMono.variable} ${nunito.variable} font-sans relative`}>
        <ThemeProvider>
          <ParticleBackground />
          <ScrollProgress />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
