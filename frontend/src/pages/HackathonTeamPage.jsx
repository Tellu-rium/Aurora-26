import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import HackathonForm from "../components/HackathonForm";
import { getUserByToken } from "@/api/auth";
import TeamDashboard from "@/components/TeamDashboard";
import { useAuth } from "@/utils/AuthContext";
import {
  getUserTeamByEmail,
  getPublicTeams,
  sendJoinRequest,
} from "@/api/hackathon"; // Added imports
import { registerForEvent } from "@/api/events";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Lock,
  LogIn,
  Globe,
  User,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

// Define the background image
const SPACE_BG = "starsbg.jpg";

export default function HackathonTeamPage() {
  const navigate = useNavigate();
  const [option, setOption] = useState(null);
  const [team, setTeam] = useState(null);
  const [user, setUser] = useState(null);
  const [isRegisteringHackathon, setIsRegisteringHackathon] = useState(false);

  // Public Teams State
  const [publicTeams, setPublicTeams] = useState([]);
  const [loadingTeams, setLoadingTeams] = useState(false);
  const [requestedTeams, setRequestedTeams] = useState(new Set()); // Track IDs of teams requested in this session

  const { user: ctxUser } = useAuth();

  // --- Parallax Background Logic ---
  const bgRef = useRef(null);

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
  // --------------------------------

  // --- Initial Data Loading ---
  useEffect(() => {
    let mounted = true;
    async function load() {
      // 1. Load User & User's Team
      let currentUser = ctxUser;

      if (!currentUser) {
        try {
          const token = localStorage.getItem("authToken");
          if (token) {
            const res = await getUserByToken(token);
            if (res.user) currentUser = res.user;
          }
        } catch (e) {
          console.log(e.message);
        }
      }

      if (mounted && currentUser) {
        setUser(currentUser);
        try {
          // console.log("Loading team for", currentUser.email);
          const teamRes = await getUserTeamByEmail(currentUser.email);
          // console.log(teamRes);
          if (teamRes.success) setTeam(teamRes.team);
        } catch (e) {
          console.log(e);
        }

        // 2. Load Public Teams (Only if user is not in a team)
        if (!team) {
          setLoadingTeams(true);
          try {
            const pubRes = await getPublicTeams();
            if (pubRes.success) {
              setPublicTeams(pubRes.teams);
            }
          } catch (e) {
            console.error("Failed to load public teams", e);
          } finally {
            if (mounted) setLoadingTeams(false);
          }
        }
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [ctxUser, team]); // Re-run if team status changes

  // --- Handle Join Request for Public Teams ---
  const handlePublicJoin = async (teamId) => {
    if (!user) return;

    // Optimistic UI update to prevent double clicks
    const originalSet = new Set(requestedTeams);
    setRequestedTeams((prev) => new Set(prev).add(teamId));

    try {
      const res = await sendJoinRequest(teamId, user._id);

      if (res.success) {
        // Success - Keep it in the set
        alert(`Request sent to ${res.team?.teamName || "the team"}!`);
      } else {
        // If message says "already requested", keep it in set, otherwise revert
        if (
          res.message &&
          res.message.toLowerCase().includes("already requested")
        ) {
          // Keep as requested
        } else {
          alert(res.message || "Failed to send request");
          setRequestedTeams(originalSet); // Revert
        }
      }
    } catch (e) {
      console.error(e);
      alert(e.message || "Network error");
      setRequestedTeams(originalSet); // Revert
    }
  };

  const handleHackathonRegister = async () => {
    if (!user) return;

    if (!user.hackathon_paid) {
      alert("Hackathon payment will be done from the Profile page.");
      navigate("/profile");
      return;
    }

    if (user.hackathon) return;

    setIsRegisteringHackathon(true);
    try {
      await registerForEvent(user.regNo, "hackathon");
      setUser((prev) => ({ ...(prev || {}), hackathon: true }));
      window.dispatchEvent(new Event("authChange"));
    } catch (e) {
      alert(e.message || "Failed to register for Hackathon");
    } finally {
      setIsRegisteringHackathon(false);
    }
  };

  if (team) return <TeamDashboard user={user} />;

  return (
    <>
      <Navbar />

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
        <div className="absolute md:-top-[650px] sm:-top-[800px] -top-[850px] w-[2000px] h-fit pointer-events-none z-0 animate-[slide-down_1.1s_ease-out_forwards]">
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-400 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 shadow-[inset_60px_0_80px_rgba(0,0,0,0.25),inset_-60px_0_80px_rgba(0,0,0,0.25)] animate-[spin-slow_40s_linear_infinite]" />
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-600 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-30 shadow-[inset_50px_0_70px_rgba(0,0,0,0.22),inset_-50px_0_70px_rgba(0,0,0,0.22)] animate-[spin-mid_28s_linear_infinite]" />
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-800 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-[-20deg] shadow-[inset_40px_0_60px_rgba(0,0,0,0.2),inset_-40px_0_60px_rgba(0,0,0,0.2)] animate-[spin-fast_18s_linear_infinite]" />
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
                onClick={() => navigate("/login")}
                className="group relative flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1 transition-all duration-300"
              >
                <LogIn size={20} />
                Login / Register
              </button>
            </div>
          ) : !user.hackathon_paid ? (
            <div className="w-full max-w-lg rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 md:p-12 text-center flex flex-col items-center animate-fade-up">
              <div className="bg-white/10 p-4 rounded-full mb-6 text-blue-400">
                <Lock size={48} />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-white">
                Payment Required
              </h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Hackathon access requires payment. Complete payment from your
                Profile page, then come back here to register and manage your
                team.
              </p>
              <button
                onClick={() => navigate("/profile")}
                className="group relative flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1 transition-all duration-300"
              >
                Go to Profile
              </button>
            </div>
          ) : !user.hackathon ? (
            <div className="w-full max-w-lg rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 md:p-12 text-center flex flex-col items-center animate-fade-up">
              <div className="bg-white/10 p-4 rounded-full mb-6 text-blue-400">
                <User size={48} />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-white">
                Register for Hackathon
              </h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Your payment is verified. Register now to unlock team creation
                and joining.
              </p>
              <button
                onClick={handleHackathonRegister}
                disabled={isRegisteringHackathon}
                className="group relative flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:-translate-y-0"
              >
                {isRegisteringHackathon ? "Registering..." : "Register"}
              </button>
            </div>
          ) : // --- LOGGED IN VIEW ---
          option === null ? (
            <div className="flex flex-col items-center w-full max-w-6xl gap-16 animate-fade-up">
              {/* 1. Create / Join Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                {/* Create Team */}
                <div className="group relative rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 text-white transition-all duration-300 hover:border-blue-400/60 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:-translate-y-1">
                  <div className="absolute inset-0 bg-blue-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <h3 className="text-2xl font-semibold mb-3">
                      Create a Team
                    </h3>
                    <p className="text-gray-300 mb-8 leading-relaxed">
                      Start a new team and invite others to collaborate with
                      you. You'll become the team lead.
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

                {/* Join Team (By ID) */}
                <div className="group relative rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 text-white transition-all duration-300 hover:border-indigo-400/60 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:-translate-y-1">
                  <div className="absolute inset-0 bg-indigo-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <h3 className="text-2xl font-semibold mb-3">
                      Join via Code
                    </h3>
                    <p className="text-gray-300 mb-8 leading-relaxed">
                      Have a private team code? Enter it here to request access
                      to an existing team.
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

              {/* 2. Public Teams List */}
              <div className="w-full flex flex-col gap-6">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <Globe className="text-emerald-400" size={24} />
                  <h2 className="text-2xl font-bold">Explore Public Teams</h2>
                </div>

                {loadingTeams ? (
                  <div className="text-center py-10 text-gray-400">
                    Loading public teams...
                  </div>
                ) : publicTeams.length === 0 ? (
                  <div className="text-center py-10 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-gray-300">
                      No public teams found yet. Be the first to create one!
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {publicTeams.map((pubTeam) => {
                      const isRequested = requestedTeams.has(
                        pubTeam.teamId || pubTeam._id
                      );

                      return (
                        <div
                          key={pubTeam._id}
                          className="relative group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex justify-between items-start mb-3">
                              <h3 className="text-xl font-bold text-white truncate pr-2">
                                {pubTeam.teamName}
                              </h3>
                              <span className="text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded text-xs border border-emerald-400/20">
                                Public
                              </span>
                            </div>

                            <p className="text-sm text-gray-400 mb-6 line-clamp-3 min-h-[3.75rem]">
                              {pubTeam.description ||
                                "No description provided."}
                            </p>
                          </div>

                          <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-gray-300">
                              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                                {pubTeam.leader?.fullname?.[0] ||
                                  pubTeam.leader?.fullName?.[0] ||
                                  "?"}
                              </div>
                              <span className="truncate max-w-[100px]">
                                {pubTeam.leader?.fullname ||
                                  pubTeam.leader?.fullName ||
                                  "Leader"}
                              </span>
                            </div>

                            <button
                              onClick={() =>
                                handlePublicJoin(pubTeam.teamId || pubTeam._id)
                              }
                              disabled={isRequested}
                              className={`
                                                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                                                    ${
                                                      isRequested
                                                        ? "bg-gray-600/50 text-gray-400 cursor-default"
                                                        : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20"
                                                    }
                                                `}
                            >
                              {isRequested ? (
                                <>
                                  Requested <CheckCircle size={14} />
                                </>
                              ) : (
                                <>
                                  Join <ArrowRight size={14} />
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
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

              {/* Form container */}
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
