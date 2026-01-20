import { useEffect, useState, useRef } from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "../App.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getCurrentUser } from "../api/auth.js";

// Define the background image
const SPACE_BG = "starsbg.jpg";

const timelineItems = [
  { title: "Ideation", description: "Brainstorming and planning phase" },
  { title: "Design", description: "UI/UX and system architecture" },
  { title: "Development", description: "Core feature implementation" },
  { title: "Testing", description: "Bug fixes and performance tuning" },
  { title: "Launch", description: "Production deployment" },
];

const faqItems = [
  {
    question: "How long is the hackathon?",
    answer:
      "The hackathon lasts for 10 hours, from 8:00 AM to 6:00 PM. The day will include coding time, mini-games, and a final presentation session.",
  },
  {
    question: "How many people can be on a team?",
    answer: "Teams can consist of two to five participants.",
  },
  {
    question: "What are the mini-games, and how do they affect my score?",
    answer:
      "To add an element of excitement, we are adding an additional minigame concept.\nThe exact rules of the mini-games will be provided as and when the games occur.\n These minigames in totality will take up only fifteen minutes of your time.\n Winning these minigames can slightly boost your score, however preference will always be given to your app.",
  },
  {
    question: "Do we need to bring our own laptops?",
    answer:
      "Yes, each team must bring their own laptops and devices. The venue will provide internet access.",
  },
  {
    question: "What are the Prizes?",
    answer:
      "1st Place: ₹8,000\n2nd Place: ₹5,000\n3rd Place: ₹3,000\nCertificates of participation for all participants.",
  },
  {
    question: "How do I register for the hackathon?",
    answer: "Registration will commence on the AURORA website",
  },
];

