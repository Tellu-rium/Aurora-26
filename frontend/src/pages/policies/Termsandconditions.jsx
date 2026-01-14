import React, { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  FileCheck,
  Users,
  Shield,
  Lightbulb,
  AlertTriangle,
  Scale,
} from "lucide-react";

const SPACE_BG = "starsbg.jpg";

const TermsAndConditions = () => {
  const bgRef = useRef(null);

  // --- Parallax Background Logic ---
  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        const scale = 1 + scrollY * 0.0002;
        bgRef.current.style.transform = `scale(${scale})`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>

      {/* Main Wrapper */}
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
                        w-[2000px] h-fit pointer-events-none z-0
                        animate-[slide-down_1.1s_ease-out_forwards]"
        >
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-400 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 shadow-[inset_60px_0_80px_rgba(0,0,0,0.25),inset_-60px_0_80px_rgba(0,0,0,0.25)] animate-[spin-slow_40s_linear_infinite]" />
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-600 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-30 shadow-[inset_50px_0_70px_rgba(0,0,0,0.22),inset_-50px_0_70px_rgba(0,0,0,0.22)] animate-[spin-mid_28s_linear_infinite]" />
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-800 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-[-20deg] shadow-[inset_40px_0_60px_rgba(0,0,0,0.2),inset_-40px_0_60px_rgba(0,0,0,0.2)] animate-[spin-fast_18s_linear_infinite]" />
        </div>

        {/* --- MAIN CONTENT --- */}
        <div className="relative z-10 flex flex-col w-full items-center justify-center px-4 py-20 min-h-[85vh] pt-40">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
              Terms & Conditions
            </h1>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          {/* Glassmorphism Card */}
          <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl animate-fade-up delay-100">
            <div className="grid gap-8 md:gap-10">
              {/* Section 1: Acceptance */}
              <div className="flex gap-5 group">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <FileCheck size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    Acceptance of Terms
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    By registering for the{" "}
                    <strong className="text-blue-400">Aurora</strong> event
                    (including workshops, hackathon, and CTF) hosted by
                    <strong className="text-blue-400"> ISTE Manipal</strong>,
                    you agree to comply with and be bound by these terms and
                    conditions.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 w-full" />

              {/* Section 2: Eligibility */}
              <div className="flex gap-5 group">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/20 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                  <Users size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    Eligibility & Registration
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    Registration is open to students with valid university ID
                    cards. You must provide accurate information (Name,
                    Registration Number, Branch) during the signup process.
                    False information may lead to disqualification.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 w-full" />

              {/* Section 3: Conduct */}
              <div className="flex gap-5 group">
                <div className="flex-shrink-0 w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 border border-red-500/20 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                  <Shield size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-red-300 transition-colors">
                    Event Conduct
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    Participants are expected to behave professionally. Any form
                    of harassment, plagiarism in hackathons, or unethical
                    behavior during CTFs will result in immediate
                    disqualification without refund.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 w-full" />

              {/* Section 4: IP */}
              <div className="flex gap-5 group">
                <div className="flex-shrink-0 w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center text-yellow-400 border border-yellow-500/20 group-hover:bg-yellow-500 group-hover:text-white transition-all duration-300">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">
                    Intellectual Property
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    While participants retain ownership of the code/projects
                    created during the hackathon,
                    <strong className="text-yellow-400">
                      {" "}
                      ISTE Manipal
                    </strong>{" "}
                    reserves the right to showcase the projects on social media
                    and official channels for promotional purposes.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 w-full" />

              {/* Section 5: Liability */}
              <div className="flex gap-5 group">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400 border border-orange-500/20 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                    Limitation of Liability
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    ISTE Manipal is not responsible for any personal belongings
                    lost during the offline events or technical issues faced
                    during online participation, though we will strive to
                    provide the best infrastructure.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 w-full" />

              {/* Section 6: Governing Law */}
              <div className="flex gap-5 group">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                  <Scale size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                    Governing Law
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    These terms are governed by the regulations of Manipal
                    Academy of Higher Education (MAHE).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditions;
