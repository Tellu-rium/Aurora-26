import React from 'react';

const AboutUs = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Us</h1>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
                </div>

                {/* Content Sections */}
                <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-10">
                    {/* Who We Are */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                            <span className="w-2 h-8 bg-yellow-500 mr-3 rounded"></span>
                            Who We Are
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            <strong className="text-yellow-600">ISTE Manipal</strong> (Indian Society for Technical Education)
                            is the official technical student chapter at the Manipal Institute of Technology.
                            We are a multi-domain technical club dedicated to fostering technical growth through
                            workshops, hackathons, and mentorship.
                        </p>
                    </section>

                    {/* About Aurora */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                            <span className="w-2 h-8 bg-yellow-500 mr-3 rounded"></span>
                            About Aurora
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-lg mb-6">
                            <strong className="text-yellow-600">Aurora</strong> is our flagship technical fest designed to challenge students and spark innovation.
                            It features a series of events including:
                        </p>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-yellow-500">
                                <h3 className="font-bold text-xl text-gray-900 mb-2">Hackathon</h3>
                                <p className="text-gray-600">Intensive coding marathons to solve real-world problems.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-yellow-500">
                                <h3 className="font-bold text-xl text-gray-900 mb-2">CTF</h3>
                                <p className="text-gray-600">Cybersecurity challenges for aspiring ethical hackers.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-yellow-500">
                                <h3 className="font-bold text-xl text-gray-900 mb-2">Workshops</h3>
                                <p className="text-gray-600">Hands-on learning sessions on the latest technologies.</p>
                            </div>
                        </div>
                    </section>

                    {/* Our Mission */}
                    <section>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                            <span className="w-2 h-8 bg-yellow-500 mr-3 rounded"></span>
                            Our Mission
                        </h2>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            To bridge the gap between academic learning and industry standards by providing students with
                            opportunities to build, compete, and learn.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;