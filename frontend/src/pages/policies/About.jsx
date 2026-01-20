import React, { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Target,
  Code,
  Shield,
  Zap,
  Users,
  Cpu,
  Palette,
  Terminal,
} from "lucide-react";

const SPACE_BG = "starsbg.jpg";

// --- TEAM DATA CONFIGURATION ---
// Ensure images are placed in: public/abouts/
const TEAM_MEMBERS = {
  board: [
    {
      name: "Abhinav Kumar",
      line: "Salut! Bonjour",
      image: "/abouts/abhinav.jpeg", 
    },
    {
      name: "Pranav Kumar",
      line: "Nah I'd win",
      image: "/abouts/pranav.jpeg",
    },
    {
      name: "Navaneeth Suresh",
      line: "The Office, season 7, episode 19 14:45",
      image: "/abouts/navaneeth.jpeg",
    },
    {
      name: "Hrithiq Gupta",
      line: "I have a habit of calling it curiosity, but somehow it always escalates into a full-blown project.",
      image: "/abouts/hrithiq.jpeg",
    },
    {
      name: "Tanvi Gupta",
      line: "1k common group chats is the goal",
      image: "/abouts/tanvi.jpeg",
    },
    {
        name: "Mayank Kejariwal",
        line: "I dont have my single pictures",
        image: "/abouts/mayank.jpeg",
    },
    {
        name: "Pranav Kasliwal",
        line: "Chill hai bro",
        image: "/abouts/kasliwal.jpeg",
    },
    {
      name: "Mohammed Danish Uppin",
      line: "I like shawarma",
      image: "/abouts/danish.jpeg",
    },
    {
        name: "Vasavi A Saralaya",
        line: "Quiet outside, storm inside - but we keep going",
        image: "/abouts/vasavi.jpeg",
    },
    {
        name: "Sonaksh Jain",
        line: "Good ideas, better execution.",
        image: "/abouts/sonaksh.jpeg",
    },
    {
      name: "Hansika Abhiraj",
      line: "Running on coffee",
      image: "/abouts/hansika.jpeg",
    },
    {
      name: "Mehul Kaushik",
      line: "Im Batman",
      image: "/abouts/mehul.jpeg",
    },
    {
      name: "Atharv Sharma",
      line: "Yehi lagade phir",
      image: "/abouts/atharv.jpeg",
    }

  ],
  dev: [
    {
        name: "Sumeet",
        line: "Full-Stack Tester",
        image: "/abouts/sumeet.jpeg",
      },
      {
        name: "Mohammad Arsh",
        line: "I tried to git commit to her, but she put me in .gitignore",
        image: "/abouts/arsh.jpeg",
      },
    {
        name: "Pravar Singh",
        line: "git push origin main",
        image: "/abouts/pravar.jpeg",
      },
      {
        name: "Divij Manchanda",
        line: "I solve DSA in C++, wrestle Git branches daily, and still wonder why my Tailwind div is full-width",
        image: "/abouts/divij.jpeg",
      },
    {
      name: "Tanseer Ahmad",
      line: "Used to play Minecraft Java on pentium",
      image: "/abouts/tanseer.jpg",
    },
    {
        name: "Powel Lawrence Lewis",
        line: "Tea-powered tech vigilante",
        image: "/abouts/powel.jpeg",
      },
      {
        name: "M Md Muizz Ahmed",
        line: "Football and Programming are alike, everyone remembers the goal, but it’s the build-up that makes it special",
        image: "/abouts/muiz.jpeg",
      },
    {
      name: "Arkadeep Das",
      line: "I find sustenance in a little bit of solitude each day",
      image: "/abouts/arkadeep.jpeg",
    },
    {
      name: "Viraj Rahul Gupta",
      line: "Ya toh win hai ya toh learn hai",
      image: "/abouts/viraj.jpeg",
    },
    {
      name: "Prayatshu",
      line: "Sultan ka ghee khatam hochuka hai",
      image: "/abouts/prayatshu.jpeg",
    },

  ],
  design: [
    {
        name: "Samyak Jain",
        line: "We are Charlie Kirk",
        image: "/abouts/samyak.jpeg",
      },
    {
      name: "Aarav Sadhu",
      line: "Not a mossad agent",
      image: "/abouts/aarav.jpeg",
    },
    {
        name: "Rohit Nema",
        line: "Brain tabs: too many open",
        image: "/abouts/rohit.jpeg",
      },
      {
        name: "Trusha Sohoni",
        line: "Surviving, but at what cost",
        image: "/abouts/trusha.jpeg",
      },
      {
        name: "Vibha Bhat",
        line: "Trusting the process (and Chatgpt)",
        image: "/abouts/vibha.jpeg",
      },
      {
        name: "Aaryadurga Bhat",
        line: "Confunded",
        image: "/abouts/aaryad.jpeg",
      },
      {
        name: "Yana Agarwal",
        line: "Death by Canva",
        image: "/abouts/yana.jpeg",
      }
  ],
  ml: [
    {
      name: "Mithil S",
      line: "My brain runs on RAG ~ Retrieve And Guess. That’s how I survive convos :)",
      image: "/abouts/mithil.jpeg",
    },
    {
      name: "Bhuvi Sanga",
      line: "Was it .length, .length() or len()?",
      image: "/abouts/bhuvi.jpeg",
    },
    {
      name: "Aayush Kumar Singh",
      line: "Constantly training myself like an ML model…with occasional overfitting to coffee",
      image: "/abouts/aayush.jpeg",
    },
    {
      name: "Medhavi Mehta",
      line: "Minions Tonight We Steal The Moon",
      image: "/abouts/medhavii.jpeg",
    }
  ],
};

