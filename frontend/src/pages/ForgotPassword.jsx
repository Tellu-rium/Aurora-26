import { Info, Eye, EyeClosed, ArrowLeft } from "lucide-react";
import { useState } from "react";

const EMPTY = 0, VALID = 1, INVALID = 2;
const FORGOT_REQ = 0, OTP_VERIFICATION = 1, RESET_PASS = 2;

function ForgotPassMain(){
    const [currPage, setPage] = useState(FORGOT_REQ);
    const PAGES = [ForgotPassReq, OTPVerification, ResetPass];
    const PAGE = PAGES[currPage];

    const [email, setEmail] = useState("");

    return (
        <>
            <div className="flex flex-col items-center min-h-screen w-full p-2 bg-linear-to-br from-blue-700 to-blue-400">
                <h1 className="pt-20 pb-18">Aurora-26</h1>
                <div className="w-full min-h-80 max-w-2xl m-2 p-6 pl-4 pr-4 mt-8 rounded-2xl bg-white/20 border-white border relative">
                    <ArrowLeft onClick={()=>{if(currPage!==FORGOT_REQ) setPage(FORGOT_REQ)}} className={`absolute top-3 left-3 cursor-pointer ${currPage===FORGOT_REQ?"invisible":"visible"}`}/>
                    <h2 className="text-blue-900 text-4xl font-bold pt-4">Forgot Password</h2>
                    <PAGE setPage={setPage} email={email} setEmail={setEmail}/>
                </div>        
                <p className={`m-3 ${currPage===FORGOT_REQ?"visible":"invisible"}`}>Don't have an account? <a className="text-[#0052a3] hover:text-[#0065ca] font-extrabold cursor-pointer">Register</a></p>
            </div>
        </>
    )
}

function ForgotPassReq(props = {setPage, email, setEmail}){
    const setPage = props.setPage;
    const setEmail = props.setEmail;
    const [validity, setValidity] = useState(EMPTY)

    function checkEmail(e){
        const email = e.target.value;
        const validEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
        const val = (email.length===0)?EMPTY:(validEmail)?VALID:INVALID;
        setEmail(email);
        setValidity(val);
    }

    function isRegisteredUser(){
        if(validity === VALID) setPage(OTP_VERIFICATION);
    }

    return (
        <>
            <div>
                <form action={isRegisteredUser}>
                    <div className="grid h-75 w-full items-center grid-cols-1 p-4">
                        <label className="text-left text-white pt-11 pb-4">Enter Email:
                            <input onChange={checkEmail} className="tbox outline-0 border border-white w-full h-10 pl-2 rounded-md" type="text" placeholder="example@abcd.com" />
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity===INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid email.</p>
                        </label>
                        <div className="text-center pt-8 pb-3"><button type="submit" disabled={validity!==VALID} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-md enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70">Send OTP</button></div>
                    </div>
                </form>
                <div className="flex justify-center items-center">
                    <a className="cursor-pointer text-[#0052a3] hover:text-[#0065ca] font-extrabold flex shrink gap-1"><ArrowLeft size={24}/>Back to Login</a>
                </div>
            </div>
        </>
    )
}


