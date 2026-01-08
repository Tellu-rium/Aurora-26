import { RiMenuFill, RiCloseFill } from 'react-icons/ri'
import { useState } from 'react'

function Navbar() {  
    const [isOpen, setIsOpen] = useState(false);

    const navLinkBase = "px-4 py-2 rounded-xl text-white transition-all duration-300 ease-in-out hover:bg-white/15 hover:backdrop-blur-md hover:shadow-lg hover:shadow-white/10 hover:ring-1 hover:ring-white/20";
    const mobileNavLink = navLinkBase + " hover:-translate-y-1.5 mx-auto";
    const buttonStyle = `
    group relative z-20
    px-6 py-3
    rounded-full
    text-white font-semibold
    text-sm md:text-lg

    bg-linear-to-b
    from-blue-600/90
    via-blue-800/90
    to-blue-950/90

    shadow-[0_0_18px_rgba(37,99,235,0.35)]
    border border-blue-400/40

    transition-all duration-200 ease-out

    hover:shadow-[0_0_28px_rgba(37,99,235,0.45)]
    hover:border-[rgba(119,116,108,0.6)]
    hover:-translate-y-0.5

    active:scale-95
    `;


    const navLinks = ["Home", "Speakers", "Sponsors", "CTF", "Hackathon", "Workshops"];

    return (
        <>
        {/* main navBAR*/}
        <nav className="fixed top-0 left-0 w-full bg-[rgba(176,182,255,0.13)] backdrop-blur-md border border-[rgba(176,182,255,0.34)] shadow-lg">
            <div className="mx-auto flex items-center justify-between px-4 py-3">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <img src="#" alt="" className="h-9 w-auto"/>
                    <span className="text-white font-serif text-lg font-bold tracking-wide hover:text-[#facc15] transition">AURORA</span>
                </div>

                {/* navbar links */}
                <div className="hidden lg:flex items-center gap-3 text-m font-medium text-white">
                    {navLinks.map((link) => {
                        return(
                            <a href="#" key={link} className={navLinkBase}>{link}</a>
                        )   
                    })}
                </div>

                {/* Profile and login/signup links */}
                <div className="hidden lg:flex items-center gap-6 text-sm">
                    <a href="#" className={buttonStyle}>Register/Login</a>
                </div>

                {/* hamburger */}
                <button
                    onClick={() => setIsOpen(true)}
                    className="cursor-pointer lg:hidden p-2 rounded-md bg-white/10 text-white hover:bg-white/20 transition"
                    aria-label="Open Menu"
                >
                    <RiMenuFill size={22} />
                </button>
            </div>
        </nav>

        {/* overlay */}
        <div
            className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-200 ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setIsOpen(false)}
        />

        {/* sidebar */}
        <div className={`fixed top-0 right-0 h-full w-72 bg-[rgba(176,182,255,0.13)] backdrop-blur-md border-l border-[rgba(176,182,255,0.34)] shadow-2xl z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* sidebar header */}
            <div className="px-4 py-4 flex justify-end">
                <button onClick={() => setIsOpen(false)} aria-label="Close Menu"
                        className="cursor-pointer lg:hidden p-2 rounded-md bg-white/10 text-white hover:bg-white/20 transition">
                    <RiCloseFill size={20} />
                </button>
            </div>

            {/* sidebar links */}
            <nav className="flex flex-col justify-center align-center text-m px-6 py-6 gap-4 text-white">
                {navLinks.map((link) => {
                    return(
                        <a href="#" key={link} className={mobileNavLink}>{link}</a>
                    )
                })}
                <hr className='border-white/10'/>
                <div className='mt-5 flex justify-center hover:-translate-y-1.5 transition'>
                    <a href="#" className={buttonStyle} onClick={() => setIsOpen(!isOpen)}>Register/Login</a>
                </div>
            </nav>
        </div>
        </>
    )
}

export default Navbar


