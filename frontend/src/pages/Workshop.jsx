import { useEffect, useRef, useState } from "react";
import { registerForEvent } from "../api/events";
import { getCurrentUser, isLoggedIn } from "../api/auth";

const SPACE_BG = 'starsbg.jpg'
const Workshops = () => {
    const bgRef = useRef(null);
    useEffect(() => {
        const handleScroll = () => {
            if (bgRef.current) {
                const scrollY = window.scrollY;
                // The scale starts at 1 and increases very slowly (0.0002 per pixel)
                // Adjust the 0.0002 number to make it zoom faster or slower
                const scale = 1 + scrollY * 0.0002;

                // We use direct DOM manipulation for performance (avoids React re-renders)
                bgRef.current.style.transform = `scale(${scale})`;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);



    const [loading, setLoading] = useState({});
    const [registered, setRegistered] = useState({});

    const handleRegister = async (index) => {
        const eventName = `workshop${index + 1}`;

        if (!isLoggedIn()) {
            alert('Please login to register for workshops');
            return;
        }

        const user = getCurrentUser();
        let regNo = user?.regNo || localStorage.getItem('regNo');
        if (!regNo) {
            regNo = window.prompt('Please enter your registration number (regNo):');
            if (!regNo) return;
            localStorage.setItem('regNo', regNo);
        }

        setLoading(prev => ({ ...prev, [index]: true }));
        try {
            const res = await registerForEvent(regNo, eventName);
            setRegistered(prev => ({ ...prev, [index]: true }));
            alert(res.message || 'Registered successfully');
        } catch (err) {
            alert(err.message || 'Registration failed');
        } finally {
            setLoading(prev => ({ ...prev, [index]: false }));
        }
    };

    const workshopsContainers = [
        {
            img: 'https://picsum.photos/300/200',
            title: 'AI workshop',
            description: 'veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?',
            date: '1st Feb 2025'
        },
        {
            img: 'https://picsum.photos/300/200',
            title: 'Web Dev workshop',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio cupiditate reprehenderit',
            date: '28th Jan 2025'

        },
        {
            img: 'https://picsum.photos/300/200',
            title: 'ML workshop',
            description: 'Lorem ipsum dolor sit amet consectetur  veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?',
            date: '27th Jan 2025'

        },
        {
            img: 'https://picsum.photos/300/200',
            title: 'Cybersec',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio voluptatibus nostrum similique velit tempore?',
            date: '28th Jan 2025'

        },
        {
            img: 'https://picsum.photos/300/200',
            title: 'Design workshop',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio voluptatibus nostrum  similique velit tempore?',
            date: '29th Jan 2025'

        },
        {
            img: 'https://picsum.photos/300/200',
            title: 'OpenCV workshop',
            description: 'veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?',
            date: '2nd Feb 2025'
        }
    ]
    return (
        <div>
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

            <div className="flex flex-col justify-center content-center my-8">
                <h1 className="text-white text-center font-['Instrument_Serif'] text-6xl  my-2 mb-10 z-20">Workshops</h1>
                <div class="Inner container " className="grid 
                      grid-cols-1 
                      sm:grid-cols-2 
                      lg:grid-cols-3 
                      gap-6 
                      max-w-7xl 
                      mx-auto 
                      px-4">
                    {
                        workshopsContainers.map((workshop, idx) => (
                            <div key={idx} className="bg-[#07112B] 
                                        border
                                        border-[#2c374f]
                                        z-20 
                                        p-4 
                                        flex 
                                        flex-col 
                                        text-gray-400 
                                        rounded-2xl
                                        w-full ">
                                <div className="flex   justify-center  "><img className="w-full rounded-xl border-[#2c374f] border" src={workshop.img} /></div>
                                <div className="font-['Instrument_Serif'] text-2xl text-center text-white my-2">{workshop.title}</div>
                                <div className="text-center font-medium mb-3">{workshop.description}</div>
                                <div className="text-gray-400 font-bold mt-auto">{workshop.date}</div>
                                <button onClick={() => handleRegister(idx)} disabled={loading[idx] || registered[idx]} className="bg-linear-to-b from-blue-600 via-blue-800 to-blue-950
          shadow-[0_0_30px_rgba(37,99,235,0.6)]
          border-t border-blue-400/50
          hover:shadow-[0_0_50px_rgba(98,93,81,0.8)]
          hover:border-2
          hover:border-[rgba(119,116,108,0.8)]
         
          hover:bg-linear-to-b hover:from-gray-400 hover:via-black hover:to-gray-600
          transition-all duration-100 ease-in-out w-40 mx-auto rounded-3xl text-white mt-2 py-2" >{registered[idx] ? 'Registered' : loading[idx] ? 'Registering...' : 'Register'}</button>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
export default Workshops