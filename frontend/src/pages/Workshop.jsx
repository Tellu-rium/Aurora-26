import { useEffect, useRef, useState } from "react";
import { registerForEvent } from "../api/events";
import { getCurrentUser, isLoggedIn } from "../api/auth";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SPACE_BG = "starsbg.jpg";

const Workshops = () => {
  const navigate = useNavigate();
  const bgRef = useRef(null);

  // Parallax Effect
  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        const scale = 1 + scrollY * 0.0002;
        bgRef.current.style.transform = `scale(${scale})`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [loading, setLoading] = useState({});
  const [registered, setRegistered] = useState({});

  const handleRegister = async (index) => {
    // 1. Check Login Status
    if (!isLoggedIn()) {
      alert("Please login to register for workshops");
      navigate("/login");
      return;
    }

    // 2. Get User Data
    const user = getCurrentUser();
    const regNo = user?.regNo || localStorage.getItem("regNo");

    if (!regNo) {
      alert("Error: No registration number found. Please update your profile.");
      return;
    }

    // 3. Map Index to Backend Event Name (workshop1, workshop2, etc.)
    const eventName = `workshop${index + 1}`;
    
    setLoading((prev) => ({ ...prev, [index]: true }));

    try {
      // 4. Call the Controller Endpoint
      const res = await registerForEvent(regNo, eventName);
      
      // If successful (Status 200)
      setRegistered((prev) => ({ ...prev, [index]: true }));
      alert(res.message || "Registered successfully! Included in your bundle.");

    } catch (err) {
      // 5. Handle Errors (Specifically 403 Payment Required)
      const errorMessage = err.message || "Registration failed";
      
      // Check if the backend message mentions payment/bundle (matches your controller's string)
      if (errorMessage.toLowerCase().includes("bundle") || errorMessage.toLowerCase().includes("payment")) {
        const confirmPay = window.confirm(`${errorMessage}\n\nWould you like to go to the payment page now?`);
        if (confirmPay) {
            navigate("/payment"); // Change this route to your actual payment page
        }
      } else {
        // Other errors (e.g., already registered, server error)
        alert(errorMessage);
      }
    } finally {
      setLoading((prev) => ({ ...prev, [index]: false }));
    }
  };

  const workshopsContainers = [
    {
      img: "https://picsum.photos/300/200",
      title: "AI workshop",
      description: "veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?",
      date: "1st Feb 2025",
    },
    {
      img: "https://picsum.photos/300/200",
      title: "Web Dev workshop",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio cupiditate reprehenderit",
      date: "28th Jan 2025",
    },
    {
      img: "https://picsum.photos/300/200",
      title: "ML workshop",
      description: "Lorem ipsum dolor sit amet consectetur  veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?",
      date: "27th Jan 2025",
    },
    {
      img: "https://picsum.photos/300/200",
      title: "Cybersec",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio voluptatibus nostrum similique velit tempore?",
      date: "28th Jan 2025",
    },
    {
      img: "https://picsum.photos/300/200",
      title: "Design workshop",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio voluptatibus nostrum  similique velit tempore?",
      date: "29th Jan 2025",
    },
    {
      img: "https://picsum.photos/300/200",
      title: "OpenCV workshop",
      description: "veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?",
      date: "2nd Feb 2025",
    },
  ];

  return (
    <div>
      <Navbar />
      <div
        ref={bgRef}
        className="fixed inset-0 z-0 pointer-events-none will-change-transform"
        style={{
          backgroundImage: `url(${SPACE_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "transform 0.1s linear",
        }}
      />

      <div className="flex pt-32 flex-col justify-center content-center my-8">
        <h1 className="text-white text-center font-['Instrument_Serif'] text-6xl  my-2 mb-10 z-20">
          Workshops
        </h1>
        <div
          className="grid 
                      grid-cols-1 
                      sm:grid-cols-2 
                      lg:grid-cols-3 
                      gap-6 
                      max-w-7xl 
                      mx-auto 
                      px-4"
        >
          {workshopsContainers.map((workshop, idx) => (
            <div
              key={idx}
              className="bg-[#07112B] 
                        border
                        border-[#2c374f]
                        z-20 
                        p-4 
                        flex 
                        flex-col 
                        text-gray-400 
                        rounded-2xl
                        w-full "
            >
              <div className="flex justify-center">
                <img
                  className="w-full rounded-xl border-[#2c374f] border"
                  src={workshop.img}
                  alt={workshop.title}
                />
              </div>
              <div className="font-['Instrument_Serif'] text-2xl text-center text-white my-2">
                {workshop.title}
              </div>
              <div className="text-center font-medium mb-3">
                {workshop.description}
              </div>
              <div className="text-gray-400 font-bold mt-auto">
                {workshop.date}
              </div>
              <button
                onClick={() => handleRegister(idx)}
                disabled={loading[idx] || registered[idx]}
                className={`
                  bg-linear-to-b from-blue-600 via-blue-800 to-blue-950
                  shadow-[0_0_30px_rgba(37,99,235,0.6)]
                  border-t border-blue-400/50
                  hover:shadow-[0_0_50px_rgba(98,93,81,0.8)]
                  hover:border-2
                  hover:border-[rgba(119,116,108,0.8)]
                  hover:bg-linear-to-b hover:from-gray-400 hover:via-black hover:to-gray-600
                  transition-all duration-100 ease-in-out w-40 mx-auto rounded-3xl text-white mt-2 py-2
                  ${(loading[idx] || registered[idx]) ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                {registered[idx]
                  ? "Registered"
                  : loading[idx]
                  ? "Processing..."
                  : "Register"}
              </button>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Workshops;