export const workshopsContainers = [
    {
      title: "Machine Learning",
      date: "20th - 21st Jan 2026",
      club: "ISTE",
      img: "https://picsum.photos/id/1011/400/250",
      description: "Hands-on ML workflows: data prep, model training, and deployment." 
    },
    {
      title: "XR Forge: VR Game Development",
      date: "20th - 21st Jan 2026",
      club: "Project VARISE",
      img: "https://picsum.photos/id/1025/400/250",
      description: "Build an interactive VR mini-game using Unity and XR tooling."
    },
    {
      title: "The Reward Loop - The key to intelligence",
      date: "20th Jan 2026",
      club: "Project MANAS",
      img: "https://picsum.photos/id/1005/400/250",
      description: "Explore reinforcement learning principles and practical experiments." 
    },
    {
      title: "AI-Driven Generative Design System Using StyleGAN3",
      date: "21st - 22nd Jan 2026",
      club: "ACM Manipal",
      img: "https://picsum.photos/id/1039/400/250",
      description: "Generate high-fidelity designs with StyleGAN3 and refine pipelines." 
    },
    {
      title: "Introduction to Cloud through AWS",
      date: "22nd -23rd Jan 2026",
      club: "AWS Cloud Club",
      img: "https://picsum.photos/id/1043/400/250",
      description: "Fundamentals of AWS: EC2, S3, IAM, and simple deployment patterns." 
    },
    {
      title: "MarketMind-AI-Powered Market Intelligence",
      date: "22nd - 23rd Jan 2026",
      club: "Finova",
      img: "https://picsum.photos/id/1050/400/250",
      description: "Use AI to extract insights from market data and build dashboards." 
    },
    {
      title: "App Dev in Flutter",
      date: "23rd Jan - 24th Jan 2026",
      club: "ISTExADG",
      img: "https://picsum.photos/id/1062/400/250",
      description: "Create cross-platform UI and state management with Flutter." 
    },
    {
      title: "OpenCV Workshop",
      date: "24th Jan 2026",
      club: "RUGVED",
      img: "https://picsum.photos/id/1074/400/250",
      description: "Hands-on image processing and simple CV pipelines with OpenCV." 
    },
    {
      title: "Docker and Kubernetes",
      date: "20th - 21st Jan 2026",
      club: "MIST",
      img: "https://picsum.photos/id/1084/400/250",
      description: "Build and connect embedded prototypes; sensors, actuators, and cloud." 
    }
  ];

// ----------------- Compatibility exports -----------------
// Some pages import these names from '@/data/mockData'. Keep them exported.

export const mockWorkshops = [
  {
    id: "ws-001",
    title: "Web Development Fundamentals",
    date: "19-01-2026",
    time: "10:00 AM",
    speaker: "Pranav Kumar",
    capacity: 50,
    registrations: 42,
    description: "Learn the basics of HTML, CSS, and JavaScript",
  },
  {
    id: "ws-002",
    title: "React & Modern Frontend",
    date: "20-01-2026",
    time: "2:00 PM",
    speaker: "Abhinav Kumar",
    capacity: 40,
    registrations: 38,
    description: "Build dynamic web apps with React",
  },
  {
    id: "ws-003",
    title: "Cloud Computing Essentials",
    date: "21-01-2026",
    time: "11:00 AM",
    speaker: "Prayatshu Misra",
    capacity: 35,
    registrations: 28,
    description: "Introduction to AWS and cloud services",
  },
  {
    id: "ws-004",
    title: "Cybersecurity Basics",
    date: "20-01-2026",
    time: "3:00 PM",
    speaker: "Prayatshu Misra",
    capacity: 45,
    registrations: 45,
    description: "Learn to protect digital assets",
  },
  {
    id: "ws-005",
    title: "Cybersecurity Basics",
    date: "20-01-2026",
    time: "3:00 PM",
    speaker: "Prayatshu Misra",
    capacity: 45,
    registrations: 45,
    description: "Learn to protect digital assets",
  },
  {
    id: "ws-006",
    title: "Cybersecurity Basics",
    date: "20-01-2026",
    time: "3:00 PM",
    speaker: "Prayatshu Misra",
    capacity: 45,
    registrations: 45,
    description: "Learn to protect digital assets",
  },
  {
    id: "ws-007",
    title: "Cybersecurity Basics",
    date: "20-01-2026",
    time: "3:00 PM",
    speaker: "Prayatshu Misra",
    capacity: 45,
    registrations: 45,
    description: "Learn to protect digital assets",
  },
  {
    id: "ws-008",
    title: "Cybersecurity Basics",
    date: "20-01-2026",
    time: "3:00 PM",
    speaker: "Prayatshu Misra",
    capacity: 45,
    registrations: 45,
    description: "Learn to protect digital assets",
  },
];

export const mockEvents = [
  {
    id: "ctf",
    type: "ctf",
    title: "CTF",
    date: "2026-01-21",
    maxCapacity: 200,
    description: "Capture the Flag (team size 1-2).",
  },
  {
    id: "hackathon",
    type: "hackathon",
    title: "Hackathon",
    date: "2026-01-20",
    maxCapacity: 150,
    description: "24-hour team hackathon.",
  },
];

export const mockUser = []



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
