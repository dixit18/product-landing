import React from 'react';

// Star Icon Component
const StarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const HeroSection = () => {
  const stats = [
    { number: '200+', label: 'International Brands' },
    { number: '2000+', label: 'High-Quality Products' },
    { number: '30,000+', label: 'Happy Customers' }
  ];

  return (
    <section className="bg-gray-50 py-12 md:py-20 relative overflow-hidden min-h-[600px] md:min-h-[700px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex flex-col justify-center h-full relative">
          {/* Main Content */}
          <div className="text-left md:text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-black mb-6 leading-tight">
              FIND CLOTHES<br />
              THAT MATCHES<br />
              YOUR STYLE
            </h1>
            <p className="text-gray-600 text-base md:text-lg mb-8 max-w-lg mx-auto leading-relaxed">
              Browse through our diverse range of meticulously crafted garments, designed 
              to bring out your individuality and cater to your sense of style.
            </p>
            <button className="bg-black text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-gray-800 transition-colors duration-200 mb-12">
              Shop Now
            </button>
          </div>
          
          {/* Stats - Mobile: Left aligned, Desktop: Center */}
          <div className="flex flex-wrap justify-start md:justify-center gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className={`text-left md:text-center ${index > 0 && index < 2 ? 'md:border-l md:border-gray-300 md:pl-8' : ''}`}>
                <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-black">{stat.number}</div>
                <div className="text-xs md:text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
          
          {/* Decorative Star Icons - Hidden on Mobile, positioned for centered layout */}
          <div className="hidden md:block">
            {/* Large star - top right of centered content */}
            <StarIcon className="absolute top-12 right-8 lg:right-12 w-12 h-12 lg:w-16 lg:h-16 text-black transform rotate-12" />
            {/* Small star - bottom left of centered content */}
            <StarIcon className="absolute bottom-20 left-8 lg:left-12 w-8 h-8 lg:w-10 lg:h-10 text-black transform -rotate-12" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;