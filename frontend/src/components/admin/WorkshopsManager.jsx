import { useState } from "react";
import { Plus, Edit2, Trash2, Users, X, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function WorkshopsManager({ workshops, setWorkshops, users }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingWorkshop, setEditingWorkshop] = useState(null);
  const [viewingRegistrations, setViewingRegistrations] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    speaker: "",
    capacity: 50,
    description: "",
  });

  const openAddDialog = () => {
    setEditingWorkshop(null);
    setFormData({
      title: "",
      date: "",
      time: "",
      speaker: "",
      capacity: 50,
      description: "",
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (workshop) => {
    setEditingWorkshop(workshop);
    setFormData({
      title: workshop.title,
      date: workshop.date,
      time: workshop.time,
      speaker: workshop.speaker,
      capacity: workshop.capacity,
      description: workshop.description,
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editingWorkshop) {
      setWorkshops(
        workshops.map((w) =>
          w.id === editingWorkshop.id ? { ...w, ...formData } : w
        )
      );
    } else {
      const newWorkshop = {
        id: `ws-${Date.now()}`,
        ...formData,
        registrations: 0,
      };
      setWorkshops([...workshops, newWorkshop]);
    }
    setIsDialogOpen(false);
  };

  const handleDelete = (id) => {
    setWorkshops(workshops.filter((w) => w.id !== id));
  };

  const getWorkshopRegistrants = (workshopId) => {
    return users.filter((u) => u.workshops.includes(workshopId));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-zinc-100 font-pixel tracking-wide uppercase">
            All Workshops
          </h2>
          <p className="text-[10px] text-zinc-500 mt-1 font-mono">
            Manage workshop sessions and registrations
          </p>
        </div>
        <Button
          onClick={openAddDialog}
          className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 text-xs font-bold tracking-wider rounded-xl input-retro"
        >
          <Plus className="h-4 w-4 mr-2" />
          ADD WORKSHOP
        </Button>
      </div>

      {/* Workshops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {workshops.map((workshop, index) => (
          <div
            key={workshop.id}
            className="bg-zinc-900/40 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/5 hover:border-indigo-500/30 transition-all duration-300 opacity-0 animate-scale-in group"
            style={{
              animationDelay: `${index * 0.1}s`,
              animationFillMode: "forwards",
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-zinc-100 text-lg tracking-tight">
                  {workshop.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                  {workshop.description}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => openEditDialog(workshop)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(workshop.id)}
                  className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-zinc-400 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-zinc-500 font-mono">Date & Time</span>
                <span className="text-zinc-200 font-medium">
                  {workshop.date} • {workshop.time}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-zinc-500 font-mono">Speaker</span>
                <span className="text-zinc-200 font-medium">
                  {workshop.speaker}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-zinc-500 font-mono">Registrations</span>
                <div className="flex items-center gap-3">
                  <span
                    className={`font-bold font-mono ${
                      workshop.registrations >= workshop.capacity
                        ? "text-red-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {workshop.registrations}/{workshop.capacity}
                  </span>
                  <button
                    onClick={() => setViewingRegistrations(workshop.id)}
                    className="p-1.5 hover:bg-indigo-500/20 rounded-lg transition-colors text-indigo-400"
                  >
                    <Users className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 relative"
                style={{
                  width: `${Math.min(
                    (workshop.registrations / workshop.capacity) * 100,
                    100
                  )}%`,
                }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-zinc-900/95 backdrop-blur-xl border-white/10 text-zinc-100 sm:rounded-3xl p-0 overflow-hidden">
          <DialogHeader className="px-6 py-6 border-b border-white/10 bg-white/5">
            <DialogTitle className="font-pixel text-xs text-zinc-100 tracking-widest uppercase">
              {editingWorkshop ? "Edit Workshop" : "New Workshop"}
            </DialogTitle>
          </DialogHeader>
          <div className="p-6 space-y-4">
            <div>
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">
                Title
              </label>
              <Input
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
                placeholder="Workshop Name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">
                  Date
                </label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">
                  Time
                </label>
                <Input
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
                  placeholder="10:00 AM"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">
                  Speaker
                </label>
                <Input
                  value={formData.speaker}
                  onChange={(e) =>
                    setFormData({ ...formData, speaker: e.target.value })
                  }
                  className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
                  placeholder="Speaker Name"
                />
              </div>
              <div>
                <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">
                  Capacity
                </label>
                <Input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      capacity: parseInt(e.target.value),
                    })
                  }
                  className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">
                Description
              </label>
              <Input
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="bg-zinc-950/50 border-white/10 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
                placeholder="Brief description"
              />
            </div>
            <Button
              onClick={handleSave}
              className="w-full h-10 mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold tracking-wider rounded-xl"
            >
              <Save className="h-4 w-4 mr-2" />
              SAVE CHANGES
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Registrations Dialog */}
      <Dialog
        open={!!viewingRegistrations}
        onOpenChange={() => setViewingRegistrations(null)}
      >
        <DialogContent className="bg-zinc-900/95 backdrop-blur-xl border-white/10 text-zinc-100 sm:rounded-3xl p-0 overflow-hidden max-w-md">
          <DialogHeader className="px-6 py-6 border-b border-white/10 bg-white/5">
            <DialogTitle className="font-pixel text-xs text-zinc-100 tracking-widest uppercase">
              Registrations
            </DialogTitle>
          </DialogHeader>
          <div className="p-0 max-h-[60vh] overflow-y-auto custom-scrollbar">
            {viewingRegistrations &&
            getWorkshopRegistrants(viewingRegistrations).length > 0 ? (
              <div className="divide-y divide-white/5">
                {getWorkshopRegistrants(viewingRegistrations).map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-bold text-zinc-200">
                        {user.fullName}
                      </p>
                      <p className="text-xs text-zinc-500 font-mono">
                        {user.email}
                      </p>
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
                <p className="text-xs">No registrations yet</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
