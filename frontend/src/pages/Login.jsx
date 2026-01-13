import { Eye, EyeClosed, Info, Loader2 } from "lucide-react"; 
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import { login } from "../api/auth.js";
import Footer from "@/components/Footer.jsx";

const EMPTY = 0, VALID = 1, INVALID = 2;

function Login() {
    const navigate = useNavigate();
    const [showPassIcon, setShowPassIcon] = useState(false);
    const [isLoading, setIsLoading] = useState(false); 
    
    const [validity, setValidity] = useState({ email: EMPTY, password: EMPTY });
    const [form, setForm] = useState({ email: "", password: "" });

    function checkEmail(e) {
        setForm({ ...form, email: e.target.value });
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const validEmail = emailRegex.test(e.target.value);
        setValidity(v => ({ ...v, email: e.target.value.length === 0 ? EMPTY : validEmail ? VALID : INVALID }));
    }

    function checkP(e) {
        setForm({ ...form, password: e.target.value });
        const validP = e.target.value.length >= 1; 
        setValidity(v => ({ ...v, password: e.target.value.length === 0 ? EMPTY : validP ? VALID : INVALID }));
    }

    async function handleSubmit(e) {
        e.preventDefault(); 
        
        if (validity.email === VALID && validity.password === VALID) {
            setIsLoading(true);
            try {
                const response = await login(form.email, form.password);
                if (response.token) {
                    localStorage.setItem("authToken", response.token);
                }

                navigate("/"); 

            } catch (error) {
                console.error(error);
                alert(error.message || "Invalid Credentials");
            } finally {
                setIsLoading(false);
            }
        } else {
            alert("Please enter valid details.");
        }
    }

    return (
     <>

<div className="flex min-h-screen w-full bg-[#050514] relative overflow-hidden lg:flex-row flex-col font-['Inter']">
    
   
    <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
            backgroundImage: `url(/starsbg.jpg)`, // Ensure this path is correct based on your public folder
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
    >
       
        <div className="absolute inset-0 bg-black/50"></div>
    </div>

    {/* Decorative Aurora Glow (Optional visual flair) */}
    <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
    <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

    {/* LEFT SIDE: Welcome Text */}
    <div className="lg:w-1/2 lg:h-screen w-full h-[30vh] mt-[100px] md:mt-10 sm:mt-[100px] relative z-10 flex flex-col justify-center px-8 lg:px-20">
        <div className="relative">
            {/* Decorative line */}
            <div className="w-12 h-1 bg-blue-500 mb-6 rounded-full"></div>
            
            <h1 className="font-['Instrument_Serif'] text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-lg">
                Welcome Back <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-500">
                    to Aurora
                </span>
            </h1>
            <p className="mt-6 text-blue-100/80 text-lg lg:text-xl font-light max-w-md leading-relaxed">
                A week full of technology, innovation, and workshops waiting for you.
            </p>
        </div>
    </div>

    {/* RIGHT SIDE: The Form */}
    <div className="lg:w-1/2 w-full flex flex-col justify-center items-center px-4 lg:px-10 relative z-10 py-10 lg:py-0">
        
        {/* Glass Card Container */}
        
        <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/40 relative   shadow-[5px_5px_15px_rgba(103,99,255,0.45)] rounded-3xl p-8 lg:p-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            
            <h2 className="font-['Instrument_Serif'] text-white text-5xl text-center mb-2">Login</h2>
            <p className="text-blue-200/60 text-center mb-8 text-sm">Enter your credentials to access your account</p>

            <form onSubmit={handleSubmit} className="w-full">
                
                {/* Email Input */}
                <div className="mb-6 group">
                    <p className="text-blue-100 text-sm font-medium mb-2 ml-1">Email Address</p>
                    <input 
                        onChange={checkEmail} 
                        className="w-full p-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder-white/30 outline-none focus:border-blue-500/50 focus:bg-black/40 focus:ring-1 focus:ring-blue-500/50 transition-all duration-300" 
                        type="text" 
                        placeholder="example@abcd.com" 
                    />
                    {validity.email === INVALID && (
                        <div className="animate-in slide-in-from-left-2 duration-300">
                            <p className="text-red-400 text-xs mt-2 flex items-center gap-1.5 font-medium bg-red-400/10 p-2 rounded-lg border border-red-400/20">
                                <Info size={14}/> Invalid email format.
                            </p>
                        </div>
                    )}
                </div>

                {/* Password Input */}
                <div className="mb-8">
                    <p className="text-blue-100 text-sm font-medium mb-2 ml-1">Password</p>
                    <div className="relative group">
                        <input 
                            onChange={checkP} 
                            className="w-full p-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder-white/30 outline-none focus:border-blue-500/50 focus:bg-black/40 focus:ring-1 focus:ring-blue-500/50 transition-all duration-300" 
                            type={showPassIcon ? "text" : "password"} 
                            placeholder="••••••••" 
                        />
                        <button 
                            type="button" 
                            onClick={() => setShowPassIcon(!showPassIcon)} 
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors cursor-pointer"
                        >
                            {showPassIcon ? <Eye size={20} /> : <EyeClosed size={20} />}
                        </button>
                    </div>
                    
                    <div className="flex justify-end mt-3">
                        <Link 
                            to="/forgotpassword" 
                            className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors hover:underline underline-offset-4"
                        >
                            Forgot Password?
                        </Link>
                    </div>
                </div>

                {/* Submit Button */}
                <button 
                    type="submit" 
                    disabled={validity.password !== VALID || validity.email !== VALID || isLoading} 
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-4 rounded-xl text-lg font-bold transition-all duration-300 shadow-lg hover:shadow-blue-600/25 active:scale-[0.98] flex justify-center items-center gap-2 border border-white/10"
                >
                    {isLoading && <Loader2 className="animate-spin" />}
                    {isLoading ? "Logging in..." : "Sign In"}
                </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-8">
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent grow"></div>
                <p className="mx-4 text-white/40 text-sm font-medium">OR</p>
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent grow"></div>
            </div>

            {/* Register Link */}
            <p className="text-center text-white/80 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-blue-400 hover:text-blue-300 font-bold hover:underline transition-all">
                    Register Now
                </Link>
            </p>
        </div>
        
    </div>
</div>
<Footer />
</>
    );
}

export default Login;