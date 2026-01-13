import { useState } from "react";
import { createTeam, getUserTeamByEmail, sendJoinRequest } from "@/api/hackathon";

export default function HackathonForm(props){

    const [requestSent, setRequestSent] = useState(false); // 

    const {mode,user,setTeam} = props;
    const {email}=user;
    
    // for creating a team
    const [formValue, setFormValue] = useState({
        teamName: "",
        // visibility: "",
        description: ""
    });
    
    const [teamList, setTeamList] = useState([]);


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
        const duplicate = teamList.find((currTeam) => formValue.teamName.trim() === currTeam.teamName.trim());
        if(duplicate) return;
        setFormValue({teamName: "", description: ""});
        // setTeamList([...teamList, formValue]);
        const teamData={
            teamName : formValue.teamName,
            email : email,
            visibility : 'public',
            description : formValue.description
        };
        
        try 
        {
            const result=await createTeam(teamData);
            console.log(result);
            // const res=await getUserTeamByEmail
            // setTeam(await getUserTeamByEmail(email))
        }catch(e){console.log(e.message);}
        
        try{
            const res=await getUserTeamByEmail(email);
            console.log(res.team);
            // setTeam(res.team);
        }catch(e){}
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

        setRequestSent((prev) => !prev);
        setTimeout(() => setRequestSent(false), 3500);
    
        try{
            console.log(await sendJoinRequest(teamId, user._id))
        } catch(err){
            console.err(err.message);
        }
    }

    return(
        <>
            {mode === "create" ? (
                <section className="flex justify-center mt-10 w-full rounded-xl">
                    <form className="w-full max-w-md bg-white border-2 rounded-2xl px-8 py-10 flex flex-col gap-6 shadow-sm" onSubmit={handleFormSubmit}>  
                        <h2 className="text-xl font-semibold text-gray-800 text-center">
                            Create a Team
                        </h2>
                            
                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Team Name : </label>
                            <input type="text" autoComplete="off" placeholder="Enter team name" name="teamName" value={formValue.teamName} onChange={handleInputChange}
                                   className="border rounded-xl border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>
                            
                        {/* <div className="flex flex-col gap-1`">
                            <label className="text-sm text-gray-600">Email Id : </label>
                            <input type="email" autoComplete="off" placeholder="Enter email address" name="email" value={formValue.email} onChange={handleInputChange}
                                   className="rounded-xl border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div> */}

                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Description: </label>
                            <input type="text" autoComplete="off" placeholder="Enter team description" name="description" value={formValue.description} onChange={handleInputChange}
                                   className="border rounded-xl border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>
                        <button type="submit" className="rounded-2xl mt-4 bg-gray-900 text-white py-2 text-sm font-medium hover:bg-gray-800 transition">Submit</button>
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
                            <span className="text-green-600 text-md text-center font-medium">
                                Request has been sent successsfully !!
                            </span>
                        )}

                        <button type="submit" className="mt-4 bg-gray-900 text-white py-2 rounded-xl text-sm font-medium hover:bg-gray-800 transition">Send Request</button>
                    </form>
                </section>
            )}
        </>
    )   
}
