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
  const [loading, setLoading] = useState({});
  const [registered, setRegistered] = useState({});

  // Get current user details to namespace the storage
  const user = getCurrentUser();
  const userKey = user?.regNo ? `registeredWorkshops_${user.regNo}` : null;

  const hasRegisteredAny = isLoggedIn() && Object.keys(registered).length > 0;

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

  /* ----------------- LOAD STATE LOGIC (FIXED) ----------------- */
  useEffect(() => {
    if (isLoggedIn() && userKey) {
      // Use the namespaced key so User B doesn't see User A's data
      const saved = localStorage.getItem(userKey);
      if (saved) {
        setRegistered(JSON.parse(saved));
      } else {
        // Clear state if no data exists for THIS specific user
        setRegistered({});
      }
    } else {
      // Clear state if logged out
      setRegistered({});
    }
  }, [userKey]); // Re-run when the user changes

  const handleRegister = async (index) => {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }

    const regNo = user?.regNo || localStorage.getItem("regNo");
    if (!regNo) {
      alert("Error: No registration number found. Please update your profile.");
      return;
    }

    const eventName = `workshop${index + 1}`;
    setLoading((prev) => ({ ...prev, [index]: true }));

    try {
      const res = await registerForEvent(regNo, eventName);

      setRegistered((prev) => {
        const updated = { ...prev, [index]: true };
        // Save using the namespaced user key
        if (userKey) {
          localStorage.setItem(userKey, JSON.stringify(updated));
        }
        return updated;
      });

      alert("Workshop selected!");
    } catch (err) {
      const errorMessage = err.message || "Selection failed";
      if (errorMessage.toLowerCase().includes("bundle") || errorMessage.toLowerCase().includes("payment")) {
        const confirmPay = window.confirm(`${errorMessage}\n\nWould you like to go to the payment page now?`);
        if (confirmPay) navigate("/payment");
      } else {
        alert(errorMessage);
      }
    } finally {
      setLoading((prev) => ({ ...prev, [index]: false }));
    }
  };

  const workshopsContainers = [
    { title: "AI Workshop", date: "1st Feb 2025" },
    { title: "Web Dev Workshop", date: "28th Jan 2025" },
    { title: "ML Workshop", date: "27th Jan 2025" },
    { title: "Cybersecurity Workshop", date: "28th Jan 2025" },
    { title: "UI/UX Design", date: "29th Jan 2025" },
    { title: "OpenCV & Robotics", date: "2nd Feb 2025" },
    { title: "Cloud Computing", date: "3rd Feb 2025" },
    { title: "Blockchain Basics", date: "4th Feb 2025" },
  ].map(w => ({
    ...w,
    img: "https://picsum.photos/400/250",
    description: "Master cutting-edge technology with hands-on sessions led by industry experts."
  }));

  return (
    <div>
      <Navbar />

      <div
        ref={bgRef}
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url(${SPACE_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "transform 0.1s linear",
        }}
      />

      <div className="relative w-full min-h-screen overflow-x-hidden flex pt-32 flex-col items-center my-8 mt-[-20px]">
        
        {/* --- SPINNING BLOBS --- */}
        <div className="absolute md:-top-[650px] sm:-top-[800px] -top-[850px] w-[2000px] h-fit pointer-events-none z-0">
            <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-400 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 animate-[spin-slow_40s_linear_infinite]" />
            <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-600 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-30 animate-[spin-mid_28s_linear_infinite]" />
            <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-800 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-[-20deg] animate-[spin-fast_18s_linear_infinite]" />
        </div>

        <div className="flex flex-col items-center z-20 mb-10 text-center">
          <h1 className="text-white font-['Instrument_Serif'] text-6xl my-2">
            Workshops
          </h1>
          
          {hasRegisteredAny && (
            <button
              onClick={() => navigate("/payment")}
              className="mt-6 px-10 py-3 bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold rounded-full shadow-[0_0_20px_rgba(234,179,8,0.5)] hover:shadow-[0_0_40px_rgba(234,179,8,0.8)] transition-all duration-300 transform hover:scale-105"
            >
              Pay Now to Confirm
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-6 mb-20">
          {workshopsContainers.map((workshop, idx) => {
            const isUserLoggedIn = isLoggedIn();
            const isAlreadyRegistered = registered[idx];
            const isLoading = loading[idx];

            return (
              <div
                key={idx}
                className="bg-[#07112B]/90 border border-[#2c374f] z-20 p-6 flex flex-col text-gray-400 rounded-3xl w-full"
              >
                <img
                  className="w-full rounded-2xl border-[#2c374f] border object-cover h-48 mb-4"
                  src={workshop.img}
                  alt={workshop.title}
                />

                <div className="font-['Instrument_Serif'] text-3xl text-white mb-2">
                  {workshop.title}
                </div>

                <div className="text-sm leading-relaxed mb-6">
                  {workshop.description}
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                  <div className="text-blue-400 font-bold">
                    {workshop.date}
                  </div>

                  <button
                    onClick={() => handleRegister(idx)}
                    disabled={isLoading || (isUserLoggedIn && isAlreadyRegistered)}
                    className={`
                      px-8 py-2 rounded-full text-white font-medium transition-all duration-300
                      ${isUserLoggedIn && isAlreadyRegistered 
                          ? "bg-green-600/20 text-green-400 border border-green-500/50 cursor-default" 
                          : "bg-blue-600 hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)]"
                      }
                      ${isLoading ? "opacity-50 cursor-wait" : ""}
                    `}
                  >
                    {isLoading ? "..." : (isUserLoggedIn && isAlreadyRegistered ? "✓ Selected" : "Select")}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Workshops;