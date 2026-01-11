import { useState, useEffect } from "react";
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
  CreditCard,
  ChevronRight,
  Hash,
  Mail,
  CheckCircle2,
  AlertCircle,
  Clock,
  Users,
  Trophy,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import { logoutAndNotify, getUserByToken } from "../api/auth.js";
import { mockWorkshops, mockSpeakers } from "@/data/mockData";

export default function Profile() {
  const navigate = useNavigate();
  const { user: ctxUser, loading, isAuthenticated } = useAuth();
  const [user, setUser] = useState(null);
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (ctxUser) {
        if (mounted) setUser(ctxUser);
        return;
      }

      // If not in context yet but token exists, try fetching
      try {
        const token = localStorage.getItem('authToken');
        if (token) {
          const res = await getUserByToken(token);
          if (mounted && res.user) setUser(res.user);
          console.log("Fetched user by token for profile", res.user);
        }
      } catch (e) {
        // ignore
      }
    };
    load();
    return () => { mounted = false };
  }, [ctxUser]);

  useEffect(() => {
    // If not authenticated after loading, redirect to login
    if (!loading && !isAuthenticated) {
      navigate('/login');
    }
  }, [loading, isAuthenticated, navigate]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-sm text-zinc-400">Loading profile...</div>
      </div>
    );
  }

  const registeredWorkshops = (
    user.paymentStatus?.workshops ? user.workshops : []
  )
    .map((id) => mockWorkshops.find((w) => w.id === id))
    .filter(Boolean);

  const userSpeaker = user.speaker
    ? mockSpeakers.find((s) => s.id === user.speaker)
    : null;

  const card =
    "rounded-2xl bg-black p-7 border border-white/20 " +
    "transition-all duration-300 ease-out " +
    "hover:border-[#D4AF37] hover:scale-[1.015] " +
    "hover:shadow-[0_0_0_1px_rgba(212,175,55,0.6),0_0_25px_rgba(212,175,55,0.25)]";

  return (
    <div className="min-h-screen font-pixel text-zinc-100 px-4 sm:px-6 py-12 relative overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: 'url("/profile-bg2.jpg")' }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      </div>

      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex items-center gap-6">
            <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 flex items-center justify-center shadow-lg">
              <User className="h-9 w-9 text-zinc-300" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-white">
                {user.fullname}
              </h1>
              <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
                <span>{user.regNo}</span>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={() => { logoutAndNotify(); navigate('/'); }}
            className="px-5 py-2 rounded-lg border border-red-500/60
text-xs text-red-400
hover:bg-red-500/10 hover:border-red-400
hover:shadow-[0_0_12px_rgba(239,68,68,0.35)]
transition flex items-center gap-2"
          >
            <LogOut className="h-3 w-3" />
            Logout
          </button>
        </div>
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* LEFT COLUMN */}
          <div className="space-y-8 sticky top-10">
            {/* Contact */}
            <div className={card}>
              <h3 className="text-[10px] tracking-widest text-zinc-400 mb-6">
                CONTACT
              </h3>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <Mail className="h-3 w-3 text-zinc-500 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-200">{user.email}</p>
                    <p className="text-[10px] text-zinc-600">Email</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Hash className="h-3 w-3 text-zinc-500 mt-1" />
                  <div>
                    <p className="text-xs text-zinc-200">{user.regNo}</p>
                    <p className="text-[10px] text-zinc-600">Student ID</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className={card}>
              <h3 className="text-[10px] tracking-widest text-zinc-400 mb-6">
                STATUS
              </h3>

              <div className="space-y-4">
                <StatusRow
                  icon={<Shield className="h-3 w-3" />}
                  label="CTF"
                  active={user.paymentStatus?.ctf}
                />
                <StatusRow
                  icon={<Trophy className="h-3 w-3" />}
                  label="Hackathon"
                  active={user.paymentStatus?.hackathon}
                />
                {userSpeaker && (
                  <div className="flex justify-between items-center border-t border-white/5 pt-4">
                    <div className="flex items-center gap-2">
                      <Mic className="h-3 w-3" />
                      <span className="text-xs">Speaker</span>
                    </div>
                    <span className="text-[10px] text-indigo-400">ACTIVE</span>
                  </div>
                )}
              </div>
            </div>

            {/* Help */}
            <div className="text-center">
              <p className="text-xs text-zinc-400 mb-2">Need help?</p>
              <a
                href="tel:9845780894"
                className="inline-block px-4 py-1 rounded-full border border-white/10 text-xs hover:bg-white/10 transition"
              >
                9845780894
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 space-y-8">
            {/* Payment */}
            <div className={card}>
              <PaymentSection user={user} />
            </div>

            {/* Workshops */}
            <div className={`${card} p-0`}>
              <div className="px-7 py-5 border-b border-white/10 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <h3 className="text-xs tracking-widest">WORKSHOPS</h3>
              </div>

              <div className="divide-y divide-white/5">
                {registeredWorkshops.length ? (
                  registeredWorkshops.map((w) => (
                    <div
                      key={w.id}
                      onClick={() => setSelectedWorkshop(w)}
                      className="px-7 py-5 flex justify-between items-center
           hover:bg-[#D4AF37]/10
           hover:pl-9
           transition-all duration-300 cursor-pointer"
                    >
                      <div className="flex gap-6">
                        <div className="text-[10px] text-zinc-500">
                          <p>{w.date}</p>
                          <p>{w.time}</p>
                        </div>
                        <p className="text-xs text-zinc-200">{w.title}</p>
                      </div>
                      <ChevronRight className="h-3 w-3 text-zinc-500" />
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-xs text-zinc-500">
                    No workshops registered
                  </div>
                )}
              </div>
            </div>

            {/* Speaker */}
            {userSpeaker && (
              <div className={card}>
                <div className="flex gap-5">
                  <Mic className="h-5 w-5 text-indigo-400" />
                  <div>
                    <h3 className="text-xs tracking-widest">SPEAKER SESSION</h3>
                    <p className="text-xs text-zinc-400 mt-2">
                      {userSpeaker.details}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Workshop Dialog */}
        <Dialog
          open={!!selectedWorkshop}
          onOpenChange={() => setSelectedWorkshop(null)}
        >
          <DialogContent className="bg-zinc-900 border-white/10 sm:rounded-3xl max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xs tracking-widest">
                WORKSHOP DETAILS
              </DialogTitle>
            </DialogHeader>

            {selectedWorkshop && (
              <div className="space-y-6 text-xs">
                <p className="text-sm text-white">{selectedWorkshop.title}</p>
                <p className="text-zinc-400">{selectedWorkshop.description}</p>

                <div className="grid grid-cols-2 gap-4">
                  <Info label="Speaker" value={selectedWorkshop.speaker} />
                  <Info label="Time" value={selectedWorkshop.time} />
                  <Info label="Date" value={selectedWorkshop.date} />
                  <Info
                    label="Capacity"
                    value={`${selectedWorkshop.registrations} / ${selectedWorkshop.capacity}`}
                  />
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

/* Helper Components */

function StatusRow({ icon, label, active }) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      {active ? (
        <span className="text-[10px] text-emerald-400">REGISTERED</span>
      ) : (
        <span className="text-[10px] text-zinc-500">NOT REGISTERED</span>
      )}
    </div>
  );
}

function PaymentSection({ user }) {
  const unpaid = [];
  const paid = [];

  if (!user.paymentStatus?.workshops) unpaid.push("Workshops");
  else paid.push("Workshops");

  if (!user.paymentStatus?.ctf) unpaid.push("CTF");
  else paid.push("CTF");

  if (!user.paymentStatus?.hackathon) unpaid.push("Hackathon");
  else paid.push("Hackathon");

  return (
    <div className="space-y-4">
      {unpaid.length > 0 && (
        <div className="flex justify-between items-center gap-6">
          <div>
            <p className="text-sm text-white mb-1">Payment Pending</p>
            <p className="text-xs text-zinc-400">{unpaid.join(", ")}</p>
          </div>
          <button className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs flex items-center gap-2">
            <CreditCard className="h-3 w-3" />
            Pay Now
          </button>
        </div>
      )}
      {paid.length > 0 && (
        <div className="flex items-center gap-2 text-emerald-400 text-xs">
          <CheckCircle2 className="h-4 w-4" />
          Paid: {paid.join(", ")}
        </div>
      )}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="p-3 bg-white/5 rounded-xl">
      <p className="text-[10px] text-zinc-500">{label}</p>
      <p className="text-sm text-zinc-200">{value}</p>
    </div>
  );
}
