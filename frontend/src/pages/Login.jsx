import { Eye, EyeClosed, Info } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import { login } from "..frontend/src/api/auth.js";

const EMPTY = 0, VALID = 1, INVALID = 2;

function Login() {
    const navigate = useNavigate();
    const [showPassIcon, setShowPassIcon] = useState(false);
    
    const [validity, setValidity] = useState({ email: EMPTY, password: EMPTY });
    const [form, setForm] = useState({ email: "", password: "" });

    function checkEmail(e) {
        setForm({ ...form, email: e.target.value });
        const validEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(e.target.value);
        setValidity(v => ({ ...v, email: e.target.value.length === 0 ? EMPTY : validEmail ? VALID : INVALID }));
    }

    function checkP(e) {
        setForm({ ...form, password: e.target.value });
        const validP = e.target.value.length >= 8; 
        setValidity(v => ({ ...v, password: e.target.value.length === 0 ? EMPTY : validP ? VALID : INVALID }));
    }

    async function handleSubmit(e) {
        e.preventDefault(); 
        
        if (validity.email === VALID && validity.password === VALID) {
            try {
                await login(form.email, form.password);

                alert("Login Successful");
                navigate("/dashboard"); 

            } catch (error) {
                console.error(error);
                alert(error.message || "Invalid Credentials");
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

            <div className="flex flex-col lg:h-screen lg:px-10 px-4 lg:w-1/2 w-full bg-black/80 grow justify-center">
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
                    </div>

                    <button type="submit" disabled={validity.password !== VALID || validity.email !== VALID} className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 rounded-xl text-lg font-bold transition">
                        Submit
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