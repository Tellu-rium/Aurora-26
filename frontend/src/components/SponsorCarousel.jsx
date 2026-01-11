import React from 'react';

const sponsors = [
  "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1524419986249-348e8fa6ad4a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNhbXBsZXxlbnwwfHwwfHx8MA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1616020453784-a24fa9845b05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FtcGxlfGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1600716051809-e997e11a5d52?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2FtcGxlfGVufDB8fDB8fHww"
];

const SponsorsCarousel = () => {
  return (
    <div className="py-24 relative z-10 overflow-hidden">
      <h2 className="font-['Instrument_Serif'] text-5xl text-white text-center mb-16">Sponsors</h2>
      

      <div className="flex overflow-hidden relative w-full 
        before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-24 before:bg-gradient-to-r before:from-[#050514] before:to-transparent 
        after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-24 after:bg-gradient-to-l after:from-[#050514] after:to-transparent">
        
        <div className="flex items-center z-20 animate-[scroll_30s_linear_infinite] hover:pause">
          {/* Set 1 */}
          {sponsors.map((img, index) => (
            <div key={`s1-${index}`} className="w-[180px] h-[100px] shrink-0 mx-6 bg-white  rounded-lg flex items-center justify-center hover:scale-110 transition">
              <img src={img} alt="Sponsor" className="w-full h-full object-cover rounded  transition" />
            </div>
          ))}
          {/* Set 2 */}
          {sponsors.map((img, index) => (
            <div key={`s2-${index}`} className="w-[180px] h-[100px] shrink-0 mx-6 bg-white  rounded-lg flex items-center justify-center hover:scale-110 transition">
              <img src={img} alt="Sponsor" className="w-full h-full object-cover rounded   transition" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SponsorsCarousel;