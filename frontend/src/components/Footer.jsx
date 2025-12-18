import { FaInstagram, FaLinkedinIn } from "react-icons/fa";


function Footer() {
  return (
    <footer className="footer text-white py-8 px-6">
      <div className="footer-contact text-shadow-amber-50 space-y-1 text-center">
        <h4 className="font-semibold text-lg mb-2 text-shadow-amber-50">Contact</h4>
        <p>Email : xyz@gmail.com</p>
        <p>Phone : +91-9845780894 | +91-8809795723</p>
      </div>

      <div className="footer-social text-center flex justify-center gap-4 mt-4">
        <a href=""><i className="fa-brands fa-instagram text-shadow-amber-50 text-2xl hover:text-pink-500 transition"><FaInstagram /></i></a>
        <a href=""><i className="fa-brands fa-linkedin text-shadow-amber-50 text-2xl hover:text-blue-600 transition"><FaLinkedinIn /></i></a>
      </div>

      <div className="footer-info text-center text-shadow-amber-50 text-sm mt-4">
        <p>Copyright © 2026 All rights reserved | Made by ISTE Manipal</p>
      </div>
    </footer>
  );
}

export default Footer;
