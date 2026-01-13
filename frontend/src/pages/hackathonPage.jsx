import React, { useEffect, useMemo, useState } from "react";
import {
  approveRequest,
  checkLeader,
  createTeam,
  getPublicTeams,
  getUserTeamByEmail,
  joinTeam,
  joinTeamById,
  leaveTeam,
  rejectRequest,
  removeMember,
  sendJoinRequest,
  toggleVisibility,
  updateDescription,
} from "../api/hackathon.js";

import { getCurrentUser, login, logout } from "../api/auth.js";
import { registerForEvent } from "../api/events.js";

// ---------- UI helpers ----------
function Badge({ children }) {
  return (
    <span
      style={{
        fontSize: 12,
        padding: "4px 8px",
        borderRadius: 999,
        border: "1px solid rgba(255,255,255,0.15)",
        opacity: 0.9,
      }}
    >
      {children}
    </span>
  );
}

function Card({ title, children, right }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 16,
        padding: 16,
        boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <h3 style={{ margin: 0, fontSize: 18 }}>{title}</h3>
        <div style={{ marginLeft: "auto" }}>{right}</div>
      </div>
      <div style={{ marginTop: 12 }}>{children}</div>
    </div>
  );
}

export default function HackathonPage() {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [hackathonAccess, setHackathonAccess] = useState(false);

  const [publicTeams, setPublicTeams] = useState([]);
  const [myTeam, setMyTeam] = useState(null);

  const [leaderInfo, setLeaderInfo] = useState(null);
  const [leaderTeamMongoId, setLeaderTeamMongoId] = useState("");

  const [createForm, setCreateForm] = useState({
    teamName: "",
    visibility: "public",
    description: "",
  });

  const [leaderTools, setLeaderTools] = useState({
    visibility: "public",
    description: "",
    approveUserId: "",
    rejectUserId: "",
    removeUserId: "",
  });

  const [pendingRequests, setPendingRequests] = useState([]);

  const [joinTeamByIdForm, setJoinTeamByIdForm] = useState({
    teamId: "",
  });

  // ✅ user state (so UI updates after login)
  const [user, setUser] = useState(() => getCurrentUser());
  const email = user?.email || "";

  // ✅ login form
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  const clearAlerts = () => {
    setErr("");
    setMsg("");
  };

  const refresh = async () => {
    clearAlerts();
    setLoading(true);
    try {
      const [teamsRes, teamRes] = await Promise.allSettled([
        getPublicTeams(),
        email ? getUserTeamByEmail(email) : Promise.resolve(null),
      ]);

      if (teamsRes.status === "fulfilled") {
        console.log("Public teams fetched:", teamsRes.value);
        setPublicTeams(teamsRes.value?.teams || []);
      } else {
        console.error("Failed to fetch public teams:", teamsRes.reason);
      }

      if (teamRes.status === "fulfilled") {
        if (teamRes.value?.success) setMyTeam(teamRes.value.team);
        else setMyTeam(null);
      } else {
        setMyTeam(null);
      }

      // Check if user has hackathon access
      if (user) {
        setHackathonAccess(user.hackathon || false);
      }
    } catch (e) {
      setErr(e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email]); // ✅ refresh again when user logs in/out

  // ✅ LOGIN handler
  const onLogin = async (e) => {
    e.preventDefault();
    clearAlerts();
    setLoading(true);
    try {
      const res = await login(loginForm.email, loginForm.password);
      // login() already stores token + user in localStorage
      const freshUser = getCurrentUser();
      setUser(freshUser);

      // Check hackathon access
      setHackathonAccess(freshUser?.hackathon || false);

      setMsg("Logged in successfully");
      setLoginForm({ email: "", password: "" });
      await refresh();
    } catch (e2) {
      setErr(e2.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOGOUT handler
  const onLogout = async () => {
    clearAlerts();
    logout();
    setUser(null);
    setMyTeam(null);
    setLeaderInfo(null);
    setLeaderTeamMongoId("");
    setHackathonAccess(false);
    setMsg("Logged out");
    await refresh();
  };

  const onRegisterForHackathon = async () => {
    clearAlerts();
    setLoading(true);
    try {
      const res = await registerForEvent(user.regNo, "hackathon");
      setMsg(res.message || "Registered for hackathon");
      // Update user state
      const freshUser = getCurrentUser();
      if (res.user) {
        localStorage.setItem("user", JSON.stringify(res.user));
        setUser(res.user);
        setHackathonAccess(res.user.hackathon || false);
      }
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onCreateTeam = async (e) => {
    e.preventDefault();
    clearAlerts();
    setLoading(true);
    try {
      const res = await createTeam({
        teamName: createForm.teamName,
        email,
        visibility: createForm.visibility,
        description: createForm.description,
      });
      setMsg(res.message || "Team created");
      setCreateForm({ teamName: "", visibility: "public", description: "" });
      await refresh();
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setLoading(false);
    }
  };

  const onJoinTeam = async (teamMongoId) => {
    clearAlerts();
    setLoading(true);
    try {
      const res = await joinTeam(teamMongoId, email);
      setMsg(res.message || "Joined team");
      if (res?.message && res.message.toLowerCase().includes("request")) {
        setPendingRequests((s) =>
          s.includes(teamMongoId) ? s : [...s, teamMongoId]
        );
      }
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onJoinTeamById = async (e) => {
    e.preventDefault();
    clearAlerts();
    setLoading(true);
    try {
      // Use the correct API function that handles team IDs properly
      const res = await joinTeam(joinTeamByIdForm.teamId.trim(), email);
      setMsg(res.message || "Joined team");
      // If backend treated this as a join request (private team), mark pending by team code
      if (res?.message && res.message.toLowerCase().includes("request")) {
        const code = joinTeamByIdForm.teamId.trim();
        setPendingRequests((s) => (s.includes(code) ? s : [...s, code]));
      }
      setJoinTeamByIdForm({ teamId: "" });
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onRequestJoin = async (teamMongoId) => {
    clearAlerts();
    setLoading(true);
    try {
      if (!user?._id) {
        throw new Error(
          "User ID missing in localStorage. Ensure login stores user._id"
        );
      }
      const res = await sendJoinRequest(teamMongoId, user._id);
      setMsg(res.message || "Request sent");
      if (res?.success) {
        setPendingRequests((s) =>
          s.includes(teamMongoId) ? s : [...s, teamMongoId]
        );
      }
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onLeaveTeam = async () => {
    clearAlerts();
    setLoading(true);
    try {
      const res = await leaveTeam(email);
      setMsg(res.message || "Left team");
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onCheckLeader = async () => {
    clearAlerts();
    setLoading(true);
    try {
      const res = await checkLeader(email);
      setLeaderInfo(res);
      if (res?.isLeader && myTeam?.id) setLeaderTeamMongoId(myTeam.id);
      setMsg("Leader status fetched");
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onToggleVisibility = async () => {
    clearAlerts();
    setLoading(true);
    try {
      if (!leaderTeamMongoId)
        throw new Error("No team Mongo _id found. Load My Team first.");
      const res = await toggleVisibility({
        teamId: leaderTeamMongoId,
        leaderEmail: email,
        visibility: leaderTools.visibility,
      });
      setMsg(res.message || "Visibility updated");
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onUpdateDescription = async () => {
    clearAlerts();
    setLoading(true);
    try {
      if (!leaderTeamMongoId)
        throw new Error("No team Mongo _id found. Load My Team first.");
      const res = await updateDescription({
        teamId: leaderTeamMongoId,
        leaderEmail: email,
        description: leaderTools.description,
      });
      setMsg(res.message || "Description updated");
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveRequest = async (userId) => {
    clearAlerts();
    setLoading(true);
    try {
      const teamId = leaderTeamMongoId || myTeam?.id;
      if (!teamId) throw new Error("No team Mongo _id found.");
      const res = await approveRequest({
        teamId,
        userId,
        leaderEmail: email,
      });
      setMsg(res.message || "Approved");
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRejectRequest = async (userId) => {
    clearAlerts();
    setLoading(true);
    try {
      const teamId = leaderTeamMongoId || myTeam?.id;
      if (!teamId) throw new Error("No team Mongo _id found.");
      const res = await rejectRequest({
        teamId,
        userId,
        leaderEmail: email,
      });
      setMsg(res.message || "Rejected");
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onApprove = async () => {
    clearAlerts();
    setLoading(true);
    try {
      if (!leaderTeamMongoId) throw new Error("No team Mongo _id found.");
      const res = await approveRequest({
        teamId: leaderTeamMongoId,
        userId: leaderTools.approveUserId,
        leaderEmail: email,
      });
      setMsg(res.message || "Approved");
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onReject = async () => {
    clearAlerts();
    setLoading(true);
    try {
      if (!leaderTeamMongoId) throw new Error("No team Mongo _id found.");
      const res = await rejectRequest({
        teamId: leaderTeamMongoId,
        userId: leaderTools.rejectUserId,
        leaderEmail: email,
      });
      setMsg(res.message || "Rejected");
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const onRemove = async () => {
    clearAlerts();
    setLoading(true);
    try {
      if (!leaderTeamMongoId) throw new Error("No team Mongo _id found.");
      const res = await removeMember({
        teamId: leaderTeamMongoId,
        userId: leaderTools.removeUserId,
        leaderEmail: email,
      });
      setMsg(res.message || "Removed member");
      await refresh();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "white",
        background:
          "radial-gradient(1200px 800px at 20% 0%, rgba(0,255,150,0.10), transparent 60%), #0b0f17",
        padding: 24,
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <header style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <h1 style={{ margin: 0, fontSize: 30 }}>Hackathon Teams</h1>
          <div style={{ marginLeft: "auto", opacity: 0.8 }}>
            {email ? <Badge>{email}</Badge> : <Badge>Not logged in</Badge>}
          </div>
        </header>

        {/* ✅ LOGIN / LOGOUT CARD */}
        <div style={{ marginTop: 16 }}>
          <Card
            title="Login"
            right={
              email ? (
                <button
                  onClick={onLogout}
                  disabled={loading}
                  style={btnDanger()}
                >
                  Logout
                </button>
              ) : null
            }
          >
            {email ? (
              <div style={{ opacity: 0.8 }}>
                You are logged in as <b>{email}</b>.
                {!hackathonAccess && (
                  <div style={{ color: "#ff5050", marginTop: 8 }}>
                    ⚠️ You need to register for the hackathon event to create or
                    join teams.
                    <div style={{ marginTop: 8 }}>
                      <button
                        onClick={onRegisterForHackathon}
                        disabled={loading}
                        style={btnPrimary()}
                      >
                        {loading ? "Registering..." : "Register for Hackathon"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={onLogin} style={{ display: "grid", gap: 10 }}>
                <input
                  value={loginForm.email}
                  onChange={(e) =>
                    setLoginForm((s) => ({ ...s, email: e.target.value }))
                  }
                  placeholder="Email"
                  style={input()}
                />
                <input
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm((s) => ({ ...s, password: e.target.value }))
                  }
                  placeholder="Password"
                  type="password"
                  style={input()}
                />
                <button disabled={loading} style={btnPrimary()}>
                  {loading ? "Logging in..." : "Login"}
                </button>
                <small style={{ opacity: 0.7 }}>
                  Login is required to create/join teams because your API uses
                  stored user email/token.
                </small>
              </form>
            )}
          </Card>
        </div>

        <p style={{ opacity: 0.75, marginTop: 16 }}>
          Create a team, join a public team, or request to join. (Backend
          enforces payment via <code>user.hackathon</code>.)
        </p>

        {(err || msg) && (
          <div
            style={{
              marginTop: 12,
              padding: 12,
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.12)",
              background: err
                ? "rgba(255,80,80,0.12)"
                : "rgba(80,255,160,0.12)",
            }}
          >
            <b>{err ? "Error: " : "Success: "}</b>
            {err || msg}
          </div>
        )}

        <div
          style={{
            marginTop: 20,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          <Card
            title="My Team"
            right={
              <button onClick={refresh} disabled={loading} style={btn()}>
                {loading ? "Loading..." : "Refresh"}
              </button>
            }
          >
            {!email ? (
              <div style={{ opacity: 0.75 }}>Login to view your team.</div>
            ) : !myTeam ? (
              <div style={{ opacity: 0.75 }}>
                You are not part of any team yet.
                {!hackathonAccess && (
                  <div style={{ color: "#ff5050", marginTop: 8 }}>
                    ⚠️ You need to register for the hackathon event to create or
                    join teams.
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Badge>{myTeam.teamName}</Badge>
                  <Badge>{myTeam.teamId}</Badge>
                  <Badge>{myTeam.visibility}</Badge>
                  <Badge>
                    {myTeam.isRegistered ? "Registered" : "Not Registered"}
                  </Badge>
                </div>
                <div style={{ opacity: 0.85 }}>
                  <b>Description:</b> {myTeam.description || "—"}
                </div>
                <div style={{ opacity: 0.85 }}>
                  <b>Leader:</b>{" "}
                  {myTeam.leader?.fullname ||
                    myTeam.leader?.username ||
                    myTeam.leader?.email}
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={onLeaveTeam}
                    disabled={loading}
                    style={btnDanger()}
                  >
                    Leave Team
                  </button>
                </div>
              </div>
            )}
          </Card>

          <Card title="Create Team">
            {!email ? (
              <div style={{ opacity: 0.75 }}>Login to create a team.</div>
            ) : !hackathonAccess ? (
              <div style={{ opacity: 0.75 }}>
                <div style={{ color: "#ff5050", marginBottom: 12 }}>
                  ⚠️ You need to register for the hackathon event to create
                  teams.
                </div>
                <p>
                  To participate in the hackathon and create teams, you need to:
                </p>
                <ol style={{ paddingLeft: 20 }}>
                  <li>Complete the hackathon registration process</li>
                  <li>Make the required payment</li>
                  <li>Return to this page to create your team</li>
                </ol>
              </div>
            ) : myTeam ? (
              <div style={{ opacity: 0.75 }}>
                You are already part of a team. Leave your current team to
                create a new one.
              </div>
            ) : (
              <form
                onSubmit={onCreateTeam}
                style={{ display: "grid", gap: 10 }}
              >
                <input
                  value={createForm.teamName}
                  onChange={(e) =>
                    setCreateForm((s) => ({ ...s, teamName: e.target.value }))
                  }
                  placeholder="Team name"
                  style={input()}
                />
                <select
                  value={createForm.visibility}
                  onChange={(e) =>
                    setCreateForm((s) => ({ ...s, visibility: e.target.value }))
                  }
                  style={input()}
                >
                  <option value="public">public</option>
                  <option value="private">private</option>
                </select>
                <textarea
                  value={createForm.description}
                  onChange={(e) =>
                    setCreateForm((s) => ({
                      ...s,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Team description (optional)"
                  style={{ ...input(), minHeight: 90 }}
                />
                <button
                  disabled={loading || !email || !createForm.teamName.trim()}
                  style={btnPrimary()}
                >
                  {loading ? "Creating..." : "Create Team"}
                </button>
                <small style={{ opacity: 0.7 }}>
                  Create your hackathon team. Team name is required.
                </small>
              </form>
            )}
          </Card>
        </div>

        <div style={{ marginTop: 16 }}>
          <Card title="Public Teams">
            {publicTeams.length === 0 ? (
              <div style={{ opacity: 0.75 }}>No public teams yet.</div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {publicTeams.map((t) => (
                  <div
                    key={t._id}
                    style={{
                      padding: 14,
                      borderRadius: 14,
                      border: "1px solid rgba(255,255,255,0.10)",
                      background: "rgba(0,0,0,0.18)",
                      display: "grid",
                      gap: 6,
                    }}
                  >
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <Badge>{t.teamName}</Badge>
                      <Badge>{t.teamId}</Badge>
                      <Badge>{t.visibility}</Badge>
                      <Badge>{(t.members?.length || 0) + "/4 members"}</Badge>
                    </div>

                    <div style={{ opacity: 0.85 }}>
                      <b>Leader:</b>{" "}
                      {t.leader?.fullname ||
                        t.leader?.fullName ||
                        t.leader?.username ||
                        t.leader?.email ||
                        "—"}
                    </div>

                    <div style={{ opacity: 0.85 }}>
                      <b>Description:</b> {t.description || "—"}
                    </div>

                    {!myTeam && (
                      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                        {pendingRequests.includes(t._id) ? (
                          <button disabled style={{ ...btn(), opacity: 0.6 }}>
                            Pending
                          </button>
                        ) : (
                          <button
                            onClick={() => onJoinTeam(t._id)}
                            disabled={loading || !email || !hackathonAccess}
                            style={btnPrimary()}
                          >
                            Join Team
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div style={{ marginTop: 16 }}>
          <Card title="Join Team by ID">
            {!email ? (
              <div style={{ opacity: 0.75 }}>Login to join a team.</div>
            ) : !hackathonAccess ? (
              <div style={{ opacity: 0.75 }}>
                <div style={{ color: "#ff5050", marginBottom: 12 }}>
                  ⚠️ You need to register for the hackathon event to join teams.
                </div>
                <p>
                  To participate in the hackathon and join teams, you need to:
                </p>
                <ol style={{ paddingLeft: 20 }}>
                  <li>Complete the hackathon registration process</li>
                  <li>Make the required payment</li>
                  <li>Return to this page to join a team</li>
                </ol>
              </div>
            ) : myTeam ? (
              <div style={{ opacity: 0.75 }}>
                You are already part of a team. Leave your current team to join
                another.
              </div>
            ) : (
              <form
                onSubmit={onJoinTeamById}
                style={{ display: "grid", gap: 10 }}
              >
                <input
                  value={joinTeamByIdForm.teamId}
                  onChange={(e) =>
                    setJoinTeamByIdForm((s) => ({
                      ...s,
                      teamId: e.target.value,
                    }))
                  }
                  placeholder="Enter team ID (e.g. TEAM-ABC123)"
                  style={input()}
                />
                {pendingRequests.includes(joinTeamByIdForm.teamId.trim()) ? (
                  <button disabled style={{ ...btn(), opacity: 0.6 }}>
                    Pending
                  </button>
                ) : (
                  <button
                    disabled={
                      loading || !email || !joinTeamByIdForm.teamId.trim()
                    }
                    style={btnPrimary()}
                  >
                    {loading ? "Joining..." : "Join Team"}
                  </button>
                )}
                <small style={{ opacity: 0.7 }}>
                  Click "Join Team" to send a join request to the team leader
                  for approval.
                </small>
              </form>
            )}
          </Card>
        </div>

        <div style={{ marginTop: 16 }}>
          <Card
            title="Leader Tools (optional)"
            right={
              <button
                onClick={onCheckLeader}
                disabled={loading || !email}
                style={btn()}
              >
                Check Leader Status
              </button>
            }
          >
            {!email ? (
              <div style={{ opacity: 0.75 }}>Login to access leader tools.</div>
            ) : !leaderInfo ? (
              <div style={{ opacity: 0.75 }}>
                Click "Check Leader Status" to see if you lead a team.
              </div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Badge>
                    {leaderInfo.isLeader ? "Leader" : "Not a Leader"}
                  </Badge>
                  {leaderInfo.teamName && <Badge>{leaderInfo.teamName}</Badge>}
                  {leaderInfo.teamId && <Badge>{leaderInfo.teamId}</Badge>}
                </div>

                {leaderInfo.isLeader && (
                  <>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 10,
                      }}
                    >
                      <div>
                        <label style={label()}>Visibility</label>
                        <select
                          value={leaderTools.visibility}
                          onChange={(e) =>
                            setLeaderTools((s) => ({
                              ...s,
                              visibility: e.target.value,
                            }))
                          }
                          style={input()}
                        >
                          <option value="public">public</option>
                          <option value="private">private</option>
                        </select>
                        <button
                          onClick={onToggleVisibility}
                          disabled={loading}
                          style={{ ...btnPrimary(), marginTop: 8 }}
                        >
                          Update Visibility
                        </button>
                      </div>

                      <div>
                        <label style={label()}>Description</label>
                        <input
                          value={leaderTools.description}
                          onChange={(e) =>
                            setLeaderTools((s) => ({
                              ...s,
                              description: e.target.value,
                            }))
                          }
                          placeholder="New description"
                          style={input()}
                        />
                        <button
                          onClick={onUpdateDescription}
                          disabled={loading}
                          style={{ ...btnPrimary(), marginTop: 8 }}
                        >
                          Update Description
                        </button>
                      </div>
                    </div>

                    <div style={{ marginTop: 8 }}>
                      <label style={label()}>Pending Join Requests</label>
                      <div
                        style={{
                          opacity: 0.7,
                          fontSize: 12,
                          marginTop: 4,
                          marginBottom: 8,
                        }}
                      >
                        Manage requests from both public and private team join
                        attempts. Approve to add member, reject to deny.
                      </div>
                      {myTeam &&
                      myTeam.joinRequests &&
                      myTeam.joinRequests.length > 0 ? (
                        <div style={{ display: "grid", gap: 8, marginTop: 8 }}>
                          {myTeam.joinRequests.map((req) => (
                            <div
                              key={req._id}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 8,
                                padding: 8,
                                borderRadius: 8,
                                background: "rgba(255,255,255,0.02)",
                                border: "1px solid rgba(255,255,255,0.06)",
                              }}
                            >
                              <div style={{ opacity: 0.9 }}>
                                <div style={{ fontWeight: 600 }}>
                                  {req.name}
                                </div>
                                <div style={{ fontSize: 12, opacity: 0.7 }}>
                                  {req.email}
                                </div>
                              </div>
                              <div style={{ display: "flex", gap: 8 }}>
                                <button
                                  onClick={() => handleApproveRequest(req._id)}
                                  disabled={loading}
                                  style={btn()}
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleRejectRequest(req._id)}
                                  disabled={loading}
                                  style={btnDanger()}
                                >
                                  Reject
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ opacity: 0.7, marginTop: 8 }}>
                          No pending join requests.
                        </div>
                      )}
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 10,
                      }}
                    >
                      <div>
                        <label style={label()}>Remove Member by Id</label>
                        <input
                          value={leaderTools.removeUserId}
                          onChange={(e) =>
                            setLeaderTools((s) => ({
                              ...s,
                              removeUserId: e.target.value,
                            }))
                          }
                          placeholder="Mongo user _id"
                          style={input()}
                        />
                        <button
                          onClick={onRemove}
                          disabled={loading}
                          style={{ ...btnDanger(), marginTop: 8 }}
                        >
                          Remove Member
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </Card>
        </div>

        {leaderInfo?.isLeader && myTeam && (
          <div style={{ marginTop: 16 }}>
            <Card
              title="Manage Join Requests"
              right={<Badge>{myTeam.joinRequests?.length || 0} pending</Badge>}
            >
              {myTeam.joinRequests && myTeam.joinRequests.length > 0 ? (
                <div style={{ display: "grid", gap: 12 }}>
                  <div style={{ opacity: 0.75, fontSize: 14 }}>
                    Review and take action on pending join requests to your
                    team.
                  </div>
                  {myTeam.joinRequests.map((req) => (
                    <div
                      key={req._id}
                      style={{
                        padding: 16,
                        borderRadius: 12,
                        border: "1px solid rgba(255,255,255,0.12)",
                        background: "rgba(255,255,255,0.04)",
                        display: "grid",
                        gridTemplateColumns: "1fr auto",
                        gap: 16,
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: 16,
                            fontWeight: 600,
                            marginBottom: 4,
                          }}
                        >
                          {req.name}
                        </div>
                        <div style={{ fontSize: 13, opacity: 0.7 }}>
                          {req.email}
                        </div>
                      </div>
                      <div
                        style={{ display: "flex", gap: 10, flexWrap: "wrap" }}
                      >
                        <button
                          onClick={() => handleApproveRequest(req._id)}
                          disabled={loading}
                          style={{
                            ...btnPrimary(),
                            padding: "8px 16px",
                            fontSize: 14,
                          }}
                        >
                          {loading ? "..." : "Approve"}
                        </button>
                        <button
                          onClick={() => handleRejectRequest(req._id)}
                          disabled={loading}
                          style={{
                            ...btnDanger(),
                            padding: "8px 16px",
                            fontSize: 14,
                          }}
                        >
                          {loading ? "..." : "Reject"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ opacity: 0.7, textAlign: "center", padding: 24 }}>
                  <div style={{ fontSize: 14 }}>✓ No pending requests</div>
                  <div style={{ fontSize: 12, marginTop: 4, opacity: 0.6 }}>
                    All team membership requests have been handled.
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- tiny inline styles ---------- */

function input() {
  return {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(0,0,0,0.25)",
    color: "white",
    outline: "none",
  };
}

function label() {
  return { display: "block", marginBottom: 6, opacity: 0.8, fontSize: 12 };
}

function btn() {
  return {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(255,255,255,0.06)",
    color: "white",
    cursor: "pointer",
  };
}

function btnPrimary() {
  return {
    ...btn(),
    border: "1px solid rgba(0,255,150,0.35)",
    background: "rgba(0,255,150,0.12)",
  };
}

function btnDanger() {
  return {
    ...btn(),
    border: "1px solid rgba(255,80,80,0.35)",
    background: "rgba(255,80,80,0.12)",
  };
}
