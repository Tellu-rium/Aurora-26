import React, { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SPACE_BG = 'starsbg.jpg';

const TermsAndConditions = () => {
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
                        <h1 className="text-4xl md:text-5xl font-['Instrument_Serif'] text-white mb-4">Terms & Conditions</h1>
                        <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full" />
                        <p className="text-gray-400 mt-6">Last updated: {new Date().toLocaleDateString()}</p>
                    </div>

                    <div className="bg-[#07112B]/90 rounded-lg border border-[#2c374f] p-8 md:p-12 space-y-8 text-gray-300">
                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                                Acceptance of Terms
                            </h2>
                            <p className="leading-relaxed ml-11">
                                By registering for the <strong className="text-yellow-500">Aurora</strong> event (including workshops, hackathon, and CTF) hosted by
                                <strong className="text-yellow-500"> ISTE Manipal</strong>, you agree to comply with and be bound by these terms and conditions.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">2</span>
                                Eligibility & Registration
                            </h2>
                            <p className="leading-relaxed ml-11">
                                Registration is open to students with valid university ID cards. You must provide accurate information
                                (Name, Registration Number, Branch) during the signup process. False information may lead to disqualification.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">3</span>
                                Event Conduct
                            </h2>
                            <p className="leading-relaxed ml-11">
                                Participants are expected to behave professionally. Any form of harassment, plagiarism in hackathons,
                                or unethical behavior during CTFs will result in immediate disqualification without refund.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">4</span>
                                Intellectual Property
                            </h2>
                            <p className="leading-relaxed ml-11">
                                While participants retain ownership of the code/projects created during the hackathon,
                                <strong className="text-yellow-500"> ISTE Manipal</strong> reserves the right to showcase the projects on social media
                                and official channels for promotional purposes.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">5</span>
                                Limitation of Liability
                            </h2>
                            <p className="leading-relaxed ml-11">
                                ISTE Manipal is not responsible for any personal belongings lost during the offline events or
                                technical issues faced during online participation, though we will strive to provide the best infrastructure.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">6</span>
                                Governing Law
                            </h2>
                            <p className="leading-relaxed ml-11">
                                These terms are governed by the regulations of Manipal Academy of Higher Education (MAHE).
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TermsAndConditions;