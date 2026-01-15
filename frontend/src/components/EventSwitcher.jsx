import React, { useState } from "react";
import { Link } from "react-router-dom";

const Hack = "/hacka.JPG";
const Work = "/worka.JPG";
const Speak = "/speaka.JPG";
const CT = "/ctfa.JPG";

const EventSwitcher = () => {
  const [activeTab, setActiveTab] = useState("workshops");

  const tabs = [
    { id: "workshops", label: "Workshops" },
    { id: "speakers", label: "Speaker Session" },
    { id: "hackathon", label: "Hackathons" },
    { id: "ctf", label: "CTF" },
  ];

  const contentData = {
    workshops: {
      title: "Workshops",
      description:
        "Join our hands-on workshops to learn new skills and techniques. Our expert instructors will guide you through practical exercises and real-world applications.",
      image: Work,
      path: "/workshops",
    },
    speakers: {
      title: "Speaker Session",
      description:
        "A real journey from engineering to global finance — skills, mindset, and career clarity.",
      image: Speak,
      path: "/speakers",
    },
    hackathon: {
      title: "Hackathons",
      description:
        "Compete in intense 12 hour coding challenge to build innovative solutions and win amazing prizes.",
      image: Hack,
      path: "/hackathon",
    },
    ctf: {
      title: "CTF (Capture The Flag)",
      description:
        "Test your cybersecurity skills in our treaure hunt style CTF challenges ranging from cryptography to reverse engineering",
      image: CT,
      path: "/ctf",
    },
  };

  const activeContent = contentData[activeTab];

  return (
    <div className="py-20 px-4 relative z-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-center gap-2 md:gap-4 mb-12 bg-black/30 p-2 rounded-2xl md:rounded-full backdrop-blur-sm border border-white/10 mx-auto max-w-xs md:max-w-3xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-xl md:rounded-full font-['Inter'] font-medium transition-all duration-300 w-full md:w-auto text-center ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)]"
                : "text-blue-200 hover:text-white hover:bg-white/10"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center justify-center relative">
        <button
          className="hidden lg:block relative text-2xl left-0 p-3 rounded-full mr-1 bg-transparent border border-white/20 z-20 hover:text-white hover:bg-blue-400/50 transition"
          onClick={() =>
            setActiveTab(
              tabs[
                (tabs.findIndex((t) => t.id === activeTab) - 1 + tabs.length) %
                  tabs.length
              ].id
            )
          }
        >
          &lt;
        </button>

        <div className="w-full lg:w-1/2 h-[300px] md:h-[450px] rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.3)] relative group">
          <img
            src={activeContent.image}
            alt={activeContent.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>
          <h3 className="absolute bottom-6 left-6 font-['Instrument_Serif'] text-3xl text-white">
            {activeContent.title}
          </h3>
        </div>

        <div className="w-full lg:w-5/12 bg-black/40 md:bg-white/5 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 relative">
          <p className="font-['Inter'] font-medium text-lg text-blue-100 leading-relaxed mb-8">
            {activeContent.description}
          </p>
          <Link
            to={activeContent.path}
            className="inline-block px-8 py-3 bg-white text-black font-['Inter'] font-bold rounded-lg hover:bg-blue-100 transition-all"
          >
            Learn More
          </Link>
        </div>

        <button
          className=" hidden lg:block text-2xl relative ml-1 right-0 p-3 rounded-full bg-transparent border border-white/20  hover:bg-blue-400/50 hover:text-white transition"
          onClick={() =>
            setActiveTab(
              tabs[
                (tabs.findIndex((t) => t.id === activeTab) + 1) % tabs.length
              ].id
            )
          }
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default EventSwitcher;
