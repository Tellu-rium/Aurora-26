import { useState } from "react";
import { createTeam, getUserTeamByEmail, sendJoinRequest } from "@/api/hackathon";

export default function HackathonForm(props){

    const [requestSent, setRequestSent] = useState(false);

    const [visibility,setVisibility]=useState("private");

    const [responseText,setResponseText]=useState("");

    const {mode,user,setTeam} = props;
    const {email}=user;
    
    // for creating a team
    const [formValue, setFormValue] = useState({
        teamName: "",
        // visibility: "",
        description: ""
    });

    // for joining a team
    const [userData, setUserData] = useState({
        teamId: "",
        // userId: ""
    });

    const [joinTeamData, setJoinTeamData] = useState([]);


    // USER TEAM DATA AFTER CREATING A TEAM
    const handleInputChange = (event) => {
        const {name, value} = event.target;
        setFormValue((prev) => ({...prev, [name]:value}));
    }

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        if(!formValue.description.trim() || !formValue.teamName.trim()) return;
        // const duplicate = teamList.find((currTeam) => formValue.teamName.trim() === currTeam.teamName.trim());
        // if(duplicate) return;
        setFormValue({teamName: "", description: ""});
        // setTeamList([...teamList, formValue]);
        const teamData={
            teamName : formValue.teamName,
            email : email,
            visibility : visibility,
            description : formValue.description
        };
        
        try 
        {
            const result=await createTeam(teamData);
            setResponseText(result);
            // const res=await getUserTeamByEmail
            // setTeam(await getUserTeamByEmail(email))
        }catch(e){console.log(e.message);}
        
        try{
            const res=await getUserTeamByEmail(email);
            console.log(res.team);
            setTeam(res.team);
        }catch(e){setResponseText(e.message)}
    }


    // UPDATES USER DATA FOR JOING A TEAM
    const handleJoinUserInputChange = (event) => {
        const {name, value} = event.target;
        setUserData((prev) => ({...prev, [name]: value}));
    }

    const handleJoinSubmit = async (event) => {
        const {teamId} = userData;
        event.preventDefault();
        if(!teamId) return;
        // const duplicate = joinTeamData.find((current) => userData.userId === current.userId);
        // if(duplicate) return;
        setUserData({teamId: ""});
        setJoinTeamData([...joinTeamData, userData]);

        setRequestSent((prev) => true);
        // setRequestSent(false);
    
        try{
            const res=await sendJoinRequest(teamId,user._id);
            console.log(res);
            setResponseText(res.message);
        } catch(e){
            console.log(e.message);
            setResponseText(e.message);
        }
    }

    return(
        <>
            {mode === "create" ? (
                <section className="flex justify-center mt-12 w-full">
                    <form
                        onSubmit={handleFormSubmit}
                        className="w-full max-w-md rounded-3xl bg-white/90 backdrop-blur-xl
                                border border-gray-200 px-8 py-10 flex flex-col gap-7
                                shadow-xl shadow-black/5"
                    >
                        {/* Header */}
                        <div className="text-center space-y-1">
                        <h2 className="text-2xl font-semibold text-gray-900">
                            Create a Team
                        </h2>
                        <p className="text-sm text-gray-500">
                            Set up your team and invite others to collaborate
                        </p>
                        </div>

                        {/* Visibility Toggle */}
                        <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                        <span className="text-sm font-medium text-gray-600">
                            Team Visibility
                        </span>

                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-medium transition ${
                            visibility === "public" ? "text-green-600" : "text-gray-400"
                            }`}>
                            Public
                            </span>

                            <button
                            type="button"
                            role="switch"
                            aria-checked={visibility === "private"}
                            onClick={() =>
                                setVisibility(v => (v === "public" ? "private" : "public"))
                            }
                            className={`relative inline-flex h-6 w-11 items-center rounded-full
                                transition-colors duration-300
                                ${visibility === "private" ? "bg-purple-600" : "bg-green-600"}
                            `}
                            >
                            <span
                                className={`inline-block h-4 w-4 rounded-full bg-white shadow
                                transition-transform duration-300
                                ${visibility === "private" ? "translate-x-6" : "translate-x-1"}
                                `}
                            />
                            </button>

                            <span className={`text-xs font-medium transition ${
                            visibility === "private" ? "text-purple-600" : "text-gray-400"
                            }`}>
                            Private
                            </span>
                        </div>
                        </div>

                        {/* Inputs */}
                        <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-600">
                            Team Name
                            </label>
                            <input
                            type="text"
                            name="teamName"
                            value={formValue.teamName}
                            onChange={handleInputChange}
                            placeholder="Enter team name"
                            className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm
                                        focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                                        focus:border-indigo-500 transition"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-600">
                            Description
                            </label>
                            <input
                            type="text"
                            name="description"
                            value={formValue.description}
                            onChange={handleInputChange}
                            placeholder="What is your team about?"
                            className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm
                                        focus:outline-none focus:ring-2 focus:ring-indigo-500/40
                                        focus:border-indigo-500 transition"
                            />
                        </div>
                        </div>

                        {/* Submit */}
                        <button
                        type="submit"
                        className="mt-4 w-full rounded-xl bg-gradient-to-r
                                    from-indigo-600 to-purple-600
                                    py-2.5 text-sm font-semibold text-white
                                    hover:scale-[1.02] hover:shadow-lg
                                    transition-all duration-300"
                        >
                        Create Team
                        </button>
                    </form>
                    </section>
                ) : (
                <section className="flex justify-center w-full mt-10">
                    <form onSubmit={handleJoinSubmit} className="w-full max-w-md bg-white border-gray-200 rounded-xl px-8 py-10 flex flex-col gap-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-800 text-center">
                            Join a Team
                        </h2>

                        {/* <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">User ID : </label>
                            <input type="text" autoComplete="off" placeholder="Enter User ID" name="userId" value={userData.userId} onChange={handleJoinUserInputChange}
                                   className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div> */}

                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Team ID : </label>
                            <input type="text" autoComplete="off" placeholder="Enter Team ID" name="teamId" value={userData.teamId} onChange={handleJoinUserInputChange}
                                   className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>

                        {requestSent && (
                            <span className="text-green-600 text-md text-center text-black font-medium">
                                {/* Request has been sent successsfully !! */}
                                {responseText}
                            </span>
                        )}

                        <button type="submit" className="mt-4 bg-gray-900 text-white py-2 rounded-xl text-sm font-medium hover:bg-gray-800 transition">Send Request</button>
                    </form>
                </section>
            )}
        </>
    )   
}
