import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import HackathonForm from "../components/HackathonForm";
import { getUserByToken } from "@/api/auth";
import TeamDashboard from "@/components/TeamDashboard";
import { useAuth } from "@/utils/AuthContext";
import { getUserTeamByEmail } from "@/api/hackathon";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Lock, LogIn } from "lucide-react"; // Import icons

// Define the background image
const SPACE_BG = "starsbg.jpg";

export default function HackathonTeamPage() {
  const navigate = useNavigate(); // Initialize navigation
  const [option, setOption] = useState(null);
  const [team, setTeam] = useState(null);
  const [user, setUser] = useState(null);
  const { user: ctxUser, loading: authLoading } = useAuth(); // Get loading state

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
    var mounted = true;
    async function load() {
      if (ctxUser) {
        if (mounted) {
          setUser(ctxUser);
          const res = await getUserTeamByEmail(ctxUser.email);
          setTeam(res.team);
        }
        return;
      }

      try {
        const token = localStorage.getItem("authToken");
        if (token) {
          const res = await getUserByToken(token);
          if (mounted && res.user) setUser(res.user);
          console.log("Fetched user by token for", res.user);
          const teamRes = await getUserTeamByEmail(res.user.email);
          console.log(teamRes);
          setTeam(teamRes.team);
        }
      } catch (e) {
        console.log(e.message);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [ctxUser]);

  if (team) return <TeamDashboard user={user} />;

  return (
    <>
      <Navbar />

      {/* Main Wrapper matching other pages */}
      <div className="relative w-full min-h-screen overflow-x-hidden text-white font-['Inter'] flex flex-col items-center">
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

        {/* --- MAIN CONTENT --- */}
        <div className="relative z-10 flex flex-col w-full items-center justify-center px-4 py-20 min-h-[80vh] pt-40">
          {/* Heading */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight drop-shadow-lg">
              Team Management
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-xl mx-auto drop-shadow-md">
              Create or join a team to participate in the Aurora Hackathon.
            </p>
          </div>

          {/* --- AUTH CHECK --- */}
          {!user ? (
            // Not Logged In View
            <div className="w-full max-w-lg rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 md:p-12 text-center flex flex-col items-center animate-fade-up">
              <div className="bg-white/10 p-4 rounded-full mb-6 text-blue-400">
                <Lock size={48} />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-white">
                Login Required
              </h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                You need to be logged in to your Aurora account to create or
                join a team. Please login to continue.
              </p>
              <button
                onClick={() => navigate("/login")} // Change route as needed
                className="group relative flex items-center gap-2 px-8 py-3 rounded-full 
                                         bg-gradient-to-r from-blue-600 to-indigo-600 
                                         hover:from-blue-500 hover:to-indigo-500
                                         text-white font-semibold text-lg
                                         shadow-[0_0_20px_rgba(37,99,235,0.4)]
                                         hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]
                                         hover:-translate-y-1 transition-all duration-300"
              >
                <LogIn size={20} />
                Login / Register
              </button>
            </div>
          ) : // Logged In - Show Options
          option === null ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl animate-fade-up">
              {/* Create Team */}
              <div className="group relative rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 text-white transition-all duration-300 hover:border-blue-400/60 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:-translate-y-1">
                <div className="absolute inset-0 bg-blue-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold mb-3">Create a Team</h3>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Start a new team and invite others to collaborate with you.
                    You'll become the team lead.
                  </p>
                  <button
                    onClick={() => {
                      setOption("create");
                    }}
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 py-3 font-semibold transition-all shadow-lg hover:shadow-blue-500/50"
                  >
                    Create Team
                  </button>
                </div>
              </div>

              {/* Join Team */}
              <div className="group relative rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 text-white transition-all duration-300 hover:border-indigo-400/60 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:-translate-y-1">
                <div className="absolute inset-0 bg-indigo-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold mb-3">Join a Team</h3>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Have a team code? Enter it here to request access to an
                    existing team.
                  </p>
                  <button
                    onClick={() => setOption("join")}
                    className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 py-3 font-semibold transition-all shadow-lg hover:shadow-indigo-500/50"
                  >
                    Join Team
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center w-full max-w-2xl animate-fade-up">
              {/* Back button */}
              <button
                onClick={() => setOption(null)}
                className="self-start mb-6 flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors cursor-pointer group"
              >
                <span className="group-hover:-translate-x-1 transition-transform">
                  ←
                </span>{" "}
                Back to Team Options
              </button>

              {/* Existing form container */}
              <div className="w-full rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-6 md:p-8">
                <HackathonForm
                  user={user}
                  mode={option}
                  setTeam={(team) => setTeam(team)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
