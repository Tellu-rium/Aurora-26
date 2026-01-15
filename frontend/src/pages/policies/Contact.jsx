import React, { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer'; // Import Footer
import { MapPin, Mail, Phone, Globe } from 'lucide-react'; // Import Icons

const SPACE_BG = 'starsbg.jpg';

const ContactUs = () => {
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
            
            {/* Main Wrapper matching other pages */}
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
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight drop-shadow-lg">
                            Contact Us
                        </h1>
                        <p className="text-blue-100 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
                            Have questions about Aurora or ISTE Manipal? We're here to help you blast off.
                        </p>
                    </div>

                    {/* Glassmorphism Contact Card */}
                    <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl animate-fade-up delay-100">
                        <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-6">
                            <div className="p-3 bg-blue-600/20 rounded-xl text-blue-400">
                                <Globe size={32} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">Get in Touch</h2>
                                <p className="text-gray-400 text-sm">We'd love to hear from you</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                            {/* Left Column: Organization & Address */}
                            <div className="space-y-8">
                                <div className="group">
                                    <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                                        <Globe size={16} /> Organization
                                    </h3>
                                    <p className="text-xl font-medium text-white group-hover:text-blue-200 transition-colors">
                                        ISTE Manipal
                                    </p>
                                </div>

                                <div className="group">
                                    <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                                        <MapPin size={16} /> Address
                                    </h3>
                                    <p className="text-gray-200 leading-relaxed group-hover:text-white transition-colors">
                                        Manipal Institute of Technology<br />
                                        Eshwar Nagar, Manipal<br />
                                        Udupi, Karnataka, 576104<br />
                                        India
                                    </p>
                                </div>
                            </div>

                            {/* Right Column: Contact Links */}
                            <div className="space-y-8">
                                <div className="group">
                                    <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                                        <Mail size={16} /> Email
                                    </h3>
                                    <a
                                        href="mailto:aurora.istemanipal@gmail.com"
                                        className="text-lg text-white hover:text-blue-400 transition-colors flex items-center gap-2 break-all"
                                    >
                                        aurora.istemanipal@gmail.com
                                    </a>
                                </div>

                                <div className="group">
                                    <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                                        <Phone size={16} /> Phone
                                    </h3>
                                    <a
                                        href="tel:+918809795723"
                                        className="text-lg text-white hover:text-blue-400 transition-colors flex items-center gap-2"
                                    >
                                        +91-8809795723
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default ContactUs;