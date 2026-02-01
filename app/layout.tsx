import React from "react"
import type { Metadata, Viewport } from 'next'
import { Orbitron, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const orbitron = Orbitron({ 
  subsets: ["latin"],
  variable: '--font-orbitron',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ZAIN ALI KHAN | Elite Software Engineer',
  description: 'Full-Stack Developer | DevOps Engineer | 3+ Years Experience | Building Next-Gen Digital Experiences',
  keywords: ['Software Engineer', 'Full Stack Developer', 'DevOps', 'React', 'Next.js', 'Node.js', 'TypeScript'],
  authors: [{ name: 'Zain Ali Khan' }],
  creator: 'Zain Ali Khan',
  openGraph: {
    title: 'ZAIN ALI KHAN | Elite Software Engineer',
    description: 'Full-Stack Developer | DevOps Engineer | Building Next-Gen Digital Experiences',
    type: 'website',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#ff0a3c',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${orbitron.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#050505] text-white overflow-x-hidden`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
