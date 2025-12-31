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
        <div className="flex min-h-screen w-full bg-[url('src/assets/kitty.png')] bg-center bg-cover bg-fixed bg-black/65 bg-blend-darken lg:flex-row flex-col">
            <div className="lg:w-1/2 lg:h-screen lg:max-h-screen w-full md:h-[33vh] h-[25vh] md:min-h-60 min-h-50 relative">
                <h1 className="lg:text-7xl md:text-6xl text-4xl absolute top-1/4 w-full">Welcome Back <br/>to Aurora</h1>
                <p className="lg:text-lg md:text-[16px] sm:text-sm text-xs bottom-3 absolute w-full px-2 text-blue-200">
                    A week full of technology, innovation, workshops, hackathons, CTFs and inspiring speaker sessions.
                </p>
            </div>
            <div className="flex flex-col lg:h-screen lg:px-10 sm:px-6 px-4 lg:w-1/2 w-full backdrop-blur-sm min-h-60 bg-black/40 grow">
                <h2 className="text-blue-900 lg:text-8xl md:text-6xl text-5xl font-semibold lg:h-3/10 h-1/6 py-4 flex items-center justify-center">Login</h2>
                <form action={handleSubmit} className="my-4">
                    <div className="grid h-80 w-full items-center grid-cols-1">
                        <div className="text-left text-white my-2">
                            <p className="text-3xl">Email</p>
                            <input onChange={checkEmail} className="outline-0 w-full h-13 pl-4 rounded-xl bg-white/20" type="text" placeholder="example@abcd.com" />
                            <p className={`text-xs text-yellow-300 mt-1 flex items-center gap-1 ${validity.email==INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid email.</p>
                        </div>
                        <div className="text-left text-white my-2">
                            <p className="text-3xl">Password</p>
                            <div className="w-full relative">
                                <input name="password" minLength={8} onChange={checkP} className="outline-0 w-full h-13 pl-4 rounded-xl bg-white/20" type={showPassIcon?"text":"password"} placeholder="Enter atleast 8 characters" />
                                <button type="button" onClick={()=>{setShowPassIcon(!showPassIcon)}} className="absolute right-3 top-4 cursor-pointer">{showPassIcon?<Eye/>:<EyeClosed/>}</button>
                            </div>
                            <p className={`text-xs text-yellow-300 mt-1 flex items-center gap-1 ${validity.password==INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid password.</p>
                        </div>
                        <div className="text-center lg:pt-8 lg:pb-2">
                            <button type="submit" disabled={validity.password!=VALID || validity.email!=VALID} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-xl enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70 text-lg">Submit</button>
                        </div>
                    </div>
                </form>
                <a className="text-right text-xl font-medium text-[#0052a3] hover:text-[#0065ca] cursor-pointer my-2">Forgot Password?</a>
                <div className="flex items-center my-6">
                    <div className="border-white border grow h-0"></div>
                    <p className="mx-3 text-xl">OR</p>
                    <div className="border-white border grow h-0"></div>
                </div>
                <p className="m-3 my-6 text-lg">Don't have an account? <a className="text-[#0052a3] hover:text-[#0065ca] font-extrabold cursor-pointer">Register</a></p>
            </div>
        </div>
        </>
    )
}

export default Login
