import { useState,useEffect } from "react";
import {createTeam} from "../api/hackathon"
import { register,isLoggedIn } from "../api/auth";

const HackathonPage = (props) => {

    const [requestSent, setRequestSent] = useState(false);

    const {mode, setIsFormSubmitted} = props;

    const [formData,setFormData]=useState(null);

    // useEffect(()=>{
    //     if(formData===null) return;
    //     console.log(createTeam(formData));
    // },[formData]);

    // for creating a team
    const [createTeamData, setCreateTeamData] = useState({
        teamName: "",
        email: "",
        visibility: "public",
        description: ""
    });
    
    // const [teamList, setTeamList] = useState([]);


    // for joining a team
    const [userData, setUserData] = useState({
        teamId: "",
        userId: ""
    });

    // const [joinTeamData, setJoinTeamData] = useState([]);


    // USER TEAM DATA AFTER CREATING A TEAM
    const handleInputChange = (event) => {
        const {name, value} = event.target;
        setCreateTeamData((prev) => ({...prev, [name]:value}));
    }

    const handleFormSubmit = (event) => {
        event.preventDefault();
        if(!createTeamData.description.trim() || !createTeamData.email.trim() || !createTeamData.teamName.trim()) return;
        // const duplicate = teamList.find((currTeam) => createTeamData.teamName.trim() === currTeam.teamName.trim());
        // if(duplicate) return;
        // setTeamList([...teamList, createTeamData]);
        const data = createTeamData;
        setCreateTeamData({teamName: "", email: "", description: "",visibility: "public"});
        setFormData(data);
        console.log(data);

        setIsFormSubmitted((prev) => !prev);
    }


    // UPDATES USER DATA FOR JOING A TEAM
    const handleJoinUserInputChange = (event) => {
        const {name, value} = event.target;
        setUserData((prev) => ({...prev, [name]: value}));
    }

    const handleJoinSubmit = (event) => {
        const {userId, teamId} = userData;
        event.preventDefault();
        if(!userId || !teamId) return;
        // const duplicate = joinTeamData.find((current) => userData.userId === current.userId);
        // if(duplicate) return;
        setUserData({userId: "", teamId: ""});
        // const data = [...joinTeamData,userData];
        // setFormData(data);
        // setJoinTeamData(data);
        // setFormData(data);
        setRequestSent(true);
        setTimeout(() => setRequestSent(false), 5000);

        // setIsFormSubmitted((prev) => !prev);
    }

    return(
        <>
            {mode === "create" ? (
                <section className="flex justify-center w-screen mt-10">
                    <form className="w-full max-w-lg bg-white border-gray-200 rounded-lg px-8 py-10 flex flex-col gap-6 shadow-sm" onSubmit={handleFormSubmit}>  
                        <h2 className="text-xl font-semibold text-gray-800 text-center">
                            Create a Team
                        </h2>
                            
                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Team Name : </label>
                            <input type="text" autoComplete="off" placeholder="Enter team name" name="teamName" value={createTeamData.teamName} onChange={handleInputChange}
                                   className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>
                            
                        <div className="flex flex-col gap-1`">
                            <label className="text-sm text-gray-600">Email Id : </label>
                            <input type="email" autoComplete="off" placeholder="Enter email address" name="email" value={createTeamData.email} onChange={handleInputChange}
                                   className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Description: </label>
                            <input type="text" autoComplete="off" placeholder="Enter team description" name="description" value={createTeamData.description} onChange={handleInputChange}
                                   className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>
                        <button type="submit" className="mt-4 bg-gray-900 text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition cursor-pointer">Submit</button>
                    </form>
                </section> 
                ) : (
                <section className="flex justify-center mt-10 w-full">
                    <form onSubmit={handleJoinSubmit} className="w-full max-w-md bg-white border-gray-200 rounded-lg px-8 py-10 flex flex-col gap-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-800 text-center">
                            Join a Team
                        </h2>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">User ID : </label>
                            <input type="text" autoComplete="off" placeholder="Enter User ID" name="userId" value={userData.userId} onChange={handleJoinUserInputChange}
                                   className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Team ID : </label>
                            <input type="text" autoComplete="off" placeholder="Enter Team ID" name="teamId" value={userData.teamId} onChange={handleJoinUserInputChange}
                                   className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>

                        {requestSent && (
                            <p className="text-green-600 text-sm text-center font-medium">
                                ✅ Request has been sent successfully!
                            </p>
                        )}

                        <button type="submit" className="mt-4 bg-gray-900 text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition cursor-pointer">Send Request</button>
                        
                    </form>
                </section>
            )}
        </>
    )   
}

export default HackathonPage;