const AboutUs = () => {
  const bgRef = useRef(null);

  // --- Parallax Background Logic ---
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

  return (
    <>

      <div className="relative w-full min-h-screen overflow-x-hidden text-white font-['Inter'] flex flex-col items-center">
        {/* --- BACKGROUND LAYERS --- */}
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
        <div className="fixed inset-0 bg-black/40 pointer-events-none z-0"></div>

        {/* --- SPINNING BLOBS --- */}
        <div className="absolute md:-top-[650px] sm:-top-[800px] -top-[850px] w-[2000px] h-fit pointer-events-none z-0 animate-[slide-down_1.1s_ease-out_forwards]">
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-400 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 shadow-[inset_60px_0_80px_rgba(0,0,0,0.25),inset_-60px_0_80px_rgba(0,0,0,0.25)] animate-[spin-slow_40s_linear_infinite]" />
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-600 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-30 shadow-[inset_50px_0_70px_rgba(0,0,0,0.22),inset_-50px_0_70px_rgba(0,0,0,0.22)] animate-[spin-mid_28s_linear_infinite]" />
          <div className="absolute inset-0 m-auto w-[2000px] h-[2000px] bg-blue-800 rounded-[42%_58%_60%_40%/45%_45%_55%_55%] opacity-80 rotate-[-20deg] shadow-[inset_40px_0_60px_rgba(0,0,0,0.2),inset_-40px_0_60px_rgba(0,0,0,0.2)] animate-[spin-fast_18s_linear_infinite]" />
        </div>

        {/* --- MAIN CONTENT --- */}
        <div className="relative z-10 w-full max-w-7xl px-4 py-24 pt-40 flex flex-col items-center gap-20">
          
          {/* Header */}
          <div className="text-center animate-fade-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight drop-shadow-lg">
              About Us
            </h1>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Innovating at the intersection of technology and creativity.
            </p>
          </div>

          {/* --- INFO SECTIONS --- */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-up delay-100">
            {/* Who We Are */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 flex flex-col justify-center shadow-2xl">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Users className="text-blue-400" size={32} />
                Who We Are
              </h2>
              <p className="text-gray-200 text-lg leading-relaxed">
                <strong className="text-blue-400">ISTE Manipal</strong> (Indian
                Society for Technical Education) is the official technical
                student chapter at the Manipal Institute of Technology. We are a
                multi-domain technical club dedicated to fostering technical
                growth through workshops, hackathons, and mentorship.
              </p>

              <div className="mt-8 pt-8 border-t border-white/10">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <Target className="text-emerald-400" size={24} /> Our Mission
                </h3>
                <p className="text-gray-300">
                  To bridge the gap between academic learning and industry
                  standards by providing students with opportunities to build,
                  compete, and learn.
                </p>
              </div>
            </div>

            {/* What is Aurora */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <Zap className="text-yellow-400" size={32} />
                About Aurora
              </h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                <strong className="text-yellow-400">Aurora</strong> is our
                flagship technical fest designed to challenge students and spark
                innovation.
              </p>

              <div className="grid gap-4">
                <EventCard
                  icon={<Code size={20} />}
                  title="Hackathon"
                  desc="Intensive coding marathons to solve real-world problems."
                  color="bg-blue-500/20 text-blue-300"
                />
                <EventCard
                  icon={<Shield size={20} />}
                  title="CTF"
                  desc="Cybersecurity challenges for aspiring ethical hackers."
                  color="bg-purple-500/20 text-purple-300"
                />
                <EventCard
                  icon={<Cpu size={20} />}
                  title="Workshops"
                  desc="Hands-on learning sessions on the latest technologies."
                  color="bg-emerald-500/20 text-emerald-300"
                />
              </div>
            </div>
          </div>

          {/* --- MEET THE TEAM SECTION --- */}
          <div className="w-full flex flex-col gap-16 animate-fade-up delay-200">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-['Instrument_Serif'] font-bold text-white mb-4">
                Meet The Team
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
              <p className="text-gray-300 mt-4">The minds behind the magic.</p>
            </div>

            {/* Board Members */}
            <TeamCategory
              title="Board"
              icon={<Users size={24} />}
              members={TEAM_MEMBERS.board}
            />

            {/* Dev Team */}
            <TeamCategory
              title="Dev Team"
              icon={<Terminal size={24} />}
              members={TEAM_MEMBERS.dev}
            />

            {/* Design Team */}
            <TeamCategory
              title="Design Team"
              icon={<Palette size={24} />}
              members={TEAM_MEMBERS.design}
            />

            {/* ML Team */}
            <TeamCategory
              title="ML Team"
              icon={<Cpu size={24} />}
              members={TEAM_MEMBERS.ml}
            />
          </div>
        </div>
      </div>
    </>
  );
};

/* --- SUB-COMPONENTS --- */

function EventCard({ icon, title, desc, color }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
      <div className={`p-3 rounded-lg ${color}`}>{icon}</div>
      <div>
        <h3 className="font-bold text-white">{title}</h3>
        <p className="text-sm text-gray-400">{desc}</p>
      </div>
    </div>
  );
}

function TeamCategory({ title, icon, members }) {
  return (
    <div className="w-full">
      <div className="flex items-center gap-3 mb-10 border-b border-white/10 pb-4">
        <div className="p-2 bg-white/10 rounded-lg text-blue-400">{icon}</div>
        <h3 className="text-3xl font-bold text-white">{title}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map((member, index) => (
          <div
            key={index}
            className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 shadow-xl"
          >
            <div className="flex flex-col items-center text-center">
              {/* Bigger Image Container */}
              <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-white/10 group-hover:border-blue-400/50 transition-colors shadow-2xl">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <h4 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors mb-3">
                {member.name}
              </h4>
              
              {/* Quirky Line */}
              <div className="relative">
                <p className="text-base text-gray-300 italic font-medium leading-relaxed">
                  "{member.line}"
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AboutUs;