function OTPVerification(props = {setPage, email, setEmail}){
    const setPage = props.setPage;
    const [OTP, setOTP] = useState(["", "", "", "", "", ""]);
    
    function handleSubmit(){
        if(OTP.join("").length === 6) setPage(RESET_PASS);
    }

    function handleKeyDown(e, i){ 
        e.preventDefault();
        const key = e.key;
        
        if((key === "Enter" || key === "ArrowRight" || key === " ") && i<5){
            document.getElementById(`otpbox-${i+1}`).focus();
        }
        else if (key==="Backspace"){
            if(i>0 && e.target.value === "") document.getElementById(`otpbox-${i-1}`).focus();
            else {
                e.target.value = "";
                setOTP(OTP.map((e, idx)=>idx===i?"":e))
            }
        }
        else if (key === "ArrowLeft" && i>0){
            document.getElementById(`otpbox-${i-1}`).focus();
        }
        else if(/^[0-9]/.test(key)){
            e.target.value = key;
            setOTP(OTP.map((e, idx)=>idx===i?key:e))
            if(i<5) document.getElementById(`otpbox-${i+1}`).focus();
        }
    }

    return(
        <>
            <div>
                <form action={handleSubmit}>
                    <div className="grid h-75 w-full items-center grid-cols-1 p-4">
                        <h2 className="text-xl">Enter OTP</h2>
                        <div className="mt-4 mb-4 text-white flex justify-between gap-2">
                            {[...Array(6)].map((value, index)=>(
                                <input key={index} id={`otpbox-${index}`} onKeyDown={(e) => {handleKeyDown(e, index)}} className="outline-0 border-0 border-b border-white focus:border-b-4 w-full h-10 caret-transparent text-center text-4xl" type="text" maxLength={1} pattern="[0-9]*" inputMode="numeric"/>
                            ))}
                        </div>
                        <div className="text-center pt-8 pb-2"><button type="submit" disabled={OTP.join("").length<6} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-md enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70">Submit</button></div>
                    </div>
                </form>
            </div>
        </>
    )
}

function ResetPass(props = {setPage, email, setEmail}){
    const [validity, setValidity] = useState({
        password: EMPTY,
        confirm: EMPTY
    })
    const [form, setForm] = useState({
        email: props.email,
        password: "", 
        confirm: ""
    })
    const [showPass, setShowPass] = useState(false); 
    const [showCP, setShowCP] = useState(false);

    function checkP(e){
        setForm({...form, password : e.target.value});
        const pass = e.target.value;
        const validP = /[a-zA-Z]/.test(pass) && /[0-9]/.test(pass) && /[^a-zA-Z0-9]/.test(pass) && pass.length>=8;
        const val = (pass.length===0)?EMPTY:(validP)?VALID:INVALID;
        setValidity({...validity, password:val})
    }

    function checkCP(e){
        setForm({...form, confirm : e.target.value});
        const CP = e.target.value;
        const validCP = form.password === CP
        const val = (CP.length===0)?EMPTY:(validCP)?VALID:INVALID;
        setValidity({...validity, confirm:val})
    }

    function handleSubmit(){
        //redirect to login page
        console.log(form);
    }

    return(
        <>
            <div>
                <form action={handleSubmit}>
                    <div className="grid h-75 w-full items-center grid-cols-1 p-4">
                        <label className="text-left text-white relative">New Password:
                            <input name="password" minLength={8} onChange={checkP} className="tbox outline-0 border border-white w-full h-10 pl-2 rounded-md" type={showPass?"text":"password"} placeholder="Enter atleast 8 characters" />
                            <button type="button" onClick={()=>{setShowPass(!showPass)}} className="absolute mt-2 mb-2 right-2 cursor-pointer">{showPass?<Eye/>:<EyeClosed/>}</button>
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.password===INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid password. Must be alphanumeric with atleast 1 special character.</p>
                        </label>
                        <label className="text-left text-white relative">Confirm Password:
                            <input name="confirm" minLength={8} onChange={checkCP} className="tbox outline-0 border border-white w-full h-10 pl-2 rounded-md" type={showCP?"text":"password"} placeholder="Enter the same as above" />
                            <button type="button" onClick={()=>{setShowCP(!showCP)}} className="absolute mt-2 mb-2 right-2 cursor-pointer">{showCP?<Eye/>:<EyeClosed/>}</button>
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.confirm===INVALID?"visible":"invisible"}`}><Info size={20}/>Must be same as password.</p>
                        </label>
                        <div className="text-center pt-4 pb-2">
                            <button type="submit" disabled={validity.password!=VALID || validity.confirm!=VALID} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-md enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70">Submit</button>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}

export default ForgotPassMain
