import { Eye, EyeClosed, Info } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth.js";

const EMPTY = 0, VALID = 1, INVALID = 2;

function Register() {
    const navigate = useNavigate();
    const [showPassIcon, setShowPassIcon] = useState(false);
    const [showCPIcon, setShowCPIcon] = useState(false);
    
    const [validity, setValidity] = useState({
        fullname: EMPTY, email: EMPTY, password: EMPTY, confirm: EMPTY,
        regNo: EMPTY, phone: EMPTY, year: EMPTY, branch: EMPTY
    });

    const [form, setForm] = useState({
        fullname: "", email: "", password: "", confirm: "",
        regNo: "", phone: "", year: "", branch: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if(["fullname", "year", "branch"].includes(e.target.name)){
            setValidity(prev => ({...prev, [e.target.name]: e.target.value.length > 0 ? VALID : EMPTY}));
        }
    };

    const checkRegNo = (e) => {
        const val = e.target.value;
        setForm({ ...form, regNo: val });
    
        const isValid = /^\d+$/.test(val); 
        
        setValidity(prev => ({
            ...prev, 
            regNo: val.length === 0 ? EMPTY : isValid ? VALID : INVALID
        }));
    };

    const checkPhone = (e) => {
        const val = e.target.value;
        setForm({ ...form, phone: val });

        const isValid = /^\d{10}$/.test(val); 
        
        setValidity(prev => ({
            ...prev, 
            phone: val.length === 0 ? EMPTY : isValid ? VALID : INVALID
        }));
    };

    const checkEmail = (e) => {
        const val = e.target.value;
        setForm({...form, email: val});
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const validEmail = emailRegex.test(e.target.value);
        setValidity(prev => ({...prev, email: val.length === 0 ? EMPTY : validEmail ? VALID : INVALID}));
    };

    const checkPassword = (e) => {
        const val = e.target.value;
        setForm({...form, password: val});
        const isValid = /[a-zA-Z]/.test(val) && /[0-9]/.test(val) && /[^a-zA-Z0-9]/.test(val) && val.length >= 8;
        setValidity(prev => ({...prev, password: val.length === 0 ? EMPTY : isValid ? VALID : INVALID}));
    };

    const checkConfirm = (e) => {
        const val = e.target.value;
        setForm({...form, confirm: val});
        setValidity(prev => ({...prev, confirm: val === form.password ? VALID : INVALID}));
    };

    async function handleSubmit(e) {
        e.preventDefault();
        
        const allValid = Object.values(validity).every(v => v === VALID);
        if (!allValid) {
            alert("Please fill all fields correctly.");
            return;
        }

        try {
            await register({
                fullname: form.fullname,
                email: form.email,
                password: form.password,
                regNo: form.regNo,
                year: form.year,
                branch: form.branch,
                phone: form.phone
            });

            alert("Registration Successful!");
            navigate("/login"); 

        } catch (error) {
            console.error("Registration Error:", error);
            alert(error.message || "Registration Failed. Please try again.");
        }
    }

    return (
        <div className="flex items-center min-h-screen w-full bg-gray-900 lg:flex-row flex-col">
            <div className="lg:w-1/2 lg:h-screen w-full h-[25vh] relative bg-blue-900 text-white flex flex-col justify-center px-10">
                <h1 className="text-6xl font-bold">Welcome Back <br />to Aurora</h1>
                <p className="mt-4 text-blue-200">A week full of technology, innovation, and workshops.</p>
            </div>

            <div className="flex flex-col grow lg:h-screen lg:px-10 px-4 lg:w-1/2 w-full backdrop-blur-sm bg-black/40 justify-center">
                <h2 className="text-blue-500 text-5xl font-semibold text-center my-6">Register</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    <div className="col-span-2">
                        <input name="fullname" onChange={handleChange} className="w-full p-3 rounded bg-white/10 text-white outline-none" type="text" placeholder="Full Name" />
                    </div>
                    <div>
                        <input name="regNo" onChange={checkRegNo} className="w-full p-3 rounded bg-white/10 text-white outline-none" type="text" placeholder="Registration Number" />
                        {validity.regNo === INVALID && <p className="text-yellow-400 text-xs flex items-center gap-1 mt-1"><Info size={14}/> Digits only</p>}
                    </div>

                    <div>
                        <input name="phone" onChange={checkPhone} className="w-full p-3 rounded bg-white/10 text-white outline-none" type="text" placeholder="Phone Number" />
                        {validity.phone === INVALID && <p className="text-yellow-400 text-xs flex items-center gap-1 mt-1"><Info size={14}/> Must be 10 digits</p>}
                    </div>

                    <input name="year" onChange={handleChange} className="p-3 rounded bg-white/10 text-white outline-none" type="number" placeholder="Year (e.g. 2026)" />
                    <input name="branch" onChange={handleChange} className="p-3 rounded bg-white/10 text-white outline-none" type="text" placeholder="Branch (e.g. CSE)" />
                    
                    <div className="col-span-2">
                        <input name="email" onChange={checkEmail} className="w-full p-3 rounded bg-white/10 text-white outline-none" type="email" placeholder="Email" />
                        {validity.email === INVALID && <p className="text-yellow-400 text-xs flex items-center gap-1 mt-1"><Info size={14}/> Invalid email</p>}
                    </div>
                    
                    <div className="col-span-2 relative">
                        <input name="password" onChange={checkPassword} className="w-full p-3 rounded bg-white/10 text-white outline-none" type={showPassIcon ? "text" : "password"} placeholder="Password" />
                        <button type="button" onClick={() => setShowPassIcon(!showPassIcon)} className="absolute right-3 top-3 text-white">{showPassIcon ? <Eye size={20}/> : <EyeClosed size={20}/>}</button>
                        {validity.password === INVALID && <p className="text-yellow-400 text-xs flex items-center gap-1 mt-1"><Info size={14}/> 8+ chars, alphanumeric + special</p>}
                    </div>
                    
                    <div className="col-span-2 relative">
                        <input name="confirm" onChange={checkConfirm} className="w-full p-3 rounded bg-white/10 text-white outline-none" type={showCPIcon ? "text" : "password"} placeholder="Confirm Password" />
                        <button type="button" onClick={() => setShowCPIcon(!showCPIcon)} className="absolute right-3 top-3 text-white">{showCPIcon ? <Eye size={20}/> : <EyeClosed size={20}/>}</button>
                        {validity.confirm === INVALID && <p className="text-yellow-400 text-xs flex items-center gap-1 mt-1"><Info size={14}/> Passwords do not match</p>}
                    </div>
                    
                    <div className="col-span-2 mt-4">
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition font-bold">Register</button>
                    </div>
                </form>
                <p className="text-center text-white mt-6">
                    Already have an account? <Link to="/login" className="text-blue-400 hover:text-blue-300 font-bold">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;