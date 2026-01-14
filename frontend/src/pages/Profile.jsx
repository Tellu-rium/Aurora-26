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
  const [paymentSubmissions, setPaymentSubmissions] = useState({});

  const PAYMENT_FORM_URLS = {
    bundle: import.meta.env.VITE_PAYMENT_FORM_BUNDLE || "",
    hackathon: import.meta.env.VITE_PAYMENT_FORM_HACKATHON || "",
    ctf: import.meta.env.VITE_PAYMENT_FORM_CTF || "",
  };

  const getSubmissionKey = (type) => {
    if (!user?.regNo) return null;
    return `paymentSubmitted_${user.regNo}_${type}`;
  };

  const getIsSubmitted = (type) => {
    const key = getSubmissionKey(type);
    if (!key) return false;
    return paymentSubmissions[type] === true;
  };

  const markSubmitted = (type, value) => {
    const key = getSubmissionKey(type);
    if (key) {
      if (value) localStorage.setItem(key, "true");
      else localStorage.removeItem(key);
    }
    setPaymentSubmissions((prev) => ({ ...prev, [type]: !!value }));
  };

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

  // Load User Data (prefer full backend user via token)
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (token) {
          const res = await getUserByToken(token);
          if (mounted && res.user) setUser(res.user);
          return;
        }
      } catch (e) {
        console.error("Profile load error:", e);
      }

      // Fallback (e.g., token missing)
      if (ctxUser && mounted) setUser(ctxUser);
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

  // Payment submission state (pending verification) must be a stable hook (no conditional rendering)
  useEffect(() => {
    if (!user?.regNo) return;

    const types = ["bundle", "workshops", "ctf", "hackathon"];
    const next = {};
    for (const t of types) {
      const key = getSubmissionKey(t);
      next[t] = key ? localStorage.getItem(key) === "true" : false;
    }

    // If backend shows verified, clear pending submission flag
    if (user.workshops_paid && user.ctf_paid) next.bundle = false;
    if (user.workshops_paid) next.workshops = false;
    if (user.ctf_paid) next.ctf = false;
    if (user.hackathon_paid) next.hackathon = false;

    setPaymentSubmissions(next);

    // Remove persisted flags for verified ones
    if (user.workshops_paid && user.ctf_paid) {
      const k = getSubmissionKey("bundle");
      if (k) localStorage.removeItem(k);
    }
    if (user.workshops_paid) {
      const k = getSubmissionKey("workshops");
      if (k) localStorage.removeItem(k);
    }
    if (user.ctf_paid) {
      const k = getSubmissionKey("ctf");
      if (k) localStorage.removeItem(k);
    }
    if (user.hackathon_paid) {
      const k = getSubmissionKey("hackathon");
      if (k) localStorage.removeItem(k);
    }
  }, [user?.regNo, user?.workshops_paid, user?.ctf_paid, user?.hackathon_paid]);

  const openPaymentForm = (type) => {
    const url = PAYMENT_FORM_URLS[type] || "";
    if (!url) {
      alert(
        `Payment form URL is not configured for '${type}'.\n\nSet one of these in frontend/.env:\n- VITE_PAYMENT_FORM_BUNDLE\n- VITE_PAYMENT_FORM_HACKATHON\n- VITE_PAYMENT_FORM_CTF\n- VITE_PAYMENT_FORM_WORKSHOPS`
      );
      return;
    }

    // Open form in a new tab and mark as submitted (pending verification)
    window.open(url, "_blank", "noopener,noreferrer");
    markSubmitted(type, true);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-base text-zinc-400 animate-pulse font-sans">Loading profile...</div>
      </div>
    );
  }

  /* ----------------- DATA MAPPING ----------------- */
  
  const workshopKeys = [
    "workshop1",
    "workshop2",
    "workshop3",
    "workshop4",
    "workshop5",
    "workshop6",
    "workshop7",
    "workshop8",
    "workshop9",
    "workshop10",
  ];

  const registeredWorkshopEvents = workshopKeys
    .map((key, index) => {
      if (user?.[key] !== true) return null;
      const w = mockWorkshops[index];
      return {
        id: key,
        kind: "workshop",
        icon: Calendar,
        title: w?.title || `Workshop ${index + 1}`,
        subtitle: w?.club || w?.speaker || "Workshop",
        date: w?.date,
        time: w?.time,
        description: w?.description,
        raw: w,
      };
    })
    .filter(Boolean);

  const registeredEvents = [
    ...(user?.hackathon
      ? [
          {
            id: "hackathon",
            kind: "event",
            icon: Users,
            title: "Hackathon",
            subtitle: user?.team ? "Team registered" : "Registered",
          },
        ]
      : []),
    ...(user?.ctf
      ? [
          {
            id: "ctf",
            kind: "event",
            icon: Shield,
            title: "CTF",
            subtitle: "Team (1-2 members)",
          },
        ]
      : []),
    ...(user?.speaker === true
      ? [
          {
            id: "speaker",
            kind: "event",
            icon: Mic,
            title: "Speaker Session",
            subtitle: "Registered",
          },
        ]
      : []),
    ...registeredWorkshopEvents,
  ];

  // Backward-compatible: if user.speaker is an ID string, show speaker details card
  const speakerId = typeof user?.speaker === "string" ? user.speaker : null;
  const userSpeaker = speakerId ? mockSpeakers.find((s) => s.id === speakerId) : null;

  const cardStyle =
    "rounded-3xl bg-black/80 backdrop-blur-md p-6 md:p-9 border border-white/10 " +
    "transition-all duration-300 ease-out " +
    "hover:border-[#D4AF37]/50 hover:scale-[1.01] " +
    "hover:shadow-[0_0_30px_rgba(212,175,55,0.1)]";

  // Early-bird: active until the end of today (local time)
  const isEarlyBird = (() => {
    const now = new Date();
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    return now <= endOfToday;
  })();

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

            {/* ✅ EVENT PRICING CARD (ADDED) */}
            <div className={cardStyle}>
              <h3 className="text-sm font-bold text-zinc-500 mb-8 tracking-[0.2em] uppercase">
                Event Pricing & Passes
              </h3>

              <div className="space-y-5">
                <PriceRow
                  title="Workshops + Stargazing + CTF"
                  price={isEarlyBird ? "₹200 (Early Bird)" : "₹250"}
                  badge={isEarlyBird ? "EARLY BIRD - Today Only" : "BEST VALUE"}
                  verified={user.workshops_paid && user.ctf_paid}
                  pending={!user.workshops_paid || !user.ctf_paid ? getIsSubmitted("bundle") : false}
                  onPay={() => openPaymentForm("bundle")}
                />

                <PriceRow
                  title="Hackathon"
                  
                  price="₹200 / team (Payment will start soon)"
                  verified={!!user.hackathon_paid}
                  pending={!user.hackathon_paid ? getIsSubmitted("hackathon") : false}
                  // onPay={() => openPaymentForm("hackathon")}
                />

                <PriceRow
                  title="CTF Only (1-2 members)"
                  price="₹75 / team"
                  verified={!!user.ctf_paid}
                  pending={!user.ctf_paid ? getIsSubmitted("ctf") : false}
                  onPay={() => openPaymentForm("ctf")}
                />
              </div>
            </div>

            {/* Registered Events */}
            <div className={`${cardStyle} p-0 overflow-hidden`}>
              <div className="px-8 py-7 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-[#D4AF37]" />
                  <h3 className="text-xl font-['Instrument_Serif'] font-bold text-zinc-100 tracking-wide uppercase">
                    Registered Events
                  </h3>
                </div>
                <div className="text-[10px] font-black bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 rounded-md border border-[#D4AF37]/20">
                  {registeredEvents.length} TOTAL
                </div>
              </div>

              <div className="divide-y divide-white/5">
                {registeredEvents.length > 0 ? (
                  registeredEvents.map((ev) => {
                    const Icon = ev.icon || Calendar;
                    const isWorkshop = ev.kind === "workshop";

                    return (
                      <div
                        key={ev.id}
                        onClick={() => {
                          if (isWorkshop) setSelectedWorkshop(ev.raw);
                        }}
                        className={
                          "px-8 py-7 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 transition-all group " +
                          (isWorkshop
                            ? "hover:bg-white/[0.02] cursor-pointer"
                            : "cursor-default")
                        }
                      >
                        <div className="flex gap-6 items-center">
                          <div className="min-w-[110px]">
                            {isWorkshop ? (
                              <>
                                <p className="text-xs font-bold text-zinc-500 uppercase">{ev.date || "Workshop"}</p>
                                <p className="text-[10px] text-zinc-600">{ev.subtitle}</p>
                              </>
                            ) : (
                              <>
                                <p className="text-xs font-bold text-zinc-500 uppercase">Event</p>
                                <p className="text-[10px] text-zinc-600">Active</p>
                              </>
                            )}
                          </div>
                          <div>
                            <p className="text-lg text-zinc-200 font-medium group-hover:text-[#D4AF37] transition-colors">
                              {ev.title}
                            </p>
                            <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                              <Icon className="h-3 w-3" /> {isWorkshop ? "Workshop" : ev.subtitle}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {isWorkshop && user.workshops_paid && (
                            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                              <CheckCircle2 className="h-3 w-3" /> VERIFIED
                            </div>
                          )}
                          {isWorkshop && (
                            <ChevronRight className="h-5 w-5 text-zinc-700 group-hover:text-zinc-400 transition-all" />
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-20 text-center flex flex-col items-center">
                    <Calendar className="h-10 w-10 text-zinc-800 mb-4" />
                    <p className="text-sm text-zinc-500 font-medium">No events registered.</p>
                    <button 
                      onClick={() => navigate('/workshops')}
                      className="mt-4 text-xs font-bold text-[#D4AF37] hover:underline"
                    >
                      Browse Available Events →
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
                  <InfoBox label="Club" value={selectedWorkshop.club || selectedWorkshop.speaker || "—"} icon={<User />} />
                  <InfoBox label="Schedule" value={selectedWorkshop.time ? `${selectedWorkshop.date} | ${selectedWorkshop.time}` : (selectedWorkshop.date || "TBA")} icon={<Calendar />} />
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

function PriceRow({ title, price, onPay, badge, verified, pending }) {
  const state = verified ? "verified" : pending ? "pending" : "pay";
  const buttonLabel = state === "verified" ? "Verified" : state === "pending" ? "Pending Verification" : "Pay";

  return (
    <div className="flex items-center justify-between bg-white/[0.02] p-5 rounded-2xl border border-white/5 hover:border-[#D4AF37]/40 transition-all">
      <div>
        <p className="text-sm font-semibold text-zinc-200 uppercase tracking-wide">
          {title}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <p className="text-lg font-bold text-[#D4AF37]">{price}</p>
          {badge && (
            <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20">
              {badge}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={onPay}
        disabled={state !== "pay"}
        className={`px-6 py-2 rounded-xl text-xs font-black tracking-widest uppercase transition-all
          ${state === "verified"
            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 cursor-default"
            : state === "pending"
              ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 cursor-default"
              : "bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]/60"}`}
      >
        {buttonLabel}
      </button>
    </div>
  );
}