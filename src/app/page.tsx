import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = {
  title: 'HI8.space - Professional Tech Agency | Web Development, SEO & AI Consulting',
  description: 'Transform your business with HI8.space - a leading technology agency offering web development, SEO optimization, AI consulting, and comprehensive tech solutions for startups and SMBs.',
  keywords: ['web development', 'SEO optimization', 'AI consulting', 'tech agency', 'startup solutions', 'business technology'],
  openGraph: {
    title: 'HI8.space - Professional Tech Agency',
    description: 'Transform your business with expert web development, SEO optimization, and AI consulting services.',
    url: 'https://hi8.space',
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <CTA />
    </>
  )
}