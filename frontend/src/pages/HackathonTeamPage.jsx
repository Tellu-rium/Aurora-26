import { useState,useEffect } from "react";
import HackathonForm from "../components/HackathonForm";
import { getUserByToken, login } from "@/api/auth";
import TeamDashboard from "@/components/TeamDashboard";
import { useAuth } from "@/utils/AuthContext";
import { getUserTeamByEmail } from "@/api/hackathon";
import { TextSearch } from "lucide-react";

export default function HackathonTeamPage() {
	const [option, setOption] = useState(null);
	const [team,setTeam]=useState(null);

    const [user,setUser]=useState(null);
	const {user:ctxUser,loading,isAuthenticated}=useAuth();

    useEffect(()=>{
		var mounted=true;
		async function load()
		{
			if(ctxUser)
			{
				if(mounted)
				{
					setUser(ctxUser);
					const res= await getUserTeamByEmail(ctxUser.email);
					console.log(res.team);
					setTeam(res.team);
				}
				return;
			}

			try 
			{
				const token=localStorage.getItem('authToken');
				if(token)
				{
					const res = await getUserByToken(token);
					if(mounted && res.user)
						setUser(res.user);
					console.log("Fetched user by token for",res.user);
					const teamRes=await getUserTeamByEmail(res.user.email);
					console.log(teamRes.team);
				}
			}
			catch(e)
			{
				console.log(e.message);
			}
		}
		load();
		return ()=>{mounted=false;};
    },[ctxUser]);

	useEffect(()=>{
		if(team) console.log(team);
	},[team]);

	if(team) return <TeamDashboard team={team}/>

	return (
		<div className="relative min-h-screen w-full bg-black overflow-hidden">
		
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0f172a,#000)] opacity-90" />

			<div className="relative z-10 flex flex-col w-full items-center justify-center px-4 py-20">
				
				{/* Heading */}
				<h1 className="text-4xl md:text-5xl text-white font-bold mb-3 text-center">
				Team Management
				</h1>
				<p className="text-gray-400 text-center max-w-xl mb-12">
				Create or join a team to participate in the Aurora Hackathon.
				</p>

				{/* Action cards */}
				
				{
					option === null ? (
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
							
							{/* Create Team */}
							<div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 text-white hover:border-blue-500/60 transition">
							<h3 className="text-xl font-semibold mb-2">Create a Team</h3>
							<p className="text-sm text-gray-400 mb-6">
								Start a new team and invite others to collaborate with you.
							</p>
							<button
								onClick={() =>{setOption("create")}}
								className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 py-2 font-medium transition"
							>
								Create Team
							</button>
							</div>

							{/* Join Team */}
							<div className="rounded-2xl border border-white/10 bg-white/5 text-white backdrop-blur-md p-6 hover:border-indigo-500/60 transition">
							<h3 className="text-xl font-semibold mb-2">Join a Team</h3>
							<p className="text-sm text-gray-400 mb-6">
								Enter a team ID and request to join an existing team.
							</p>
							<button
								onClick={() => setOption("join")}
								className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 py-2 font-medium transition"
							>
								Join Team
							</button>
							</div>
						</div>
				) : (
				<div className="flex flex-col items-center w-full">
					{/* Back button */}
					<button
					onClick={() => setOption(null)}
					className="mb-6 text-sm text-gray-400 hover:text-white transition cursor-pointer"
					>
					← Back to Team Options
					</button>

					{/* Existing form */}
					<HackathonForm user={user} mode={option} setTeam={(team)=>setTeam(team)}/>
				</div>
				)}
			</div>
		</div>
	);
}
