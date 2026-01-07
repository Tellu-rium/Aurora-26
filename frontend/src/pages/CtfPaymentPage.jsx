import React, { useEffect } from 'react';
import { useCtfNavigation } from '../utils/useCtfNavigation';
import { useAuth } from '../utils/AuthContext';
import { useCtf } from '../utils/CtfContext';

const CtfPaymentPage = () => {
    const { decideCtfNavigation } = useCtfNavigation();
    const { isAuthenticated } = useAuth();
    const { isRegistered, isPaid, payUser } = useCtf();

    // Redundant guard
    useEffect(() => {
        if (isAuthenticated && isRegistered && isPaid) {
            decideCtfNavigation();
        }
    }, [isAuthenticated, isRegistered, isPaid, decideCtfNavigation]);

    const handlePayment = () => {
        console.log("Simulating Payment...");
        payUser();
        // Logic in useEffect will auto-redirect when isPaid becomes true
    };

    return (
        <div className="min-h-screen text-slate-200 flex flex-col items-center justify-center font-sans">
            <div className="max-w-md w-full bg-slate-900/50 backdrop-blur-xl border border-purple-500/30 p-8 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.2)] text-center">
                <h1 className="text-3xl font-bold text-purple-400 mb-4">Access Fee Required</h1>
                <p className="text-slate-400 mb-8">
                    Entry to the Aurora CTF requires a one-time access fee.
                </p>

                <div className="bg-purple-900/20 p-4 rounded-lg mb-8 border border-purple-500/20">
                    <span className="text-2xl font-mono text-white">$10.00</span>
                </div>

                <button
                    onClick={handlePayment}
                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg shadow-lg transition-all"
                >
                    Proceed to Payment
                </button>
            </div>
        </div>
    );
};

export default CtfPaymentPage;
