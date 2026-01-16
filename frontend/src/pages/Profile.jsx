import React, { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.jsx";
import {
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
  User,
  CreditCard,
  MessageCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import { logoutAndNotify, getUserByToken } from "../api/auth.js";
import { mockWorkshops, mockSpeakers } from "@/data/mockData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

  // --- Parallax Effect ---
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

  // --- Load User Data ---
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

      if (ctxUser && mounted) setUser(ctxUser);
    };
    load();
    return () => {
      mounted = false;
    };
  }, [ctxUser]);

  // --- Auth Guard ---
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [loading, isAuthenticated, navigate]);

  // --- Payment Submission Check ---
  useEffect(() => {
    if (!user?.regNo) return;

    const types = ["bundle", "workshops", "ctf", "hackathon"];
    const next = {};
    for (const t of types) {
      const key = getSubmissionKey(t);
      next[t] = key ? localStorage.getItem(key) === "true" : false;
    }

    if (user.workshops_paid && user.ctf_paid) next.bundle = false;
    if (user.workshops_paid) next.workshops = false;
    if (user.ctf_paid) next.ctf = false;
    if (user.hackathon_paid) next.hackathon = false;

    setPaymentSubmissions(next);

    if (user.workshops_paid && user.ctf_paid)
      localStorage.removeItem(getSubmissionKey("bundle"));
    if (user.workshops_paid)
      localStorage.removeItem(getSubmissionKey("workshops"));
    if (user.ctf_paid) localStorage.removeItem(getSubmissionKey("ctf"));
    if (user.hackathon_paid)
      localStorage.removeItem(getSubmissionKey("hackathon"));
  }, [user?.regNo, user?.workshops_paid, user?.ctf_paid, user?.hackathon_paid]);

  const openPaymentForm = (type) => {
    const url = PAYMENT_FORM_URLS[type] || "";
    if (!url) {
      alert(`Payment URL not configured for ${type}`);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    markSubmitted(type, true);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  /* ----------------- DATA MAPPING ----------------- */
  const workshopKeys = Array.from({ length: 10 }, (_, i) => `workshop${i + 1}`);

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

  const speakerId = typeof user?.speaker === "string" ? user.speaker : null;
  const userSpeaker = speakerId
    ? mockSpeakers.find((s) => s.id === speakerId)
    : null;

  // Style constants
  const glassCard =
    "rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl transition-all hover:border-blue-400/30";
  // const isEarlyBird = new Date() <= new Date().setHours(23, 59, 59, 999);
  const isEarlyBird = false;

  // Get User Initial
  const userInitial = (user.fullname || user.fullName || user.username || "?")
    .charAt(0)
    .toUpperCase();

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
        {/* <div className="absolute md:-top-[650px] sm:-top-[800px] -top-[850px] w-[2000px] h-fit pointer-events-none z-0 animate-[slide-down_1.1s_ease-out_forwards]">
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-400 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 shadow-[inset_60px_0_80px_rgba(0,0,0,0.25),inset_-60px_0_80px_rgba(0,0,0,0.25)] animate-[spin-slow_40s_linear_infinite]" />
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-600 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-30 shadow-[inset_50px_0_70px_rgba(0,0,0,0.22),inset_-50px_0_70px_rgba(0,0,0,0.22)] animate-[spin-mid_28s_linear_infinite]" />
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-800 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-[-20deg] shadow-[inset_40px_0_60px_rgba(0,0,0,0.2),inset_-40px_0_60px_rgba(0,0,0,0.2)] animate-[spin-fast_18s_linear_infinite]" />
        </div> */}

        {/* --- MAIN CONTENT --- */}
        <div className="relative z-10 w-full max-w-6xl px-4 py-24 pt-32 flex flex-col gap-8 animate-fade-up">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10">
            <div className="flex items-center gap-6">
              {/* User Initial Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg border-2 border-white/20">
                {userInitial}
              </div>

              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">
                  {user.fullname}
                </h1>
                <div className="flex gap-3 mt-2">
                  <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-medium text-blue-200 border border-white/10 tracking-wider">
                    {user.regNo}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                logoutAndNotify();
                navigate("/");
              }}
              className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 font-semibold"
            >
              <LogOut
                size={18}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Logout
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="space-y-8 h-fit">
              {/* User Info Card */}
              <div className={`${glassCard} p-6`}>
                <h3 className="text-sm font-bold text-blue-300 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <User size={16} /> Academic Info
                </h3>
                <div className="space-y-5">
                  <ContactItem
                    icon={<Mail />}
                    label="Email"
                    value={user.email}
                  />
                  <ContactItem
                    icon={<Hash />}
                    label="Student ID"
                    value={user.regNo}
                  />
                  <ContactItem
                    icon={<BookOpen />}
                    label="Branch/Year"
                    value={`${user.branch} - Year ${user.year}`}
                  />
                </div>
              </div>
              <div className={`${glassCard} p-6`}>
                <h3 className="text-sm font-bold text-blue-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                  Join the Community
                </h3>
                <div className="flex flex-col gap-3">
                  <p className="text-sm text-gray-300">
                    Join the Whatsapp Group for Doubts and Updates
                  </p>
                  <a
                    href="https://chat.whatsapp.com/KjN9FfGLtZd4uuT4vqJoMU"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500 hover:text-white transition-all duration-300 font-semibold"
                  >
                    <MessageCircle size={18} />
                    Join Now
                  </a>
                </div>
              </div>

              {/* Speaker Card (Conditional) */}
              {userSpeaker && (
                <div
                  className={`${glassCard} p-6 border-indigo-500/30 bg-indigo-500/10`}
                >
                  <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Mic size={16} /> Speaker Session
                  </h3>
                  <p className="text-sm text-indigo-100 italic">
                    "{userSpeaker.details}"
                  </p>
                </div>
              )}
            </div>

            {/* Right Column (2 spans wide) */}
            <div className="lg:col-span-2 space-y-8">
              {/* Pricing Card */}
              <div className={`${glassCard} p-8`}>
                <h3 className="text-sm font-bold text-blue-300 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <CreditCard size={16} /> Event Passes
                </h3>

                <div className="space-y-4">
                  <PriceRow
                    title="Workshops + Stargazing + CTF"
                    price={isEarlyBird ? "₹200 (Early Bird)" : "₹250"}
                    badge={isEarlyBird ? "Today Only" : "Best Value"}
                    verified={user.workshops_paid && user.ctf_paid}
                    pending={
                      !user.workshops_paid || !user.ctf_paid
                        ? getIsSubmitted("bundle")
                        : false
                    }
                    onPay={() => openPaymentForm("bundle")}
                  />

                  <PriceRow
                    title="Hackathon (Per Team)"
                    price="₹200"
                    verified={!!user.hackathon_paid}
                    pending={
                      !user.hackathon_paid ? getIsSubmitted("hackathon") : false
                    }
                    onPay={() => openPaymentForm("hackathon")}
                  />

                  <PriceRow
                    title="CTF Only (1-2 Members)"
                    price="₹75"
                    verified={!!user.ctf_paid}
                    pending={!user.ctf_paid ? getIsSubmitted("ctf") : false}
                    onPay={() => openPaymentForm("ctf")}
                  />
                </div>
              </div>

              {/* Registered Events List */}
              <div className={`${glassCard} overflow-hidden`}>
                <div className="px-8 py-6 border-b border-white/10 bg-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Trophy className="text-yellow-400" size={20} />
                    <h3 className="text-lg font-bold text-white uppercase tracking-wide">
                      Registered Events
                    </h3>
                  </div>
                  <span className="text-xs font-bold bg-white/10 px-3 py-1 rounded-full text-gray-300 border border-white/10">
                    {registeredEvents.length} Active
                  </span>
                </div>

                <div className="divide-y divide-white/10">
                  {registeredEvents.length > 0 ? (
                    registeredEvents.map((ev) => {
                      const Icon = ev.icon || Calendar;
                      const isWorkshop = ev.kind === "workshop";

                      return (
                        <div
                          key={ev.id}
                          onClick={() =>
                            isWorkshop && setSelectedWorkshop(ev.raw)
                          }
                          className={`px-8 py-6 flex items-center justify-between transition-colors ${
                            isWorkshop
                              ? "hover:bg-white/5 cursor-pointer group"
                              : ""
                          }`}
                        >
                          <div className="flex items-center gap-5">
                            <div
                              className={`p-3 rounded-xl ${
                                isWorkshop
                                  ? "bg-purple-500/20 text-purple-400"
                                  : "bg-blue-500/20 text-blue-400"
                              }`}
                            >
                              <Icon size={20} />
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
                                {ev.title}
                              </h4>
                              <p className="text-sm text-gray-400 mt-1">
                                {ev.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            {isWorkshop && user.workshops_paid && (
                              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                                <CheckCircle2 size={10} /> VERIFIED
                              </span>
                            )}
                            {isWorkshop && (
                              <ChevronRight
                                size={18}
                                className="text-gray-500 group-hover:text-white transition-colors"
                              />
                            )}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-10 text-center text-gray-400 flex flex-col items-center gap-4">
                      <Calendar size={32} className="opacity-50" />
                      <p>No events registered yet.</p>
                      <button
                        onClick={() => navigate("/workshops")}
                        className="text-blue-400 hover:text-blue-300 text-sm font-semibold underline"
                      >
                        Browse Workshops
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workshop Modal */}
      <Dialog
        open={!!selectedWorkshop}
        onOpenChange={() => setSelectedWorkshop(null)}
      >
        <DialogContent className="bg-zinc-900/95 backdrop-blur-xl border border-white/10 text-white sm:rounded-3xl max-w-lg p-0 overflow-hidden shadow-2xl">
          <DialogHeader className="px-8 py-6 border-b border-white/10 bg-white/5">
            <DialogTitle className="text-sm font-bold text-gray-400 tracking-[0.2em] uppercase">
              Workshop Details
            </DialogTitle>
          </DialogHeader>

          {selectedWorkshop && (
            <div className="p-8 space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-3">
                  {selectedWorkshop.title}
                </h2>
                <p className="text-gray-300 leading-relaxed text-sm">
                  {selectedWorkshop.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Speaker/Club
                  </p>
                  <p className="font-semibold text-white">
                    {selectedWorkshop.club || selectedWorkshop.speaker || "—"}
                  </p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Schedule
                  </p>
                  <p className="font-semibold text-white">
                    {selectedWorkshop.time
                      ? `${selectedWorkshop.date} | ${selectedWorkshop.time}`
                      : selectedWorkshop.date || "TBA"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ----------------- SUB-COMPONENTS ----------------- */

function ContactItem({ icon, label, value }) {
  return (
    <div className="flex gap-4 items-center group">
      <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 group-hover:border-blue-500/50 group-hover:text-blue-400 text-gray-400 transition-all">
        {icon && React.cloneElement(icon, { size: 18 })}
      </div>
      <div>
        <p className="text-sm font-medium text-white break-all">{value}</p>
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-0.5">
          {label}
        </p>
      </div>
    </div>
  );
}

function PriceRow({ title, price, onPay, badge, verified, pending }) {
  const state = verified ? "verified" : pending ? "pending" : "pay";

  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-all group">
      <div>
        <p className="text-sm font-semibold text-white group-hover:text-blue-200 transition-colors">
          {title}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <p className="text-lg font-bold text-yellow-400">{price}</p>
          {badge && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-yellow-400/10 text-yellow-400 border border-yellow-400/20">
              {badge}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={onPay}
        disabled={state !== "pay"}
        className={`px-5 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-all shadow-lg
          ${
            state === "verified"
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default"
              : state === "pending"
                ? "bg-amber-500/20 text-amber-400 border border-amber-500/30 cursor-default"
                : "bg-blue-600 text-white hover:bg-blue-500 shadow-blue-900/20 hover:-translate-y-0.5"
          }`}
      >
        {state === "verified"
          ? "Verified"
          : state === "pending"
            ? "Pending"
            : "Pay Now"}
      </button>
    </div>
  );
}
