import React, { useState, useEffect } from 'react';
import { apiGetUsers, apiAddUser, apiRemoveUser, fetchAllUsers } from '@/api/admin';
import { Search, Filter, Trash2, UserPlus, CheckCircle, AlertCircle, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { mockWorkshops } from '@/data/mockData';

// --- CONFIGURATION ---
const VALID_EVENTS = [
    "workshop1", "workshop2", "workshop3",
    "workshop4", "workshop5", "workshop6",
    "workshop7", "workshop8", "workshop9", "workshop10",
    "hackathon", "ctf_only", "speaker"
];


const EventDashboard = () => {
    // --- STATE ---
    const [selectedEvent, setSelectedEvent] = useState(VALID_EVENTS[0]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [exporting, setExporting] = useState(false);

    // Inputs
    const [newUserReg, setNewUserReg] = useState("");

    // Pagination
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [totalDocs, setTotalDocs] = useState(0);

    // --- HANDLERS ---

    const loadData = async () => {
        setLoading(true);
        try {
            const response = await apiGetUsers(selectedEvent, page, limit);
            // Adjust this based on your actual API response structure
            setUsers(response.users || []);
            setTotalDocs(response.total || 0);
        } catch (error) {
            console.error("Failed to load users", error);
            alert("Error loading data");
        } finally {
            setLoading(false);
        }
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        if (!newUserReg) return;

        try {
            await apiAddUser(newUserReg, selectedEvent);
            alert("User added successfully");
            setNewUserReg("");
            loadData();
        } catch (error) {
            console.error("Failed to add user", error);
            alert("Error adding user");
        }
    };

    const handleRemoveUser = async (regNo) => {
        if (!window.confirm(`Are you sure you want to remove ${regNo} from ${selectedEvent}?`)) return;

        try {
            await apiRemoveUser(regNo, selectedEvent);
            loadData();
        } catch (error) {
            console.error("Failed to remove user", error);
            alert("Error removing user");
        }
    };

    const handleExport = async () => {
        setExporting(true);
        try {
            // Fetch ALL users to bypass pagination
            const allUsers = await fetchAllUsers();

            // Filter for selected event
            const eventUsers = allUsers.filter(u => u[selectedEvent] === true);

            if (eventUsers.length === 0) {
                alert("No users to export for this event.");
                setExporting(false);
                return;
            }

            // Format data for Excel
            const dataToExport = eventUsers.map(user => {
                // Determine all registered workshops for this user
                // Backend keys are workshop1 to workshop10
                const registeredWorkshopTitles = [];
                mockWorkshops.forEach((ws, index) => {
                    const key = `workshop${index + 1}`;
                    if (user[key]) {
                        registeredWorkshopTitles.push(ws.title);
                    }
                });

                return {
                    "Reg No": user.regNo,
                    "Full Name": user.fullname || user.fullName || "N/A",
                    "Email": user.email,
                    "Phone": user.phone || "N/A",
                    "Branch": user.branch || "N/A",
                    "Year": user.year || "N/A",
                    "College ID": user.collegeId || "N/A",
                    "Event Status": "Registered",
                    "All Registered Workshops": registeredWorkshopTitles.join(", ") || "None"
                };
            });

            // Create Worksheet
            const worksheet = XLSX.utils.json_to_sheet(dataToExport);

            // Set column widths
            const wscols = [
                { wch: 15 }, // Reg No
                { wch: 20 }, // Full Name
                { wch: 25 }, // Email
                { wch: 15 }, // Phone
                { wch: 10 }, // Branch
                { wch: 10 }, // Year
                { wch: 15 }, // College ID
                { wch: 15 }, // Status
                { wch: 50 }, // All Workshops (wide)
            ];
            worksheet['!cols'] = wscols;

            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, selectedEvent);

            // Generate Buffer
            const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
            const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });

            // Save File
            saveAs(data, `${selectedEvent}_participants_${new Date().toISOString().slice(0, 10)}.xlsx`);

        } catch (error) {
            console.error("Export failed:", error);
            alert("Failed to export data. Please try again.");
        } finally {
            setExporting(false);
        }
    };

    // --- EFFECTS ---

    useEffect(() => {
        loadData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedEvent, page]);

    const handleEventChange = (e) => {
        setSelectedEvent(e.target.value);
        setPage(1);
    };

    // --- RENDER ---
    return (
        <div className="space-y-6">

            {/* HEADER */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
                <div>
                    <h2 className="text-sm font-bold text-zinc-100 font-sans tracking-wide uppercase">Manage Events</h2>
                    <p className="text-[10px] text-zinc-500 mt-1 font-sans">
                        Manage participants for <span className="text-indigo-400">
                            {(() => {
                                if (selectedEvent.startsWith('workshop')) {
                                    const index = parseInt(selectedEvent.replace('workshop', '')) - 1;
                                    return mockWorkshops[index]?.title || selectedEvent;
                                }
                                if (selectedEvent === 'hackathon') return 'Aurora Hackathon';
                                if (selectedEvent === 'ctf_only') return 'Capture The Flag';
                                if (selectedEvent === 'speaker') return 'Speaker Sessions';
                                return selectedEvent;
                            })()}
                        </span>
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <label className="text-[10px] font-sans text-zinc-500 uppercase tracking-widest">Event:</label>
                    <select
                        className="px-3 py-2 bg-zinc-900/40 border border-white/10 rounded-xl text-zinc-200 text-xs focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 backdrop-blur-xl max-w-[300px]"
                        value={selectedEvent}
                        onChange={handleEventChange}
                    >
                        {VALID_EVENTS.map(evt => {
                            let label = evt;
                            if (evt.startsWith('workshop')) {
                                const index = parseInt(evt.replace('workshop', '')) - 1;
                                label = mockWorkshops[index]?.title || evt;
                            } else if (evt === 'hackathon') label = 'Aurora Hackathon';
                            else if (evt === 'ctf_only') label = 'Capture The Flag';
                            else if (evt === 'speaker') label = 'Speaker Sessions';

                            return (
                                <option key={evt} value={evt} className="bg-zinc-900 text-zinc-200">
                                    {label}
                                </option>
                            );
                        })}
                    </select>
                </div>
            </div>

            {/* CONTROLS */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-zinc-900/40 p-4 rounded-2xl border border-white/5 backdrop-blur-md">
                <form onSubmit={handleAddUser} className="flex gap-3 w-full md:w-auto">
                    <input
                        type="number"
                        placeholder="Reg No (e.g. 2024000)"
                        value={newUserReg}
                        onChange={(e) => setNewUserReg(e.target.value)}
                        className="px-4 py-2 bg-zinc-950/50 border border-white/10 rounded-xl text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 w-full md:w-64 text-sm font-sans"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20 flex items-center gap-2"
                    >
                        <UserPlus className="h-4 w-4" />
                        <span className="hidden sm:inline">Add</span>
                    </button>
                </form>

                <div className="flex items-center gap-4">
                    <button
                        onClick={handleExport}
                        disabled={exporting}
                        className="px-4 py-2 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-600/20 text-emerald-400 font-medium rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {exporting ? (
                            <div className="h-4 w-4 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin" />
                        ) : (
                            <Download className="h-4 w-4" />
                        )}
                        <span className="hidden sm:inline">{exporting ? "Exporting..." : "Export Excel"}</span>
                    </button>

                    <div className="text-[10px] text-zinc-500 font-sans bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                        TOTAL REGISTERED: <strong className="text-zinc-200 text-sm ml-1">{totalDocs}</strong>
                    </div>
                </div>
            </div>

            {/* TABLE */}
            <div className="bg-zinc-900/40 rounded-2xl border border-white/5 shadow-lg overflow-hidden backdrop-blur-md">
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/5">
                                <th className="text-left px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase">Reg No</th>
                                <th className="text-left px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase">Name</th>
                                <th className="text-center px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase">Status</th>
                                <th className="text-right px-6 py-4 text-[10px] font-sans text-zinc-500 tracking-widest uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr><td colSpan="4" className="px-6 py-12 text-center text-zinc-500 font-sans text-sm">Loading data...</td></tr>
                            ) : users.length === 0 ? (
                                <tr><td colSpan="4" className="px-6 py-12 text-center text-zinc-500 font-sans text-sm italic">No users found for this event.</td></tr>
                            ) : (
                                users.map((user, index) => (
                                    <tr key={user._id || index} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap text-xs font-sans text-zinc-300">{user.regNo}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-200">{user.fullname || user.name || "N/A"}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            <span className="px-2 py-1 inline-flex items-center gap-1 text-[10px] leading-tight font-bold rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                                                <CheckCircle className="h-3 w-3" />
                                                Registered
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <button
                                                onClick={() => handleRemoveUser(user.regNo)}
                                                className="text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-3 py-1.5 rounded-lg transition-all text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ml-auto"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* PAGINATION */}
            <div className="flex justify-center items-center gap-4 mt-8">
                <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1 || loading}
                    className="px-4 py-2 border border-white/10 text-xs font-medium rounded-xl text-zinc-400 bg-zinc-900/40 hover:bg-white/5 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1"
                >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                </button>
                <span className="text-xs text-zinc-500 font-sans">Page <span className="font-bold text-zinc-200">{page}</span></span>
                <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={loading || (users.length < limit && totalDocs <= page * limit)}
                    className="px-4 py-2 border border-white/10 text-xs font-medium rounded-xl text-zinc-400 bg-zinc-900/40 hover:bg-white/5 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-1"
                >
                    Next
                    <ChevronRight className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};

export default EventDashboard;
