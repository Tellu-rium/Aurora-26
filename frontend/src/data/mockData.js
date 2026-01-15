export const mockWorkshops = [
    {
      title: "Inside Spotify Wrapped: Data Visualization & ML in Action",
      date: "20th - 21st Jan 2026",
      club: "ISTE",
      img: "https://picsum.photos/id/1011/400/250",
      description: "Ever wondered how Spotify understands your music taste so well? This workshop explores the Machine Learning and Data Visualization techniques behind personalized platforms like Spotify." 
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
      date: "22nd - 23rd Jan 2026",
      club: "ACM Manipal",
      img: "https://picsum.photos/id/1039/400/250",
      description: "Generate high-fidelity designs with StyleGAN3 and refine pipelines." 
    },
    {
      title: "Introduction to Cloud through AWS",
      date: "21st - 22nd Jan 2026",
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
    },
    {
      title: "Stargazing and Astronomy",
      date: "Soon to be announced",
      club: "Astronomy Club",
      img: "https://picsum.photos/id/1084/400/250",
      description: "Learn the basics of stargazing, constellations, and telescope usage." 
    }
  ];

// ----------------- Compatibility exports -----------------
// Some pages import these names from '@/data/mockData'. Keep them exported.

  // export const mockWorkshops = [
  // ];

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