function HackathonInfo() {
  const text = "DevSprint";
  const hackthonDate = new Date("2026-01-25");

  // --- Routing and Auth Logic ---
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    const handleAuthChange = () => setUser(getCurrentUser());
    window.addEventListener("authChange", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);
    return () => {
      window.removeEventListener("authChange", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  const handleJoinClick = () => {
    if (user) {
      // User is logged in -> Go to Team Management
      navigate("/hackathon-team");
    } else {
      // User is NOT logged in -> Go to Login
      navigate("/login");
    }
  };
  // ------------------------------

  // --- Parallax Background Logic ---
  const bgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        // Parallax scaling effect
        const scale = 1 + scrollY * 0.0002;
        bgRef.current.style.transform = `scale(${scale})`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // --------------------------------

  return (
    <>
      <Navbar />

      {/* Main Wrapper */}
      <div className="relative w-full min-h-screen overflow-x-hidden text-white font-['Inter'] flex flex-col items-center">
        {/* --- SPACE BACKGROUND LAYER --- */}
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
        {/* Dark Overlay for readability */}
        <div className="fixed inset-0 bg-black/40 pointer-events-none z-0"></div>

        {/* --- SPINNING BLOBS --- */}
        <div
          className="absolute md:-top-[650px] sm:-top-[800px] -top-[850px]
               w-[2000px] h-fit
               pointer-events-none
               z-0
               animate-[slide-down_1.1s_ease-out_forwards]"
        >
          <div
            className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                   bg-blue-400
                   rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                   opacity-80
                   shadow-[inset_60px_0_80px_rgba(0,0,0,0.25),inset_-60px_0_80px_rgba(0,0,0,0.25)]
                   animate-[spin-slow_40s_linear_infinite]"
          />
          <div
            className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                   bg-blue-600
                   rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                   opacity-80 rotate-30
                   shadow-[inset_50px_0_70px_rgba(0,0,0,0.22),inset_-50px_0_70px_rgba(0,0,0,0.22)]
                   animate-[spin-mid_28s_linear_infinite]"
          />
          <div
            className="absolute inset-0 m-auto w-[2000px] h-[2000px]
                   bg-blue-800
                   rounded-[42%_58%_60%_40%/45%_45%_55%_55%]
                   opacity-80 rotate-[-20deg]
                   shadow-[inset_40px_0_60px_rgba(0,0,0,0.2),inset_-40px_0_60px_rgba(0,0,0,0.2)]
                   animate-[spin-fast_18s_linear_infinite]"
          />
        </div>

        {/* --- MAIN CONTENT --- */}
        <div className="z-10 h-[90vh] flex flex-col justify-center items-center">
          <div className="h-10"></div>
          <div className="relative w-full">
            <h1 className="md:text-8xl sm:text-6xl text-4xl font-bold leading-tight text-center mb-2">
              {text.split("").map((char, i) => (
                <span
                  key={i}
                  className="inline-block opacity-0 animate-letter-blur"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </h1>
          </div>

          <p className="relative w-full text-center text-2xl my-4">
            Learn. Build. Compete.
          </p>

          <div className="relative flex flex-col items-center justify-center my-12">
            <button
              onClick={handleJoinClick}
              className="group relative z-20 px-12 py-4 rounded-full
          text-white font-bold text-xl md:text-2xl
          bg-linear-to-b from-blue-600 via-blue-800 to-blue-950
          shadow-[0_0_30px_rgba(37,99,235,0.6)]
          border-t border-blue-400/50
          hover:shadow-[0_0_50px_rgba(98,93,81,0.8)]
          hover:border-2
          hover:border-[rgba(119,116,108,0.8)]
          hover:bg-linear-to-b hover:from-gray-400 hover:via-black hover:to-gray-600
          transition-all duration-100 ease-in-out mb-16 cursor-pointer"
            >
              Manage Team
            </button>
            <div className="mt-4 flex flex-col items-center">
              <div className="inline-block px-4 py-2 rounded-full bg-blue-900/80 text-white text-xl font-medium">
                Registration Deadline: 23rd Jan 11:59 PM 
              </div>
              <div className="mt-1 text-xs text-gray-300">Please complete your team registration before the deadline.</div>
            </div>
          </div>
        </div>
        {/* --- ADDITIONAL INFO SECTION --- */} 
        

        <div className="relative z-10 w-full flex justify-center">
          <PrizePodium />
        </div>

        <h1 className="relative z-10 text-6xl w-full text-center font-bold my-10">
          Countdown
        </h1>

        <div className="relative z-10 w-full flex justify-center">
          <Countdown targetDate={hackthonDate} />
        </div>

        <div className="relative z-10 w-full h-40" />

        <div className="relative z-10 w-full flex justify-center">
          <Timeline />
        </div>

        <h1 className="relative z-10 text-6xl w-full text-center font-bold my-6">
          FAQ
        </h1>

        <p className="relative z-10 text-2xl w-full text-center">
          Get answers to your questions!
        </p>

        <div className="relative z-10 w-full h-20" />

        <div className="relative z-10 w-full flex justify-center">
          <FAQ items={faqItems} />
        </div>

        <div className="relative z-10 w-full h-10" />
      </div>
      <Footer />
    </>
  );
}

// --- Helper Functions (Unchanged) ---

function getTimeLeft(targetDate) {
  const total = targetDate - new Date().getTime();

  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));

  return { days, hours, minutes, seconds };
}

function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeLeft(new Date(targetDate).getTime())
  );

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex flex-col items-center gap-4 sm:gap-6">
      {/* TIMER */}
      <div
        className="
          grid grid-cols-2 gap-3
          sm:flex sm:items-center sm:gap-2
          text-center
          bg-white/25
          p-3 sm:p-5 md:p-6
          rounded-xl sm:rounded-2xl
        "
      >
        <TimeBox label="Days" value={timeLeft.days} />
        <p className="hidden sm:block text-4xl md:text-5xl mx-2">:</p>

        <TimeBox label="Hrs" value={timeLeft.hours} />
        <p className="hidden sm:block text-4xl md:text-5xl mx-2">:</p>

        <TimeBox label="Mins" value={timeLeft.minutes} />
        <p className="hidden sm:block text-4xl md:text-5xl mx-2">:</p>

        <TimeBox label="Secs" value={timeLeft.seconds} />
      </div>

      {/* DATE + TIME */}
      <div
        className="
          px-4 sm:px-6 py-2
          rounded-full
          bg-blue-900/30
          border border-blue-400/30
          text-blue-200
          text-sm sm:text-base md:text-lg
          font-medium tracking-wide
          text-center
        "
      >
        25th Jan 2026 • 7:00 AM – 7:00 PM
      </div>
    </div>
  );
}

function TimeBox({ label, value }) {
  return (
    <div className="min-w-[90px] py-6 rounded-2xl bg-white">
      <div className="text-5xl text-black font-extrabold tabular-nums">
        {String(value).padStart(2, "0")}
      </div>
      <div className="text-base text-gray-600 uppercase tracking-widest mt-1">
        {label}
      </div>
    </div>
  );
}

