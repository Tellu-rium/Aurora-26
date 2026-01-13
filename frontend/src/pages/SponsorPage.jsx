import React, { useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Define the background image constant to match the effect style
const SPACE_BG = "starsbg.jpg";

const sponsors = [
    {
        id: 'burger',
        name: "Burger Shack",
        image: "/burger-shack.jpg",
        description: "Burger Shack serves the juiciest, most flavorful burgers in town. Made with fresh ingredients and a secret sauce, our burgers are a must-try for foodies.",
        highlights: ["Juicy Burgers", "Secret Sauce", "Fresh Ingredients"],
        location: "Manipal",
        contact: "Contact for details",
        delivery: "Dine-in and Takeaway available"
    },
    {
        id: 'cafe',
        name: "Cafe Story",
        image: "/cafe-story.jpeg",
        description: "Cafe Story offers a cozy ambiance perfect for conversations and coffee. Enjoy our wide range of brews and snacks in a relaxing environment.",
        highlights: ["Cozy Ambiance", "Premium Coffee", "Relaxing Vibe"],
        location: "Manipal",
        contact: "Contact for details",
        delivery: "Dine-in available"
    },
    {
        id: 'noch',
        name: "Noch",
        image: "/noch.jpeg",
        description: "Noch brings you the best in class experiences. As a key partner, Noch is dedicated to supporting student initiatives and adding value to the community through its premium offerings.",
        highlights: ["Premium Experience", "Student Support", "Community Value"],
        location: "Manipal",
        contact: "Contact for details",
        delivery: "Services available"
    },
    {
        id: 'sab',
        name: "SAB Consultancy Services",
        image: "/SAB_LOGO.png",
        description: "The Student Advisory Board (SAB) is the apex student body of Manipal Institute of Technology. We bridge the gap between the administration and the students, ensuring a vibrant and inclusive campus life.",
        highlights: ["Student Body", "Campus Life", "Leadership"],
        location: "MIT Manipal",
        contact: "Contact SAB",
        delivery: "Campus-wide"
    }
];

const titleSponsor = {
    name: "Global Degrees",
    image: "/global.avif",
    description: "Global is a premier partner committed to excellence and innovation. Supporting the next generation of tech leaders, Global stands at the forefront of educational and professional development.",
    link: "#"
};

const coPoweredSponsor = {
    name: "Aniche Studios",
    image: "/aniche.webp",
    description: "Aniche represents unique style and quality. As our co-powered sponsor, they bring a distinct flair to the event, celebrating creativity and individuality.",
    link: "#"
};

function SponsorPage() {
    const bgRef = useRef(null);

    // Parallax Space Background Effect
    useEffect(() => {
        const handleScroll = () => {
            if (bgRef.current) {
                const scrollY = window.scrollY;
                // The scale starts at 1 and increases very slowly (0.0002 per pixel)
                const scale = 1 + scrollY * 0.0002;
                bgRef.current.style.transform = `scale(${scale})`;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
        <Navbar />
        <div className="min-h-screen pt-20 text-white font-['Inter'] relative overflow-hidden selection:bg-blue-500/30">
            
            {/* --- SPACE BACKGROUND LAYER START --- */}
            <div
                ref={bgRef}
                className="fixed inset-0 z-0 pointer-events-none will-change-transform"
                style={{
                    backgroundImage: `url(${SPACE_BG})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transition: 'transform 0.1s linear'
                }}
            />

            {/* --- SPINNING BLOBS --- */}
            <div
                    className="absolute md:-top-[650px] sm:-top-[800px] -top-[850px]
                    w-[2000px] h-fit
                    pointer-events-none
                    z-0
                    animate-[slide-down_1.1s_ease-out_forwards]"
                >
                <div
                    className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                        bg-blue-400
                        rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                        opacity-80
                        shadow-[inset_60px_0_80px_rgba(0,0,0,0.25),inset_-60px_0_80px_rgba(0,0,0,0.25)]
                        animate-[spin-slow_40s_linear_infinite]"
                />
                <div
                    className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                        bg-blue-600
                        rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                        opacity-80 rotate-30
                        shadow-[inset_50px_0_70px_rgba(0,0,0,0.22),inset_-50px_0_70px_rgba(0,0,0,0.22)]
                        animate-[spin-mid_28s_linear_infinite]"
                />
                <div
                    className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                        bg-blue-800
                        rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                        opacity-80 rotate-[-20deg]
                        shadow-[inset_40px_0_60px_rgba(0,0,0,0.2),inset_-40px_0_60px_rgba(0,0,0,0.2)]
                        animate-[spin-fast_18s_linear_infinite]"
                />
                </div>
            <div className="fixed inset-0 bg-black/40 pointer-events-none z-0"></div>

            {/* Ambient Background Glows */}
            <div className="fixed top-0 left-1/4 w-full h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse z-0"></div>
            <div className="fixed bottom-0 right-1/4 w-full h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse z-0" style={{ animationDelay: '2s' }}></div>

            {/* Aurora Wave Animation matching Home.jsx */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-screen opacity-30 pointer-events-none z-0">
                <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-blue-600 via-blue-900 to-transparent rounded-[100%] animate-[wave_15s_linear_infinite_alternate] origin-bottom transform-gpu blur-3xl"></div>
            </div>

            <div className="relative z-10 pt-12 pb-20">
                {/* Hero Section */}
                <div className="container mx-auto px-6 mb-24 text-center animate-smooth-appear">
                    <h1 className="font-['Instrument_Serif'] text-7xl md:text-[8rem] font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-blue-200 mb-8 drop-shadow-[0_0_35px_rgba(59,130,246,0.4)] leading-none">
                        Our Sponsors
                    </h1>
                    <p className="font-medium text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto tracking-wide leading-relaxed relative z-20">
                        Powering the future of technology, together.
                    </p>
                </div>

                <div className="container mx-auto px-4 md:px-6 space-y-32">

                    {/* Title Sponsor Section */}
                    <div className="flex flex-col items-center text-center space-y-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="relative group cursor-pointer w-full max-w-5xl">
                            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative bg-black/40 border border-white/10 rounded-[2rem] p-8 md:p-14 backdrop-blur-xl hover:border-white/20 transition-all duration-300">
                                <div className="absolute top-0 transform -translate-y-1/2 left-1/2 -translate-x-1/2 bg-black/80 px-6 py-2 rounded-full border border-yellow-500/30 text-yellow-500 font-['Instrument_Serif'] text-xl tracking-widest uppercase shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                                    Title Sponsor
                                </div>
                                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16">
                                    <div className="w-full md:w-1/3 aspect-square bg-white/5 rounded-2xl p-8 flex items-center justify-center shadow-inner group-hover:bg-white/10 transition-colors duration-500">
                                        <img src={titleSponsor.image} alt={titleSponsor.name} className="w-full h-full object-contain drop-shadow-2xl" />
                                    </div>
                                    <div className="text-left space-y-6 flex-1">
                                        <h3 className="font-['Instrument_Serif'] text-5xl md:text-6xl font-bold text-white group-hover:text-yellow-100 transition-colors">{titleSponsor.name}</h3>
                                        <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-light border-l-2 border-yellow-500/30 pl-6">{titleSponsor.description}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Co-Powered By Section */}
                    <div className="flex flex-col items-center text-center space-y-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                        <div className="relative group cursor-pointer w-full max-w-5xl">
                            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative bg-black/40 border border-white/10 rounded-[2rem] p-8 md:p-14 backdrop-blur-xl hover:border-white/20 transition-all duration-300">
                                <div className="absolute top-0 transform -translate-y-1/2 left-1/2 -translate-x-1/2 bg-black/80 px-6 py-2 rounded-full border border-blue-500/30 text-blue-400 font-['Instrument_Serif'] text-xl tracking-widest uppercase shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                                    Co-Powered By
                                </div>
                                <div className="flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-16">
                                    <div className="w-full md:w-1/3 aspect-square bg-white/5 rounded-2xl p-8 flex items-center justify-center shadow-inner group-hover:bg-white/10 transition-colors duration-500">
                                        <img src={coPoweredSponsor.image} alt={coPoweredSponsor.name} className="w-full h-full object-contain drop-shadow-2xl" />
                                    </div>
                                    <div className="text-left space-y-6 flex-1 md:text-right">
                                        <h3 className="font-['Instrument_Serif'] text-5xl md:text-6xl font-bold text-white group-hover:text-blue-100 transition-colors">{coPoweredSponsor.name}</h3>
                                        <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-light border-l-2 md:border-l-0 md:border-r-2 border-blue-500/30 pl-6 md:pl-0 md:pr-6">{coPoweredSponsor.description}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Other Sponsors Grid */}
                    <div className="space-y-16 animate-slide-up" style={{ animationDelay: '0.6s' }}>
                        <div className="flex items-center justify-center gap-4">
                            <span className="h-px w-24 bg-gradient-to-r from-transparent to-white/20"></span>
                            <h2 className="font-['Instrument_Serif'] text-4xl md:text-5xl text-center text-white drop-shadow-lg">Associate Sponsors</h2>
                            <span className="h-px w-24 bg-gradient-to-l from-transparent to-white/20"></span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {sponsors.map((sponsor) => (
                                <div key={sponsor.id} className="group relative bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] hover:border-white/20">
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="p-8 h-48 flex items-center justify-center bg-transparent relative z-10">
                                        <img
                                            src={sponsor.image}
                                            alt={sponsor.name}
                                            className="max-w-full max-h-full object-contain filter drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-4 border-t border-white/5 bg-black/40 relative z-10 backdrop-blur-sm">
                                        <h3 className="text-center font-medium text-lg text-blue-100 group-hover:text-white transition-colors">{sponsor.name}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Detailed List */}
                    <div className="space-y-16 pt-20 border-t border-white/10 animate-slide-up" style={{ animationDelay: '0.8s' }}>
                        <div className="flex items-center justify-center gap-4">
                            <span className="h-px w-24 bg-gradient-to-r from-transparent to-white/20"></span>
                            <h2 className="font-['Instrument_Serif'] text-4xl md:text-5xl text-center text-white/90">Sponsor Directory</h2>
                            <span className="h-px w-24 bg-gradient-to-l from-transparent to-white/20"></span>
                        </div>

                        <div className="grid gap-10">
                            {sponsors.map((sponsor) => (
                                <div key={sponsor.id} className="group bg-black/20 border border-white/5 rounded-3xl overflow-hidden hover:bg-white/5 transition-all duration-500 hover:border-white/15 hover:shadow-2xl hover:shadow-blue-900/5">
                                    <div className="p-8 md:p-10">
                                        <div className="grid md:grid-cols-[240px_1fr] gap-10">
                                            <div className="h-56 bg-white/5 rounded-2xl flex items-center justify-center p-6 group-hover:bg-white/10 transition-colors duration-500">
                                                <img
                                                    src={sponsor.image}
                                                    alt={sponsor.name}
                                                    className="w-full h-full object-contain drop-shadow-lg"
                                                />
                                            </div>
                                            <div className="space-y-6 flex flex-col justify-center">
                                                <div className="flex flex-wrap items-start justify-between gap-4">
                                                    <h2 className="font-['Instrument_Serif'] text-4xl font-bold text-white group-hover:text-blue-200 transition-colors">
                                                        {sponsor.name}
                                                    </h2>
                                                    {sponsor.link && (
                                                        <a
                                                            href={sponsor.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="group/btn relative px-6 py-2.5 rounded-full bg-blue-600/10 border border-blue-500/30 text-blue-300 font-medium overflow-hidden hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300"
                                                        >
                                                            <span className="relative z-10">Visit Website</span>
                                                            <div className="absolute inset-0 bg-blue-600 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left duration-300"></div>
                                                        </a>
                                                    )}
                                                </div>

                                                <p className="text-blue-100/70 leading-relaxed text-lg font-light">
                                                    {sponsor.description}
                                                </p>

                                                <div className="flex flex-wrap gap-2">
                                                    {sponsor.highlights.map((highlight) => (
                                                        <span
                                                            key={highlight}
                                                            className="bg-white/5 text-blue-200/80 px-4 py-1.5 rounded-full text-sm font-medium border border-white/5 hover:border-white/20 transition-colors"
                                                        >
                                                            {highlight}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 pt-6 text-sm text-gray-400 border-t border-white/5 mt-auto">
                                                    {sponsor.location && (
                                                        <div className="flex items-start gap-3">
                                                            <span className="text-xl">📍</span> <span className="leading-tight">{sponsor.location}</span>
                                                        </div>
                                                    )}
                                                    {sponsor.contact && (
                                                        <div className="flex items-center gap-3">
                                                            <span className="text-xl">📞</span> <span>{sponsor.contact}</span>
                                                        </div>
                                                    )}
                                                    {sponsor.delivery && (
                                                        <div className="col-span-full flex items-center gap-3 text-green-400/80 mt-2">
                                                            <span className="text-xl">🚚</span> <span>{sponsor.delivery}</span>
                                                        </div>
                                                    )}
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
        <Footer/>
        </>
    );
}

export default SponsorPage;