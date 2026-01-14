import React, { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const SPACE_BG = 'starsbg.jpg';

const RefundPolicy = () => {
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
                        <h1 className="text-4xl md:text-5xl font-['Instrument_Serif'] text-white mb-4">Refund & Cancellation Policy</h1>
                        <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full" />
                    </div>

                    <div className="bg-[#07112B]/90 rounded-lg border border-[#2c374f] p-8 md:p-12 space-y-8 text-gray-300">
                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                                General Policy
                            </h2>
                            <p className="leading-relaxed ml-11">
                                All registrations for <strong className="text-yellow-500">Aurora</strong> events (Workshops, Hackathon, CTFs) are generally
                                <strong> non-refundable</strong> and <strong>non-transferable</strong> once purchased.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">2</span>
                                Event Cancellation by Organizer
                            </h2>
                            <p className="leading-relaxed ml-11">
                                In the unlikely event that ISTE Manipal cancels Hackathon due to unforeseen circumstances,
                                a full refund will be initiated to the original payment method.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">3</span>
                                Duplicate Payments
                            </h2>
                            <p className="leading-relaxed ml-11">
                                If you have accidentally made a duplicate payment for the same event, please email us with payment screenshots.
                                After verification, the duplicate amount will be refunded.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                                <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">4</span>
                                Refund Timeline
                            </h2>
                            <p className="leading-relaxed ml-11">
                                For approved refunds (cancellations or duplicate payments), the amount will be processed within
                                <strong> 5-7 business days</strong> and credited back to the original source of payment.
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default RefundPolicy;