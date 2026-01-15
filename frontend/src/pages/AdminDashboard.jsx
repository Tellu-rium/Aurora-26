import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  Trophy,
  Users,
  LogOut,
  Menu,
  X,
  TrendingUp,
  UserCheck,
  DollarSign,
  Layers,
} from "lucide-react";
import { mockWorkshops, mockEvents } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import DashboardOverview from "@/components/admin/DashboardOverview";
import EventDashboard from "@/components/admin/EventDashboard";
import RegistrationsManager from "@/components/admin/RegistrationsManager";
import { fetchAllUsers } from "@/api/admin";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [workshops, setWorkshops] = useState(mockWorkshops);
  const [events, setEvents] = useState(mockEvents);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const isAdmin = sessionStorage.getItem("adminAuth");
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!isAdmin || !token) {
      navigate("/admin");
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        const rawUsers = await fetchAllUsers();

        // Transform backend users to match frontend component expectations
        const transformedUsers = rawUsers.map((user) => {
          const userWorkshops = [];
          if (user.workshop1) userWorkshops.push("ws-1");
          if (user.workshop2) userWorkshops.push("ws-2");
          if (user.workshop3) userWorkshops.push("ws-3");
          if (user.workshop4) userWorkshops.push("ws-4");
          if (user.workshop5) userWorkshops.push("ws-5");
          if (user.workshop6) userWorkshops.push("ws-6");
          if (user.workshop7) userWorkshops.push("ws-7");
          if (user.workshop8) userWorkshops.push("ws-8");
          if (user.workshop9) userWorkshops.push("ws-9");
          if (user.workshop10) userWorkshops.push("ws-10");

          return {
            ...user,
            id: user._id, // Fix: Ensure unique ID for frontend keys to prevent "update all" bug
            // Ensure compatibility with WorkshopsManager which expects u.workshops.includes()
            workshops: userWorkshops,
            // Ensure camelCase consistency if backend sends different casing (though backend is camelCase)
            workshopPaid: user.workshops_paid,
            fullName: user.fullname, // Backend is fullname, frontend often expects fullName
          };
        });

        setUsers(transformedUsers);

        // Update workshops with real registration counts
        const updatedWorkshops = mockWorkshops.map((ws, index) => {
          // Provide a mechanism to map workshop definitions to backend flags
          // Since we don't have explicit IDs in backend, we map by index 1-10
          const workshopKey = `workshop${index + 1}`;
          const count = transformedUsers.filter((u) => u[workshopKey]).length;
          return {
            ...ws,
            id: ws.id || `ws-${index + 1}`, // Ensure ID exists
            registrations: count,
          };
        });
        setWorkshops(updatedWorkshops);

        // Update events with real registration counts
        // Assuming events[0] is CTF and events[1] is Hackathon (based on mockData order or type)
        // Better to map by type if possible, but mockEvents might not have type field explicit in the array.
        // Let's assume standard structure or check type.
        const updatedEvents = mockEvents.map((ev) => {
          let count = 0;
          if (ev.type === "ctf" || ev.title.toLowerCase().includes("ctf")) {
            count = transformedUsers.filter((u) => u.ctf).length;
          } else if (
            ev.type === "hackathon" ||
            ev.title.toLowerCase().includes("hackathon")
          ) {
            count = transformedUsers.filter((u) => u.hackathon).length;
          }
          return {
            ...ev,
            registrations: count, // Note: EventsManager calculates this itself usually, but good to have here.
          };
        });
        setEvents(updatedEvents);
      } catch (error) {
        console.error("Failed to load admin data", error);
        // handle logout or error state
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("adminAuth");
    sessionStorage.removeItem("token");
    localStorage.removeItem("token");
    navigate("/admin");
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "events-management", label: "Manage Events", icon: Calendar },
    { id: "registrations", label: "Registrations", icon: Users },
  ];

  const stats = [
    {
      label: "Total Users",
      value: users.length,
      icon: Users,
      color: "from-primary to-[hsl(var(--purple-light))]",
    },
    {
      label: "Paid Users",
      value: users.filter(
        (u) => u.workshops_paid || u.hackathon_paid || u.ctf_paid
      ).length, // approximate check
      icon: DollarSign,
      color: "from-[hsl(var(--success))] to-[hsl(142,76%,46%)]",
    },
    {
      label: "Workshops",
      value: workshops.length,
      icon: Calendar,
      color: "from-[hsl(var(--cyan-accent))] to-[hsl(187,85%,43%)]",
    },
    {
      label: "Total Registrations",
      value:
        workshops.reduce((acc, w) => acc + w.registrations, 0) +
        users.filter((u) => u.ctf).length +
        users.filter((u) => u.hackathon).length,
      icon: TrendingUp,
      color: "from-[hsl(var(--warning))] to-[hsl(38,92%,40%)]",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center text-zinc-400 font-pixel">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex relative overflow-hidden font-['Inter'] text-zinc-100">
      {/* Background from Home.jsx */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url(/starsbg.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.8,
        }}
      />
      <div className="fixed inset-0 bg-black/40 pointer-events-none z-0"></div>

      {/* --- SPINNING BLOBS (Exact match from Home.jsx) --- */}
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-screen opacity-30 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-blue-600 via-blue-900 to-transparent rounded-[100%] animate-[wave_15s_linear_infinite_alternate] origin-bottom transform-gpu blur-3xl"></div>
      </div>

      {/* Sidebar */}
      {/* Sidebar */}
      <aside
        className={`
  fixed lg:static inset-y-0 left-0 z-50
  w-72 bg-white/5 backdrop-blur-2xl border-r border-blue-500/20
  transform transition-transform duration-500 ease-in-out
  ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
`}
      >
        <div className="flex flex-col h-full">
          {/* Logo / Branding */}
          <div className="p-8 border-b border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-600/20 rounded-xl border border-blue-400/30 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
                  <Layers className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <span className="block font-['Instrument_Serif'] text-2xl text-white leading-none">
                    Aurora
                  </span>
                  <span className="text-[10px] text-blue-400 tracking-[0.3em] uppercase font-bold">
                    Admin
                  </span>
                </div>
              </div>
              <button
                className="lg:hidden text-zinc-400 hover:text-white transition-colors"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6 space-y-3 overflow-y-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSidebarOpen(false);
                  }}
                  className={`
              w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden
              ${
                isActive
                  ? "bg-blue-600/80 text-white shadow-[0_8px_20px_rgba(37,99,235,0.3)] border-t border-blue-400/50"
                  : "text-blue-100/50 hover:bg-white/5 hover:text-white"
              }
            `}
                >
                  {/* Active Glow Effect */}
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-transparent pointer-events-none" />
                  )}

                  <tab.icon
                    className={`h-5 w-5 transition-transform duration-300 ${
                      isActive ? "scale-110" : "group-hover:scale-110"
                    }`}
                  />
                  <span className="text-sm font-medium tracking-wide relative z-10">
                    {tab.label}
                  </span>

                  {/* Selection Indicator */}
                  {isActive && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-400 rounded-l-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Logout Section */}
          <div className="p-6 border-t border-white/5 bg-black/20">
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="w-full justify-start gap-4 px-5 py-6 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-2xl transition-all duration-300"
            >
              <LogOut className="h-5 w-5" />
              <span className="text-xs font-bold tracking-[0.15em] uppercase">
                Sign Out
              </span>
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-zinc-900/40 backdrop-blur-xl border-b border-white/5 px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 hover:bg-white/5 rounded-lg text-zinc-400"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-['Instrument_Serif'] text-2xl text-white tracking-wide">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h1>
                <p className="text-xs text-blue-200/70 mt-1 font-mono tracking-widest uppercase">
                  Manage your events and registrations
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-indigo-400/20">
                <UserCheck className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 lg:p-8">
          {activeTab === "overview" && (
            <DashboardOverview
              stats={stats}
              workshops={workshops}
              events={events}
              users={users}
            />
          )}
          {activeTab === "events-management" && <EventDashboard />}
          {activeTab === "registrations" && (
            <RegistrationsManager
              users={users}
              setUsers={setUsers}
              workshops={workshops}
              events={events}
            />
          )}
        </div>
      </main>
    </div>
  );
}
