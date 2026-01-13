import React from 'react';
import { useEffect, useRef } from 'react';
import CountdownTimer from '../components/CountdownTimer';
import Timeline from "../components/Timeline";
import PartnersCarousel from '../components/PartnersCarousel';
import SponsorsCarousel from '../components/SponsorCarousel';
import EventSwitcher from '../components/EventSwitcher';
import PastGallery from '../components/PastGallery';
const SPACE_BG='starsbg.jpg'
// Placeholder avatar images
const AVATAR = "https://i.pravatar.cc/150?img=";
import Footer from '../components/Footer';
import MediaBlogPartners from '@/components/MediaBlogPartners';


const Home = () => {
const bgRef = useRef(null);
  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        // The scale starts at 1 and increases very slowly (0.0002 per pixel)
        // Adjust the 0.0002 number to make it zoom faster or slower
        const scale = 1 + scrollY * 0.0002; 
        
        // We use direct DOM manipulation for performance (avoids React re-renders)
        bgRef.current.style.transform = `scale(${scale})`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
   
    <div className="overflow-x-hidden relative font-['Inter']">
      <div 
        ref={bgRef}
        className="fixed inset-0 z-0 pointer-events-none will-change-transform"
        style={{
          backgroundImage: `url(${SPACE_BG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'transform 0.1s linear' 
        }}
      />
      
      <div className="fixed inset-0 pointer-events-none"></div>

    
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        
      
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-screen opacity-30 pointer-events-none">
             <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-blue-600 via-blue-900 to-transparent rounded-[100%] animate-[wave_15s_linear_infinite_alternate] origin-bottom transform-gpu blur-3xl"></div>
        </div>

       
        <h1 className="font-['Instrument_Serif'] text-8xl md:text-[10rem] text-white bg-clip-text bg-linear-to-b from-white to-blue-200 leading-none relative z-20 drop-shadow-[0_0_25px_rgba(59,130,246,0.5)]">
          Aurora'26
        </h1>
        
       
        <p className="font-medium text-xl md:text-3xl text-blue-100 mt-6 mb-12 relative z-20 tracking-wide">
          Learn. Build. Compete.
        </p>

        
        <button className="
          group relative z-20 px-12 py-4 rounded-full
          text-white font-bold text-xl md:text-2xl
          bg-linear-to-b from-blue-600 via-blue-800 to-blue-950
          shadow-[0_0_30px_rgba(37,99,235,0.6)]
          border-t border-blue-400/50
          hover:shadow-[0_0_50px_rgba(98,93,81,0.8)]
          hover:border-2
          hover:border-[rgba(119,116,108,0.8)]
         
          hover:bg-linear-to-b hover:from-gray-400 hover:via-black hover:to-gray-600
          transition-all duration-100 ease-in-out mb-16
        ">
          Join us
        </button>

        
        <div className="flex flex-col items-center relative z-20">
          <div className="flex -space-x-4 mb-4">
            {[1, 12, 3, 24, 5].map((num, i) => (
              <img key={i} src={`${AVATAR}${num}`} alt="Student" className="w-12 h-12 rounded-full border-2 border-blue-900 relative z-10 hover:z-20 hover:scale-110 transition" />
            ))}
          </div>
          <div className="flex text-blue-400 gap-1 mb-2">
            {'★★★★★'.split('').map((star, i) => (<span key={i}>{star}</span>))}
          </div>
          <p className="text-blue-200 font-medium">Loved by 200+ Students across MIT!</p>
        </div>
      </section>

      
      <CountdownTimer />

      
      <section className="py-20 px-4 relative z-10 max-w-4xl mx-auto text-center">
         <h2 className="font-['Instrument_Serif'] text-5xl md:text-6xl text-white mb-8">About Aurora</h2>
         <p className="text-blue-100 text-lg md:text-xl leading-relaxed font-medium opacity-90">
            Aurora is the annual technical fest that brings together the brightest minds to innovate, collaborate, and showcase their skills. It's a celebration of technology, creativity, and the spirit of engineering. Join us for a week of thrilling hackathons, insightful speaker sessions, and hands-on workshops designed to push the boundaries of what's possible.
         </p>
      </section>

      
      <EventSwitcher />

     
      <PartnersCarousel />
      <MediaBlogPartners />

     
      <Timeline />

     
      <PastGallery />

     
      <SponsorsCarousel />

     
    </div>
  );
};

export default Home;
