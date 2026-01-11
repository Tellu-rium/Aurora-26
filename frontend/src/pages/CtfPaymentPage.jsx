import React from 'react';
import { Navigate } from 'react-router-dom'; // Added Navigate
// import { useCtfNavigation } from '../utils/useCtfNavigation'; // Removed
import { useAuth } from '../utils/AuthContext';
import { useCtf } from '../utils/CtfContext';

const CtfPaymentPage = () => {
    // const { decideCtfNavigation } = useCtfNavigation(); // Removed
    const { isAuthenticated, loading } = useAuth(); // Added loading
    const { isRegistered, isPaid, payUser } = useCtf();

    // Inline verification
    if (!isRegistered) {
        // Must register first
        return <Navigate to="/ctf/register" replace />;
    }

    if (isPaid) {
        // Already paid, go to confirmation
        return <Navigate to="/ctf/confirmation" replace />;
    }

    if (!isAuthenticated && !loading) {
        return <Navigate to="/login" replace />;
    }

    const handlePayment = () => {
        console.log("Simulating Payment...");
        payUser();
        // Logic in useEffect will auto-redirect when isPaid becomes true
    };

    return (
        <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-purple-500/30 overflow-hidden relative flex flex-col items-center justify-center">

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15)_0%,transparent_70%)] pointer-events-none"></div>
            <div className="stars-bg absolute inset-0 opacity-50"></div>

            <div className="relative z-10 w-full max-w-md px-4">

                {/* Card Container */}
                <div className="bg-[#050A18]/80 backdrop-blur-xl border border-purple-500/30 p-8 md:p-10 rounded-3xl shadow-[0_0_60px_rgba(168,85,247,0.2)] flex flex-col items-center text-center animate-slide-up">

                    {/* Header Icon */}
                    <div className="w-16 h-16 rounded-full bg-purple-900/30 border border-purple-500/50 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-purple-400">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                        </svg>
                    </div>

                    <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-purple-200 mb-3 tracking-tight">
                        Access Fee Required
                    </h1>

                    <p className="text-slate-400 mb-8 leading-relaxed text-sm">
                        Secure your entry into the Aurora CTF protocol. One-time transaction.
                    </p>

                    {/* Price Tag */}
                    <div className="relative mb-8 group">
                        <div className="absolute inset-0 bg-purple-600/20 blur-xl rounded-full group-hover:bg-purple-600/30 transition-all duration-500"></div>
                        <div className="relative border border-purple-500/50 bg-purple-900/10 px-8 py-4 rounded-2xl flex flex-col items-center">
                            <span className="text-xs text-purple-300 uppercase tracking-widest mb-1">Total Amount</span>
                            <span className="text-4xl font-mono font-bold text-white drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">₹ 399</span>
                        </div>
                    </div>

                    {/* Payment Button */}
                    <button
                        onClick={handlePayment}
                        className="group relative w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold tracking-wide shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] hover:scale-[1.02] transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Process Transaction
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                            </svg>
                        </span>
                    </button>

                    {/* Security Badge */}
                    <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                        <span>256-bit Secure Encryption</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CtfPaymentPage;
