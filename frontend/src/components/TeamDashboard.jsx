import { approveRequest, checkLeader, getUserTeamByEmail } from "@/api/hackathon";
import { useEffect, useState } from "react";

export default function TeamDashboard(props) {

    // const {option} = props;

    // {option === "request" ? (
    //     <div className="px-4 py-6 bg-amber-50 flex justify-center align-center">
    //         <h3 className="text-2xl font-serif">Request sent</h3>
    //     </div>
    // )}

    const {team,user}=props;

    const [isLeader,setIsLeader]=useState(false);

    useEffect(()=>{
        if(!team) return;
        console.log(team);
        console.log(user);
        if(team.leader.email===user.email)
        {
            console.log("Leader");
            setIsLeader(true);
        }
    },[team,user]);

    async function handleApprove(joinRequest)
    {
        console.log(joinRequest)
        const {_id}=joinRequest;
        console.log(_id)
        const {email}=user;
        console.log(email)
        const {teamId}=team;
        console.log(teamId);
        try 
        {
            const res=await approveRequest({teamId,userId: _id,leaderEmail : email});
            console.log(res);
        }catch(e){console.log(e.message);}
    }

    async function handleReject()
    {

    }
    
    return (
            <div className="w-full h-full bg-black text-white flex flex-col items-center gap-12 justify-center px-4 py-20">
                <div className="w-full max-w-xl bg-white text-black rounded-xl p-6">
                    {
                        isLeader && (<span className="flex w-fit justify-self-end text-xs bg-purple-400 px-3 py-2 rounded-xl">
                            Leader
                    </span>)
                    }
                    {/* Team Info */}
                    <div className="flex items-center justify-between w-full">
                        <h2 className="text-2xl font-semibold mb-1">
                            {team.teamName}
                        </h2>
                        <span>{team.teamId}</span>
                    </div>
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
                            {m.name} 
                        </li>
                    ))}
                    </ul>
                </div>
            {

                team.joinRequests?.length>0 && 
                <div className="flex flex-col w-full max-w-xl bg-zinc-800 text-zinc-200 rounded-xl p-6">
                        <h1 className="w-full text-2xl flex mb-6 flex justify-center">Join Requests</h1>
                            <ul className="flex w-full font-2xl">
                                {
                                    team.joinRequests?.map((value,index)=>{
                                        return (
                                            <li
                                                key={index}
                                                className="
                                                    flex px-3 py-2 rounded-xl bg-zinc-600
                                                    hover:-translate-y-1.5 transition ease
                                                    mx-4 justify-between w-full items-center
                                                "
                                                >
                                                {value.name}

                                                <span className="flex gap-3">
                                                    <button
                                                    onClick={() => handleApprove(value)}
                                                    className="
                                                        text-xl
                                                        px-2 py-1
                                                        rounded-lg
                                                        hover:bg-green-500/20
                                                        hover:scale-110
                                                        transition
                                                        active:scale-95
                                                    "
                                                    aria-label="Approve"
                                                    >
                                                    ✅
                                                    </button>

                                                    <button
                                                    className="
                                                        text-xl
                                                        px-2 py-1
                                                        rounded-lg
                                                        hover:bg-red-500/20
                                                        hover:scale-110
                                                        transition
                                                        active:scale-95
                                                    "
                                                    aria-label="Reject"
                                                    >
                                                    ❌
                                                    </button>
                                                </span>
                                            </li>

                                        )    
                                    })
                                }
                            </ul>
                    </div>
                }
            </div>
    );
}
