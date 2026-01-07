import React from 'react'
import CtfCard from './CtfCard'
import { useNavigate } from 'react-router-dom'

const CtfChallenges = () => {
    const navigate = useNavigate()
    const handleBack = () => {
        navigate('/ctf')
    }
    return (
        <>
            <div className="min-h-screen text-slate-200 font-sans selection:bg-cyan-500/30">
                <div className="relative z-10 w-full px-4 py-12 flex flex-col min-h-screen">

                    {/* Back Button */}
                    <div className="absolute top-4 left-4 md:top-8 md:left-8 z-20">
                        <button onClick={handleBack} className="group px-5 py-2 rounded-full border border-gray-600/50 bg-gray-900/60 text-gray-400 hover:text-white hover:bg-gray-800 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-md flex items-center gap-2 shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 group-hover:-translate-x-1 transition-transform">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                            </svg>
                            <span className="font-medium tracking-wide">Back</span>
                        </button>
                    </div>

                    {/* Header */}
                    <header className="mb-16 text-center pt-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-blue-500 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] tracking-tight">
                            Aurora CTF Challenges
                        </h1>
                    </header>

                    {/* Challenge Grid */}
                    <div className="flex flex-wrap -mx-4 mb-20">
                        <CtfCard
                            topic="Web"
                            difficulty="Easy"
                            title="Aurora Login Bypass"
                            solves={342}
                            success={92}
                        />
                        <CtfCard
                            topic="Crypto"
                            difficulty="Medium"
                            title="Aurora Cipher"
                            solves={210}
                            success={75}
                        />
                        <CtfCard
                            topic="Forensics"
                            difficulty="Hard"
                            title="Aurora Memory Analysis"
                            solves={348}
                            success={60}
                        />
                        <CtfCard
                            topic="Crypto"
                            difficulty="Medium"
                            title="Aurora Hash Breaker"
                            solves={125}
                            success={45}
                        />
                    </div>

                    {/* Footer / Prize Pool */}
                    <div className="mt-auto">
                        <div className="relative rounded-2xl overflow-hidden bg-slate-900/40 border border-slate-700/50 backdrop-blur-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_40px_rgba(0,0,0,0.5)]">

                            {/* Glow effect behind footer */}
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 pointer-events-none"></div>

                            <div className="relative z-10 flex items-center gap-3">
                                <h2 className="text-xl md:text-2xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                                    Prize Pool: <span className="text-cyan-200">Rs.10,000</span>
                                </h2>
                            </div>

                            <button
                                className="relative z-10 px-8 py-3 rounded-xl bg-transparent border-2 border-purple-500/50 text-white font-bold text-lg tracking-wide shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:bg-purple-500/20 hover:border-purple-400 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all duration-300 cursor-default"
                            >
                                Active
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default CtfChallenges;