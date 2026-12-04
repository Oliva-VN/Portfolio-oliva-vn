import {
  Braces,
  Code2,
  Component,
  Database,
  Rocket,
  Server,
  type LucideIcon,
} from "lucide-react";

export interface ExerciseCategoryData {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  completedCount?: number;
}

export interface ExerciseData {
  id: string;
  categoryId: string;
  title: string;
  technologies: string[];
  description: string;
  repositoryUrl?: string;
  demoUrl?: string;
}

export const exerciseCategories: ExerciseCategoryData[] = [
  {
    id: "leetcode",
    title: "LeetCode Challenges",
    description:
      "Practice breaking down focused problems and finding clear, efficient solutions.",
    icon: Code2,
  },
  {
    id: "algorithms",
    title: "Data Structures & Algorithms",
    description:
      "Explore core data structures, algorithm patterns, and the trade-offs behind them.",
    icon: Braces,
  },
  {
    id: "frontend",
    title: "Frontend Practice",
    description:
      "Build responsive interfaces and sharpen component, state, and accessibility skills.",
    icon: Component,
  },
  {
    id: "backend",
    title: "Backend API Practice",
    description:
      "Work through API design, validation, authentication, and reliable error handling.",
    icon: Server,
  },
  {
    id: "database",
    title: "Database Exercises",
    description:
      "Practice data modeling, useful queries, relationships, and database fundamentals.",
    icon: Database,
  },
  {
    id: "mini-projects",
    title: "Mini Projects",
    description:
      "Bring several concepts together in small, practical end-to-end builds.",
    icon: Rocket,
  },
];

export const featuredExercises: ExerciseData[] = [
  {
    id: "array-string-patterns",
    categoryId: "leetcode",
    title: "Array & String Patterns",
    technologies: ["JavaScript", "TypeScript"],
    description:
      "Practice common array and string problem-solving patterns, with an emphasis on readable solutions.",
  },
  {
    id: "algorithm-foundations",
    categoryId: "algorithms",
    title: "Algorithm Foundations",
    technologies: ["TypeScript"],
    description:
      "Work through searching, sorting, recursion, and core data structure exercises.",
  },
  {
    id: "responsive-interface",
    categoryId: "frontend",
    title: "Responsive Interface Practice",
    technologies: ["React", "Tailwind CSS"],
    description:
      "Build accessible, responsive UI components and practice composing reusable layouts.",
  },
  {
    id: "rest-api-fundamentals",
    categoryId: "backend",
    title: "REST API Fundamentals",
    technologies: ["Node.js", "NestJS"],
    description:
      "Practice shaping API routes, validating input, and handling common request outcomes.",
  },
  {
    id: "relational-data-practice",
    categoryId: "database",
    title: "Relational Data Practice",
    technologies: ["MySQL", "PostgreSQL"],
    description:
      "Explore relational schemas, joins, and queries that keep application data organized.",
  },
  {
    id: "full-stack-mini-build",
    categoryId: "mini-projects",
    title: "Full-Stack Mini Build",
    technologies: ["React", "Node.js", "Database"],
    description:
      "Bring a focused feature from interface through API to persistence in a small project.",
  },
];
