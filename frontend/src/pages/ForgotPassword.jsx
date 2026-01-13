import { Info, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../api/auth"; // Import API function

const EMPTY = 0, VALID = 1, INVALID = 2;

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [validity, setValidity] = useState(EMPTY);
    const [isSent, setIsSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    function checkEmail(e) {
        const val = e.target.value;
        setEmail(val);
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const validEmail = emailRegex.test(e.target.value);
        setValidity(val.length === 0 ? EMPTY : validEmail ? VALID : INVALID);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (validity !== VALID) return;

        setIsLoading(true);
        try {
            // Call the backend
            await forgotPassword(email);
            setIsSent(true); // Switch to success view
        } catch (error) {
            alert(error.message || "Failed to send reset email.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="flex flex-col items-center min-h-screen  bg-[url('starsbg.jpg')]  h-screen w-full bg-cover bg-center p-4">
                <h1 className="pt-20 pb-10 text-white text-4xl z-20 font-['Instrument'] font-bold">Aurora-26</h1>
              <div className="absolute inset-0 bg-black/50" />
            
            <div className="w-full shadow-[10px_10px_15px_rgba(103,99,255,0.45)] max-w-lg bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-8 relative ">
            
                {/* Back Button */}
                <Link to="/login" className="absolute top-4 left-4 text-white hover:text-blue-200">
                    <ArrowLeft size={24} />
                </Link>

                <h2 className="text-white text-3xl font-['Instrument-serif'] font-bold mt-4 mb-2">Forgot Password</h2>

                {!isSent ? (
                    /* STATE 1: Request Form */
                    <form onSubmit={handleSubmit} className="mt-6">
                        <p className="text-blue-100 mb-6">Enter your email address and we'll send you a link to reset your password.</p>
                        
                        <div className="mb-6">
                            <p className="text-white text-lg mb-2">Email Address</p>
                            <input 
                                onChange={checkEmail} 
                                value={email}
                                className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-blue-200 outline-none border border-transparent focus:border-white transition" 
                                type="email" 
                                placeholder="example@gmail.com" 
                            />
                            {validity === INVALID && (
                                <p className="text-yellow-300 text-sm flex items-center gap-1 mt-2">
                                    <Info size={16}/> Invalid email address.
                                </p>
                            )}
                        </div>

                        <button 
                            type="submit" 
                            disabled={validity !== VALID || isLoading} 
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl text-lg font-bold transition"
                        >
                            {isLoading ? "Sending..." : "Send Reset Link"}
                        </button>
                    </form>
                ) : (
                    /* STATE 2: Success Message */
                    <div className="mt-8 text-center">
                        <div className="bg-green-500/20 text-green-200 p-4 rounded-xl border border-green-500/50 mb-6">
                            <Info className="inline-block mb-2" size={32}/>
                            <p className="text-lg font-semibold">Email Sent!</p>
                            <p className="text-sm mt-1">Check your inbox for the reset link.</p>
                        </div>
                        <p className="text-blue-100 text-sm">
                            Didn't receive it? <button onClick={handleSubmit} className="text-white underline hover:text-blue-200 font-bold cursor-pointer">Resend</button>
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ForgotPassword;