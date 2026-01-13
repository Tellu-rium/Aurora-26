import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
    const footerLinks = [
        {label: "Home", path: "/"},
        {label: "Speakers", path: "/speakers"},
        {label: "Sponsors", path: "/sponsors"},
        {label: "CTF", path: "/ctf"},
        {label: "Hackathon", path: "/hackathon"},
        {label: "Workshops", path: "/workshops"}
    ];

    return (
        <footer className="relative z-20 w-full bg-black/10 backdrop-blur-md text-gray-300 px-6 py-14 border-t border-white/10">
            <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 text-center md:text-center">
                <div className="space-y-4 mx-auto sm:mx-0">
                    <h2 className="text-white text-4xl font-serif">Aurora</h2>
                    <p className="text-gray-400 leading-relaxed max-w-sm">
                        Broaden your horizons and sharpen your skills with exciting
                        workshops and other events
                    </p>
                </div>

                <div className="mx-auto sm:mx-0">
                    <h3 className="text-white text-xl font-semibold mb-4">Quick Links</h3>

                    <nav className="grid grid-cols-2 gap-x-10 gap-y-2">
                        {footerLinks.map((link) => {
                        return (
                            <Link key={link.label} to={link.path} className="hover:text-white transition" >
                                {link.label}
                            </Link>
                        );
                        })}
                    </nav>
                </div>

                <div className="space-y-3 mx-auto sm:mx-0">
                    <h3 className="text-white text-xl font-semibold">Get in Touch</h3>

                    <p>Manipal, Udupi, Karnataka, IN</p>
                    <p>info@email.com</p>
                    <p>+91 1234567890</p>

                    <div className="flex gap-4 pt-3 justify-center">
                        <a href="https://www.instagram.com/iste_manipal/?hl=en" className="text-3xl hover:text-pink-500 transition" target="_blank">
                            <FaInstagram />
                        </a>
                        <a href="https://www.linkedin.com/company/iste-manipal/posts/?feedView=all" className="text-3xl hover:text-blue-500 transition" target="_blank">
                            <FaLinkedinIn />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
