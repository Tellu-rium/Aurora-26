import {Eye, EyeClosed, Info} from "lucide-react"
import { useState, useEffect } from "react";
const EMPTY = 0, VALID = 1, INVALID = 2;

function Register(){
    const [showPassIcon, setShowPassIcon] = useState(false); 
    const [showCPIcon, setShowCPIcon] = useState(false);
    const [validity, setValidity] = useState({
        name: EMPTY,
        email: EMPTY,
        password: EMPTY,
        confirm: EMPTY
    })
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "", 
        confirm: ""
    })

    function handleSubmit(formData){
        if(validity.name==VALID && validity.email==VALID && validity.password==VALID && validity.confirm==VALID){
            alert("Submission Successful");
            console.log(formData)
        }
        else alert("Submission Unsuccessful. Invalid Details.");  
        setShowPassIcon(false);
        setShowCPIcon(false);
        setValidity({email: EMPTY, password: EMPTY, confirm: EMPTY});
        setForm({email: "", password: "", confirm: ""});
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

    function checkCP(e){
        setForm({...form, confirm : e.target.value});
        const CP = e.target.value;
        const validCP = form.password === CP
        const val = (CP.length==0)?EMPTY:(validCP)?VALID:INVALID;
        setValidity({...validity, confirm:val})
    }

    function checkName(e){
        setForm({...form, name : e.target.value});
        const val = e.target.value.length>0?VALID:EMPTY;
        setValidity({...validity, name:val})
    }


    return (
        <>
        <div className="flex items-center min-h-screen w-full bg-[url('src/assets/kitty.png')] bg-center bg-cover bg-fixed bg-black/65 bg-blend-darken lg:flex-row flex-col">
            <div className="lg:w-1/2 lg:h-screen lg:max-h-screen w-full min-h-50 md:h-[33vh] h-[25vh] md:min-h-60 relative">
                <h1 className="lg:text-7xl md:text-5xl sm:text-4xl text-3xl absolute top-1/4 w-full">Welcome Back <br/>to Aurora</h1>
                <p className="lg:text-lg md:text-[16px] sm:text-sm text-xs bottom-3 absolute w-full px-2 text-blue-200">
                    A week full of technology, innovation, workshops, hackathons, CTFs and inspiring speaker sessions.
                </p>
            </div>
            <div className="flex flex-col grow lg:h-screen lg:px-10 sm:px-6 px-4 lg:w-1/2 w-full backdrop-blur-sm rounded min-h-60 bg-black/40">
                <h2 className="text-blue-900 lg:text-8xl md:text-6xl text-5xl font-semibold lg:h-1/5 h-1/6 py-4 flex items-center justify-center">Register</h2>
                <form action={handleSubmit}>
                    <div className="grid w-full items-center grid-cols-1 p-4">
                        <div className="text-left text-white mb-8">
                            <p className="text-3xl">Name</p>
                            <input onChange={checkName} className="outline-0 w-full h-13 pl-4 rounded-xl bg-white/20" type="text" placeholder="Your Full Name" />
                        </div>
                        <div className="text-left text-white my-2">
                            <p className="text-3xl">Email</p>
                            <input onChange={checkEmail} className="outline-0 w-full h-13 pl-4 rounded-xl bg-white/20 mb-1" type="text" placeholder="example@abcd.com" />
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.email==INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid email.</p>
                        </div>
                        <div className="text-left text-white my-2">
                            <p className="text-3xl">Password</p>
                            <div className="w-full relative">
                                <input name="password" minLength={8} onChange={checkP} className="outline-0 h-13 w-full pl-4 rounded-xl bg-white/20" type={showPassIcon?"text":"password"} placeholder="Enter atleast 8 characters" />
                                <button type="button" onClick={()=>{setShowPassIcon(!showPassIcon)}} className="absolute right-3 top-4 cursor-pointer">{showPassIcon?<Eye/>:<EyeClosed/>}</button>
                            </div>
                            <p className={`text-xs mt-1 text-yellow-300 flex items-center gap-1 ${validity.password==INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid password. Must be alphanumeric with atleast 1 special character.</p>
                        </div>
                        <div className="text-left text-white my-2">
                            <p className="text-3xl">Confirm Password</p>
                            <div className="w-full relative">
                                <input name="confirm" onChange={checkCP} className="outline-0 w-full h-13 pl-4 rounded-xl bg-white/20" type={showCPIcon?"text":"password"} placeholder="Enter the same as above" />
                                <button type="button" onClick={()=>{setShowCPIcon(!showCPIcon)}} className="absolute right-3 top-4 cursor-pointer">{showCPIcon?<Eye/>:<EyeClosed/>}</button>
                            </div>
                            <p className={`text-xs mt-1 text-yellow-300 flex items-center gap-1 ${validity.confirm==INVALID?"visible":"invisible"}`}><Info size={20}/>Must be same as password.</p>
                        </div>
                        <div className="text-center lg:pt-6 lg:pb-2">
                            <button 
                                type="submit" 
                                disabled={validity.name!=VALID || validity.password!=VALID || validity.confirm!=VALID || validity.email!=VALID} 
                                className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-xl enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70 text-lg">
                                    Submit
                            </button>
                        </div>
                    </div>
                </form>
                <div className="flex items-center my-4">
                    <div className="border-white border grow h-0"></div>
                    <p className="mx-3 text-xl">OR</p>
                    <div className="border-white border grow h-0"></div>
                </div>
                <p className="m-6 text-lg">Already have an account? 
                    <a className="text-[#0052a3] hover:text-[#0065ca] font-extrabold cursor-pointer mx-1">Login</a>
                </p>
            </div>
        </div>
        </>
    )
}

export default Register
