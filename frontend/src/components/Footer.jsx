import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="w-full bg-gray-900 text-white py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* About Section */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4 text-yellow-500">Aurora</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            ISTE Manipal's flagship technical fest.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-yellow-500 transition-colors duration-200 text-sm">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-gray-400 hover:text-yellow-500 transition-colors duration-200 text-sm">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-white">Legal</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/terms" className="text-gray-400 hover:text-yellow-500 transition-colors duration-200 text-sm">
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link to="/refund" className="text-gray-400 hover:text-yellow-500 transition-colors duration-200 text-sm">
                                    Refund Policy
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-10 pt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} ISTE Manipal. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
