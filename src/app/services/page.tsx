import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Our Services - Web Development, SEO & AI Consulting',
  description: 'Comprehensive technology services including modern web development, SEO optimization, AI consulting, and tech solutions for businesses of all sizes.',
  keywords: ['web development services', 'SEO services', 'AI consulting', 'tech solutions', 'business technology'],
  openGraph: {
    title: 'Our Services - HI8.space',
    description: 'Comprehensive technology services for modern businesses.',
    url: 'https://hi8.space/services',
  },
}

const ServicesPage = () => {
  const services = [
    {
      id: 'web-development',
      title: 'Web Development',
      subtitle: 'Modern, Fast & Responsive Websites',
      description: 'We create stunning, high-performance websites that not only look great but also deliver exceptional user experiences and drive business results.',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: [
        'Responsive Design for All Devices',
        'Lightning-Fast Performance',
        'SEO-Optimized Architecture',
        'Modern Frameworks (Next.js, React)',
        'Progressive Web Apps (PWA)',
        'E-commerce Solutions',
        'Content Management Systems',
        'API Integration & Development'
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
      process: [
        'Discovery & Planning',
        'UI/UX Design',
        'Development & Testing',
        'Deployment & Launch',
        'Ongoing Support'
      ]
    },
    {
      id: 'seo-optimization',
      title: 'SEO Optimization',
      subtitle: 'Boost Your Online Visibility',
      description: 'Our comprehensive SEO strategies help you rank higher in search results, drive organic traffic, and convert visitors into customers.',
      image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: [
        'Comprehensive SEO Audits',
        'Keyword Research & Strategy',
        'On-Page Optimization',
        'Technical SEO',
        'Content Strategy & Creation',
        'Link Building',
        'Local SEO',
        'Performance Monitoring & Reporting'
      ],
      technologies: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs', 'Schema Markup'],
      process: [
        'SEO Audit & Analysis',
        'Strategy Development',
        'Implementation',
        'Monitoring & Optimization',
        'Regular Reporting'
      ]
    },
    {
      id: 'ai-consulting',
      title: 'AI Consulting',
      subtitle: 'Harness the Power of Artificial Intelligence',
      description: 'Transform your business with AI solutions that automate processes, provide insights, and give you a competitive edge in your industry.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: [
        'AI Strategy & Roadmap',
        'Process Automation',
        'Machine Learning Solutions',
        'Natural Language Processing',
        'Computer Vision Applications',
        'Predictive Analytics',
        'Chatbots & Virtual Assistants',
        'Custom AI Model Development'
      ],
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'LangChain', 'Hugging Face'],
      process: [
        'AI Readiness Assessment',
        'Solution Design',
        'Proof of Concept',
        'Development & Training',
        'Deployment & Integration'
      ]
    },
    {
      id: 'tech-solutions',
      title: 'Comprehensive Tech Solutions',
      subtitle: 'All-Around Technology Services',
      description: 'From cloud infrastructure to mobile apps, we provide end-to-end technology solutions that help your business scale and succeed.',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      features: [
        'Cloud Infrastructure Setup',
        'Mobile App Development',
        'Database Design & Management',
        'API Development',
        'DevOps & CI/CD',
        'Cybersecurity Solutions',
        'Legacy System Modernization',
        'Technical Consulting'
      ],
      technologies: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis'],
      process: [
        'Requirements Analysis',
        'Architecture Design',
        'Implementation',
        'Testing & Quality Assurance',
        'Deployment & Maintenance'
      ]
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container-width text-center">
          <h1 className="heading-1 text-gray-900 mb-6">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-large text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive technology solutions designed to help your business thrive in the digital age. 
            From modern web development to cutting-edge AI consulting, we&apos;ve got you covered.
          </p>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((service, index) => (
        <section 
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="container-width">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? 'lg:grid-flow-dense' : ''
            }`}>
              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <h2 className="heading-2 text-gray-900 mb-4">
                  {service.title}
                </h2>
                <h3 className="text-xl text-primary font-semibold mb-6">
                  {service.subtitle}
                </h3>
                <p className="text-large text-gray-600 mb-8">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">What We Offer:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-gray-600">
                        <svg className="w-4 h-4 text-primary mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Technologies We Use:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Process */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Our Process:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.process.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-center">
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm">
                          {stepIndex + 1}. {step}
                        </span>
                        {stepIndex < service.process.length - 1 && (
                          <svg className="w-4 h-4 text-gray-400 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <Link href="/contact" className="btn-primary">
                  Get Started with {service.title}
                </Link>
              </div>

              {/* Image */}
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="relative">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={800}
                    height={320}
                    className="rounded-2xl shadow-2xl w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="section-padding bg-primary">
        <div className="container-width text-center text-white">
          <h2 className="heading-2 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-large mb-8 max-w-3xl mx-auto opacity-90">
            Let&apos;s discuss your project and see how our services can help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-white text-primary font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 inline-block text-center"
            >
              Get Free Consultation
            </Link>
            <Link 
              href="/about" 
              className="border-2 border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-primary transition-colors duration-200 inline-block text-center"
            >
              Learn About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage