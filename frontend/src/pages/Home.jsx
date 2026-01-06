import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    // Countdown Timer State
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const eventDate = new Date('2026-01-19T00:00:00').getTime();
            const now = new Date().getTime();
            const difference = eventDate - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000)
                });
            }
        };

        // Calculate immediately
        calculateTimeLeft();

        // Update every second
        const timer = setInterval(calculateTimeLeft, 1000);

        // Cleanup
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
            {/* Hero Section */}
            <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    {/* Main Title with Glow Effect */}
                    <h1 className="text-7xl md:text-9xl font-bold text-yellow-500 mb-6 animate-pulse drop-shadow-[0_0_30px_rgba(234,179,8,0.5)]">
                        Aurora
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl md:text-2xl text-gray-300 mb-4 font-medium">
                        ISTE Manipal's Flagship Technical Fest
                    </p>

                    {/* Countdown Timer */}
                    <div className="mb-12">
                        <p className="text-gray-400 text-sm mb-4 uppercase tracking-wider">Event Starts In</p>
                        <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
                            <div className="bg-gray-800/50 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-4">
                                <div className="text-4xl font-bold text-yellow-500">{timeLeft.days}</div>
                                <div className="text-gray-400 text-sm mt-1">Days</div>
                            </div>
                            <div className="bg-gray-800/50 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-4">
                                <div className="text-4xl font-bold text-yellow-500">{timeLeft.hours}</div>
                                <div className="text-gray-400 text-sm mt-1">Hours</div>
                            </div>
                            <div className="bg-gray-800/50 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-4">
                                <div className="text-4xl font-bold text-yellow-500">{timeLeft.minutes}</div>
                                <div className="text-gray-400 text-sm mt-1">Minutes</div>
                            </div>
                            <div className="bg-gray-800/50 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-4">
                                <div className="text-4xl font-bold text-yellow-500">{timeLeft.seconds}</div>
                                <div className="text-gray-400 text-sm mt-1">Seconds</div>
                            </div>
                        </div>
                    </div>

                    {/* Event Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
                        {/* Hackathon Card */}
                        <div className="bg-gray-800/50 backdrop-blur-sm border border-yellow-500/20 rounded-lg p-6 hover:border-yellow-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] group">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">💻</div>
                            <h3 className="text-2xl font-bold text-yellow-500 mb-2">Hackathon</h3>
                            <p className="text-gray-400 text-sm">
                                Intensive coding marathons to solve real-world problems
                            </p>
                        </div>

                        {/* CTF Card */}
                        <div className="bg-gray-800/50 backdrop-blur-sm border border-yellow-500/20 rounded-lg p-6 hover:border-yellow-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] group">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🚩</div>
                            <h3 className="text-2xl font-bold text-yellow-500 mb-2">CTF</h3>
                            <p className="text-gray-400 text-sm">
                                Cybersecurity challenges for aspiring ethical hackers
                            </p>
                        </div>

                        {/* Workshops Card */}
                        <div className="bg-gray-800/50 backdrop-blur-sm border border-yellow-500/20 rounded-lg p-6 hover:border-yellow-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] group">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🎯</div>
                            <h3 className="text-2xl font-bold text-yellow-500 mb-2">Workshops</h3>
                            <p className="text-gray-400 text-sm">
                                Hands-on learning sessions on cutting-edge technologies
                            </p>
                        </div>
                    </div>

                    {/* Call to Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/about"
                            className="px-6 py-2 border-2 border-yellow-500 text-yellow-500 font-bold rounded-lg hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 text-lg"
                        >
                            Learn More
                        </Link>
                    </div>

                    {/* Stats Section */}
                    <div className="text-4xl font-bold text-yellow-500 mb-1px mt-12">Last Year Stats</div>
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-12">

                        <div className="text-center">
                            <div className="text-4xl font-bold text-yellow-500">500+</div>
                            <div className="text-gray-400 text-sm mt-1">Participants</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-yellow-500">24hrs</div>
                            <div className="text-gray-400 text-sm mt-1">Hackathon</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-yellow-500">10+</div>
                            <div className="text-gray-400 text-sm mt-1">Workshops</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-yellow-500">₹16000+</div>
                            <div className="text-gray-400 text-sm mt-1">Prizes</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Animated Background Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
        </div>
    );
};

export default Home;
