import React from "react";
import { useEffect, useRef } from "react";
import CountdownTimer from "../components/CountdownTimer";
import Timeline from "../components/Timeline";
import PartnersCarousel from "../components/PartnersCarousel";
import SponsorsCarousel from "../components/SponsorCarousel";
import EventSwitcher from "../components/EventSwitcher";
import PastGallery from "../components/PastGallery";
const SPACE_BG = "starsbg.jpg";
// Placeholder avatar images
const AVATAR = "https://i.pravatar.cc/150?img=";
import Footer from "../components/Footer";
import MediaBlogPartners from "@/components/MediaBlogPartners";
import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../api/auth";

const Home = () => {
  const bgRef = useRef(null);
  const navigate = useNavigate();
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

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleJoinClick = () => {
    if (isLoggedIn()) {
      navigate("/profile");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="overflow-x-hidden relative font-['Inter']">
      {/* Dark Overlay for readability */}

      <div
        ref={bgRef}
        className="fixed inset-0 z-0 pointer-events-none will-change-transform"
        style={{
          backgroundImage: `url(${SPACE_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "transform 0.1s linear",
        }}
      />
      {/* Dark Overlay for readability */}

      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="fixed inset-0 bg-black/40 pointer-events-none z-0"></div>

        {/* --- SPINNING BLOBS --- */}
        <div
          className="absolute md:-top-[650px] sm:-top-[800px] -top-[850px]
               w-[2000px] h-fit
               pointer-events-none
               z-0
               animate-[slide-down_1.1s_ease-out_forwards]"
        >
          <div
            className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                   bg-blue-400
                   rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                   opacity-80
                   shadow-[inset_60px_0_80px_rgba(0,0,0,0.25),inset_-60px_0_80px_rgba(0,0,0,0.25)]
                   animate-[spin-slow_40s_linear_infinite]"
          />
          <div
            className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                   bg-blue-600
                   rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                   opacity-80 rotate-30
                   shadow-[inset_50px_0_70px_rgba(0,0,0,0.22),inset_-50px_0_70px_rgba(0,0,0,0.22)]
                   animate-[spin-mid_28s_linear_infinite]"
          />
          <div
            className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                   bg-blue-800
                   rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                   opacity-80 rotate-[-20deg]
                   shadow-[inset_40px_0_60px_rgba(0,0,0,0.2),inset_-40px_0_60px_rgba(0,0,0,0.2)]
                   animate-[spin-fast_18s_linear_infinite]"
          />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-screen opacity-30 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-blue-600 via-blue-900 to-transparent rounded-[100%] animate-[wave_15s_linear_infinite_alternate] origin-bottom transform-gpu blur-3xl"></div>
        </div>

        <p className="text-blue-200 text-sm md:text-lg tracking-[0.25em] uppercase mb-4 relative z-20 opacity-80">
          ISTE Manipal presents
        </p>

        <h1 className="font-['Instrument_Serif'] text-8xl md:text-[10rem] text-white bg-clip-text bg-linear-to-b from-white to-blue-200 leading-none relative z-20 drop-shadow-[0_0_25px_rgba(59,130,246,0.5)]">
          Aurora'26
        </h1>

        <p className="font-medium text-xl md:text-3xl text-blue-100 mt-6 mb-12 relative z-20 tracking-wide">
          MIT’s biggest techweek.
        </p>

        <button
          onClick={handleJoinClick}
          className="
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
        "
        >
          Join us
        </button>
      </section>
      <CountdownTimer />

      <section className="py-20 px-4 relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="font-['Instrument_Serif'] text-5xl md:text-6xl text-white mb-8">
          About Aurora
        </h2>
        <p className="text-blue-100 text-lg md:text-xl leading-relaxed font-medium opacity-90">
          Aurora is the annual technical fest that brings together the brightest
          minds to innovate, collaborate, and showcase their skills. It's a
          celebration of technology, creativity, and the spirit of engineering.
          Join us for a week of thrilling hackathons, insightful speaker
          sessions, CTFs and hands-on workshops designed to push the boundaries
          of what's possible.
        </p>
      </section>

      <EventSwitcher />

      <SponsorsCarousel />
      <PartnersCarousel />
      <MediaBlogPartners />

      <Timeline />

      <PastGallery />
    </div>
  );
};

export default Home;
