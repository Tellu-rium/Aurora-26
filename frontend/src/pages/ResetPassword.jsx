import { Eye, EyeClosed, Info } from "lucide-react";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Hooks for URL params and navigation
import { resetPassword } from "../api/auth";

const EMPTY = 0, VALID = 1, INVALID = 2;

function ResetPassword() {
    const { token } = useParams(); // Get the token from the URL
    const navigate = useNavigate();

    const [form, setForm] = useState({ password: "", confirm: "" });
    const [validity, setValidity] = useState({ password: EMPTY, confirm: EMPTY });
    const [showPass, setShowPass] = useState(false); 
    const [showCP, setShowCP] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    function checkPass(e) {
        const val = e.target.value;
        setForm({ ...form, password: val });
        // Regex: 8 chars, 1 letter, 1 number, 1 special char
        const isValid = /[a-zA-Z]/.test(val) && /[0-9]/.test(val) && /[^a-zA-Z0-9]/.test(val) && val.length >= 8;
        setValidity(prev => ({ ...prev, password: val.length === 0 ? EMPTY : isValid ? VALID : INVALID }));
    }

    function checkConfirm(e) {
        const val = e.target.value;
        setForm({ ...form, confirm: val });
        const isValid = form.password === val;
        setValidity(prev => ({ ...prev, confirm: val.length === 0 ? EMPTY : isValid ? VALID : INVALID }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (validity.password !== VALID || validity.confirm !== VALID) return;

        setIsLoading(true);
        try {
            // Call API with the token from URL and new password
            await resetPassword(token, form.password);
            
            alert("Password Reset Successful! You can now login.");
            navigate("/login");
        } catch (error) {
            console.error(error);
            alert(error.message || "Reset failed. Link may be expired.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="flex flex-col items-center min-h-screen w-full bg-gradient-to-br from-blue-700 to-blue-400 p-4">
            <h1 className="pt-20 pb-10 text-white text-4xl font-bold-instrumental-serif">Aurora-26</h1>
            
            <div className="w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-8 shadow-xl">
                <h2 className="text-white text-3xl font-bold mb-6">Set New Password</h2>

                <form onSubmit={handleSubmit}>
                    {/* New Password */}
                    <div className="mb-6 relative">
                        <p className="text-white text-lg mb-2">New Password</p>
                        <input 
                            name="password" 
                            onChange={checkPass} 
                            className="w-full p-3 rounded-lg bg-white/20 text-white outline-none border border-transparent focus:border-white transition" 
                            type={showPass ? "text" : "password"} 
                            placeholder="Min 8 chars, alphanumeric + special" 
                        />
                        <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-12 text-white/80 hover:text-white">
                            {showPass ? <Eye size={20}/> : <EyeClosed size={20}/>}
                        </button>
                        {validity.password === INVALID && (
                            <p className="text-yellow-300 text-xs mt-2 flex items-center gap-1"><Info size={14}/> Weak password.</p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="mb-8 relative">
                        <p className="text-white text-lg mb-2">Confirm Password</p>
                        <input 
                            name="confirm" 
                            onChange={checkConfirm} 
                            className="w-full p-3 rounded-lg bg-white/20 text-white outline-none border border-transparent focus:border-white transition" 
                            type={showCP ? "text" : "password"} 
                            placeholder="Re-enter new password" 
                        />
                        <button type="button" onClick={() => setShowCP(!showCP)} className="absolute right-3 top-12 text-white/80 hover:text-white">
                            {showCP ? <Eye size={20}/> : <EyeClosed size={20}/>}
                        </button>
                        {validity.confirm === INVALID && (
                            <p className="text-yellow-300 text-xs mt-2 flex items-center gap-1"><Info size={14}/> Passwords do not match.</p>
                        )}
                    </div>

                    <button 
                        type="submit" 
                        disabled={validity.password !== VALID || validity.confirm !== VALID || isLoading} 
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 rounded-xl text-lg font-bold transition"
                    >
                        {isLoading ? "Resetting..." : "Reset Password"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ResetPassword;