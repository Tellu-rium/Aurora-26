import React from 'react';
import { Navigate } from 'react-router-dom'; // Added Navigate
// import { useCtfNavigation } from '../utils/useCtfNavigation'; // Removed
import { useAuth } from '../utils/AuthContext';
import { useCtf } from '../utils/CtfContext';

const CtfRegisterPage = () => {
    // const { decideCtfNavigation } = useCtfNavigation(); // Removed
    const { isAuthenticated, loading } = useAuth(); // Added loading
    const { isRegistered, registerUser } = useCtf();

    // Inline verification
    if (isRegistered) {
        // If already registered, skip this page
        return <Navigate to="/ctf/payment" replace />;
    }

    // Auth check should really be a high-level guard, but good to have safeguard
    if (!isAuthenticated && !loading) {
        return <Navigate to="/login" replace />;
    }

    // Mock Registration Action
    const handleRegister = async () => {
        console.log("Simulating Registration...");
        registerUser();
        // Logic in useEffect will auto-redirect when isRegistered becomes true
    };

    return (
        <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-cyan-500/30 overflow-hidden relative flex flex-col items-center justify-center">

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none"></div>
            <div className="stars-bg absolute inset-0 opacity-50"></div>

            <div className="relative z-10 w-full max-w-md px-4">

                {/* Card Container */}
                <div className="bg-[#050A18]/80 backdrop-blur-xl border border-cyan-500/30 p-8 md:p-10 rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col items-center text-center animate-slide-up">

                    {/* Header Icon */}
                    <div className="w-16 h-16 rounded-full bg-cyan-900/30 border border-cyan-500/50 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-cyan-400">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                    </div>

                    <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-200 mb-3 tracking-tight">
                        Operative Registration
                    </h1>

                    <p className="text-slate-400 mb-8 leading-relaxed text-sm">
                        Initialize your unique operative handle to access the classified Aurora systems.
                    </p>

                    {/* Registration Button */}
                    <button
                        onClick={handleRegister}
                        className="group relative w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold tracking-wide shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:scale-[1.02] transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Create Profile
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                            </svg>
                        </span>
                    </button>

                    {/* Footer Text */}
                    <p className="mt-6 text-xs text-slate-500">
                        By registering, you agree to the <span className="text-cyan-400 hover:text-cyan-300 cursor-pointer transition-colors">Protocol Terms</span>.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default CtfRegisterPage;
