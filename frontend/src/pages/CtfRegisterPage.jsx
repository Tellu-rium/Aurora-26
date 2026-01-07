import React, { useEffect } from 'react';
import { useCtfNavigation } from '../utils/useCtfNavigation';
import { useAuth } from '../utils/AuthContext';
import { useCtf } from '../utils/CtfContext';

const CtfRegisterPage = () => {
    const { decideCtfNavigation } = useCtfNavigation();
    const { isAuthenticated } = useAuth();
    const { isRegistered, registerUser } = useCtf();

    // Redundant guard (in case direct access bypasses layout guard visually)
    useEffect(() => {
        if (isAuthenticated && isRegistered) {
            decideCtfNavigation();
        }
    }, [isAuthenticated, isRegistered, decideCtfNavigation]);

    // Mock Registration Action
    const handleRegister = async () => {
        console.log("Simulating Registration...");
        registerUser();
        // Logic in useEffect will auto-redirect when isRegistered becomes true
    };

    return (
        <div className="min-h-screen text-slate-200 flex flex-col items-center justify-center font-sans">
            <div className="max-w-md w-full bg-slate-900/50 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.2)] text-center">
                <h1 className="text-3xl font-bold text-cyan-400 mb-4"> Registration</h1>
                <p className="text-slate-400 mb-8">
                    To access the Classified Aurora Systems, you must register a unique operative handle.
                </p>

                <button
                    onClick={handleRegister}
                    className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-lg transition-all"
                >
                    Create Profile
                </button>
            </div>
        </div>
    );
};

export default CtfRegisterPage;
