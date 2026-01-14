import { useState } from "react";
import { createTeam, getUserTeamByEmail, sendJoinRequest } from "@/api/hackathon";
import { Users, Globe, Lock, ArrowRight, CheckCircle, Hash, AlignLeft } from "lucide-react";

export default function HackathonForm(props) {
    const [requestSent, setRequestSent] = useState(false);
    const [visibility, setVisibility] = useState("private");
    const [responseText, setResponseText] = useState("");

    const { mode, user, setTeam } = props;
    const { email } = user || {};

    // for creating a team
    const [formValue, setFormValue] = useState({
        teamName: "",
        description: ""
    });

    // for joining a team
    const [userData, setUserData] = useState({
        teamId: "",
    });

    const [joinTeamData, setJoinTeamData] = useState([]);

    // USER TEAM DATA AFTER CREATING A TEAM
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormValue((prev) => ({ ...prev, [name]: value }));
    }

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        if (!formValue.description.trim() || !formValue.teamName.trim()) return;

        const teamData = {
            teamName: formValue.teamName,
            email: email,
            visibility: visibility,
            description: formValue.description
        };

        try {
            const result = await createTeam(teamData);
            setResponseText(result);
            setFormValue({ teamName: "", description: "" });
        } catch (e) { console.log(e.message); }

        try {
            const res = await getUserTeamByEmail(email);
            setTeam(res.team);
        } catch (e) { setResponseText(e.message) }
    }


    // UPDATES USER DATA FOR JOINING A TEAM
    const handleJoinUserInputChange = (event) => {
        const { name, value } = event.target;
        setUserData((prev) => ({ ...prev, [name]: value }));
    }

    const handleJoinSubmit = async (event) => {
        const { teamId } = userData;
        event.preventDefault();
        if (!teamId) return;

        setJoinTeamData([...joinTeamData, userData]);
        setUserData({ teamId: "" }); 

        try {
            const res = await sendJoinRequest(teamId, user._id);
            setResponseText(res.message);
            setRequestSent(true);
        } catch (e) {
            console.log(e.message);
            setResponseText(e.message);
            setRequestSent(true); 
        }
    }

    // --- Shared Styles ---
    const inputContainerStyle = "relative group space-y-2";
    
    // Increased opacity on the background (bg-zinc-900/70) for better visibility
    const inputStyle = `
        w-full 
        bg-zinc-900/70 backdrop-blur-sm
        border border-white/10 
        rounded-xl 
        py-3.5 pl-12 pr-4 
        text-white 
        placeholder:text-gray-500 
        focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 
        transition-all shadow-inner
    `;
    
    // Icon color logic
    const iconStyle = "absolute left-4 top-[2.6rem] text-gray-500 group-focus-within:text-blue-400 transition-colors pointer-events-none";
    
    const labelStyle = "block text-sm font-medium text-gray-200 ml-1";

    return (
        <div className="w-full animate-fade-in">
            {mode === "create" ? (
                <form
                    onSubmit={handleFormSubmit}
                    className="flex flex-col gap-6"
                >
                    {/* Visibility Switch */}
                    <div className="bg-zinc-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex items-center justify-between shadow-lg">
                        <div className="flex flex-col gap-1">
                            <span className="text-base font-medium text-white">Team Visibility</span>
                            <span className="text-xs text-gray-400">Controls who can see your team</span>
                        </div>

                        <div className="flex items-center bg-black/40 rounded-lg p-1.5 border border-white/5">
                            <button
                                type="button"
                                onClick={() => setVisibility("public")}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-300 ${
                                    visibility === "public" 
                                    ? "bg-emerald-500/20 text-emerald-400 shadow-sm border border-emerald-500/20" 
                                    : "text-gray-500 hover:text-gray-300"
                                }`}
                            >
                                <Globe size={14} />
                                Public
                            </button>
                            <button
                                type="button"
                                onClick={() => setVisibility("private")}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-300 ${
                                    visibility === "private" 
                                    ? "bg-indigo-500/20 text-indigo-400 shadow-sm border border-indigo-500/20" 
                                    : "text-gray-500 hover:text-gray-300"
                                }`}
                            >
                                <Lock size={14} />
                                Private
                            </button>
                        </div>
                    </div>

                    {/* Team Name */}
                    <div className={inputContainerStyle}>
                        <label className={labelStyle}>Team Name</label>
                        <input
                            type="text"
                            name="teamName"
                            value={formValue.teamName}
                            onChange={handleInputChange}
                            placeholder="e.g. Quantum Coders"
                            className={inputStyle}
                        />
                        <Users size={18} className={iconStyle} />
                    </div>

                    {/* Description */}
                    <div className={inputContainerStyle}>
                        <label className={labelStyle}>Description</label>
                        <textarea
                            name="description"
                            value={formValue.description}
                            onChange={handleInputChange}
                            placeholder="What is your team building? (Brief description)"
                            rows={3}
                            className={`${inputStyle} resize-none pl-12 pt-3.5`} 
                        />
                        <AlignLeft size={18} className="absolute left-4 top-[2.4rem] text-gray-500 group-focus-within:text-blue-400 transition-colors pointer-events-none" />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="mt-2 w-full group relative flex items-center justify-center gap-2 
                                   bg-blue-600
                                   hover:bg-blue-500
                                   text-white font-bold py-4 rounded-xl 
                                   shadow-[0_4px_20px_rgba(37,99,235,0.4)] 
                                   hover:shadow-[0_4px_25px_rgba(37,99,235,0.6)]
                                   hover:-translate-y-0.5 transition-all duration-200"
                    >
                        <span>Create Team</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>
            ) : (
                <form 
                    onSubmit={handleJoinSubmit} 
                    className="flex flex-col gap-6"
                >
                    <div className="text-center mb-4">
                        <h2 className="text-2xl font-bold text-white mb-2">Join Existing Team</h2>
                        <p className="text-sm text-gray-400">
                            Enter the unique Team ID provided by the team lead.
                        </p>
                    </div>

                    <div className={inputContainerStyle}>
                        <label className={labelStyle}>Team ID</label>
                        <input 
                            type="text" 
                            autoComplete="off" 
                            placeholder="e.g. TEAM-NAXXWD" 
                            name="teamId" 
                            value={userData.teamId} 
                            onChange={handleJoinUserInputChange}
                            className={`${inputStyle} text-center tracking-wider font-mono pl-4`} // Centered text for ID
                        />
                         {/* <Hash size={18} className={iconStyle} /> - Removed icon for centered text look if preferred, or keep it */}
                    </div>

                    {requestSent && (
                        <div className="flex items-center justify-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-xl animate-fade-in">
                            <CheckCircle size={20} />
                            <span className="text-sm font-semibold">{responseText || "Request sent successfully!"}</span>
                        </div>
                    )}

                    <button 
                        type="submit" 
                        disabled={!userData.teamId}
                        className="w-full group relative flex items-center justify-center gap-2 
                                   bg-white text-black hover:bg-gray-200
                                   font-bold py-4 rounded-xl 
                                   disabled:opacity-50 disabled:cursor-not-allowed
                                   shadow-[0_0_20px_rgba(255,255,255,0.1)] 
                                   hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]
                                   hover:-translate-y-0.5 transition-all duration-200"
                    >
                        Send Join Request
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>
            )}
        </div>
    )   
}