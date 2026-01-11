import React, { useState, useEffect } from 'react';


const events = [
  { 
    id: 1, 
    date: "19th January", 
    title: "Linux workshop", 
    desc: "Learn Linux commands and linux ricing",
    image: "https://www.freeiconspng.com/uploads/earth-png-33.png" // Earth
  },
  { 
    id: 2, 
    date: "20th January", 
    title: "Generative AI workshop", 
    desc: "Deep dive into AI and Machine Learning with hands on project.",
    image: "https://www.pngplay.com/wp-content/uploads/13/Neptune-PNG-Pic-Background.png"
  },
  { 
    id: 3, 
    date: "21st January", 
    title: "Hackathon", 
    desc: "48-hour non-stop coding marathon begins.",
    image: "https://www.pngplay.com/wp-content/uploads/13/Saturn-PNG-Clipart-Background.png" 
  },
  { 
    id: 4, 
    date: "22nd January", 
    title: "CTF", 
    desc: "Capture the Flag security challenge.",
    image: "https://www.pngplay.com/wp-content/uploads/13/Uranus-Transparent-File.png" 
  },
  { 
    id: 5, 
    date: "23rd January", 
    title: "Speaker Session", 
    desc: "Live session with the speaker.",
    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?w=400&auto=format&fit=crop&q=60" 
  },
];

const Timeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % events.length);
    }, 3500); // 3.5s seconds per rotation
    return () => clearInterval(interval);
  }, []);

  // Helper to determine the visual position of a planet based on the active index
  const getPosition = (index) => {
    const total = events.length;
    
    // We calculate the "distance" from the active index, handling the array wrap-around
    // If active is 0, index 4 is "Left" (-1), index 1 is "Right" (+1)
    
    // Normalize index relative to active (Imagine array is circular)
    let diff = (index - activeIndex + total) % total;

    if (diff === 0) return 'center';
    if (diff === 1) return 'right'; // Next item
    if (diff === total - 1) return 'left'; // Previous item (last item in array when 0 is active)
    
    return 'hidden'; // Everything else hides behind
  };

  return (
    <div className="py-24 relative z-10 overflow-hidden min-h-[800px] flex flex-col items-center justify-center">
      <h2 className="font-['Instrument_Serif'] text-5xl md:text-6xl text-white text-center mb-24 relative z-20">
        Event Timeline
      </h2>

      {/* 3D Orbit Container */}
      <div className="relative w-full max-w-5xl h-[500px] flex justify-center items-center perspective-1000">
        
        {events.map((event, index) => {
          const position = getPosition(index);
          
          // CSS Logic for the 3 Positions
          // Using Tailwind arbitrary values for precise 3D transforms
          let styles = "";
          let opacity = "";
          let zIndex = "";
          let contentOpacity = ""; // For the text below

          if (position === 'center') {
            // Front & Center: Big, Bright, Text Visible
            styles = "translate-x-0 scale-100";
            opacity = "opacity-100 blur-0";
            zIndex = "z-20";
            contentOpacity = "opacity-100 translate-y-0 delay-300"; // Text fades in slightly later
          } else if (position === 'left') {
            // Left & Back: Small, Dim, No Text
            styles = "-translate-x-[120%] scale-50"; // Moved far left
            opacity = "opacity-40 blur-sm";
            zIndex = "z-10";
            contentOpacity = "opacity-0 translate-y-10";
          } else if (position === 'right') {
            // Right & Back: Small, Dim, No Text
            styles = "translate-x-[120%] scale-50"; // Moved far right
            opacity = "opacity-40 blur-sm";
            zIndex = "z-10";
            contentOpacity = "opacity-0 translate-y-10";
          } else {
            // Hidden: Parked behind the center to wait for its turn
            styles = "translate-x-0 scale-0"; 
            opacity = "opacity-0";
            zIndex = "z-0";
            contentOpacity = "opacity-0";
          }

          return (
            <div 
              key={event.id}
              className={`
                absolute transition-all duration-1000 ease-in-out
                flex flex-col items-center
                ${styles} ${zIndex}
              `}
            >
              {/* PLANET IMAGE CIRCLE */}
              <div className={`
                relative w-64 h-64 md:w-80 md:h-80 rounded-full 
                shadow-[0_0_50px_rgba(59,130,246,0.5)] 
                ${opacity} transition-all duration-1000
              `}>
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover rounded-full animate-[spin_60s_linear_infinite]" 
                />
                
                {/* Glow Ring Overlay */}
                <div className="absolute inset-0 rounded-full border-2 border-blue-400/30"></div>
              </div>

              {/* EVENT DETAILS (Only visible when in center) */}
              <div className={`
                mt-8 text-center max-w-md transition-all duration-500 ease-in-out
                ${contentOpacity}
              `}>
                <span className="inline-block py-1 px-4 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-sm font-bold mb-4 font-['Inter']">
                  {event.date}
                </span>
                <h3 className="font-['Instrument_Serif'] text-4xl text-white mb-3">
                  {event.title}
                </h3>
                <p className="font-['Inter'] text-blue-100/80 font-medium">
                  {event.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Optional: Navigation Dots */}
      <div className="flex gap-3 mt-12 relative z-20">
        {events.map((_, i) => (
          <button 
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-blue-500 w-8' : 'bg-white/20 hover:bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Timeline;