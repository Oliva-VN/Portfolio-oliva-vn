import {
  Blocks,
  Braces,
  Database,
  Palette,
  Server,
  Settings2,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

export interface Skill {
  name: string;
}

export interface SkillCategoryData {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
}

export const skillCategories: SkillCategoryData[] = [
  {
    title: "Frontend",
    icon: Blocks,
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Vue.js" },
      { name: "Angular" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "PHP" },
      { name: "Laravel" },
      { name: "NestJS" },
      { name: "Node.js" },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "Redis" },
    ],
  },
  {
    title: "Programming Languages",
    icon: Braces,
    skills: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "PHP" },
      { name: "Python" },
    ],
  },
  {
    title: "UI & Styling",
    icon: Palette,
    skills: [{ name: "Tailwind CSS" }, { name: "Ant Design" }],
  },
  {
    title: "Tools",
    icon: Settings2,
    skills: [
      { name: "Git" },
      { name: "Docker" },
      { name: "Linux" },
      { name: "VS Code" },
    ],
  },
  {
    title: "Other",
    icon: Waypoints,
    skills: [
      { name: "REST API" },
      { name: "JWT" },
      { name: "OAuth" },
      { name: "i18n" },
    ],
  },
];

export const softSkills = [
  "Problem Solving",
  "Logical Thinking",
  "Teamwork",
  "Communication",
  "Continuous Learning",
];

export const learningJourney = [
  {
    period: "The foundations",
    title: "Learning to think in code",
    description:
      "Building a strong base in programming fundamentals and logical thinking.",
  },
  {
    period: "Putting it into practice",
    title: "Making ideas real",
    description:
      "Turning what I learn into applications and exploring both sides of the stack.",
  },
  {
    period: "Growing as a developer",
    title: "Going deeper",
    description:
      "Improving how I design, build, and maintain dependable digital products.",
  },
  {
    period: "Always in progress",
    title: "Learning what’s next",
    description:
      "Staying curious, embracing new tools, and getting a little better every day.",
  },
];
