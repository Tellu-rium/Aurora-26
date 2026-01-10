import React from 'react';

// Placeholder Images
const partners = [
  "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1524419986249-348e8fa6ad4a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNhbXBsZXxlbnwwfHwwfHx8MA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1616020453784-a24fa9845b05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FtcGxlfGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1600716051809-e997e11a5d52?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2FtcGxlfGVufDB8fDB8fHww"
];

const PartnersCarousel = () => {
  return (
    <div className="py-24 relative z-10 overflow-hidden bg-gradient-to-b from-transparent via-blue-950/20 to-transparent">
      <h2 className="font-['Instrument_Serif'] text-5xl md:text-6xl text-white text-center mb-16">Partner Clubs</h2>
      
      {/* Slider Container */}
      <div className="flex overflow-hidden relative w-full">
        {/* The track needs 2 sets of the items to create the illusion of infinite scroll.
          The animation duration (40s) controls the speed.
         */}
        <div className="flex animate-[scroll_40s_linear_infinite] hover:pause">
          {/* First Set */}
          {partners.map((img, index) => (
            <div key={`p1-${index}`} className="w-[250px] h-[350px] md:w-[300px] md:h-[400px] shrink-0 mx-4 rounded-2xl overflow-hidden relative group">
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
              <img src={img} alt="Partner" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
          {/* Duplicate Set for seamless loop */}
          {partners.map((img, index) => (
             <div key={`p2-${index}`} className="w-[250px] h-[350px] md:w-[300px] md:h-[400px] shrink-0 mx-4 rounded-2xl overflow-hidden relative group">
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src={img} alt="Partner" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnersCarousel;