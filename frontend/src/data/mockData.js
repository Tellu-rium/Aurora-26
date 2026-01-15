import { partners } from "../components/PartnersCarousel";

export const mockWorkshops = [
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
      date: "20th - 21st Jan 2026",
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

// ----------------- Compatibility exports -----------------
// Some pages import these names from '@/data/mockData'. Keep them exported.

  // export const mockWorkshops = [
  // ];

export const mockUser = []



// Mock Events (Hackathon & CTF)
export const mockEvents = [
  {
    id: "evt-001",
    title: "Capture The Flag (CTF)",
    date: "24th Jan 2026",
    type: "ctf",
    maxCapacity: 100,
    registrations: 45,
    description: "A cybersecurity competition where participants solve security challenges to find 'flags'.",
  },
  {
    id: "evt-002",
    title: "Aurora Hackathon",
    date: "25th - 26th Jan 2026",
    type: "hackathon",
    maxCapacity: 200,
    registrations: 120,
    description: "A 24-hour coding marathon to build innovative solutions for real-world problems.",
  },
];

// Mock speakers
export const mockSpeakers = [
  {
    id: "speaker-001",
    name: "Satya Nadella",
    details: "AI/ML Expert from Google",
  },
  {
    id: "speaker-002",
    name: "Elon Musk",
    details: "Cybersecurity Lead at Microsoft",
  },
  {
    id: "speaker-003",
    name: "Jeff Bezos",
    details: "Full-stack Developer at Meta",
  },
];

// Mock all users (for admin)
export const mockAllUsers = [
  mockUser,
  {
    id: "user-002",
    fullName: "Diddy",
    username: "yo_diddy",
    email: "diddy@example.com",
    collegeId: "DIDDY2026",
    workshopPaid: true,
    workshops: ["ws-001", "ws-003"],
    ctf: true,
    hackathon: true,
  },
  {
    id: "user-003",
    fullName: "Diddy2",
    username: "yo_diddy2",
    email: "diddy2@example.com",
    collegeId: "DIDDY2024",
    workshopPaid: false,
    workshops: [],
    ctf: false,
    hackathon: false,
  },
  {
    id: "user-004",
    fullName: "Diddy3",
    username: "yo_diddy3",
    email: "diddy3@example.com",
    collegeId: "DIDDY2022",
    workshopPaid: true,
    workshops: ["ws-002", "ws-004"],
    ctf: true,
    hackathon: false,
  },
  {
    id: "user-005",
    fullName: "Diddy4",
    username: "yo_diddy4",
    email: "diddy4@example.com",
    collegeId: "DIDDY2023",
    workshopPaid: true,
    workshops: ["ws-001", "ws-002", "ws-003"],
    ctf: false,
    hackathon: true,
  },
];

export const ADMIN_CREDENTIALS = {
  email: "admin@events.com",
  password: "admin123",
};
