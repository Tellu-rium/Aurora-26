import { useState } from "react";

export default function TeamDashboard(props) {

    const {option} = props;

    // {option === "request" ? (
    //     <div className="px-4 py-6 bg-amber-50 flex justify-center align-center">
    //         <h3 className="text-2xl font-serif">Request sent</h3>
    //     </div>
    // )}

    const dummyTeam = {
        teamId: "team_123",
        teamName: "Aurora Hackers",
        description: "Building something amazing for Aurora Hackathon",
        members: [
        { email: "leader@gmail.com", role: "Leader" },
        { email: "member1@gmail.com", role: "Member" },
        ],
    };

    const [members, setMembers] = useState(dummyTeam.members);
    const [newMemberEmail, setNewMemberEmail] = useState("");


    const addMember = () => {
        if (!newMemberEmail.trim()) return;

        setMembers([
        ...members,
        { email: newMemberEmail, role: "Member" },
        ]);

        setNewMemberEmail("");
    };



    return (
        <>

            <div className="min-h-screen bg-black text-white flex justify-center px-4 py-20">
                <div className="w-full max-w-xl bg-white text-black rounded-xl p-6">

                    {/* Team Info */}
                    <h2 className="text-2xl font-semibold mb-1">
                        {dummyTeam.teamName}
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                        {dummyTeam.description}
                    </p>

                    {/* Members */}
                    <h3 className="font-medium mb-2">Team Members</h3>
                    <ul className="space-y-2 mb-6">
                        {members.map((m, i) => (
                            <li
                                key={i}
                                className="flex justify-between border px-3 py-2 rounded-md"
                            >
                                <span>{m.email}</span>
                                <span className="text-xs text-gray-500">{m.role}</span>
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
                                className="flex-1 border rounded-md px-3 py-2"
                            />
                            <button
                                onClick={addMember}
                                className="bg-blue-600 text-white px-4 rounded-md"
                            >
                                Add
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
