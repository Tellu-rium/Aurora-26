import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  const footerLinks = [
    { name: "Home", path: "/" },
    { name: "CTF", path: "/ctf" },
    { name: "About Us", path: "/about" }, // Will navigate to home and look for id="about"
    { name: "Hackathon", path: "/hackathon" },
    { name: "Speaker", path: "/speakers" },
    { name: "Workshops", path: "/workshops" },
    { name: "Contact", path: "/contact" },
    { name: "Refund Policy", path: "/refund" },
    { name: "Terms & Cond.", path: "/termsandconditions" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <footer
      className="
        relative z-20 w-full
        bg-black/10 backdrop-blur-md
        text-gray-300
        px-6 py-14
        border-t border-white/10
      "
    >
      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 text-center md:text-center">
        {/* Brand Section */}
        <div className="space-y-4 mx-auto sm:mx-0">
          <h2 className="text-white text-4xl font-serif">Aurora</h2>
          <p className="text-gray-400 leading-relaxed max-w-sm">
            Broaden your horizons and sharpen your skills with exciting
            workshops and other events
          </p>
        </div>

        {/* Quick Links Section */}
        <div className="mx-auto sm:mx-0">
          <h3 className="text-white text-xl font-semibold mb-4">Quick Links</h3>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-2">
            {footerLinks.map((link) => (
              <Link 
                to={link.path} 
                className="hover:text-white transition" 
                key={link.name}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact Section */}
        <div className="space-y-3 mx-auto sm:mx-0">
          <h3 className="text-white text-xl font-semibold">Get in Touch</h3>

          <p>Manipal, Udupi, Karnataka, India</p>
          <p>aurora.istemanipal@gmail.com</p>
          <p>+91-8809795723</p>

          <div className="flex gap-4 pt-3 justify-center">
            {/* External links must use <a>, not <Link> */}
            <a
              href="https://www.instagram.com/iste_manipal/?hl=en"
              className="text-3xl hover:text-pink-500 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/company/iste-manipal/posts/?feedView=all"
              className="text-3xl hover:text-blue-500 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;