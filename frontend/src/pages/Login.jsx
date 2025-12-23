import {Eye, EyeClosed, Info} from "lucide-react"
import { useState, useEffect } from "react";
const EMPTY = 0, VALID = 1, INVALID = 2;

function Login(){
    const [showPassIcon, setShowPassIcon] = useState(false); 
    const [validity, setValidity] = useState({
        email: EMPTY,
        password: EMPTY,
    })
    const [form, setForm] = useState({
        email: "",
        password: "", 
    })

    function handleSubmit(formData){
        if(validity.email==VALID && validity.password==VALID){
            alert("Submission Successful");
            console.log(formData)
        }
        else alert("Submission Unsuccessful. Invalid Details.");  
        setShowPassIcon(false);
        setValidity({email: EMPTY, password: EMPTY});
        setForm({email: "", password: ""});
    }

    function checkEmail(e){
        setForm({...form, email : e.target.value});
        const email = e.target.value;
        const validEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
        const val = (email.length==0)?EMPTY:(validEmail)?VALID:INVALID;
        setValidity({...validity, email:val})
    }

    function checkP(e){
        setForm({...form, password : e.target.value});
        const pass = e.target.value;
        const validP = /[a-zA-Z]/.test(pass) && /[0-9]/.test(pass) && /[^a-zA-Z0-9]/.test(pass) && pass.length>=8;
        const val = (pass.length==0)?EMPTY:(validP)?VALID:INVALID;
        setValidity({...validity, password:val})
    }

    return (
        <>
        <div className="flex flex-col items-center min-h-screen w-full p-2 bg-linear-to-br from-blue-700 to-blue-400">
            <h1 className="pt-20 pb-18">Aurora-26</h1>
            <div className="w-full min-h-100 max-w-2xl m-2 p-6 pl-4 pr-4 mt-8 rounded-2xl bg-white/20 border-white border">
                <h2 className="text-blue-900 text-4xl font-bold">LOG IN</h2>
                <form action={handleSubmit}>
                    <div className="grid h-80 w-full items-center grid-cols-1 p-4">
                        <label className="text-left text-white">Email:
                            <input onChange={checkEmail} className="tbox outline-0 border border-white w-full h-10 pl-2 rounded-md" type="text" placeholder="example@abcd.com" />
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.email==INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid email.</p>
                        </label>
                        <label className="text-left text-white relative">Password:
                            <input name="password" minLength={8} onChange={checkP} className="tbox outline-0 border border-white w-full h-10 pl-2 rounded-md" type={showPassIcon?"text":"password"} placeholder="Enter atleast 8 characters" />
                            <button type="button" onClick={()=>{setShowPassIcon(!showPassIcon)}} className="absolute mt-2 mb-2 right-2 cursor-pointer">{showPassIcon?<Eye/>:<EyeClosed/>}</button>
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.password==INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid password.</p>
                        </label>
                        <div className="text-center pt-8 pb-2">
                            <button type="submit" disabled={validity.password!=VALID || validity.email!=VALID} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-md enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70">Submit</button>
                        </div>
                    </div>
                </form>
            </div>
            <p className="m-3">Don't have an account? <a className="text-[#0052a3] hover:text-[#0065ca] font-extrabold cursor-pointer">Register</a></p>
        </div>
        </>
    )
}

export default Login
