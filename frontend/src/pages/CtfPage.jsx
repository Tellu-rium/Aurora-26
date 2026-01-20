import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
// Removed useCtf import since we are no longer checking isRegistered/isPaid for the button logic
import { registerForEvent } from "../api/events";
import astronautImg from "../assets/astronaut.png";
import CtfRegisterPage from "./CtfRegisterPage";
import CtfPaymentPage from "./CtfPaymentPage";
import CtfConfirmation from "../components/CtfConfirmation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const SPACE_BG = "starsbg.jpg";

const CtfHomeContent = () => {
  const [view, setView] = useState("intro"); // 'intro', 'details'
  const navigate = useNavigate();
  // We only need auth state now
  const { isAuthenticated, loading: authLoading, user } = useAuth();
  const [isRegistering, setIsRegistering] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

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

  useEffect(() => {
    const calculateTimeLeft = () => {
      const eventDate = new Date("2026-01-21T18:00:00").getTime();
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleInvestigate = () => {
    setView("details");
  };

  const handleProceed = async () => {
    if (authLoading || isRegistering) return;

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    // Already registered
    if (user?.ctf === true) {
      alert("CTF link will be shared soon.");
      return;
    }

    // Not paid yet -> send to profile
    if (user?.ctf_paid !== true) {
      alert("Payment will be done from the Profile page.");
      navigate("/profile");
      return;
    }

    // Paid -> allow registration (backend sets users.ctf = true via ctf_only)
    try {
      setIsRegistering(true);
      await registerForEvent(user.regNo, "ctf_only");
      window.dispatchEvent(new Event("authChange"));
      alert("Registered for CTF. Link will be shared soon.");
    } catch (e) {
      const msg = e?.message || "Unable to register for CTF right now.";
      alert(msg);
    } finally {
      setIsRegistering(false);
    }
  };

  const buttonLabel = !isAuthenticated
    ? "Register"
    : user?.ctf === true
      ? "CTF link will be shared soon"
      : user?.ctf_paid === true
        ? (isRegistering ? "Registering..." : "Register")
        : "Pay to Access";

  // Intro View (Radar)
  if (view === "intro") {
    return (
      <React.Fragment>
        <Navbar />
        <div className="relative pt-20 w-full min-h-screen overflow-x-hidden text-center flex flex-col justify-center items-center text-cyan-400 font-mono tracking-wider">
          {/* --- SPACE BACKGROUND LAYER START --- */}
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
          {/* --- SPACE BACKGROUND LAYER END --- */}

          {/* Dark Overlay for readability */}
          <div className="fixed inset-0 bg-black/40 pointer-events-none z-0"></div>
          {/* Central Blue Gradient for Radar */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(6,182,212,0.15)_0%,transparent_70%)] pointer-events-none"></div>

          {/* Incoming Transmission Text */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-[0.2em] text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
              INCOMING TRANSMISSION
            </h2>
          </div>

          {/* Radar Animation */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 mb-12 flex justify-center items-center">
            {/* Concentric Circles */}
            <div className="absolute inset-0 rounded-full border border-cyan-500/30"></div>
            <div className="absolute inset-4 rounded-full border border-cyan-500/20"></div>
            <div className="absolute inset-12 rounded-full border border-cyan-500/10"></div>
            <div className="absolute inset-24 rounded-full border border-cyan-500/5"></div>
            <div className="absolute inset-0 rounded-full border border-cyan-500/30"></div>

            {/* Crosshairs */}
            <div className="absolute w-full h-[1px] bg-cyan-500/20"></div>
            <div className="absolute h-full w-[1px] bg-cyan-500/20"></div>

            {/* Rotating Sweep */}
            <div
              className="absolute w-full h-full rounded-full animate-radar-spin"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(6,182,212,0.4) 360deg)",
              }}
            ></div>

            {/* Blinking Signal Dot */}
            <div className="absolute top-[25%] right-[25%] w-3 h-3 bg-cyan-100 rounded-full shadow-[0_0_15px_3px_rgba(34,211,238,1)] animate-blink">
              <span className="absolute -top-6 -left-8 text-[10px] text-cyan-300 whitespace-nowrap">
                CTF SIGNAL
              </span>
            </div>
          </div>

          {/* Status Text */}
          <div className="mb-8">
            <p className="text-xl text-red-600 font-semibold tracking-widest drop-shadow-[0_0_10px_rgba(220,38,38,0.5)] animate-blink">
              AuroraCTF Signal Detected!
            </p>
          </div>

          {/* Investigate Button */}
          <button
            onClick={handleInvestigate}
            className="group relative px-10 py-3 rounded-full bg-gradient-to-b from-blue-900 to-black border border-cyan-500 hover:border-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.7)]"
          >
            <span className="relative text-cyan-50 font-bold tracking-widest group-hover:text-cyan-200 uppercase">
              Investigate Signal
            </span>
          </button>
        </div>
        <Footer></Footer>
      </React.Fragment>
    );
  }

  // Details/Mission Briefing View
  if (view === "details") {
    return (
      <>
        <Navbar />
        <div className="relative w-full min-h-screen overflow-x-hidden text-white item-center font-sans selection:bg-cyan-500/30">
          {/* --- SPINNING BLOBS --- */}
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
          {/* Main Content Container */}
          <div className="relative z-10 w-full h-full flex flex-col pt-32 items-center px-4 md:px-12">
            {/* Top Section: Title & Description */}
            <div className="text-center mb-12 max-w-4xl mx-auto animate-slide-up">
              <h1 className="text-6xl md:text-8xl font-serif text-white tracking-wider mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                AuroraCTF
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
                This isn't just a CTF; it's a test of dominance.
              </p>
            </div>

            {/* Middle Section: Info Card & Astronaut */}
            <div className="relative w-full max-w-5xl flex flex-col md:flex-row items-center justify-center gap-12">
              {/* Astronaut Image */}
              <div className="absolute left-1/2 -translate-x-1/2 md:-left-[300px] md:translate-x-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[800px] md:h-[800px] z-0 pointer-events-none">
                <div
                  className="w-full h-full animate-smooth-appear"
                  style={{
                    animationDelay: "0.1s",
                    opacity: 0,
                    animationFillMode: "forwards",
                  }}
                >
                  <img
                    src={astronautImg}
                    alt="Astronaut"
                    className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.5)] transform rotate-12"
                  />
                </div>
              </div>

              {/* Info Card */}
              <div
                className="relative z-10 bg-[#050A18]/90 border border-blue-900/30 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-sm animate-slide-up"
                style={{
                  animationDelay: "0.3s",
                  opacity: 0,
                  animationFillMode: "forwards",
                }}
              >
                {/* Event Timer */}
                <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-700/50 pb-8 md:pb-0 md:pr-12">
                  <h3 className="text-gray-400 text-sm font-bold tracking-widest mb-4 uppercase">
                    Event Starts In:
                  </h3>
                  <div className="flex gap-4 text-center">
                    <div className="flex flex-col">
                      <span className="text-3xl md:text-4xl font-mono text-white">
                        {String(timeLeft.days).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-gray-500 uppercase mt-1">
                        Days
                      </span>
                    </div>
                    <span className="text-3xl md:text-4xl font-mono text-gray-600">
                      :
                    </span>
                    <div className="flex flex-col">
                      <span className="text-3xl md:text-4xl font-mono text-white">
                        {String(timeLeft.hours).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-gray-500 uppercase mt-1">
                        Hours
                      </span>
                    </div>
                    <span className="text-3xl md:text-4xl font-mono text-gray-600">
                      :
                    </span>
                    <div className="flex flex-col">
                      <span className="text-3xl md:text-4xl font-mono text-white">
                        {String(timeLeft.minutes).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-gray-500 uppercase mt-1">
                        Minutes
                      </span>
                    </div>
                    <span className="text-3xl md:text-4xl font-mono text-gray-600">
                      :
                    </span>
                    <div className="flex flex-col">
                      <span className="text-3xl md:text-4xl font-mono text-white">
                        {String(timeLeft.seconds).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-gray-500 uppercase mt-1">
                        Seconds
                      </span>
                    </div>
                  </div>
                  {/* Date Range */}
                  <div className="mt-6 px-4 py-1 bg-blue-900/20 rounded text-blue-200 text-sm font-medium">
                    Event Duration: 21st Jan 6:00 PM - 22nd Jan 11:59 PM 
                  </div>
                  {/* Registration Deadline Badge */}
                  <div className="mt-3 flex flex-col items-center">
                    <div className="inline-block px-4 py-2 rounded-full bg-blue-900/80 text-white text-xl font-medium">
                       Registration Deadline: 21st Jan 12:00 PM 
                    </div>
                    <div className="mt-2 text-xs text-gray-400">Please complete registration before the deadline.</div>
                  </div>
                </div>

                {/* Prize Pool */}
                {/* Prize Pool Breakdown */}
                <div className="flex flex-col items-center justify-center pl-0 md:pl-6 gap-4">
                  <h3 className="text-gray-400 text-sm font-bold tracking-widest uppercase">
                    Prize Pool
                  </h3>

                  <div className="flex flex-col gap-2 text-center">
                    <div className="flex items-center gap-3">
                      <span className="text-cyan-400 font-bold">1st</span>
                      <span className="text-white text-lg font-mono">
                        ₹4,000
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-blue-300 font-bold">2nd</span>
                      <span className="text-white text-lg font-mono">
                        ₹2,500
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-gray-300 font-bold">3rd</span>
                      <span className="text-white text-lg font-mono">
                        ₹1,500
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Dynamic Action Button */}        
            <div
              className="mt-12 relative z-20 animate-slide-up"
              style={{
                animationDelay: "0.4s",
                opacity: 0,
                animationFillMode: "forwards",
              }}
            >
            <button
              onClick={handleProceed}
              disabled={authLoading || isRegistering || (isAuthenticated && user?.ctf === true)}
              className="group relative px-10 py-3 rounded-full bg-gradient-to-b from-blue-900 to-black border border-cyan-500 hover:border-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.7)]"
            >
              <span className="relative text-cyan-50 font-bold tracking-widest group-hover:text-cyan-200 uppercase">
                {buttonLabel}
              </span>
            </button>
            
            </div>
            

          {/* Back Button */}
          <div className="absolute top-8 left-8">
            <button
              onClick={() => setView("intro")}
              className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm"
            >
              ← Back to Radar
            </button>
          </div>

          </div>
        </div>
        <Footer />
      </>
    );
  }

  return null;
};

const CtfPage = () => {
  return (
    <Routes>
      <Route index element={<CtfHomeContent />} />
      <Route path="register" element={<CtfRegisterPage />} />
      <Route path="payment" element={<CtfPaymentPage />} />
      <Route path="confirmation" element={<CtfConfirmation />} />
    </Routes>
  );
};

export default CtfPage;
