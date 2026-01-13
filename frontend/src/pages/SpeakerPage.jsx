import React, { useState, useEffect } from "react";
import starrySky from "/starry_sky_2.jpg"
import speaker1 from "/speaker2.jpg"
import linkedInIcon from "/lkdin.png"
import "./SpeakerPage.css"
import spaceImage from "/spaceImage.png"
import { getCurrentUser } from "../api/auth.js";
import { registerForEvent } from "../api/events.js";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SpeakerPage(props)
{
    const [loading, setLoading] = useState(false);
    const [registered, setRegistered] = useState(false);
    const [user, setUser] = useState(getCurrentUser());

    useEffect(() => {
      const handleAuthChange = () => setUser(getCurrentUser());
      window.addEventListener('authChange', handleAuthChange);
      window.addEventListener('storage', handleAuthChange);
      return () => {
        window.removeEventListener('authChange', handleAuthChange);
        window.removeEventListener('storage', handleAuthChange);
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
        alert(res?.message || "Registered for speaker event");
      } catch (err) {
        alert(err?.message || "Registration failed");
      } finally {
        setLoading(false);
      }
    };

    return(
        <>
        <Navbar />
        <div className="flex pt-20 min-h-screen w-full bg-cover bg-center bg-no-repeat items-center flex-col" style={{'backgroundImage' : `url(${starrySky})`}}>
            <div className="flex flex-col w-full justify-center items-center lg:my-14 md:my-6">
                <h1 className="flex text-6xl text-white mb-24 text-center">Speaker Event</h1>
                <div className="flex lg:w-[45%] md:w-[60%] lg:h-[45vh] w-full xl:flex-row flex-col max-w-6xl relative justify-center items-center text-white gap-8 lg:gap-12 p-6 animate-fade-up">
                    <div className="absolute inset-0 bg-white/10 rounded-xl pointer-events-none"></div>
                    <div className="flex flex-col items-center gap-4">
                        <img src={speaker1} className="rounded-full w-48 h-48 animate-float" alt="" />
                        <h3 className="text-4xl">Aparna Debnath</h3>
                    </div>
                    
                    <div className="flex flex-col items-center flex-1 h-full gap-6">
                        <ul className="flex-1 flex-col justify-center flex text-xl gap-2 lg:gap-0">
                            <li>Assistant Vice President at <strong>Barclays</strong></li>
                            <li>Lead Business Analyst</li>
                            <li>Featured at Times Square NY</li>
                        </ul>
                        <a className="group flex w-full items-center justify-center gap-3 rounded-full
                                    bg-gradient-to-r from-blue-600 to-blue-800
                                    py-3 text-white transition-all hover:scale-[1.02]" target="_blank" href="https://www.linkedin.com/in/aparnadebnath/">
                            <img src={linkedInIcon} className="w-5 h-5" />
                            <span className="opacity-80 group-hover:opacity-100">
                                Connect on LinkedIn
                            </span>
                        </a>
                    </div>
                </div>
            </div>
    
            <div className="flex lg:flex-row flex-col items-center gap-20 w-full justify-evenly my-12 lg:my-20 lg:px-12 animate-fade-up">

            
                <div className="relative lg:w-[32%] md:w-[50%] w-full text-white backdrop-blur-xl">
                    <div className="absolute inset-0 bg-white/10 rounded-2xl pointer-events-none"></div>

                    <div className="relative w-full h-24 lg:h-48 overflow-hidden">
                        <img src={spaceImage} alt="" className="absolute inset-0 h-full object-cover object-center w-full"/>
                    </div>
                    
                    <div className="w-full flex flex-col p-8">
                        <h2 className="text-3xl font-semibold mb-4">Event Overview</h2>

                        <p className="text-zinc-200 leading-relaxed">
                        This session explores how real-world business analytics drives
                        decision-making at scale. Learn directly from industry experience
                        at a global financial institution.
                        </p>

                        <div className="text-zinc-200 mt-4 text-sm flex justify-evenly">
                            <div className="flex flex-col items-center">
                                <span>📍 Venue</span>
                                <span>AB5 503</span>
                            </div>    
                            <span className="flex flex-col items-center">
                                <span>🗓 Date</span>
                                <span>19th January</span>
                            </span>
                            <span className="flex">
                                ⏱ Duration
                            </span>
                        </div>
                    </div>
                </div>

            
                <div className="relative lg:w-[32%] md:w-[50%] w-full backdrop-blur-xl">
                    <div className="absolute inset-0 bg-blue-400/20 rounded-2xl pointer-events-none"></div>
                    <div className="relative w-full lg:h-48 h-24">
                        <img src={spaceImage} alt="" className="absolute inset-0 w-full h-full object-cover object-center" />
                    </div>
                    <div className="flex flex-col items-start p-8">
                        <h1 className="text-3xl text-white">
                            Secure your spot
                        </h1>
                        <p className="text-white leading-relaxed my-4">
                            Join us for an insightful session on analytics, leadership,
                            and navigating impactful roles in tech and finance.
                        </p>
                        <button onClick={handleRegister} disabled={loading || registered} className="w-[90%] px-3 py-3 transition-all duration-300 rounded-full bg-blue-500 hover:bg-blue-600 hover:scale-[1.05] text-white disabled:opacity-50">{registered ? 'Registered' : (loading ? 'Registering...' : 'Register')}</button>
                    </div>
                </div>

            </div>
            <footer className="w-full h-[10vh]"></footer>
        </div>
        <Footer />
        </>
    );
}