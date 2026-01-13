import { getUserTeamByEmail } from "@/api/hackathon";
import { useEffect, useState } from "react";

export default function TeamDashboard(props) {

    // const {option} = props;

    // {option === "request" ? (
    //     <div className="px-4 py-6 bg-amber-50 flex justify-center align-center">
    //         <h3 className="text-2xl font-serif">Request sent</h3>
    //     </div>
    // )}

    const {team}=props;

    const dummyTeam = {
        teamId: "team_123",
        teamName: "Aurora Hackers",
        description: "Building something amazing for Aurora Hackathon",
        members: [
        { email: "leader@gmail.com", role: "Leader" },
        { email: "member1@gmail.com", role: "Member" },
        ],
    };

    const [newMemberEmail, setNewMemberEmail] = useState("");

    useEffect(()=>{
        console.log(team);
    },[team]);

    return (
        <div className="w-full h-full bg-black text-white flex justify-center px-4 py-20">
            <div className="w-full max-w-xl bg-white text-black rounded-xl p-6">

                {/* Team Info */}
                <h2 className="text-2xl font-semibold mb-1">
                {team.teamName}
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                {team.description}
                </p>

                {/* Members */}
                <h3 className="font-medium mb-2">Team Members</h3>
                <ul className="space-y-2 mb-6">
                {team.members.map((m, i) => (
                    <li
                    key={i}
                    className="flex justify-between border px-3 py-2 rounded-xl"
                    >
                        {m} 
                    </li>
                ))}
                </ul>

                {/* Add Member */}
                <div className="border-t pt-4">
                <h4 className="text-sm font-medium mb-2">
                    Add Team Member
                </h4>

                <div className="flex gap-2">
                    <input
                    type="email"
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                    placeholder="Enter email"
                    className="flex-1 border rounded-xl px-3 py-2"
                    />
                    <button
                    className="bg-blue-600 text-white px-4 rounded-xl"
                    >
                    Add
                    </button>
                </div>
                </div>

            </div>
        </div>
    );
}
