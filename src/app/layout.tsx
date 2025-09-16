import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'HI8.space - Professional Tech Agency',
    template: '%s | HI8.space'
  },
  description: 'HI8.space is a technology agency offering web development, SEO optimization, AI consulting, and comprehensive tech solutions for small to medium-sized businesses and startups.',
  keywords: ['web development', 'SEO optimization', 'AI consulting', 'tech agency', 'startup solutions'],
  authors: [{ name: 'HI8.space' }],
  creator: 'HI8.space',
  publisher: 'HI8.space',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://hi8.space'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'HI8.space - Professional Tech Agency',
    description: 'Technology agency offering web development, SEO optimization, AI consulting, and comprehensive tech solutions.',
    url: 'https://hi8.space',
    siteName: 'HI8.space',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'HI8.space - Professional Tech Agency',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HI8.space - Professional Tech Agency',
    description: 'Technology agency offering web development, SEO optimization, AI consulting, and comprehensive tech solutions.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        
        {/* WhatsApp Chat Button - appears on all pages */}
        <WhatsAppButton 
          phoneNumber="" // TODO: Add your WhatsApp Business number here
          message="Hello! I'm interested in HI8.space services."
          ctaText="Chat on WhatsApp"
        />
      </body>
    </html>
  )
}