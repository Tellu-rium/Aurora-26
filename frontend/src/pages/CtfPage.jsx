import React, { useState, useEffect } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import { useCtf } from "../utils/CtfContext";
import astronautImg from "../assets/astronaut.png";
import CtfRegisterPage from "./CtfRegisterPage";
import CtfPaymentPage from "./CtfPaymentPage";
import CtfConfirmation from "../components/CtfConfirmation";


const CtfHomeContent = () => {
  const [view, setView] = useState('intro'); // 'intro', 'details'
  const navigate = useNavigate();
  const { isRegistered, isPaid } = useCtf();
  const { isAuthenticated, loading: authLoading } = useAuth();

  const handleCtfNavigation = () => {
    console.log("CtfPage: Navigation triggered", {
      isAuthenticated,
      isRegistered,
      isPaid,
      authLoading
    });

    if (authLoading) {
      console.log("CtfPage: Loading...");
      return;
    }

    if (!isAuthenticated) {
      console.log("CtfPage: Redirecting to login");
      navigate("/login");
    } else if (!isRegistered) {
      console.log("CtfPage: Redirecting to register");
      navigate("/ctf/register");
    } else if (!isPaid) {
      console.log("CtfPage: Redirecting to payment");
      navigate("/ctf/payment");
    } else {
      console.log("CtfPage: Access granted -> confirmation");
      navigate("/ctf/confirmation");
    }
  };

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const eventDate = new Date('2026-01-19T00:00:00').getTime();
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleInvestigate = () => {
    setView('details');
  };

  const handleProceed = () => {
    handleCtfNavigation();
  };

  // Intro View (Radar)
  if (view === 'intro') {
    return (
      <div className="relative w-full h-screen overflow-hidden text-center flex flex-col justify-center items-center text-cyan-400 font-mono tracking-wider">
        {/* Central Blue Gradient for Radar */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(6,182,212,0.15)_0%,transparent_70%)] pointer-events-none"></div>

        {/* Top Right Register Button */}
        <div className="absolute top-6 right-8">
          <button
            onClick={handleCtfNavigation}
            disabled={isRegistered}
            className={`group relative px-10 py-3 rounded-full bg-gradient-to-b from-blue-900 to-black border border-cyan-500 hover:border-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.7)] ${isRegistered ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
          >
            <span className="relative text-cyan-50 font-bold tracking-widest group-hover:text-cyan-200 uppercase">
              {isRegistered ? "Registered" : "Register"}
            </span>
          </button>
        </div>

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
          <div className="absolute w-full h-full rounded-full animate-radar-spin"
            style={{ background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(6,182,212,0.4) 360deg)' }}>
          </div>

          {/* Blinking Signal Dot */}
          <div className="absolute top-[25%] right-[25%] w-3 h-3 bg-cyan-100 rounded-full shadow-[0_0_15px_3px_rgba(34,211,238,1)] animate-blink">
            <span className="absolute -top-6 -left-8 text-[10px] text-cyan-300 whitespace-nowrap">CTF SIGNAL</span>
          </div>
        </div>

        {/* Status Text */}
        <div className="mb-8">
          <p className="text-xl text-red-600 font-semibold tracking-widest drop-shadow-[0_0_10px_rgba(220,38,38,0.5)] animate-blink">
            Aurora CTF Signal Detected!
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
    );
  }

  // Details/Mission Briefing View
  if (view === 'details') {
    return (
      <div className="relative w-full h-screen overflow-hidden text-white font-sans selection:bg-cyan-500/30">
        {/* Main Content Container */}
        <div className="relative z-10 w-full h-full flex flex-col pt-32 items-center px-4 md:px-12">

          {/* Top Section: Title & Description */}
          <div className="text-center mb-12 max-w-4xl mx-auto animate-slide-up">
            <h1 className="text-6xl md:text-8xl font-serif text-white tracking-wider mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              CTF
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
          </div>

          {/* Middle Section: Info Card & Astronaut */}
          <div className="relative w-full max-w-5xl flex flex-col md:flex-row items-center justify-center gap-12">

            {/* Astronaut Image */}
            <div className="absolute left-1/2 -translate-x-1/2 md:-left-[300px] md:translate-x-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[800px] md:h-[800px] z-0 pointer-events-none">
              <div className="w-full h-full animate-smooth-appear" style={{ animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards' }}>
                <img
                  src={astronautImg}
                  alt="Astronaut"
                  className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.5)] transform rotate-12"
                />
              </div>
            </div>

            {/* Info Card */}
            <div className="relative z-10 bg-[#050A18]/90 border border-blue-900/30 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-sm animate-slide-up" style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}>

              {/* Event Timer */}
              <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-700/50 pb-8 md:pb-0 md:pr-12">
                <h3 className="text-gray-400 text-sm font-bold tracking-widest mb-4 uppercase">Event Starts In:</h3>
                <div className="flex gap-4 text-center">
                  <div className="flex flex-col">
                    <span className="text-3xl md:text-4xl font-mono text-white">{String(timeLeft.days).padStart(2, '0')}</span>
                    <span className="text-xs text-gray-500 uppercase mt-1">Days</span>
                  </div>
                  <span className="text-3xl md:text-4xl font-mono text-gray-600">:</span>
                  <div className="flex flex-col">
                    <span className="text-3xl md:text-4xl font-mono text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                    <span className="text-xs text-gray-500 uppercase mt-1">Hours</span>
                  </div>
                  <span className="text-3xl md:text-4xl font-mono text-gray-600">:</span>
                  <div className="flex flex-col">
                    <span className="text-3xl md:text-4xl font-mono text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                    <span className="text-xs text-gray-500 uppercase mt-1">Minutes</span>
                  </div>
                  <span className="text-3xl md:text-4xl font-mono text-gray-600">:</span>
                  <div className="flex flex-col">
                    <span className="text-3xl md:text-4xl font-mono text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                    <span className="text-xs text-gray-500 uppercase mt-1">Seconds</span>
                  </div>
                </div>
                {/* Date Range */}
                <div className="mt-6 px-4 py-1 bg-blue-900/20 rounded text-blue-200 text-sm font-medium">
                  Jan 19, 2026
                </div>
              </div>

              {/* Prize Pool */}
              <div className="flex flex-col items-center justify-center pl-0 md:pl-4">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">₹ 2500</h2>
                <span className="text-gray-400 text-sm font-bold tracking-widest uppercase">Prize Pool</span>
              </div>

            </div>
          </div>

          {/* Pay Entry Fee Button */}
          <div className="mt-12 relative z-20 animate-slide-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
            <button
              onClick={handleProceed}
              className="group relative px-10 py-3 rounded-full bg-gradient-to-b from-blue-900 to-black border border-cyan-500 hover:border-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.7)]"
            >
              <span className="relative text-cyan-50 font-bold tracking-widest group-hover:text-cyan-200 uppercase">
                {isPaid ? "Explore Challenges" : "Pay Entry Fee"}
              </span>
            </button>
          </div>

          {/* Back Button */}
          <div className="absolute top-8 left-8">
            <button
              onClick={() => setView('intro')}
              className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm"
            >
              ← Back to Radar
            </button>
          </div>

        </div>
      </div>
    );
  }

  return null;
};

const CtfPage = () => {
  return (
    <Routes>
      {/* Home (Intro & Details) */}
      <Route index element={<CtfHomeContent />} />

      {/* Public/Direct Routes (Backend handles protection via data availability) */}
      <Route path="register" element={<CtfRegisterPage />} />
      <Route path="payment" element={<CtfPaymentPage />} />
      <Route path="confirmation" element={<CtfConfirmation />} />
    </Routes>
  );
};

export default CtfPage;
