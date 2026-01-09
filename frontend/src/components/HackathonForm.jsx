import { useState } from "react";
const HackathonPage = (props) => {

    const {mode} = props;

    const [formValue, setFormValue] = useState({
        teamName: "",
        email: "",
        // visibility: "",
        description: ""
    });
    const [teamList, setTeamList] = useState([]);


    // for joining a team
    const [userData, setUserData] = useState({
        teamId: "",
        userId: ""
    });

    const [joinTeamData, setJoinTeamData] = useState([]);

    const handleInputChange = (event) => {
        const {name, value} = event.target;
        setFormValue((prev) => ({...prev, [name]:value}));
    }

    const handleFormSubmit = (event) => {
        event.preventDefault();
        if(!formValue.description.trim() || !formValue.email.trim() || !formValue.teamName.trim()) return;
        const duplicate = teamList.find((currTeam) => formValue.teamName.trim() === currTeam.teamName.trim());
        if(duplicate) return;
        setFormValue({teamName: "", email: "", description: ""});
        setTeamList([...teamList, formValue]);
    }

    return(
        <>
    
                <section className="flex justify-center mt-10">
                    <form className="w-full max-w-md bg-white border-gray-200 rounded-lg px-8 py-10 flex flex-col gap-6 shadow-sm" onSubmit={handleFormSubmit}>  
                        <h2 className="text-xl font-semibold text-gray-800 text-center">
                            Create a Team
                        </h2>
                        
                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Team Name : </label>
                            <input type="text" autoComplete="off" placeholder="Enter team name" name="teamName" value={formValue.teamName} onChange={handleInputChange}
                                   className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>
                        
                        <div className="flex flex-col gap-1`">
                            <label className="text-sm text-gray-600">Email Id : </label>
                            <input type="email" autoComplete="off" placeholder="Enter email address" name="email" value={formValue.email} onChange={handleInputChange}
                                   className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm text-gray-600">Description: </label>
                            <input type="text" autoComplete="off" placeholder="Enter team description" name="description" value={formValue.description} onChange={handleInputChange}
                                   className="border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"/>
                        </div>
                        <button type="submit" className="mt-4 bg-gray-900 text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition">Submit</button>
                    </form>
                </section>
        </>
    )   
}

export default HackathonPage;