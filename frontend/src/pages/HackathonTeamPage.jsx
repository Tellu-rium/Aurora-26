import {useState, useEffect} from "react";
import HackathonForm from "../components/HackathonForm"

export default function HackthonTeamPage()
{
    const [option,setOption]=useState(null);

    return (<div className="flex min-h-screen w-full items-center justify-center bg-zinc-800">
        {
            option===null ?
            <div className="flex p-2 rounded-xl flex-col text-white border gap-2">
                <button onClick={e=>setOption("create")} className="bg-green-500 px-3 py-2 rounded-xl">
                    Create a team
                </button>
                <button onClick={e=>setOption("join")} className="bg-orange-500 px-3 py-2 rounded-xl">
                    Join a team
                </button>
            </div> : <HackathonForm mode={option}/>
        }
    </div>);
}