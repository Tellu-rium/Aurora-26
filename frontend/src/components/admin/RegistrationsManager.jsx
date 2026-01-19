import { useState } from "react";
import {
  Search,
  Filter,
  UserPlus,
  UserMinus,
  Check,
  X,
  Shield,
  Trophy,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiTogglePayment, apiAddUser, apiRemoveUser } from "@/api/admin";

export default function RegistrationsManager({
  users,
  setUsers,
  workshops,
  events,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPayment, setFilterPayment] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isManageDialogOpen, setIsManageDialogOpen] = useState(false);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      false ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      false ||
      user.collegeId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      false;

    const matchesPayment =
      filterPayment === "all" ||
      (filterPayment === "paid" && user.workshopPaid) ||
      (filterPayment === "unpaid" && !user.workshopPaid);

    return matchesSearch && matchesPayment;
  });

  const openManageDialog = (user) => {
    setSelectedUser(user);
    setIsManageDialogOpen(true);
  };

  const togglePaymentStatus = async (user) => {
    // Optimistic update
    setUsers(
      users.map((u) =>
        u.id === user.id ? { ...u, workshopPaid: !u.workshopPaid } : u
      )
    );

    try {
      await apiTogglePayment(user.regNo);
    } catch (error) {
      console.error("Failed to toggle payment", error);
      // Revert on failure
      setUsers(
        users.map((u) =>
          u.id === user.id ? { ...u, workshopPaid: !u.workshopPaid } : u
        )
      );
      alert("Failed to update payment status");
    }
  };

  const toggleWorkshopRegistration = async (user, workshopId) => {
    const isRegistered = user.workshops.includes(workshopId);
    // Find index to map to workshopN
    // Assuming workshops array is ordered same as workshop1...10
    const match = workshopId.match(/ws-(\d+)/);
    const index = match ? parseInt(match[1]) : null;
    if (!index) {
      console.error("Invalid workshop ID format", workshopId);
      return;
    }
    const backendEventName = `workshop${index}`;

    // Optimistic Update
    setUsers(
      users.map((u) => {
        if (u.id !== user.id) return u;
        return {
          ...u,
          workshops: isRegistered
            ? u.workshops.filter((w) => w !== workshopId)
            : [...u.workshops, workshopId],
        };
      })
    );

    try {
      if (isRegistered) {
        await apiRemoveUser(user.regNo, backendEventName);
      } else {
        await apiAddUser(user.regNo, backendEventName);
      }
    } catch (error) {
      console.error("Failed to toggle workshop", error);
      // Revert
      setUsers(
        users.map((u) => {
          if (u.id !== user.id) return u;
          return {
            ...u,
            workshops: isRegistered
              ? [...u.workshops, workshopId] // Re-add if removed
              : u.workshops.filter((w) => w !== workshopId), // Remove if added
          };
        })
      );
      alert("Failed to update workshop registration");
    }
  };

  const toggleEventRegistration = async (user, eventType) => {
    // eventType is 'ctf' or 'hackathon' from frontend state
    // Backend expects 'ctf_only' or 'hackathon'
    const backendEventName = eventType === "ctf" ? "ctf_only" : eventType;
    const isRegistered = user[eventType];

    // Optimistic Update
    setUsers(
      users.map((u) => {
        if (u.id !== user.id) return u;
        return {
          ...u,
          [eventType]: !u[eventType],
        };
      })
    );

    try {
      if (isRegistered) {
        await apiRemoveUser(user.regNo, backendEventName);
      } else {
        await apiAddUser(user.regNo, backendEventName);
      }
    } catch (error) {
      console.error("Failed to toggle event", error);
      // Revert
      setUsers(
        users.map((u) => {
          if (u.id !== user.id) return u;
          return {
            ...u,
            [eventType]: !u[eventType], // Flip back
          };
        })
      );
      alert("Failed to update event registration");
    }
  };

  const handleExportCodes = () => {
    try {
      if (filteredUsers.length === 0) {
        alert("No users to export.");
        return;
      }

      const dataToExport = filteredUsers.map((user) => {
        // Map workshop IDs (ws-1) to Titles
        const userWorkshopTitles = user.workshops
          .map((wsId) => {
            const ws = workshops.find((w) => w.id === wsId);
            return ws ? ws.title : wsId;
          })
          .join(", ");

        return {
          "College ID": user.collegeId,
          "Full Name": user.fullName,
          "Phone": user.phone || "N/A",
          "Reg No": user.regNo || "N/A", // Added regNo as it's useful
          Email: user.email,
          "Workshops Registered": userWorkshopTitles || "None",
          "Workshops Count": user.workshops.length,
          Paid: user.workshopPaid ? "Yes" : "No",
          "CTF Registered": user.ctf ? "Yes" : "No",
          "Hackathon Registered": user.hackathon ? "Yes" : "No",
        };
      });

      const worksheet = XLSX.utils.json_to_sheet(dataToExport);

      // Auto-width for columns
      const wscols = [
        { wch: 15 }, // College ID
        { wch: 20 }, // Full Name
        { wch: 15 }, // Reg No
        { wch: 25 }, // Email
        { wch: 50 }, // Workshops Registered (wider)
        { wch: 10 }, // Count
        { wch: 10 }, // Paid
        { wch: 10 }, // CTF
        { wch: 10 }, // Hackathon
      ];
      worksheet["!cols"] = wscols;

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");

      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });
      const data = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
      });

      saveAs(
        data,
        `registrations_export_${new Date().toISOString().slice(0, 10)}.xlsx`
      );
    } catch (error) {
      console.error("Export error:", error);
      alert("Failed to export.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-sm font-bold text-zinc-100 font-sans tracking-wide uppercase">
            User Registrations
          </h2>
          <p className="text-[10px] text-zinc-500 mt-1 font-sans">
            Manage user registrations and payment status
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-[10px] text-zinc-500 font-sans bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
            TOTAL:{" "}
            <strong className="text-zinc-200 text-sm ml-1">
              {filteredUsers.length}
            </strong>
          </div>
          <Button
            onClick={handleExportCodes}
            variant="outline"
            className="bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border-emerald-600/20 text-xs uppercase tracking-wider font-bold h-9 gap-2"
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or ID..."
            className="pl-10 bg-zinc-900/40 border-white/5 text-zinc-200 focus:border-indigo-500/50 rounded-xl"
          />
        </div>
        <Select value={filterPayment} onValueChange={setFilterPayment}>
          <SelectTrigger className="w-full sm:w-40 bg-zinc-900/40 border-white/5 text-zinc-200 focus:border-indigo-500/50 rounded-xl">
            <Filter className="h-4 w-4 mr-2 text-zinc-500" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900/95 border-white/10 text-zinc-200 backdrop-blur-xl">
            <SelectItem value="all">All Users</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="unpaid">Unpaid</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Users Table */}
      <div className="bg-zinc-900/40 rounded-2xl border border-white/5 shadow-lg overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="text-left px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase">
                  User
                </th>
                <th className="text-left px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase hidden md:table-cell">
                  College ID
                </th>
                <th className="text-center px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase">
                  Workshops
                </th>
                <th className="text-center px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase hidden sm:table-cell">
                  CTF
                </th>
                <th className="text-center px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase hidden sm:table-cell">
                  Hackathon
                </th>
                <th className="text-center px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase">
                  Payment
                </th>
                <th className="text-center px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredUsers.map((user, index) => (
                <tr
                  key={user.id}
                  className="hover:bg-white/5 transition-colors opacity-0 animate-fade-in group"
                  style={{
                    animationDelay: `${index * 0.05}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold group-hover:scale-110 transition-transform">
                        {user.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-zinc-200">
                          {user.fullName}
                        </p>
                        <p className="text-[10px] text-zinc-500 font-sans">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-zinc-400 font-sans hidden md:table-cell">
                    {user.collegeId}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-white/5 text-zinc-300 text-xs font-sans border border-white/5">
                      {user.workshops.length}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center hidden sm:table-cell">
                    {user.ctf ? (
                      <Check className="h-4 w-4 text-emerald-400 mx-auto" />
                    ) : (
                      <X className="h-4 w-4 text-zinc-600 mx-auto" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-center hidden sm:table-cell">
                    {user.hackathon ? (
                      <Check className="h-4 w-4 text-cyan-400 mx-auto" />
                    ) : (
                      <X className="h-4 w-4 text-zinc-600 mx-auto" />
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => togglePaymentStatus(user)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border transition-all ${
                        user.workshopPaid
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20"
                      }`}
                    >
                      {user.workshopPaid ? "Paid" : "Pending"}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => openManageDialog(user)}
                      className="text-zinc-400 hover:text-white hover:bg-white/10 h-8 text-xs font-sans"
                    >
                      Manage
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-500 font-sans text-sm">
              No users found matching your criteria
            </p>
          </div>
        )}
      </div>

      {/* Manage User Dialog */}
      <Dialog open={isManageDialogOpen} onOpenChange={setIsManageDialogOpen}>
        <DialogContent className="bg-zinc-900/95 backdrop-blur-xl border-white/10 text-zinc-100 sm:rounded-3xl p-0 overflow-hidden max-w-lg">
          <DialogHeader className="px-6 py-6 border-b border-white/10 bg-white/5">
            <DialogTitle className="font-sans text-xs text-zinc-100 tracking-widest uppercase">
              Manage {selectedUser?.fullName}
            </DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="p-6 space-y-6">
              {/* User Info */}
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <p className="text-sm text-zinc-300 font-sans">
                  <span className="text-zinc-500 uppercase tracking-wider text-[10px] mr-2">
                    Email:
                  </span>{" "}
                  {selectedUser.email}
                </p>
                <p className="text-sm text-zinc-300 font-sans">
                  <span className="text-zinc-500 uppercase tracking-wider text-[10px] mr-2">
                    ID:
                  </span>{" "}
                  {selectedUser.collegeId}
                </p>
              </div>

              {/* Workshop Registrations */}
              <div>
                <h4 className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest mb-3">
                  Workshops
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-2">
                  {workshops.map((workshop) => {
                    const isRegistered = selectedUser.workshops.includes(
                      workshop.id
                    );
                    return (
                      <div
                        key={workshop.id}
                        className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                          isRegistered
                            ? "bg-indigo-500/10 border-indigo-500/20"
                            : "bg-white/5 border-transparent hover:border-white/10"
                        }`}
                      >
                        <span
                          className={`text-xs font-bold ${
                            isRegistered ? "text-indigo-200" : "text-zinc-400"
                          }`}
                        >
                          {workshop.title}
                        </span>
                        <Button
                          size="sm"
                          variant={isRegistered ? "destructive" : "default"}
                          onClick={() =>
                            toggleWorkshopRegistration(
                              selectedUser,
                              workshop.id
                            )
                          }
                          className={`h-7 text-[10px] uppercase tracking-wider ${
                            isRegistered
                              ? "bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300"
                              : "bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 hover:text-indigo-200"
                          }`}
                        >
                          {isRegistered ? (
                            <>
                              <UserMinus className="h-3 w-3 mr-1" />
                              Remove
                            </>
                          ) : (
                            <>
                              <UserPlus className="h-3 w-3 mr-1" />
                              Add
                            </>
                          )}
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Event Registrations */}
              <div>
                <h4 className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest mb-3">
                  Events
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => toggleEventRegistration(selectedUser, "ctf")}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      selectedUser.ctf
                        ? "border-emerald-500/30 bg-emerald-500/10"
                        : "border-white/5 bg-white/5 hover:border-emerald-500/30"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <Shield
                        className={`h-5 w-5 ${
                          selectedUser.ctf
                            ? "text-emerald-400"
                            : "text-zinc-500"
                        }`}
                      />
                      {selectedUser.ctf && (
                        <Check className="h-4 w-4 text-emerald-400" />
                      )}
                    </div>
                    <p
                      className={`text-sm font-bold ${
                        selectedUser.ctf ? "text-emerald-200" : "text-zinc-400"
                      }`}
                    >
                      CTF
                    </p>
                    <p className="text-[10px] text-zinc-500 mt-1 font-sans uppercase tracking-wider">
                      {selectedUser.ctf ? "Registered" : "Not registered"}
                    </p>
                  </button>
                  <button
                    onClick={() =>
                      toggleEventRegistration(selectedUser, "hackathon")
                    }
                    className={`p-4 rounded-xl border transition-all text-left ${
                      selectedUser.hackathon
                        ? "border-cyan-500/30 bg-cyan-500/10"
                        : "border-white/5 bg-white/5 hover:border-cyan-500/30"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <Trophy
                        className={`h-5 w-5 ${
                          selectedUser.hackathon
                            ? "text-cyan-400"
                            : "text-zinc-500"
                        }`}
                      />
                      {selectedUser.hackathon && (
                        <Check className="h-4 w-4 text-cyan-400" />
                      )}
                    </div>
                    <p
                      className={`text-sm font-bold ${
                        selectedUser.hackathon
                          ? "text-cyan-200"
                          : "text-zinc-400"
                      }`}
                    >
                      Hackathon
                    </p>
                    <p className="text-[10px] text-zinc-500 mt-1 font-sans uppercase tracking-wider">
                      {selectedUser.hackathon ? "Registered" : "Not registered"}
                    </p>
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}