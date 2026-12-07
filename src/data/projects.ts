export type ProjectCategory = "Full-stack" | "Frontend" | "Backend";

export interface ProjectData {
  slug: string;
  title: string;
  artwork: "booking" | "commerce";
  category: ProjectCategory;
  summary: string;
  overview: string;
  technologies: string[];
  features: string[];
  integrations?: string[];
  role?: string;
  period?: string;
  teamSize?: number;
  featured: boolean;
  problemStatement: string;
  objectives: string[];
  responsibilities?: string[];
  technicalChallenges?: string[];
  solutions?: string[];
  repositoryUrl?: string;
  demoUrl?: string;
}

export const projects: ProjectData[] = [
  {
    slug: "peakpool-online-booking",
    title: "PeakPool Online Booking & Scheduling",
    artwork: "booking",
    category: "Full-stack",
    summary:
      "An online booking and scheduling platform with tools for managing bookings, teams, and matches.",
    overview:
      "PeakPool brings online booking management together with team scheduling, match scheduling, and match history.",
    technologies: ["PHP", "Laravel", "MySQL", "Redis", "JWT"],
    features: [
      "Booking management",
      "Team scheduling",
      "Match scheduling",
      "Match history",
    ],
    role: "Backend Developer",
    period: "February 2025 – January 2026",
    teamSize: 5,
    featured: true,
    problemStatement:
      "The platform brings booking management and match-related scheduling into one online service.",
    objectives: [
      "Support online booking management.",
      "Provide team and match scheduling.",
      "Keep a history of matches.",
    ],
    responsibilities: ["Backend Developer on a five-developer team."],
    technicalChallenges: [],
    solutions: [],
  },
  {
    slug: "ecommerce-application",
    title: "E-commerce Application",
    artwork: "commerce",
    category: "Full-stack",
    summary:
      "An e-commerce application covering product browsing, shopping carts, and order management.",
    overview:
      "This application includes product browsing, shopping cart, and order management, with GHTK shipping integration and Zalo OTP.",
    technologies: ["Next.js", "React", "TypeScript"],
    features: ["Product browsing", "Shopping cart", "Order management"],
    integrations: ["GHTK shipping integration", "Zalo OTP"],
    featured: true,
    problemStatement:
      "The application brings product discovery, cart management, and order management together.",
    objectives: [
      "Support product browsing.",
      "Provide shopping cart functionality.",
      "Support order management.",
      "Integrate GHTK shipping and Zalo OTP.",
    ],
    technicalChallenges: [],
    solutions: [],
  },
];

export const projectTechnologies = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "PHP",
  "Laravel",
  "NestJS",
  "MySQL",
  "Redis",
  "Tailwind CSS",
  "Ant Design",
];
