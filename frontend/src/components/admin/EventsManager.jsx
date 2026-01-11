import { useState } from 'react';
import { Shield, Trophy, Edit2, Users, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function EventsManager({ events, setEvents, users }) {
  const [editingEvent, setEditingEvent] = useState(null);
  const [viewingParticipants, setViewingParticipants] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    maxCapacity: 100,
    description: '',
  });

  const openEditDialog = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      date: event.date,
      maxCapacity: event.maxCapacity,
      description: event.description,
    });
  };

  const handleSave = () => {
    if (editingEvent) {
      setEvents(events.map(e =>
        e.id === editingEvent.id
          ? { ...e, ...formData }
          : e
      ));
    }
    setEditingEvent(null);
  };

  const getEventParticipants = (eventType) => {
    return users.filter(u => eventType === 'ctf' ? u.ctf : u.hackathon);
  };

  const ctfEvent = events.find(e => e.type === 'ctf');
  const hackathonEvent = events.find(e => e.type === 'hackathon');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-sm font-bold text-zinc-100 font-pixel tracking-wide uppercase">Events Management</h2>
        <p className="text-[10px] text-zinc-500 mt-1 font-mono">Manage CTF and Hackathon events</p>
      </div>

      {/* Events Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CTF Card */}
        {ctfEvent && (
          <div className="bg-zinc-900/40 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg border border-white/5 hover:border-indigo-500/30 transition-all duration-300 opacity-0 animate-scale-in" style={{ animationFillMode: 'forwards' }}>
            <div className="bg-gradient-to-r from-indigo-900/80 to-purple-900/80 p-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay" />
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10 shadow-lg">
                    <Shield className="h-6 w-6 text-indigo-200" />
                  </div>
                  <div>
                    <h3 className="font-pixel text-[10px] text-white tracking-widest uppercase">{ctfEvent.title}</h3>
                    <p className="text-indigo-200 text-xs mt-1 font-mono">{ctfEvent.date}</p>
                  </div>
                </div>
                <button
                  onClick={() => openEditDialog(ctfEvent)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-white"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-xs text-zinc-400 leading-relaxed custom-scrollbar">{ctfEvent.description}</p>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider">
                  <span className="text-zinc-500">Registrations</span>
                  <span className="font-bold text-zinc-200">
                    {getEventParticipants('ctf').length} / {ctfEvent.maxCapacity}
                  </span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500"
                    style={{ width: `${(getEventParticipants('ctf').length / ctfEvent.maxCapacity) * 100}%` }}
                  />
                </div>
              </div>

              <Button
                onClick={() => setViewingParticipants(ctfEvent)}
                variant="outline"
                className="w-full gap-2 border-white/5 hover:bg-white/5 text-zinc-300 hover:text-white bg-transparent text-xs font-bold tracking-wider rounded-xl h-10 uppercase"
              >
                <Users className="h-4 w-4" />
                View Participants
              </Button>
            </div>
          </div>
        )}

        {/* Hackathon Card */}
        {hackathonEvent && (
          <div className="bg-zinc-900/40 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg border border-white/5 hover:border-cyan-500/30 transition-all duration-300 opacity-0 animate-scale-in" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <div className="bg-gradient-to-r from-cyan-900/80 to-blue-900/80 p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay" />
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10 shadow-lg">
                    <Trophy className="h-6 w-6 text-cyan-200" />
                  </div>
                  <div>
                    <h3 className="font-pixel text-[10px] text-white tracking-widest uppercase">{hackathonEvent.title}</h3>
                    <p className="text-cyan-200 text-xs mt-1 font-mono">{hackathonEvent.date}</p>
                  </div>
                </div>
                <button
                  onClick={() => openEditDialog(hackathonEvent)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-white"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-xs text-zinc-400 leading-relaxed">{hackathonEvent.description}</p>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider">
                  <span className="text-zinc-500">Registrations</span>
                  <span className="font-bold text-zinc-200">
                    {getEventParticipants('hackathon').length} / {hackathonEvent.maxCapacity}
                  </span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-500"
                    style={{ width: `${(getEventParticipants('hackathon').length / hackathonEvent.maxCapacity) * 100}%` }}
                  />
                </div>
              </div>

              <Button
                onClick={() => setViewingParticipants(hackathonEvent)}
                variant="outline"
                className="w-full gap-2 border-white/5 hover:bg-white/5 text-zinc-300 hover:text-white bg-transparent text-xs font-bold tracking-wider rounded-xl h-10 uppercase"
              >
                <Users className="h-4 w-4" />
                View Participants
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Event Dialog */}
      <Dialog open={!!editingEvent} onOpenChange={() => setEditingEvent(null)}>
        <DialogContent className="bg-zinc-900/95 backdrop-blur-xl border-white/10 text-zinc-100 sm:rounded-3xl p-0 overflow-hidden">
          <DialogHeader className="px-6 py-6 border-b border-white/10 bg-white/5">
            <DialogTitle className="font-pixel text-xs text-zinc-100 tracking-widest uppercase">
              Edit Event
            </DialogTitle>
          </DialogHeader>
          <div className="p-6 space-y-4">
            <div>
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">Title</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">Date</label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">Max Capacity</label>
                <Input
                  type="number"
                  value={formData.maxCapacity}
                  onChange={(e) => setFormData({ ...formData, maxCapacity: parseInt(e.target.value) })}
                  className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">Description</label>
              <Input
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
              />
            </div>
            <Button onClick={handleSave} className="w-full h-10 mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold tracking-wider rounded-xl">
              <Save className="h-4 w-4 mr-2" />
              UPDATE EVENT
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Participants Dialog */}
      <Dialog open={!!viewingParticipants} onOpenChange={() => setViewingParticipants(null)}>
        <DialogContent className="bg-zinc-900/95 backdrop-blur-xl border-white/10 text-zinc-100 sm:rounded-3xl p-0 overflow-hidden max-w-md">
          <DialogHeader className="px-6 py-6 border-b border-white/10 bg-white/5">
            <DialogTitle className="font-pixel text-xs text-zinc-100 tracking-widest uppercase">
              {viewingParticipants?.title} Participants
            </DialogTitle>
          </DialogHeader>
          <div className="p-0 max-h-[60vh] overflow-y-auto custom-scrollbar">
            {viewingParticipants && getEventParticipants(viewingParticipants.type).length > 0 ? (
              <div className="divide-y divide-white/5">
                {getEventParticipants(viewingParticipants.type).map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-bold text-zinc-200">{user.fullName}</p>
                      <p className="text-xs text-zinc-500 font-mono">{user.email}</p>
                    </div>
                    <span className="text-[10px] bg-white/5 px-2 py-1 rounded text-zinc-400 font-mono border border-white/5">
                      {user.collegeId}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-500">
                <Users className="h-8 w-8 mx-auto mb-3 opacity-20" />
                <p className="text-xs">No participants yet</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
