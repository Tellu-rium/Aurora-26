import { RiMenuFill, RiCloseFill } from 'react-icons/ri'
import { useState } from 'react'

function Navbar() {  
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
        {/* main nav*/}
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <img src="" alt="" className="h-9 w-auto"/>
                    <span className="text-gray-800 text-l font-bold">Aurora</span>
                </div>

                {/* nav links */}
                <div className="hidden md:flex items-center gap-4 text-m font-medium text-gray-700">
                    <a href="#" className="hover:text-blue-600">Home</a>
                    <a href="#" className="hover:text-blue-600">Speakers</a>
                    <a href="#" className="hover:text-blue-600">Sponsors</a>
                    <a href="#" className="hover:text-blue-600">CTF</a>
                    <a href="#" className="hover:text-blue-600">Hackathon</a>
                    <a href="#" className="hover:text-blue-600">Workshops</a>
                </div>

                {/* Profile and login/signup links */}
                <div className="hidden md:flex text-gray-700 text-m items-center gap-6 font-medium">
                    <a href="#" className="hover:text-blue-600">Login / Sign Up</a>
                    <a href="#" className="hover:text-blue-600">Profile</a>
                </div>

                {/* hamburger */}
                <button
                    onClick={() => setIsOpen(true)}
                    className="md:hidden bg-black p-2 rounded-md border border-transparent transition-colors duration-200 hover:border-[#646cff] focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Open Menu"
                >
                    <RiMenuFill size={22} />
                </button>
            </div>
        </nav>

        {/* overlay */}
        <div
            className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-200 ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setIsOpen(false)}
        />

        {/* sidebar */}
        <div
            className={`fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-lg transform transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
            {/* sidebar header */}
            <div className="flex items-center justify-between px-4 py-4 border-b">
            <div className="flex items-center gap-2">
                <img src="" alt="Aurora" className="h-8" />
                <span className="font-semibold">Aurora</span>
            </div>
            <button onClick={() => setIsOpen(false)} aria-label="Close Menu"
                    className="md:hidden bg-black p-2 rounded-md border border-transparent transition-colors duration-200 hover:border-[#646cff] focus:outline-none focus:ring-2 focus:ring-blue-500">
                <RiCloseFill size={20} />
            </button>
            </div>

            {/* sidebar links */}
            <nav className="px-6 py-6 flex flex-col gap-4 text-gray-700">
            <a href="#" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Speakers</a>
            <a href="#" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Sponsors</a>
            <a href="#" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>CTF</a>
            <a href="#" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Hackathon</a>
            <a href="#" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Workshops</a>
            <hr />
            <a href="#" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Login / Sign Up</a>
            <a href="#" className="hover:text-blue-600" onClick={() => setIsOpen(false)}>Profile</a>
            </nav>
        </div>
        </>
    )
}

export default Navbar