import React, { useState, useEffect, useRef } from "react";
import speaker1 from "/speaker2.jpg";
import linkedInIcon from "/lkdin.png";
import "./SpeakerPage.css";
import spaceImage from "/spaceImage.png";
import { getCurrentUser } from "../api/auth.js";
import { registerForEvent } from "../api/events.js";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Define the background image constant
const SPACE_BG = "starsbg.jpg";

export default function SpeakerPage(props) {
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [user, setUser] = useState(getCurrentUser());

  // --- Parallax Background Logic ---
  const bgRef = useRef(null);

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

  useEffect(() => {
    const handleAuthChange = () => setUser(getCurrentUser());
    window.addEventListener("authChange", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);
    return () => {
      window.removeEventListener("authChange", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  useEffect(() => {
    setRegistered(!!user?.speaker);
  }, [user]);

  const handleRegister = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!user?.regNo) {
      // Not logged in - redirect to login
      window.location.href = "/login";
      return;
    }
    if (registered) return;
    setLoading(true);
    try {
      const res = await registerForEvent(user.regNo, "speaker");
      if (res?.user) {
        localStorage.setItem("user", JSON.stringify(res.user));
        setUser(res.user);
      }
      setRegistered(res?.user?.speaker || true);
      alert("Registered for speaker event");
    } catch (err) {
      alert(err?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      {/* Main Wrapper */}
      <div className="relative w-full min-h-screen overflow-x-hidden flex flex-col items-center">
        {/* --- SPACE BACKGROUND LAYER --- */}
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

        {/* --- MAIN CONTENT (z-10 to sit above background) --- */}
        <div className="relative z-10 w-full flex flex-col items-center pt-20">
          <div className="flex flex-col w-full justify-center items-center lg:my-14 md:my-6">
            <h1 className="flex font-['Instrument_Serif'] text-6xl text-white mb-24 mt-10 text-center font-bold">
              Career beyond the syllabus
            </h1>
            <div className="flex lg:w-[50%] md:w-[60%] lg:h-[45vh] w-full xl:flex-row flex-col max-w-6xl relative justify-center items-center text-white gap-8 lg:gap-12 p-6 animate-fade-up">
              <div className="absolute inset-0 bg-transparent backdrop-blur-md rounded-xl pointer-events-none border border-white/10"></div>
              <div className="flex flex-col items-center gap-4 relative z-10">
                <img
                  src={speaker1}
                  className="rounded-full w-48 h-48 animate-float border-4 border-white/20"
                  alt=""
                />
                <h3 className="text-4xl font-semibold">Aparna Debnath</h3>
              </div>

              <div className="flex flex-col items-center flex-1 h-full gap-8 relative z-10">
                <ul className="flex-1 flex-col justify-center flex text-2xl gap-2 lg:gap-0">
                  <li>
                    Assistant Vice President at <strong>Barclays</strong>
                  </li>
                  <li>Lead Business Analyst</li>
                  <li>Featured at Times Square NY</li>
                </ul>
                <a
                  className="group flex w-full items-center justify-center gap-3 rounded-full
                                    bg-gradient-to-r from-blue-600 to-blue-800
                                    py-3 text-white transition-all hover:scale-[1.02] border border-white/20"
                  target="_blank"
                  href="https://www.linkedin.com/in/aparnadebnath/"
                >
                  <img src={linkedInIcon} className="w-5 h-5" />
                  <span className="opacity-80 group-hover:opacity-100">
                    Connect on LinkedIn
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex lg:flex-row flex-col items-center gap-20 w-full justify-evenly my-12 lg:my-20 lg:px-12 animate-fade-up">
            <div className="relative lg:w-[32%] md:w-[50%] w-full text-white backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>

              {/* <div className="relative w-full h-24 lg:h-48 overflow-hidden">
                <img
                  src={spaceImage}
                  alt=""
                  className="absolute inset-0 h-full object-cover object-center w-full"
                />
              </div> */}

              <div className="w-full flex flex-col p-8 relative z-10">
                <h2 className="text-3xl font-semibold mb-4 text-center">
                  Event Overview
                </h2>

                <p className="text-zinc-200 leading-relaxed text-center">
                  This speaker session is designed to help students understand
                  how careers in finance and technology actually evolve beyond
                  college. Through real experiences from global financial
                  institutions, the session focuses on building clarity,
                  confidence, and a practical mindset for making early career
                  decisions.
                </p>

                <div className="text-zinc-200 mt-4 gap-6 text-sm flex justify-evenly pt-4 border-t border-white/10">
                  <div className="flex flex-col items-center">
                    <span className="text-blue-300 mb-1">📍 Venue</span>
                    <span className="font-semibold">Library Auditorium</span>
                  </div>
                  <span className="flex flex-col items-center">
                    <span className="text-blue-300 mb-1">🗓 Date</span>
                    <span className="font-semibold">19th January</span>
                  </span>
                  <span className="flex flex-col items-center">
                    <span className="text-blue-300 mb-1">⏰ Timings</span>
                    <span className="font-semibold">6pm Onwards</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="relative lg:w-[32%] md:w-[50%] w-full backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-blue-900/20 pointer-events-none"></div>
              {/* <div className="relative w-full lg:h-48 h-24">
                <img
                  src={spaceImage}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
                />
              </div> */}
              <div className="flex flex-col items-center p-8 relative z-10 text-center">
                <h2 className="text-3xl items-center justify-center font-semibold mb-4 text-center">
                  Secure your spot
                </h2>
                <p className="text-zinc-200 leading-relaxed my-4 text-center">
                  Learn how engineers transition into global financial
                  institutions, explore business–technology hybrid roles like
                  Business Analyst and Product Manager, and understand why
                  communication, confidence, and adaptability accelerate
                  long-term career growth.
                </p>

                <button
                  onClick={handleRegister}
                  disabled={loading || registered}
                  className="w-full px-3 py-3 mt-2 transition-all duration-300 rounded-full bg-blue-600 hover:bg-blue-500 hover:scale-[1.02] text-white font-semibold disabled:opacity-50 disabled:hover:scale-100 shadow-lg shadow-blue-900/50"
                >
                  {registered
                    ? "Registered"
                    : loading
                    ? "Registering..."
                    : "Register Now"}
                </button>
              </div>
            </div>
          </div>
          <footer className="w-full h-[10vh]"></footer>
        </div>
      </div>
      <Footer />
    </>
  );
}
