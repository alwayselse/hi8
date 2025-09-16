import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us - Get Your Free Technology Consultation',
  description: 'Ready to transform your business? Contact HI8.space for a free consultation. We specialize in web development, SEO optimization, and AI consulting.',
  keywords: ['contact hi8 space', 'free consultation', 'web development quote', 'SEO consultation', 'AI consulting'],
  openGraph: {
    title: 'Contact Us - HI8.space',
    description: 'Get your free technology consultation today.',
    url: 'https://hi8.space/contact',
  },
}

const ContactPage = () => {
  return <ContactForm />
}

export default ContactPage