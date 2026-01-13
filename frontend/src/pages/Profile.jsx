import React, { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.jsx";
import {
  User,
  LogOut,
  Calendar,
  Shield,
  Mic,
  ChevronRight,
  Hash,
  Mail,
  CheckCircle2,
  Trophy,
  Users,
  BookOpen,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import { logoutAndNotify, getUserByToken } from "../api/auth.js";
import { mockWorkshops, mockSpeakers } from "@/data/mockData";

const SPACE_BG = "starsbg.jpg";

export default function Profile() {
  const navigate = useNavigate();
  const { user: ctxUser, loading, isAuthenticated } = useAuth();
  const [user, setUser] = useState(null);
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const bgRef = useRef(null);

  // Parallax Effect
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

  // Load User Data from Context or Token
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (ctxUser) {
        if (mounted) setUser(ctxUser);
        return;
      }
      try {
        const token = localStorage.getItem("authToken");
        if (token) {
          const res = await getUserByToken(token);
          if (mounted && res.user) setUser(res.user);
        }
      } catch (e) {
        console.error("Profile load error:", e);
      }
    };
    load();
    return () => { mounted = false; };
  }, [ctxUser]);

  // Auth Guard
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [loading, isAuthenticated, navigate]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-base text-zinc-400 animate-pulse font-sans">Loading profile...</div>
      </div>
    );
  }

  /* ----------------- DATA MAPPING ----------------- */
  
  // Maps workshop1...8 booleans to the actual workshop data
  const registeredWorkshops = mockWorkshops.filter((_, index) => {
    const fieldName = `workshop${index + 1}`;
    return user[fieldName] === true;
  });

  const userSpeaker = user.speaker
    ? mockSpeakers.find((s) => s.id === user.speaker)
    : null;

  const cardStyle =
    "rounded-3xl bg-black/80 backdrop-blur-md p-6 md:p-9 border border-white/10 " +
    "transition-all duration-300 ease-out " +
    "hover:border-[#D4AF37]/50 hover:scale-[1.01] " +
    "hover:shadow-[0_0_30px_rgba(212,175,55,0.1)]";

  return (
    <div className="min-h-screen font-sans text-zinc-100 px-4 sm:px-8 pt-32 pb-20 relative overflow-hidden">
      
      {/* Parallax Background */}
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

      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 border-b border-white/10 pb-10">
          <div className="flex items-center gap-8">
            <div className="h-24 w-24 md:h-28 md:w-28 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-800 flex items-center justify-center shadow-2xl border border-white/10">
              <User className="h-10 w-10 md:h-12 md:w-12 text-zinc-400" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-['Instrument_Serif'] font-bold text-white tracking-tight uppercase">
                {user.fullname}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <span className="bg-white/5 px-4 py-1 rounded-full border border-white/10 text-xs font-medium tracking-widest text-zinc-400">
                  {user.regNo}
                </span>
                <span className={`px-4 py-1 rounded-full border text-[10px] font-bold tracking-widest uppercase ${
                  user.workshops_paid 
                  ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/5" 
                  : "border-amber-500/40 text-amber-400 bg-amber-500/5"
                }`}>
                  {user.workshops_paid ? "Bundle Paid" : "Payment Pending"}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => { logoutAndNotify(); navigate("/"); }}
            className="px-8 py-3 rounded-xl border border-red-500/30 bg-red-950/20 text-sm font-bold text-red-400 hover:bg-red-500/10 hover:border-red-500/60 transition-all flex items-center justify-center gap-2 group"
          >
            <LogOut className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            Logout
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          <div className="space-y-8 lg:sticky lg:top-8 h-fit">
            {/* Contact Card */}
            <div className={cardStyle}>
              <h3 className="text-sm font-bold text-zinc-500 mb-8 tracking-[0.2em] uppercase">
                Academic & Contact
              </h3>
              <div className="space-y-6">
                <ContactItem icon={<Mail />} label="Email" value={user.email} />
                <ContactItem icon={<Hash />} label="Student ID" value={user.regNo} />
                <ContactItem icon={<BookOpen />} label="Branch/Year" value={`${user.branch} - Year ${user.year}`} />
              </div>
            </div>

            {/* Event Status Card */}
            {/* <div className={cardStyle}>
              <h3 className="text-sm font-bold text-zinc-500 mb-8 tracking-[0.2em] uppercase">
                Event Access
              </h3>
              <div className="space-y-4">
                <StatusRow icon={<Trophy />} label="Hackathon" active={user.hackathon} />
                <StatusRow icon={<Shield />} label="CTF Access" active={user.ctf} />
              </div>
            </div> */}
          </div>

          <div className="lg:col-span-2 space-y-10">
            {/* Workshops List */}
            <div className={`${cardStyle} p-0 overflow-hidden`}>
              <div className="px-8 py-7 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-[#D4AF37]" />
                  <h3 className="text-xl font-['Instrument_Serif'] font-bold text-zinc-100 tracking-wide uppercase">
                    Registered Workshops
                  </h3>
                </div>
                <div className="text-[10px] font-black bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 rounded-md border border-[#D4AF37]/20">
                  {registeredWorkshops.length} TOTAL
                </div>
              </div>

              <div className="divide-y divide-white/5">
                {registeredWorkshops.length > 0 ? (
                  registeredWorkshops.map((w) => (
                    <div
                      key={w.id}
                      onClick={() => setSelectedWorkshop(w)}
                      className="px-8 py-7 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 hover:bg-white/[0.02] transition-all cursor-pointer group"
                    >
                      <div className="flex gap-6 items-center">
                        <div className="min-w-[70px]">
                          <p className="text-xs font-bold text-zinc-500 uppercase">{w.date.split(' ')[0]}</p>
                          <p className="text-[10px] text-zinc-600">{w.time}</p>
                        </div>
                        <div>
                          <p className="text-lg text-zinc-200 font-medium group-hover:text-[#D4AF37] transition-colors">
                            {w.title}
                          </p>
                          <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                            <Mic className="h-3 w-3" /> {w.speaker}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {user.workshops_paid && (
                          <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                            <CheckCircle2 className="h-3 w-3" /> VERIFIED
                          </div>
                        )}
                        <ChevronRight className="h-5 w-5 text-zinc-700 group-hover:text-zinc-400 transition-all" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-20 text-center flex flex-col items-center">
                    <Calendar className="h-10 w-10 text-zinc-800 mb-4" />
                    <p className="text-sm text-zinc-500 font-medium">No workshops selected.</p>
                    <button 
                      onClick={() => navigate('/workshops')}
                      className="mt-4 text-xs font-bold text-[#D4AF37] hover:underline"
                    >
                      Browse Available Workshops →
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Speaker Detail Card */}
            {userSpeaker && (
              <div className={`${cardStyle} border-indigo-500/20 bg-indigo-500/[0.02]`}>
                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                    <Mic className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-['Instrument_Serif'] font-bold text-indigo-100 mb-2 tracking-wide uppercase">
                      Speaker Session Details
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed italic">
                      "{userSpeaker.details}"
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Workshop Modal */}
        <Dialog open={!!selectedWorkshop} onOpenChange={() => setSelectedWorkshop(null)}>
          <DialogContent className="bg-zinc-950 border-white/10 sm:rounded-[2rem] max-w-xl p-0 overflow-hidden font-sans shadow-2xl">
            <DialogHeader className="px-8 py-6 border-b border-white/5 bg-white/[0.02]">
              <DialogTitle className="text-xs font-black text-zinc-500 tracking-[0.3em] uppercase">
                Workshop Pass
              </DialogTitle>
            </DialogHeader>

            {selectedWorkshop && (
              <div className="p-8 space-y-8">
                <div>
                  <h2 className="text-4xl font-['Instrument_Serif'] font-bold text-white mb-4 tracking-tight">
                    {selectedWorkshop.title}
                  </h2>
                  <p className="text-zinc-400 text-sm leading-relaxed border-l-2 border-[#D4AF37] pl-4">
                    {selectedWorkshop.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <InfoBox label="Speaker" value={selectedWorkshop.speaker} icon={<User />} />
                  <InfoBox label="Schedule" value={`${selectedWorkshop.date} | ${selectedWorkshop.time}`} icon={<Calendar />} />
                  <InfoBox label="Access" value={user.workshops_paid ? "Full Access" : "Pending"} icon={<Shield />} />
                  <InfoBox label="Venue" value="Main Auditorium" icon={<Mic />} />
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

/* ----------------- SUB-COMPONENTS ----------------- */

function ContactItem({ icon, label, value }) {
  return (
    <div className="flex gap-5 items-center group">
      <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 group-hover:border-zinc-500 transition-colors">
        {icon && React.cloneElement(icon, { className: "h-4 w-4 text-zinc-500" })}
      </div>
      <div>
        <p className="text-sm text-zinc-200 font-medium line-clamp-1">{value}</p>
        <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function StatusRow({ icon, label, active }) {
  return (
    <div className="flex justify-between items-center bg-white/[0.02] p-4 rounded-2xl border border-white/5">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-lg transition-colors ${active ? "text-emerald-400" : "text-zinc-700"}`}>
          {icon && React.cloneElement(icon, { className: "h-5 w-5" })}
        </div>
        <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">{label}</span>
      </div>
      {active ? (
        <span className="text-[9px] font-black bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full border border-emerald-500/20">
          AUTHORIZED
        </span>
      ) : (
        <span className="text-[9px] font-black text-zinc-700 bg-zinc-900 px-3 py-1 rounded-full">
          NO ACCESS
        </span>
      )}
    </div>
  );
}

function InfoBox({ label, value, icon }) {
  return (
    <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/5 flex gap-4 items-start">
      <div className="mt-1 text-[#D4AF37]">
        {icon && React.cloneElement(icon, { className: "h-4 w-4" })}
      </div>
      <div>
        <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-1">{label}</p>
        <p className="text-xs text-zinc-100 font-bold uppercase">{value}</p>
      </div>
    </div>
  );
}