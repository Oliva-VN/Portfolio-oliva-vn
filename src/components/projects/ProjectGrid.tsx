import type { ProjectData } from "@/data/projects";
import ProjectCard from "./ProjectCard";

interface ProjectGridProps {
  projects: ProjectData[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <p
        role="status"
        className="rounded-2xl border border-dashed border-[#C8DED0] bg-white px-6 py-12 text-center text-sm text-[#69766F]"
      >
        No projects in this category yet.
      </p>
    );
  }

  return (
    <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
