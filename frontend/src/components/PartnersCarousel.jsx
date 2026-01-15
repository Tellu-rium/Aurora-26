import React from 'react';

// Refers to public/logos/aurora_logo.png
export const partners = [
  "/logos/astro.jpeg",
  "/logos/mist.jpeg",
  "/logos/rugved.jpeg",
  "/logos/adg.jpeg",        
  "/logos/finova.jpeg", 
  "/logos/aws.jpeg", 
  "/logos/acm.jpeg",      
  "/logos/manas.jpeg", 
  "/logos/varise.jpeg",
  "/logos/iste logo.png"
];

const PartnersCarousel = () => {
  return (
    <div className="py-24 relative z-10 overflow-hidden bg-gradient-to-b from-transparent via-blue-950/20 to-transparent">
      <h2 className="font-['Instrument_Serif'] text-5xl md:text-6xl text-white text-center mb-16">Partner Clubs</h2>
      
      <div className="flex overflow-hidden relative w-full">
        <div className="flex animate-scroll hover:pause">
          
          {/* First Set */}
          {partners.map((img, index) => (
            <div 
              key={`p1-${index}`} 
              // Card Container: Small size (w-40/h-40) to fit logos tightly without pixelation
              className="w-40 h-40 md:w-48 md:h-48 shrink-0 mx-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-0"
            >
              <img 
                src={img} 
                alt="Partner Logo" 
                // Image Styling: object-contain ensures the whole logo fits inside without cutting
                className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300" 
              />
            </div>
          ))}

          {/* Duplicate Set for Infinite Loop */}
          {partners.map((img, index) => (
             <div 
             key={`p2-${index}`} 
             className="w-40 h-40 md:w-48 md:h-48 shrink-0 mx-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-0"
           >
             <img 
               src={img} 
               alt="Partner Logo" 
               className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300" 
             />
           </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnersCarousel;