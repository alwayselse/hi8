'use client'

import { useState } from 'react'

/**
 * WhatsApp Chat Button Component
 * 
 * A floating, fixed-position WhatsApp chat button that appears in the bottom-right corner
 * of the screen. Features smooth hover/tap expansion with call-to-action text.
 * 
 * Features:
 * - Responsive design for all screen sizes
 * - Smooth animations and transitions
 * - Official WhatsApp branding colors
 * - Accessible with proper ARIA labels
 * - Touch-friendly for mobile devices
 * - Professional 3D shadow effects
 */

interface WhatsAppButtonProps {
  /** Custom phone number - will be used in future WhatsApp Business API integration */
  phoneNumber?: string
  /** Custom message to pre-fill in WhatsApp chat */
  message?: string
  /** Custom call-to-action text */
  ctaText?: string
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber = '', // Placeholder for future WhatsApp Business number
  message = 'Hello! I\'m interested in your services.',
  ctaText = 'Chat on WhatsApp'
}) => {
  const [isExpanded, setIsExpanded] = useState(false)

  // Future implementation: This will be the WhatsApp Business API link
  // Format: https://wa.me/[phone_number]?text=[pre_filled_message]
  // Example: https://wa.me/1234567890?text=Hello%20I%27m%20interested%20in%20your%20services
  const whatsappUrl = phoneNumber 
    ? `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    : '#' // Placeholder link - will be replaced with actual WhatsApp Business number

  const handleClick = () => {
    if (phoneNumber) {
      // Future implementation: Open WhatsApp chat
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    } else {
      // Development placeholder - log to console
      console.log('WhatsApp Business number not configured yet')
    }
  }

  const handleMouseEnter = () => {
    setIsExpanded(true)
  }

  const handleMouseLeave = () => {
    setIsExpanded(false)
  }

  // Handle mobile tap to expand/collapse
  const handleTouchStart = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <>
      {/* Backdrop for mobile to close expanded state when tapping outside */}
      {isExpanded && (
        <div 
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setIsExpanded(false)}
          aria-hidden="true"
        />
      )}

      {/* Main WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          className={`
            group relative flex items-center justify-center
            bg-whatsapp hover:bg-whatsapp-dark
            text-white font-medium
            rounded-full shadow-lg hover:shadow-xl
            transition-all duration-300 ease-in-out
            transform hover:scale-105 active:scale-95
            focus:outline-none focus:ring-4 focus:ring-whatsapp/30
            ${isExpanded 
              ? 'w-auto px-4 py-3 pr-16' 
              : 'w-14 h-14 md:w-16 md:h-16'
            }
          `}
          aria-label={isExpanded ? ctaText : 'Open WhatsApp chat'}
          title="Chat with us on WhatsApp"
        >
          {/* WhatsApp Icon */}
          <div className={`
            flex items-center justify-center
            transition-all duration-300
            ${isExpanded ? 'mr-3' : ''}
          `}>
            <svg
              className="w-6 h-6 md:w-7 md:h-7 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.484 3.487"/>
            </svg>
          </div>

          {/* Call-to-Action Text */}
          <span className={`
            whitespace-nowrap text-sm md:text-base font-semibold
            transition-all duration-300
            ${isExpanded 
              ? 'opacity-100 translate-x-0' 
              : 'opacity-0 translate-x-2 absolute pointer-events-none'
            }
          `}>
            {ctaText}
          </span>

          {/* Pulse Animation Ring */}
          <div className={`
            absolute inset-0 rounded-full
            bg-whatsapp opacity-75
            animate-ping
            ${isExpanded ? 'hidden' : 'block'}
          `} />
        </button>

        {/* Tooltip for Desktop (when not expanded) */}
        <div className={`
          absolute bottom-full right-0 mb-2
          hidden md:block
          ${isExpanded ? 'opacity-0 pointer-events-none' : 'group-hover:opacity-100'}
          opacity-0 transition-opacity duration-200
          pointer-events-none
        `}>
          <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap">
            {ctaText}
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
          </div>
        </div>
      </div>
    </>
  )
}

export default WhatsAppButton