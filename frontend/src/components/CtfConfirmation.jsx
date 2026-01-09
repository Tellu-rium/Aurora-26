import React from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../utils/AuthContext';
import { useCtf } from '../utils/CtfContext';

const CtfConfirmation = () => {
    const navigate = useNavigate()
    const { isPaid } = useCtf();
    const { isAuthenticated, loading } = useAuth();

    // Inline verification
    if (!isAuthenticated && !loading) {
        return <Navigate to="/login" replace />;
    }

    if (!isPaid) {
        // Not paid yet, go back
        return <Navigate to="/ctf/payment" replace />;
    }

    const handleBack = () => {
        navigate('/ctf')
    }

    return (
        <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-cyan-500/30 overflow-hidden relative">

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none"></div>
            <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>

            <div className="relative z-10 w-full px-4 flex flex-col items-center justify-center min-h-screen">

                {/* Main Card */}
                <div className="relative bg-[#050A18]/80 border border-cyan-500/30 rounded-3xl p-8 md:p-16 max-w-3xl w-full text-center backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col items-center gap-8 animate-slide-up">

                    {/* Success Icon / Graphic */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full"></div>
                        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-cyan-400 flex items-center justify-center bg-black/50 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12 md:w-16 md:h-16 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-200 tracking-tight drop-shadow-sm">
                            Access Granted
                        </h1>
                        <p className="text-lg md:text-xl text-gray-400 max-w-lg mx-auto leading-relaxed">
                            Mission status: <span className="text-green-400 font-semibold tracking-wider">CONFIRMED</span>
                        </p>
                        <p className="text-gray-500">
                            You have successfully registered for the Aurora CTF. The platform is now accessible to you.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto mt-4">
                        <a
                            href="#" // Placeholder for external CTF link
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative px-8 py-3 rounded-full bg-cyan-600/20 border border-cyan-500 text-cyan-100 font-bold tracking-wide hover:bg-cyan-500/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            <span>Launch CTF Platform</span>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                        </a>

                        <button
                            onClick={handleBack}
                            className="px-8 py-3 rounded-full border border-gray-700 bg-transparent text-gray-400 hover:text-white hover:border-gray-500 transition-all"
                        >
                            Return to Base
                        </button>
                    </div>

                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-cyan-900/10 to-transparent pointer-events-none"></div>

            </div>
        </div>
    )
}

export default CtfConfirmation