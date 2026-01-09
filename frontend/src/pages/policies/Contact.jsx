import React from 'react';

const ContactUs = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Contact Us</h1>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
                    <p className="text-gray-600 mt-6 text-lg">Have questions about Aurora or ISTE Manipal? Reach out to us!</p>
                </div>

                {/* Contact Information Card */}
                <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                        <span className="w-2 h-8 bg-yellow-500 mr-3 rounded"></span>
                        Get in Touch
                    </h2>

                    <div className="space-y-6">
                        {/* Organization Name */}
                        <div className="flex items-start">
                            <div className="flex-shrink-0 w-32">
                                <p className="font-semibold text-gray-900">Organization:</p>
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-700">ISTE Manipal</p>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="flex items-start">
                            <div className="flex-shrink-0 w-32">
                                <p className="font-semibold text-gray-900">Address:</p>
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-700">
                                    Manipal Institute of Technology (MIT)<br />
                                    Eshwar Nagar, Manipal<br />
                                    Udupi, Karnataka, 576104<br />
                                    India
                                </p>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-start">
                            <div className="flex-shrink-0 w-32">
                                <p className="font-semibold text-gray-900">Email:</p>
                            </div>
                            <div className="flex-1">
                                <a
                                    href="mailto:aurora.istemanipal@gmail.com"
                                    className="text-yellow-600 hover:text-yellow-700 hover:underline transition-colors"
                                >
                                    aurora.istemanipal@gmail.com
                                </a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-start">
                            <div className="flex-shrink-0 w-32">
                                <p className="font-semibold text-gray-900">Phone:</p>
                            </div>
                            <div className="flex-1">
                                <a
                                    href="tel:+918809795723"
                                    className="text-yellow-600 hover:text-yellow-700 hover:underline transition-colors"
                                >
                                    +91-8809795723
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;