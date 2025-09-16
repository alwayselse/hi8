import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About Us - Meet the HI8.space Team',
  description: 'Learn about HI8.space - our mission, vision, and the experienced team behind our comprehensive technology solutions.',
  keywords: ['about hi8 space', 'tech agency team', 'company mission', 'technology experts'],
  openGraph: {
    title: 'About Us - HI8.space',
    description: 'Learn about our mission and the experienced team behind HI8.space.',
    url: 'https://hi8.space/about',
  },
}

const AboutPage = () => {
  const teamMembers = [
    {
      name: 'Alex Thompson',
      position: 'Founder & CEO',
      bio: 'With over 8 years of experience in tech leadership, Alex founded HI8.space to help businesses leverage cutting-edge technology for growth.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      skills: ['Strategic Planning', 'Business Development', 'Team Leadership'],
    },
    {
      name: 'Sarah Chen',
      position: 'CTO & Lead Developer',
      bio: 'Sarah brings 6+ years of full-stack development experience, specializing in modern web technologies and scalable architectures.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      skills: ['Full-Stack Development', 'System Architecture', 'DevOps'],
    },
    {
      name: 'Marcus Rivera',
      position: 'Head of AI & Data Science',
      bio: 'Marcus is an AI expert with a PhD in Machine Learning, helping businesses implement intelligent automation and data-driven solutions.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      skills: ['Machine Learning', 'Data Science', 'AI Strategy'],
    },
    {
      name: 'Emily Davis',
      position: 'Digital Marketing & SEO Lead',
      bio: 'Emily is a certified SEO specialist with 5+ years of experience helping businesses improve their online visibility and growth.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      skills: ['SEO Strategy', 'Content Marketing', 'Analytics'],
    },
  ]

  const values = [
    {
      title: 'Innovation',
      description: 'We stay at the forefront of technology, constantly learning and adapting to provide cutting-edge solutions.',
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Quality',
      description: 'We never compromise on quality. Every project is built to the highest standards with attention to detail.',
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Partnership',
      description: 'We build long-term relationships with our clients, becoming trusted technology partners in their growth journey.',
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: 'Results',
      description: 'We focus on delivering measurable results that drive business growth and create lasting value.',
      icon: (
        <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="heading-1 text-gray-900 mb-6">
                About <span className="text-primary">HI8.space</span>
              </h1>
              <p className="text-large text-gray-600 mb-8">
                We are a forward-thinking technology agency dedicated to helping businesses thrive in the digital age. 
                Our team of experts combines technical excellence with business acumen to deliver solutions that drive real results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services" className="btn-primary text-center">
                  Our Services
                </Link>
                <Link href="/contact" className="btn-secondary text-center">
                  Get In Touch
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="HI8.space team collaboration"
                width={800}
                height={384}
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="heading-2 text-gray-900 mb-6">Our Mission</h2>
              <p className="text-large text-gray-600 mb-6">
                To empower businesses of all sizes with cutting-edge technology solutions that drive growth, 
                improve efficiency, and create competitive advantages in an increasingly digital world.
              </p>
              <p className="text-gray-600">
                We believe that technology should be accessible, practical, and transformative. Our mission is to 
                bridge the gap between complex technical possibilities and real business needs, making advanced 
                technology solutions available to startups and established businesses alike.
              </p>
            </div>
            <div>
              <h2 className="heading-2 text-gray-900 mb-6">Our Vision</h2>
              <p className="text-large text-gray-600 mb-6">
                To be the leading technology partner for businesses seeking innovative, reliable, and scalable 
                solutions that propel them into the future.
              </p>
              <p className="text-gray-600">
                We envision a world where every business, regardless of size or industry, has access to the same 
                level of technological sophistication as the world&apos;s leading companies. Through our expertise and 
                dedication, we&apos;re working to make that vision a reality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="heading-2 text-gray-900 mb-4">Our Values</h2>
            <p className="text-large text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and shape how we work with our clients and each other.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="heading-2 text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-large text-gray-600 max-w-3xl mx-auto">
              Our diverse team of experts brings together years of experience in technology, business, and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <div className="text-center sm:text-left">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium mb-4">
                      {member.position}
                    </p>
                    <p className="text-gray-600 mb-4">
                      {member.bio}
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                      {member.skills.map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-primary">
        <div className="container-width">
          <div className="text-center text-white mb-12">
            <h2 className="heading-2 mb-4">Our Impact</h2>
            <p className="text-large opacity-90">
              Numbers that reflect our commitment to excellence and client success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-lg opacity-90">Projects Completed</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">25+</div>
              <div className="text-lg opacity-90">Happy Clients</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">99%</div>
              <div className="text-lg opacity-90">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">5+</div>
              <div className="text-lg opacity-90">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-width text-center">
          <h2 className="heading-2 text-gray-900 mb-6">
            Ready to Work with Us?
          </h2>
          <p className="text-large text-gray-600 mb-8 max-w-3xl mx-auto">
            Let&apos;s discuss how we can help your business grow with the right technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Start Your Project
            </Link>
            <Link href="/services" className="btn-secondary">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage