import React, { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';

const SPACE_BG = 'starsbg.jpg';

const ContactUs = () => {
    const bgRef = useRef(null);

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
        <div className="overflow-x-hidden relative font-['Inter']">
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

            <div className="fixed inset-0 bg-black/40 pointer-events-none z-0" />

            <Navbar />

            <main className="relative z-10 w-full min-h-screen flex flex-col items-center pt-32 px-4 md:px-12 pb-16">
                <div className="max-w-4xl w-full">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl md:text-5xl font-['Instrument_Serif'] text-white mb-4">Contact Us</h1>
                        <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full" />
                        <p className="text-gray-300 mt-6 text-lg">Have questions about Aurora or ISTE Manipal? Reach out to us!</p>
                    </div>

                    <div className="bg-[#07112B]/90 rounded-lg border border-[#2c374f] p-8 md:p-12 text-gray-300">
                        <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
                            <span className="w-2 h-8 bg-yellow-500 mr-3 rounded" />
                            Get in Touch
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-32">
                                    <p className="font-semibold text-gray-200">Organization:</p>
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-300">ISTE Manipal</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-32">
                                    <p className="font-semibold text-gray-200">Address:</p>
                                </div>
                                <div className="flex-1">
                                    <p className="text-gray-300">
                                        Manipal Institute of Technology (MIT)<br />
                                        Eshwar Nagar, Manipal<br />
                                        Udupi, Karnataka, 576104<br />
                                        India
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-32">
                                    <p className="font-semibold text-gray-200">Email:</p>
                                </div>
                                <div className="flex-1">
                                    <a
                                        href="mailto:aurora.istemanipal@gmail.com"
                                        className="text-yellow-500 hover:text-yellow-400 hover:underline transition-colors"
                                    >
                                        aurora.istemanipal@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="flex-shrink-0 w-32">
                                    <p className="font-semibold text-gray-200">Phone:</p>
                                </div>
                                <div className="flex-1">
                                    <a
                                        href="tel:+918809795723"
                                        className="text-yellow-500 hover:text-yellow-400 hover:underline transition-colors"
                                    >
                                        +91-8809795723
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ContactUs;