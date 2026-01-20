import { useEffect, useRef, useState } from "react";
import { registerForEvent, unregisterWorkshop } from "../api/events";
import { getCurrentUser, isLoggedIn } from "../api/auth";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const partners = [
  "/logos/astro.jpeg",
  "/logos/mist.jpeg",
  "/logos/rugved.jpeg",
  "/logos/adg.jpeg",
  "/logos/finova.jpeg",
  "/logos/aws.jpeg",
  "/logos/acm.jpeg",
  "/logos/manas.jpeg",
  "/logos/varise.jpeg",
  "/logos/iste logo.png",
];

const SPACE_BG = "starsbg.jpg";

const Workshops = () => {
  const navigate = useNavigate();
  const bgRef = useRef(null);
  const [loading, setLoading] = useState({});
  const [registered, setRegistered] = useState({});
  const [isPastDeadline, setIsPastDeadline] = useState(false);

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

  // Registration deadline: 20th Jan 2026 12:00 PM
  useEffect(() => {
    const deadline = new Date("2026-01-20T12:00:00").getTime();

    const checkDeadline = () => {
      setIsPastDeadline(Date.now() > deadline);
    };

    checkDeadline();
    const t = setInterval(checkDeadline, 60 * 1000); // update every minute
    return () => clearInterval(t);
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
      const isAlreadyRegistered = !!registered[index];

      if (isAlreadyRegistered) {
        const confirmUnselect = window.confirm(
          "Unselect this workshop? This will remove your registration."
        );
        if (!confirmUnselect) return;

        await unregisterWorkshop(regNo, eventName);

        setRegistered((prev) => {
          const updated = { ...prev };
          delete updated[index];
          if (userKey) {
            localStorage.setItem(userKey, JSON.stringify(updated));
          }
          return updated;
        });

        alert("Workshop unselected.");
        return;
      }

      await registerForEvent(regNo, eventName);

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
      if (
        errorMessage.toLowerCase().includes("bundle") ||
        errorMessage.toLowerCase().includes("payment")
      ) {
        const goToPayment = window.confirm(
          `${errorMessage}. Would you like to go to the Profile page now?`
        );
        if (goToPayment) {
          navigate("/profile");
        }
      } else {
        alert(errorMessage);
      }
    } finally {
      setLoading((prev) => ({ ...prev, [index]: false }));
    }
  };

  const workshopsContainers = [
    {
      title: "Inside Spotify Wrapped: Data Visualization & ML in Action",
      date: "20th - 21st Jan 2026",
      club: "ISTE",
      img: partners[9],
      description:
        "Ever wondered how Spotify understands your music taste so well? This workshop explores the Machine Learning and Data Visualization techniques behind personalized platforms like Spotify.",
    },
    {
      title: "VR Bowling Game",
      date: "20th - 21st Jan 2026",
      club: "Project VARISE",
      img: partners[8],
      description:
        "Participants will work on a premade VR bowling game developed in Unity using the XR Interaction Toolkit. The project focuses on implementing and refining physics-based interactions, and realistic object response. By the end of the workshop, participants will have a functional VR bowling experience demonstrating their understanding of Unity VR fundamentals.",
    },
    {
      title: "The Reward Loop - The key to intelligence",
      date: "20th Jan 2026",
      club: "Project MANAS",
      img: partners[7],
      description:
        "This hands-on workshop covers everything from basic control algorithms to state-of-the-art robot learning. It explains how robots can learn complex behaviors through trial and error, just like humans do.",
    },
    {
      title: "Bruteforcing Workshop: How Hackers Bruteforce your password",
      date: "24th Jan 2026",
      club: "MIST",
      img: partners[1],
      description:
        "An interactive workshop that demonstrates how passwords are cracked from naive brute force to advanced tools like Hashcat and John the Ripper by progressively building a smarter password-cracking script. Participants learn the theory behind attacks, leaked-password intelligence, and modern optimization techniques while creating their own cracking tool.",
    },
    {
      title: "Introduction to Cloud through AWS",
      date: "21st -22nd Jan 2026",
      club: "AWS Cloud Club",
      img: partners[5],
      description:
        "Building a Face-Based Photo Organizer",
    },
    {
      title: "AI-Driven Generative Design System Using StyleGAN3",
      date: "22nd - 23rd Jan 2026",
      club: "ACM Manipal",
      img: partners[6],
      description:
        "Deep Canvas: An interactive AI design webapp that lets you sculpt, morph, and remix infinite photorealistic concepts in real-time with ease.",
    },

    {
      title: "Sentiment to Signal: An AI-Based Trading Decision System",
      date: "22nd - 23rd Jan 2026",
      club: "Finova",
      img: partners[4],
      description:
        "Build a prototype trading analytics system that ingests market prices and related news for a stock or crypto asset, applies sentiment analysis and technical indicators, and visualizes trends on a dashboard.",
    },
    {
      title: "App Dev in Flutter",
      date: "23rd Jan - 24th Jan 2026",
      club: "ISTExADG",
      img: partners[3],
      description:
        "SAFEHAVEN is an offline-first Flutter mobile app that provides critical emergency contacts, first-aid guidance, and safety checklists without internet access. It showcases robust offline data handling, dynamic UI state management, and crisis-focused UX design.",
    },
    {
      title: "OpenCV Workshop",
      date: "24th Jan 2026",
      club: "RUGVED",
      img: partners[2],
      description:
        "An AI-driven computer vision suite that enhances visibility in foggy or hazy scenes, tracks people in real time, and extracts actionable analytics through an interactive dashboard. The system improves surveillance accuracy and situational awareness in low-visibility environments.",
    },
    {
      title: "Stargazing and Astronomy",
      date: "Soon to be announced",
      club: "Astronomy Club",
      img: partners[0],
      description:
        "Learn the basics of stargazing, constellations, and telescope usage.",
    },
  ];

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
          <div className="mt-2">
            <div className="inline-block px-4 py-2 rounded-full bg-blue-900/80 text-white text-sm font-medium">
              Registration Deadline: 20th Jan 12:00 PM
            </div>
            {isPastDeadline && (
              <div className="mt-2 text-sm text-rose-400">Registration is closed.</div>
            )}
          </div>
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
                <div className="text-sm leading-relaxed mb-6 font-bold">
                  Club/Student Project: {workshop.club}
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                  <div className="text-blue-400 font-bold">{workshop.date}</div>

                  <button
                    onClick={() => handleRegister(idx)}
                    disabled={isLoading || (isPastDeadline && !isAlreadyRegistered)}
                    className={`
                      px-8 py-2 rounded-full text-white font-medium transition-all duration-300
                      ${
                        isUserLoggedIn && isAlreadyRegistered
                          ? "bg-green-600/20 text-green-400 border border-green-500/50"
                          : "bg-blue-600 hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)]"
                      }
                      ${isLoading ? "opacity-50 cursor-wait" : ""}
                      ${(isPastDeadline && !isAlreadyRegistered) ? "opacity-60 cursor-not-allowed bg-gray-600/40 hover:shadow-none" : ""}
                    `}
                  >
                    {isLoading
                      ? "..."
                      : (isPastDeadline && !isAlreadyRegistered)
                      ? "Registration Closed"
                      : isUserLoggedIn && isAlreadyRegistered
                      ? "✓ Selected — Unselect"
                      : "Select"}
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
