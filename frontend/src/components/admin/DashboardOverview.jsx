import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function DashboardOverview({ stats, workshops, events, users }) {
  const workshopData = workshops.map((w) => ({
    name: w.title.split(" ").slice(0, 2).join(" "),
    registrations: w.registrations,
    capacity: w.capacity,
  }));

  const pieData = [
    {
      name: "CTF",
      value: users.filter((u) => u.ctf).length,
      color: "hsl(245, 58%, 51%)",
    },
    {
      name: "Hackathon",
      value: users.filter((u) => u.hackathon).length,
      color: "hsl(187, 85%, 53%)",
    },
    {
      name: "Neither",
      value: users.filter((u) => !u.ctf && !u.hackathon).length,
      color: "hsl(217, 32%, 30%)",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="opacity-0 animate-scale-in"
            style={{
              animationDelay: `${index * 0.1}s`,
              animationFillMode: "forwards",
            }}
          >
            <div className="relative overflow-hidden bg-zinc-900/40 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/5 hover:border-white/10 transition-all duration-300 group">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />
              <div className="relative z-10">
                <div
                  className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg shadow-black/20`}
                >
                  <stat.icon className="h-5 w-5 text-white" />
                </div>
                <p className="mt-4 text-2xl font-bold text-zinc-100 font-sans tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[10px] text-zinc-500 mt-1 font-pixel tracking-wide uppercase">
                  {stat.label}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div
          className="bg-zinc-900/40 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/5 opacity-0 animate-slide-up"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          <h3 className="font-pixel text-[10px] text-zinc-400 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">
            Registrations Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workshopData}>
                <XAxis
                  dataKey="name"
                  tick={{
                    fill: "#71717a",
                    fontSize: 10,
                    fontFamily: "monospace",
                  }}
                  axisLine={{ stroke: "#27272a" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{
                    fill: "#71717a",
                    fontSize: 10,
                    fontFamily: "monospace",
                  }}
                  axisLine={{ stroke: "#27272a" }}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#ffffff05" }}
                  contentStyle={{
                    backgroundColor: "#09090b",
                    border: "1px solid #27272a",
                    borderRadius: "12px",
                    color: "#e4e4e7",
                    fontSize: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                  itemStyle={{ color: "#a1a1aa" }}
                />
                <Bar
                  dataKey="registrations"
                  fill="#6366f1"
                  radius={[4, 4, 0, 0]}
                  barSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div
          className="bg-zinc-900/40 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/5 opacity-0 animate-slide-up"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
        >
          <h3 className="font-pixel text-[10px] text-zinc-400 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">
            Event Distribution
          </h3>
          <div className="h-64 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#09090b",
                    border: "1px solid #27272a",
                    borderRadius: "12px",
                    color: "#e4e4e7",
                    fontSize: "12px",
                  }}
                  itemStyle={{ color: "#a1a1aa" }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <span className="block text-2xl font-bold text-zinc-100">
                  {users.length}
                </span>
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                  Total
                </span>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                  style={{
                    backgroundColor: item.color,
                    boxShadow: `0 0 10px ${item.color}40`,
                  }}
                />
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div
        className="bg-zinc-900/40 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/5 opacity-0 animate-slide-up"
        style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
      >
        <h3 className="font-pixel text-[10px] text-zinc-400 uppercase tracking-widest mb-4 border-b border-white/5 pb-4">
          Recent Registrations
        </h3>
        <div className="space-y-2">
          {users.slice(0, 5).map((user, index) => (
            <div
              key={user.id}
              className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-transparent hover:border-white/5 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold group-hover:scale-110 transition-transform">
                  {user.fullName.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    {user.fullName}
                  </p>
                  <p className="text-[10px] text-zinc-500 font-mono">
                    {user.email}
                  </p>
                </div>
              </div>
              <div
                className={`px-2 py-1 rounded text-[10px] font-medium tracking-wider uppercase border ${
                  user.workshopPaid
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                }`}
              >
                {user.workshopPaid ? "Paid" : "Pending"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
