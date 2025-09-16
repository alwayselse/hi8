import Link from 'next/link'
import Image from 'next/image'

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-white py-20 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl transform translate-x-32 -translate-y-32"></div>
      
      <div className="container-width relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="animate-fade-in">
            <h1 className="heading-1 text-gray-900 mb-6">
              Transform Your Business with 
              <span className="text-primary"> Cutting-Edge Technology</span>
            </h1>
            <p className="text-large text-gray-600 mb-8 max-w-lg">
              HI8.space is your trusted technology partner, delivering modern web solutions, 
              SEO optimization, AI consulting, and comprehensive tech services that drive real results.
            </p>
            
            {/* Primary CTA Button - Get Free Consultation Now */}
            <div className="mb-8">
              <a 
                href="#contact" 
                className="
                  inline-block
                  bg-primary hover:bg-primary-dark
                  text-white font-bold text-lg
                  px-8 py-4
                  rounded-full
                  shadow-xl hover:shadow-2xl
                  transform hover:scale-105 active:scale-95
                  transition-all duration-300 ease-in-out
                  focus:outline-none focus:ring-4 focus:ring-primary/30
                  animate-pulse hover:animate-none
                "
                aria-label="Get your free consultation with HI8.space"
              >
                🚀 Get Free Consultation Now
              </a>
            </div>

            {/* Secondary CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/contact" className="btn-secondary text-center">
                Contact Us
              </Link>
              <Link href="/services" className="btn-secondary text-center">
                Explore Services
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Free Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Proven Results</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-up">
            <div className="relative z-10">
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Modern technology and web development workspace"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
                priority
              />
              {/* Floating elements */}
              <div className="absolute -top-6 -left-6 bg-white p-4 rounded-xl shadow-lg animate-pulse-slow">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-semibold text-gray-700">Online</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">99%</div>
                  <div className="text-xs">Uptime</div>
                </div>
              </div>
            </div>
            
            {/* Background decoration for image */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl transform rotate-6 scale-105 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero