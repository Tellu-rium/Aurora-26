import React, { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldAlert, CalendarX, CreditCard, Clock, FileText } from 'lucide-react';

const SPACE_BG = 'starsbg.jpg';

const RefundPolicy = () => {
    const bgRef = useRef(null);

    // --- Parallax Background Logic ---
    useEffect(() => {
        const handleScroll = () => {
            if (bgRef.current) {
                const scrollY = window.scrollY;
                const scale = 1 + scrollY * 0.0002;
                bgRef.current.style.transform = `scale(${scale})`;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            
            {/* Main Wrapper */}
            <div className="relative w-full min-h-screen overflow-x-hidden text-white font-['Inter'] flex flex-col items-center">
                
                {/* --- BACKGROUND LAYERS --- */}
                <div
                    ref={bgRef}
                    className="fixed inset-0 z-0 pointer-events-none will-change-transform"
                    style={{
                        backgroundImage: `url(${SPACE_BG})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        transition: 'transform 0.1s linear',
                    }}
                />
                <div className="fixed inset-0 bg-black/40 pointer-events-none z-0"></div>

                {/* --- SPINNING BLOBS --- */}
                <div
                    className="absolute md:-top-[650px] sm:-top-[800px] -top-[850px]
                        w-[2000px] h-fit pointer-events-none z-0
                        animate-[slide-down_1.1s_ease-out_forwards]"
                >
                    <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-400 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 shadow-[inset_60px_0_80px_rgba(0,0,0,0.25),inset_-60px_0_80px_rgba(0,0,0,0.25)] animate-[spin-slow_40s_linear_infinite]" />
                    <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-600 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-30 shadow-[inset_50px_0_70px_rgba(0,0,0,0.22),inset_-50px_0_70px_rgba(0,0,0,0.22)] animate-[spin-mid_28s_linear_infinite]" />
                    <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-800 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-[-20deg] shadow-[inset_40px_0_60px_rgba(0,0,0,0.2),inset_-40px_0_60px_rgba(0,0,0,0.2)] animate-[spin-fast_18s_linear_infinite]" />
                </div>

                {/* --- MAIN CONTENT --- */}
                <div className="relative z-10 flex flex-col w-full items-center justify-center px-4 py-20 min-h-[85vh] pt-40">
                    
                    {/* Header */}
                    <div className="text-center mb-12 animate-fade-up">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight drop-shadow-lg leading-tight">
                            Refund & <br className="hidden md:block"/> Cancellation Policy
                        </h1>
                        <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                            Please read our terms regarding event registration cancellations and refunds.
                        </p>
                    </div>

                    {/* Glassmorphism Card */}
                    <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl animate-fade-up delay-100">
                        
                        <div className="grid gap-8 md:gap-10">
                            
                            {/* Section 1: General */}
                            <div className="flex gap-5 group">
                                <div className="flex-shrink-0 w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">General Policy</h2>
                                    <p className="text-gray-300 leading-relaxed">
                                        All registrations for <strong className="text-blue-400">Aurora</strong> events (Workshops, Hackathon, CTFs) are generally <strong>non-refundable</strong> and <strong>non-transferable</strong> once purchased. We commit resources based on registration numbers immediately.
                                    </p>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="h-px bg-white/10 w-full" />

                            {/* Section 2: Cancellation */}
                            <div className="flex gap-5 group">
                                <div className="flex-shrink-0 w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-400 border border-red-500/20 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                                    <CalendarX size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-2 group-hover:text-red-300 transition-colors">Event Cancellation by Organizer</h2>
                                    <p className="text-gray-300 leading-relaxed">
                                        In the unlikely event that ISTE Manipal cancels the Hackathon or any specific event due to unforeseen circumstances, a <strong>full refund</strong> will be initiated to the original payment method automatically.
                                    </p>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="h-px bg-white/10 w-full" />

                            {/* Section 3: Duplicate Payments */}
                            <div className="flex gap-5 group">
                                <div className="flex-shrink-0 w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/20 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                                    <CreditCard size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">Duplicate Payments</h2>
                                    <p className="text-gray-300 leading-relaxed">
                                        If you have accidentally made a duplicate payment for the same event, please email us at <a href="mailto:aurora.istemanipal@gmail.com" className="text-purple-400 hover:underline">aurora.istemanipal@gmail.com</a> with payment screenshots and transaction IDs. After verification, the duplicate amount will be refunded.
                                    </p>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="h-px bg-white/10 w-full" />

                            {/* Section 4: Timeline */}
                            <div className="flex gap-5 group">
                                <div className="flex-shrink-0 w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">Refund Timeline</h2>
                                    <p className="text-gray-300 leading-relaxed">
                                        For approved refunds (cancellations or duplicate payments), the amount will be processed within <strong>5-7 business days</strong> and credited back to the original source of payment.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RefundPolicy;