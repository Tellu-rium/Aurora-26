import { Info, Eye, EyeClosed, ArrowLeft } from "lucide-react";
import { useState } from "react";

const EMPTY = 0, VALID = 1, INVALID = 2;
const FORGOT_REQ = 0, OTP_VERIFICATION = 1, RESET_PASS = 2;
const pageName = ["Forgot Password", "Verify Email", "Set New Password"];

function ForgotPassMain(){
    const [currPage, setPage] = useState(FORGOT_REQ);
    const PAGES = [ForgotPassReq, OTPVerification, ResetPass];
    const PAGE = PAGES[currPage];

    const [email, setEmail] = useState("");

    return (
        <>
            <div className="flex flex-col items-center min-h-screen w-full p-2 bg-[url('src/assets/kitty.png')] bg-center bg-cover justify-center bg-black/50 bg-blend-darken">
                <div className="w-full min-h-80 h-150 max-w-2xl p-6 px-4 rounded-2xl bg-black/20 backdrop-blur-sm border-white border">
                    <div className="flex items-center justify-between">
                        <ArrowLeft size={35} onClick={()=>{if(currPage!==FORGOT_REQ) setPage(FORGOT_REQ)}} className={`rounded-full hover:bg-white/20 p-1 hover:cursor-pointer cursor-pointer ${currPage===FORGOT_REQ?"invisible":"visible"}`}/>
                        <h2 className="text-blue-900 text-5xl font-bold">{pageName[currPage]}</h2>
                        <ArrowLeft size={35} className="invisible p-1"/>
                    </div>
                    <PAGE setPage={setPage} email={email} setEmail={setEmail}/>
                    <div className={`flex items-center sm:my-6 my-4 px-4 ${currPage==RESET_PASS?"hidden":"block"}`}>
                        <div className="border-white border grow h-0"></div>
                        <p className="mx-3 text-xl">OR</p>
                        <div className="border-white border grow h-0"></div>
                    </div>
                    <p className={`m-3 sm:mb-0 ${currPage===RESET_PASS?"hidden":"block"}`}>Don't have an account? <a className="text-[#0052a3] hover:text-[#0065ca] font-extrabold cursor-pointer">Register</a></p>
                </div>        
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
                    <div className="flex flex-col sm:h-90 h-85 w-full justify-around sm:p-4 py-8">
                        <div className="text-left text-white pt-4 pb-4">
                            <p className="text-2xl">Enter Email:</p>
                            <input onChange={checkEmail} className="outline-0 w-full h-13 pl-4 rounded-xl bg-white/20" type="text" placeholder="example@abcd.com" />
                            <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity===INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid email.</p>
                        </div>
                        <div className="text-center pt-3 pb-3"><button type="submit" disabled={validity!==VALID} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-xl enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70 text-lg">Send OTP</button></div>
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
                    <div className="grid h-90 w-full items-center grid-cols-1 sm:px-4 px-2 py-2 mt-2">
                        <h2 className="text-2xl">Enter OTP</h2>
                        <div className="mt-4 mb-4 text-white flex justify-between p-2 sm:gap-6 gap-2">
                            {[...Array(6)].map((value, index)=>(
                                <input key={index} id={`otpbox-${index}`} onKeyDown={(e) => {handleKeyDown(e, index)}} className="outline-0 w-full sm:h-20 h-15 bg-amber-50/20 focus:bg-amber-50/40 rounded-xl caret-transparent text-center sm:text-4xl text-2xl" type="text" maxLength={1} pattern="[0-9]*" inputMode="numeric"/>
                            ))}
                        </div>
                        {/*otp boxes to be made into actual boxes not underlines*/}
                        <div className="text-center pt-5 pb-2"><button type="submit" disabled={OTP.join("").length<6} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-xl enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70 text-lg">Submit</button></div>
                        <div className="w-full text-left text-[15px]">Didn't get an OTP? <a className="text-[#0052a3] hover:text-[#0065ca] font-extrabold cursor-pointer">Resend</a></div>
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
            <div className="grid sm:h-9/10 h-8/10 w-full items-center grid-cols-1">
                <form action={handleSubmit} className="flex flex-col h-full justify-center gap-10">
                    <div className="text-left text-white">
                        <p className="text-3xl">New Password:</p>
                        <div className="relative">
                            <input name="password" minLength={8} onChange={checkP} className="outline-0 w-full h-13 pl-4 rounded-xl bg-white/20" type={showPass?"text":"password"} placeholder="Enter atleast 8 characters" />
                            <button type="button" onClick={()=>{setShowPass(!showPass)}} className="absolute right-3 top-4 cursor-pointer">{showPass?<Eye/>:<EyeClosed/>}</button>
                        </div>
                        <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.password===INVALID?"visible":"invisible"}`}><Info size={20}/>Invalid password. Must be alphanumeric with atleast 1 special character.</p>
                    </div>
                    <div className="text-left text-white">
                        <p className="text-3xl">Confirm Password:</p>
                        <div className="relative">
                            <input name="confirm" minLength={8} onChange={checkCP} className="outline-0 w-full h-13 pl-4 rounded-xl bg-white/20" type={showCP?"text":"password"} placeholder="Enter the same as above" />
                            <button type="button" onClick={()=>{setShowCP(!showCP)}} className="absolute right-3 top-4 cursor-pointer">{showCP?<Eye/>:<EyeClosed/>}</button>
                        </div>
                        <p className={`text-xs text-yellow-300 flex items-center gap-1 ${validity.confirm===INVALID?"visible":"invisible"}`}><Info size={20}/>Must be same as password.</p>
                    </div>
                    <div className="text-center mt-4">
                        <button type="submit" disabled={validity.password!=VALID || validity.confirm!=VALID} className="text-white w-full cursor-pointer bg-[#0059b3] p-2.5 rounded-xl enabled:hover:bg-[#0c4781] enabled:active:bg-[#3b7dbe] disabled:opacity-70 text-lg">Submit</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default ForgotPassMain