function FAQ({ items }) {
  const [openIndexes, setOpenIndexes] = useState([]);

  const toggle = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="max-w-2xl mx-auto p-2 bg-[#07112b] rounded-2xl">
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);

        return (
          <div
            key={index}
            className={`py-6  border-gray-600 ${
              index == items.length - 1 ? "border-b-0" : "border-b"
            }`}
          >
            <button
              onClick={() => toggle(index)}
              className="flex items-start gap-4 w-full text-left cursor-pointer"
            >
              {/* Plus icon */}
              <span
                className={`mt-1 transition-transform duration-300 ${
                  isOpen ? "rotate-45" : "rotate-0"
                }`}
              >
                <Plus className="w-7 h-7 text-blue-600" />
              </span>

              {/* Question */}
              <span className="text-3xl font-medium text-white">
                {item.question}
              </span>
            </button>

            {/* Answer */}
            <div
              className={`pl-10 grid transition-all duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 mt-3"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden text-gray-300 leading-relaxed">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TimelineCard({ item, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative w-full flex justify-center">
      {/* Connector dot */}
      <span className="absolute left-1/2 md:top-6 -top-6 -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full z-10" />

      <div
        className={`
          w-full md:w-[47%] m-1 p-6 bg-white/10 backdrop-blur-md border-gray-500/30 border rounded-xl shadow-lg
          transition-all duration-700 ease-out
          ${isLeft ? "md:mr-auto" : "md:ml-auto"}
          ${
            visible
              ? "opacity-100 translate-x-0"
              : isLeft
              ? "-translate-x-24 opacity-0"
              : "translate-x-24 opacity-0"
          }
        `}
      >
        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
        <p className="mt-2 text-gray-300">{item.description}</p>
      </div>
    </div>
  );
}

function Timeline() {
  return (
    <section className="relative py-24 bg-none">
      {/* Vertical center line */}
      <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gray-500/50 -translate-x-1/2" />

      <div className="max-w-5xl mx-auto space-y-40 px-4">
        {timelineItems.map((item, index) => (
          <TimelineCard key={index} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

function Podium({ height, bg, label, prize, delay, text }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="relative flex-1 h-full flex flex-col justify-end items-center">
      {/* Prize text */}
      <span
        className={`
          mb-4 ${text} font-semibold
          transition-all duration-700
          ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        `}
        style={{ transitionDelay: delay }}
      >
        {prize}
      </span>

      {/* Podium block */}
      <div
        ref={ref}
        className={`
          w-full rounded-t-2xl ${bg}
          flex items-center justify-center
          shadow-2xl
          origin-bottom
          transition-transform
          duration-700 ease-out
          ${show ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}
          `}
        style={{
          height,
          transitionDelay: delay,
        }}
      >
        <span className="text-4xl md:text-5xl font-extrabold text-white drop-shadow">
          {label}
        </span>
      </div>
    </div>
  );
}

function PrizePodium() {
  return (
    <section className="py-28 flex justify-center sm:scale-100 scale-75">
      {/* Square container with REAL height */}
      <div
        className="
          w-full max-w-4xl
          aspect-square
          bg-white/10 backdrop-blur-sm
          rounded-3xl border border-white/20
          p-8 md:p-12
          flex items-end
        "
        style={{ minHeight: "480px" }}
      >
        <div className="absolute font-['Instrument_Serif'] top-4 left-1/2 -translate-x-1/2 text-5xl font-bold text-white">
          Prize Pool
        </div>
        <div className="flex w-full h-full gap-6">
          {/* 🥈 Second */}
          <Podium
            height="55%"
            bg="bg-gradient-to-t from-gray-400/90 to-gray-200/90"
            label="2nd"
            prize="₹5,000"
            delay="0ms"
            text="text-gray-200"
          />

          {/* 🥇 First */}
          <Podium
            height="80%"
            bg="bg-gradient-to-t from-yellow-400/95 to-yellow-200/95"
            label="1st"
            prize="₹8,000"
            delay="0ms"
            text="text-yellow-200"
          />

          {/* 🥉 Third */}
          <Podium
            height="45%"
            bg="bg-gradient-to-t from-amber-700/95 to-amber-500/95"
            label="3rd"
            prize="₹3,000"
            delay="0ms"
            text="text-amber-500"
          />
        </div>
      </div>
    </section>
  );
}

export default HackathonInfo;
