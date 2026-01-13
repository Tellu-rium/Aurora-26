import { Eye, EyeClosed, Info, Loader2 } from "lucide-react"; 
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import { login } from "../api/auth.js";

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

                alert("Login Successful");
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
        <div className="flex min-h-screen w-full bg-gray-900 lg:flex-row flex-col">
             <div className="lg:w-1/2 lg:h-screen w-full h-[25vh] relative bg-blue-900 text-white flex flex-col justify-center px-10">
                <h1 className="text-6xl font-bold">Welcome Back <br />to Aurora</h1>
                <p className="mt-4 text-blue-200">A week full of technology, innovation, and workshops.</p>
            </div>

            <div className="flex flex-col lg:h-screen lg:px-10 px-4 lg:w-1/2 w-full backdrop-blur-sm bg-black/40 grow justify-center">
                <h2 className="text-blue-500 text-6xl font-semibold text-center mb-8">Login</h2>
                <form onSubmit={handleSubmit} className="w-full">
                    <div className="mb-6">
                        <p className="text-white text-xl mb-2">Email</p>
                        <input onChange={checkEmail} className="w-full p-4 rounded-xl bg-white/10 text-white outline-none" type="text" placeholder="example@abcd.com" />
                        {validity.email === INVALID && <p className="text-yellow-400 text-xs mt-1 flex gap-1"><Info size={16}/> Invalid email.</p>}
                    </div>

                    <div className="mb-8">
                        <p className="text-white text-xl mb-2">Password</p>
                        <div className="relative">
                            <input onChange={checkP} className="w-full p-4 rounded-xl bg-white/10 text-white outline-none" type={showPassIcon ? "text" : "password"} placeholder="Enter your password" />
                            <button type="button" onClick={() => setShowPassIcon(!showPassIcon)} className="absolute right-4 top-4 text-white cursor-pointer">
                                {showPassIcon ? <Eye /> : <EyeClosed />}
                            </button>
                        </div>
                        
                        <div className="flex justify-end mt-2">
                            <Link 
                                to="/forgotpassword" 
                                className="text-blue-400 hover:text-blue-300 text-sm font-semibold transition"
                            >
                                Forgot Password?
                            </Link>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={validity.password !== VALID || validity.email !== VALID || isLoading} 
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl text-lg font-bold transition flex justify-center items-center gap-2"
                    >
                        {isLoading && <Loader2 className="animate-spin" />}
                        {isLoading ? "Logging in..." : "Submit"}
                    </button>
                </form>

                <div className="flex items-center my-6">
                    <div className="border-white/50 border-t grow"></div>
                    <p className="mx-3 text-white">OR</p>
                    <div className="border-white/50 border-t grow"></div>
                </div>

                <p className="text-center text-white text-lg">
                    Don't have an account? <Link to="/register" className="text-blue-400 hover:text-blue-300 font-bold">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
