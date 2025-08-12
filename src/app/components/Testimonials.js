'use client'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonialsData } from '../data/testimonials'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  console.log('Testimonials component rendered', testimonialsData)

  // Auto-loop the testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length)
    }, 5000) // Change testimonial every 5 seconds
    return () => clearInterval(interval) // Cleanup on unmount
  }, [])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length)
  }

  return (
    <section className="py-16 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
          OUR HAPPY CUSTOMERS
        </h2>
        
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm">
            <p className="text-gray-700 leading-relaxed mb-6">
              {testimonialsData[currentTestimonial].text}
            </p>
            <div className="text-center">
              <h4 className="font-semibold text-black text-lg">
                {testimonialsData[currentTestimonial].author}
              </h4>
              <p className="text-gray-600 text-sm mt-1">
                {testimonialsData[currentTestimonial].position}
              </p>
            </div>
          </div>
          
          {/* Navigation arrows with pointer cursor and blue text */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white shadow-md rounded-full p-3 hover:bg-gray-50 transition-colors cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-blue-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white shadow-md rounded-full p-3 hover:bg-gray-50 transition-colors cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-blue-600" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials