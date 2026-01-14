import { useEffect, useState, useRef } from "react";
import {
  approveRequest,
  rejectRequest,
  getUserTeamByEmail,
  removeMember,
  leaveTeam,
  toggleVisibility,
  updateDescription,
} from "@/api/hackathon";
import Navbar from "./Navbar";
import Footer from "./Footer";
import {
  Users,
  Settings,
  LogOut,
  Crown,
  Copy,
  Check,
  X,
  Globe,
  Lock,
  Edit2,
  Save,
  Trash2,
} from "lucide-react";

const SPACE_BG = "starsbg.jpg";

export default function TeamDashboard(props) {
  const { user } = props;
  const [team, setTeam] = useState(null);
  const [isLeader, setIsLeader] = useState(false);
  const [loading, setLoading] = useState(true);

  // Edit States
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const [descInput, setDescInput] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  // --- Parallax Logic (No Blobs) ---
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

  // --- Data Loading ---
  const loadTeamData = async () => {
    try {
      setLoading(true);
      const res = await getUserTeamByEmail(user.email);
      if (res.success && res.team) {
        setTeam(res.team);
        console.log(res.team);
        setDescInput(res.team.description || "");
        if (user && res.team.leader.email === user.email) {
          setIsLeader(true);
        }
      }
    } catch (e) {
      console.log(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadTeamData();
  }, [user]);

  // --- Handlers ---

  const handleCopyId = () => {
    // Fallback to teamId if id is missing, or vice versa
    const idToCopy = team.teamId || team.id;
    navigator.clipboard.writeText(idToCopy);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleVisibilityToggle = async () => {
    if (!isLeader) return;
    const newStatus = team.visibility === "public" ? "private" : "public";
    try {
      await toggleVisibility({
        teamId: team.teamId,
        leaderEmail: user.email,
        visibility: newStatus,
      });
      // Optimistic update
      setTeam((prev) => ({ ...prev, visibility: newStatus }));
    } catch (e) {
      console.error("Error toggling visibility", e);
    }
  };

  const handleDescriptionUpdate = async () => {
    try {
      await updateDescription({
        teamId: team.teamId,
        leaderEmail: user.email,
        description: descInput,
      });
      setTeam((prev) => ({ ...prev, description: descInput }));
      setIsEditingDesc(false);
    } catch (e) {
      console.error("Error updating description", e);
    }
  };

  const handleLeaveTeam = async () => {
    if (
      isLeader &&
      !window.confirm(
        "As the leader, leaving will DISSOLVE the team. Are you sure?"
      )
    ) {
      return;
    }
    if (
      !isLeader &&
      !window.confirm("Are you sure you want to leave this team?")
    ) {
      return;
    }

    try {
      const res = await leaveTeam({ email: user.email });
      if (res.success) {
        window.location.reload();
      } else {
        alert(res.message || "Failed to leave team");
      }
    } catch (e) {
      console.error("Error leaving team", e);
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm("Are you sure you want to remove this member?")) return;
    try {
      const res = await removeMember({
        teamId: team.teamId, // FIXED: was team._id
        userId: memberId,
        leaderEmail: user.email,
      });
      if (res.success) {
        setTeam((prev) => ({
          ...prev,
          members: prev.members.filter((m) => m._id !== memberId),
        }));
      } else {
        alert(res.message || "Failed to remove member");
      }
    } catch (e) {
      console.error("Error removing member", e);
    }
  };

  const handleApprove = async (request) => {
    try {
      const res = await approveRequest({
        teamId: team.teamId, // FIXED: was team._id
        userId: request._id,
        leaderEmail: user.email,
      });
      if (res.success) {
        loadTeamData(); // Refresh to show new member
      } else {
        alert(res.message || "Failed to approve request");
      }
    } catch (e) {
      console.error(e.message);
      alert("An error occurred while approving");
    }
  };

  const handleReject = async (request) => {
    try {
      const res = await rejectRequest({
        teamId: team.teamId, // FIXED: was team._id
        userId: request._id,
        leaderEmail: user.email,
      });
      if (res.success) {
        setTeam((prev) => ({
          ...prev,
          joinRequests: prev.joinRequests.filter(
            (req) => req._id !== request._id
          ),
        }));
      } else {
        alert(res.message || "Failed to reject request");
      }
    } catch (e) {
      console.error(e.message);
      alert("An error occurred while rejecting");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading Mission Control...
      </div>
    );
  if (!team) return null;

  return (
    <>
      <Navbar />
      <div className="relative w-full min-h-screen overflow-x-hidden text-white font-['Inter'] flex flex-col items-center pt-20">
        {/* --- BACKGROUND (No Blobs) --- */}
        <div
          ref={bgRef}
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `url(${SPACE_BG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="fixed inset-0 bg-black/60 pointer-events-none z-0"></div>

        {/* --- DASHBOARD CONTENT --- */}
        <div className="relative z-10 w-full max-w-6xl px-4 py-24 flex flex-col gap-8">
          {/* Header Card */}
          <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 animate-fade-up">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-5xl font-bold text-white">
                  {team.teamName}
                </h1>
                {isLeader && (
                  <span className="bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <Crown size={12} /> Leader View
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-gray-300">
                <span className="font-mono bg-black/30 px-3 py-1 rounded-lg border border-white/10">
                  {team.teamId}
                </span>
                <button
                  onClick={handleCopyId}
                  className="hover:text-white transition-colors"
                >
                  {copySuccess ? (
                    <Check size={16} className="text-green-400" />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              {isLeader && (
                <button
                  onClick={handleVisibilityToggle}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                    team.visibility === "public"
                      ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-300"
                      : "bg-purple-500/20 border-purple-500/30 text-purple-300"
                  }`}
                >
                  {team.visibility === "public" ? (
                    <Globe size={18} />
                  ) : (
                    <Lock size={18} />
                  )}
                  <span className="capitalize">{team.visibility}</span>
                </button>
              )}

              <button
                onClick={handleLeaveTeam}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all"
              >
                <LogOut size={18} />
                {isLeader ? "Dissolve Team" : "Leave Team"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT COL: Description & Requests */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              {/* Description Card */}
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 animate-fade-up">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Settings size={20} className="text-blue-400" />
                    Team Description
                  </h2>
                  {isLeader && !isEditingDesc && (
                    <button
                      onClick={() => setIsEditingDesc(true)}
                      className="text-gray-400 hover:text-white p-2"
                    >
                      <Edit2 size={16} />
                    </button>
                  )}
                </div>

                {isEditingDesc ? (
                  <div className="flex flex-col gap-3">
                    <textarea
                      value={descInput}
                      onChange={(e) => setDescInput(e.target.value)}
                      className="w-full bg-black/40 border border-white/20 rounded-xl p-4 text-gray-200 focus:outline-none focus:border-blue-500/50"
                      rows={3}
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => setIsEditingDesc(false)}
                        className="px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleDescriptionUpdate}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-semibold transition"
                      >
                        <Save size={14} /> Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-300 leading-relaxed">
                    {team.description || "No description provided yet."}
                  </p>
                )}
              </div>

              {/* Join Requests (Leader Only) */}
              {isLeader &&
                team.joinRequests &&
                team.joinRequests.length > 0 && (
                  <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 animate-fade-up">
                    <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                      <Users size={20} className="text-green-400" />
                      Join Requests
                      <span className="bg-white/20 text-xs px-2 py-1 rounded-full">
                        {team.joinRequests.length}
                      </span>
                    </h2>

                    <div className="grid gap-4">
                      {team.joinRequests.map((req) => (
                        <div
                          key={req._id}
                          className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold">
                              {req.name[0]}
                            </div>
                            <div>
                              <h4 className="font-semibold">{req.name}</h4>
                              <p className="text-xs text-gray-400">
                                {req.email}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApprove(req)}
                              className="p-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white transition"
                            >
                              <Check size={18} />
                            </button>
                            <button
                              onClick={() => handleReject(req)}
                              className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition"
                            >
                              <X size={18} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>

            {/* RIGHT COL: Members List */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 h-fit animate-fade-up delay-100">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Users size={20} className="text-purple-400" />
                Team Members
              </h2>

              <div className="space-y-4">
                {team.members.map((member) => (
                  <div
                    key={member._id}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-sm font-bold">
                        {member.name[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm md:text-base">
                            {member.name}
                          </span>
                          {team.leader._id === member._id && (
                            <Crown size={12} className="text-yellow-400" />
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{member.email}</p>
                      </div>
                    </div>

                    {/* Remove Button (Leader Only, can't remove self) */}
                    {isLeader && team.leader._id !== member._id && (
                      <button
                        onClick={() => handleRemoveMember(member._id)}
                        className="text-gray-500 hover:text-red-400 transition p-2"
                        title="Remove Member"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
