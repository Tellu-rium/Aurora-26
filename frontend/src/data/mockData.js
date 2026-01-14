// Mock current user
export const mockUser = {
  id: "user-001",
  fullName: "Prayatshu Misra",
  username: "prayatshu_misra2005",
  email: "pm@example.com",
  collegeId: "PM123",
  paymentStatus: {
    workshops: true,
    ctf: true,
    hackathon: false,
  },
  workshops: ["ws-001", "ws-002"],
  speaker: "speaker-001",
};

// Mock workshops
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

// Mock events
export const mockEvents = [
  {
    id: "evt-001",
    title: "Capture The Flag",
    type: "ctf",
    date: "20-01-2026",
    registrations: 156,
    maxCapacity: 200,
    description: "Test your hacking skills in this cybersecurity challenge",
  },
  {
    id: "evt-002",
    title: "Code Sprint Hackathon",
    type: "hackathon",
    date: "22-01-2026",
    registrations: 89,
    maxCapacity: 150,
    description: "24-hour coding marathon to build innovative solutions",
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

// Admin credentials
export const ADMIN_CREDENTIALS = {
  email: "admin@events.com",
  password: "admin123",
};
