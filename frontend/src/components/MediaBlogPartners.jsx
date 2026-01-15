import React from 'react';

const MediaBlogPartners = () => {
  return (
    <div className="w-full relative z-10 px-4 pb-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* --- LEFT SIDE: MEDIA PARTNER --- */}
        <div className="flex flex-col items-center">
          <h2 className="font-['Instrument_Serif'] text-4xl text-white mb-8 text-center">
            Media Partner
          </h2>
          
          {/* Card Container */}
          <div className="w-full overflow-hidden max-w-xs rounded-2xl bg-black/40 border border-white/10 backdrop-blur-sm flex items-center justify-center hover:border-white/30 transition-colors duration-300">
            <img 
              src="/logos/photo.jpeg" 
              alt="Media Partner" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* --- RIGHT SIDE: BLOG PARTNER --- */}
        <div className="flex flex-col items-center">
          <h2 className="font-['Instrument_Serif'] text-4xl text-white mb-8 text-center">
            Editorial Partner
          </h2>
          
          {/* Card Container */}
          <div className=" w-full max-w-xs overflow-hidden rounded-2xl bg-black/40 border border-white/10 backdrop-blur-sm flex items-center justify-center hover:border-white/30 transition-colors duration-300">
            <img 
              src="/logos/blog.jpeg" 
              alt="Editorial Partner" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default MediaBlogPartners;