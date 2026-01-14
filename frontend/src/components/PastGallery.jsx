import React, { useEffect, useRef, useState } from 'react';
const photos = [
  '/past_image/img1.jpeg',
  '/past_image/img2.jpeg',
  '/past_image/img3.jpeg',
  '/past_image/img4.jpeg',
  '/past_image/img5.jpeg',
  '/past_image/img6.jpeg',
  '/past_image/img7.jpeg',
  '/past_image/img8.jpeg',
  '/past_image/img9.jpeg',
  '/past_image/img10.jpeg',
  '/past_image/img11.jpeg',
  '/past_image/img12.jpeg',
  '/past_image/img13.jpeg',
  '/past_image/img14.jpg',
  '/past_image/img15.jpeg',
  '/past_image/img16.jpg',
];
// Images (Unsplash)
// const photos =[
//   "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://images.unsplash.com/photo-1524419986249-348e8fa6ad4a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNhbXBsZXxlbnwwfHwwfHx8MA%3D%3D",
//   "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://images.unsplash.com/photo-1616020453784-a24fa9845b05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://images.unsplash.com/photo-1600716051809-e997e11a5d52?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://images.unsplash.com/photo-1524419986249-348e8fa6ad4a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNhbXBsZXxlbnwwfHwwfHx8MA%3D%3D",
//   "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://images.unsplash.com/photo-1616020453784-a24fa9845b05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://plus.unsplash.com/premium_photo-1680740103993-21639956f3f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FtcGxlfGVufDB8fDB8fHww",
//   "https://images.unsplash.com/photo-1600716051809-e997e11a5d52?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2FtcGxlfGVufDB8fDB8fHww"
// ];
const PastGallery = () => {
  const containerRef = useRef(null);
  
  // State to track animation and positioning
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(1);
  
  // These states replace CSS 'sticky'
  const [isFixed, setIsFixed] = useState(false); // Should it be locked to screen?
  const [isBottom, setIsBottom] = useState(false); // Has it finished scrolling?

  // Defines how tall the scroll track is (4x screen height)
  // The taller this is, the longer the animation lasts.
  const trackHeight = 'h-[400vh]'; 

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // 1. Calculate where the container is relative to the viewport
      const startOffset = rect.top; 
      const endOffset = rect.bottom - viewportHeight;

      // 2. LOGIC: Determine Position State (Fixed vs Relative)
      if (startOffset <= 0 && endOffset >= 0) {
        // We are INSIDE the scroll zone -> Lock it!
        setIsFixed(true);
        setIsBottom(false);
      } else if (endOffset < 0) {
        // We passed the bottom -> Unlock and leave it at bottom
        setIsFixed(false);
        setIsBottom(true);
      } else {
        // We haven't reached it yet -> Default top position
        setIsFixed(false);
        setIsBottom(false);
      }

      // 3. LOGIC: Calculate Animation Progress (0% to 100%)
      const totalScrollableDistance = rect.height - viewportHeight;
      let progress = Math.abs(Math.min(0, startOffset)) / totalScrollableDistance;
      
      // Clamp progress between 0 and 1
      if (startOffset > 0) progress = 0;
      if (endOffset < 0) progress = 1;

      // 4. Shrink Scale (From 1 down to 0.1)
      const minScale = 0.1;
      const newScale = 1 - (progress * (1 - minScale));
      setScale(newScale);
      
      // Fade out opacity slightly
      setOpacity(1 - (progress * 0.5));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // THE TRACK: This is the tall invisible container you scroll through
    <div ref={containerRef} className={`relative w-full ${trackHeight} z-20`}>
      
      {/* THE CAMERA: This Viewport stays pinned to your screen via JS */}
      <div 
        className={`
          w-full h-screen flex flex-col items-center justify-center overflow-hidden
          ${isFixed ? 'fixed top-0 left-0' : 'absolute'} 
          ${isBottom ? 'bottom-0 top-auto' : 'top-0'}
        `}
      >
        
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-black/60 z-0 pointer-events-none"></div>

        {/* Content Wrapper */}
        <div className="relative w-full max-w-7xl p-4 z-10 flex items-center justify-center">
          
          {/* Grid of Images */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {photos.map((img, index) => (
              <div 
                key={index} 
                style={{ 
                    transform: `scale(${scale})`,
                    opacity: opacity 
                }}
                className={`
                    ${index % 2 === 0 ? 'mt-8' : '-mt-8'} 
                    ${index % 3 === 0 ? 'ml-4' : ''} 
                    origin-center transition-transform duration-100 ease-linear will-change-transform
                `}
              >
                <img 
                  src={img} 
                  alt={`Past event ${index}`} 
                  className="w-full h-40 md:h-56 object-cover rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.3)] border border-white/10"
                />
              </div>
            ))}
          </div>

          {/* Central Text */}
          <h2 className="absolute pointer-events-none font-['Instrument_Serif'] text-6xl md:text-8xl text-center z-20 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
            <span className="text-blue-400 block md:inline">Glimpses</span> 
            <span className="text-white block md:inline"> of the past</span>
          </h2>
          
        </div>
      </div>
    </div>
  );
};

export default PastGallery;