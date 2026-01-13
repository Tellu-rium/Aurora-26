import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, Trophy, Users, LogOut,
  Menu, X, TrendingUp, UserCheck, DollarSign, Layers
} from 'lucide-react';
import { mockWorkshops, mockEvents, mockAllUsers } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import DashboardOverview from '@/components/admin/DashboardOverview';
import WorkshopsManager from '@/components/admin/WorkshopsManager';
import EventsManager from '@/components/admin/EventsManager';
import RegistrationsManager from '@/components/admin/RegistrationsManager';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [workshops, setWorkshops] = useState(mockWorkshops);
  const [events, setEvents] = useState(mockEvents);
  const [users, setUsers] = useState(mockAllUsers);

  useEffect(() => {
    const isAdmin = sessionStorage.getItem('adminAuth');
    if (!isAdmin) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    navigate('/admin');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'workshops', label: 'Workshops', icon: Calendar },
    { id: 'events', label: 'Events', icon: Trophy },
    { id: 'registrations', label: 'Registrations', icon: Users },
  ];

  const stats = [
    {
      label: 'Total Users',
      value: users.length,
      icon: Users,
      color: 'from-primary to-[hsl(var(--purple-light))]'
    },
    {
      label: 'Paid Users',
      value: users.filter(u => u.workshopPaid).length,
      icon: DollarSign,
      color: 'from-[hsl(var(--success))] to-[hsl(142,76%,46%)]'
    },
    {
      label: 'Workshops',
      value: workshops.length,
      icon: Calendar,
      color: 'from-[hsl(var(--cyan-accent))] to-[hsl(187,85%,43%)]'
    },
    {
      label: 'Total Registrations',
      value: workshops.reduce((acc, w) => acc + w.registrations, 0),
      icon: TrendingUp,
      color: 'from-[hsl(var(--warning))] to-[hsl(38,92%,40%)]'
    },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex relative overflow-hidden font-sans text-zinc-100">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Animated Background Layers */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-cyan-900/20 animate-gradient-xy opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-[#050505] to-[#050505]" />
        <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay" />

        {/* Floating Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-zinc-900/50 backdrop-blur-xl border-r border-white/5
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/5 bg-gradient-to-r from-transparent to-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
                  <Layers className="h-5 w-5 text-indigo-400" />
                </div>
                <span className="font-pixel text-[10px] text-zinc-100 tracking-widest uppercase">Admin</span>
              </div>
              <button
                className="lg:hidden text-zinc-400 hover:text-white"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden
                  ${activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                  }
                `}
              >
                <div className={`absolute inset-0 bg-white/10 translate-y-full transition-transform duration-300 ${activeTab === tab.id ? 'group-hover:translate-y-0' : ''}`} />
                <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
                <span className={`text-[10px] font-pixel tracking-wider uppercase relative z-10 ${activeTab === tab.id ? 'text-white' : ''}`}>{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/5">
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="w-full justify-start gap-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 font-pixel text-[10px] tracking-wider uppercase"
            >
              <LogOut className="h-4 w-4" />
              Logout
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
                <h1 className="font-pixel text-xs text-zinc-100 tracking-widest uppercase">
                  {tabs.find(t => t.id === activeTab)?.label}
                </h1>
                <p className="text-[10px] text-zinc-500 mt-1 font-mono">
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
          {activeTab === 'overview' && (
            <DashboardOverview
              stats={stats}
              workshops={workshops}
              events={events}
              users={users}
            />
          )}
          {activeTab === 'workshops' && (
            <WorkshopsManager
              workshops={workshops}
              setWorkshops={setWorkshops}
              users={users}
            />
          )}
          {activeTab === 'events' && (
            <EventsManager
              events={events}
              setEvents={setEvents}
              users={users}
            />
          )}
          {activeTab === 'registrations' && (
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
