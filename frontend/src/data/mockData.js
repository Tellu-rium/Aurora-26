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

export const mockWorkshops = workshopsContainers.map((w, idx) => ({
  id: `workshop${idx + 1}`,
  title: w.title,
  date: w.date,
  time: w.time || "",
  speaker: w.speaker || w.club || "",
  club: w.club,
  img: w.img,
  description: w.description,
  capacity: 50,
  registrations: 0,
}));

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

export const mockAllUsers = [];

export const mockSpeakers = [];

export const ADMIN_CREDENTIALS = {
  email: "admin@events.com",
  password: "admin123",
};