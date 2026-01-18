import React from 'react';

// Synced with SponsorPage data
const sponsorData = [
  { name: "Global Degrees", image: "/global.avif" },
  { name: "Aniche Studios", image: "/aniche.webp" },
  { name: "Burger Shack", image: "/burger-shack.jpg" },
  { name: "Cafe Story", image: "/cafe-story.jpeg" },
  { name: "Noch", image: "/noch.jpeg" },
  { name: "SAB Consultancy Services", image: "/SAB_LOGO.png" },
  { name: "Shashikala Sounds and Lights", image: "/SHASHI.jpg"}
];

const SponsorsCarousel = () => {
  return (
    <div className="py-24 relative z-10 overflow-hidden bg-transparent">
      <h2 className="font-['Instrument_Serif'] text-5xl md:text-6xl text-white text-center mb-16 tracking-tight">
        Our Sponsors
      </h2>

      {/* Increased height to accommodate larger raw images */}
      <div className="flex overflow-hidden relative w-full h-[200px] 
        before:absolute before:left-0 before:top-0 before:z-20 before:h-full before:w-32 before:bg-gradient-to-r before:from-[#050514] before:to-transparent 
        after:absolute after:right-0 after:top-0 after:z-20 after:h-full after:w-32 after:bg-gradient-to-l after:from-[#050514] after:to-transparent">
        
        <div className="flex items-center z-10 animate-[scroll_40s_linear_infinite] hover:pause whitespace-nowrap">
          
          {/* Repeating the array for seamless loop */}
          {[...sponsorData, ...sponsorData].map((sponsor, index) => (
            <div 
              key={`${sponsor.name}-${index}`} 
              className="shrink-0 mx-12 transition-all duration-500 hover:scale-125"
            >
              {/* Image is now the primary element, not wrapped in a card */}
              <img 
                src={sponsor.image} 
                alt={sponsor.name} 
                className="h-[140px] w-auto max-w-[280px] object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SponsorsCarousel;