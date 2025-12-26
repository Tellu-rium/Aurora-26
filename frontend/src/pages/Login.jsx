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
        <div className="flex items-center min-h-screen w-full bg-[url('src/assets/pikachu.jpg')] bg-center bg-cover flex-wrap">
            <div className="flex flex-col lg:px-15 px-5 grow bg-[url('src/assets/kitty.png')] bg-center bg-cover lg:h-screen lg:w-1/2 md:h-100 h-60 justify-between pt-8 pb-1">
                <h1 className="lg:text-7xl text-4xl m-6">Welcome Back <br/>to Aurora</h1>
                <p className="m-4 lg:text-lg text-xs">
                    A week full of technology, innovation, workshops, hackathons, CTFs and inspiring speaker sessions.
                </p>
            </div>
            <div className="flex flex-col h-screen lg:px-10 px-6 grow w-1/2 backdrop-blur-sm">
                <h2 className="text-blue-900 lg:text-8xl text-6xl font-semibold lg:h-3/10 h-1/6 flex items-center justify-center">Login</h2>
                <form action={handleSubmit} className="my-4">
                    <div className="grid h-80 w-full items-center grid-cols-1">
                        <div className="text-left text-white">
                            <p className="text-3xl">Email</p>
                            <input onChange={checkEmail} className="tbox outline-0 w-full h-13 pl-2 rounded-xl bg-white/20" type="text" placeholder="example@abcd.com" />
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.email==INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid email.</p>
                        </div>
                        <div className="text-left text-white relative">
                            <p className="text-3xl">Password</p>
                            <input name="password" minLength={8} onChange={checkP} className="tbox outline-0 w-full h-13 pl-2 rounded-xl bg-white/20" type={showPassIcon?"text":"password"} placeholder="Enter atleast 8 characters" />
                            <button type="button" onClick={()=>{setShowPassIcon(!showPassIcon)}} className="absolute mt-2 mb-2 right-2 top-2/5 cursor-pointer">{showPassIcon?<Eye/>:<EyeClosed/>}</button>
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.password==INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid password.</p>
                        </div>
                        <div className="text-center lg:pt-8 lg:pb-2 pt-2">
                            <button type="submit" disabled={validity.password!=VALID || validity.email!=VALID} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-xl enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70 text-lg">Submit</button>
                        </div>
                    </div>
                </form>
                <a className="text-right text-xl font-medium text-[#0052a3] hover:text-[#0065ca] cursor-pointer">Forgot Password?</a>
                <div className="flex items-center my-6">
                    <div className="border-white border grow h-0"></div>
                    <p className="mx-3 text-xl">OR</p>
                    <div className="border-white border grow h-0"></div>
                </div>
                <p className="m-3 text-lg">Don't have an account? <a className="text-[#0052a3] hover:text-[#0065ca] font-extrabold cursor-pointer">Register</a></p>
            </div>
        </div>
        </>
    )
}

export default Login
