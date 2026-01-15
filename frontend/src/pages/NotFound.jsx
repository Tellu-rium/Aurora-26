import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Home, Rocket } from "lucide-react";

// Define the background image
const SPACE_BG = "starsbg.jpg";

export default function NotFound() {
  const navigate = useNavigate();
  const bgRef = useRef(null);

  // --- Parallax Background Logic ---
  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        // Parallax scaling effect
        const scale = 1 + scrollY * 0.0002;
        bgRef.current.style.transform = `scale(${scale})`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // --------------------------------

  return (
    <>

      <div className="relative w-full min-h-screen overflow-x-hidden text-white font-['Inter'] flex flex-col items-center">
        {/* --- BACKGROUND LAYERS --- */}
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

        {/* --- MAIN CONTENT --- */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-4 text-center">
          
          {/* Glitchy 404 Text */}
          <h1 className="text-[9rem] md:text-[12rem] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-200 to-blue-900 drop-shadow-[0_0_30px_rgba(59,130,246,0.5)] animate-pulse">
            404
          </h1>

          <div className="space-y-6 max-w-2xl mx-auto backdrop-blur-sm bg-black/10 p-8 rounded-3xl border border-white/10 animate-fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Lost in Space?
            </h2>
            
            <p className="text-lg md:text-xl text-blue-100/80 leading-relaxed">
              The page you are looking for doesn't exist.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={() => navigate("/")}
                className="group relative flex items-center justify-center gap-2 px-8 py-3.5 rounded-full 
                           bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg
                           shadow-[0_0_20px_rgba(37,99,235,0.4)]
                           hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]
                           hover:-translate-y-1 transition-all duration-300"
              >
                <Home size={20} />
                Home
              </button>

              {/* <button
                onClick={() => navigate(-1)}
                className="group relative flex items-center justify-center gap-2 px-8 py-3.5 rounded-full 
                           bg-white/10 hover:bg-white/20 border border-white/20
                           text-white font-semibold text-lg
                           hover:-translate-y-1 transition-all duration-300"
              >
                <Rocket size={20} className="group-hover:-rotate-45 transition-transform" />
                Go Back
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}