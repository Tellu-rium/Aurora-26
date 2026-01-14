import React, { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SPACE_BG = 'starsbg.jpg';

const AboutUs = () => {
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
                        <h1 className="text-4xl md:text-5xl font-['Instrument_Serif'] text-white mb-4">About Us</h1>
                        <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full" />
                    </div>

                    <div className="bg-[#07112B]/90 rounded-lg border border-[#2c374f] p-8 md:p-12 space-y-10 text-gray-300">
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                                <span className="w-2 h-8 bg-yellow-500 mr-3 rounded" />
                                Who We Are
                            </h2>
                            <p className="leading-relaxed text-lg">
                                <strong className="text-yellow-500">ISTE Manipal</strong> (Indian Society for Technical Education)
                                is the official technical student chapter at the Manipal Institute of Technology.
                                We are a multi-domain technical club dedicated to fostering technical growth through
                                workshops, hackathons, and mentorship.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                                <span className="w-2 h-8 bg-yellow-500 mr-3 rounded" />
                                About Aurora
                            </h2>
                            <p className="leading-relaxed text-lg mb-6 text-gray-300">
                                <strong className="text-yellow-500">Aurora</strong> is our flagship technical fest designed to challenge students and spark innovation.
                                It features a series of events including:
                            </p>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-[#07112B]/80 p-6 rounded-lg border-l-4 border-yellow-500">
                                    <h3 className="font-bold text-xl text-white mb-2">Hackathon</h3>
                                    <p className="text-gray-400">Intensive coding marathons to solve real-world problems.</p>
                                </div>
                                <div className="bg-[#07112B]/80 p-6 rounded-lg border-l-4 border-yellow-500">
                                    <h3 className="font-bold text-xl text-white mb-2">CTF</h3>
                                    <p className="text-gray-400">Cybersecurity challenges for aspiring ethical hackers.</p>
                                </div>
                                <div className="bg-[#07112B]/80 p-6 rounded-lg border-l-4 border-yellow-500">
                                    <h3 className="font-bold text-xl text-white mb-2">Workshops</h3>
                                    <p className="text-gray-400">Hands-on learning sessions on the latest technologies.</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                                <span className="w-2 h-8 bg-yellow-500 mr-3 rounded" />
                                Our Mission
                            </h2>
                            <p className="leading-relaxed text-lg text-gray-300">
                                To bridge the gap between academic learning and industry standards by providing students with
                                opportunities to build, compete, and learn.
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AboutUs;