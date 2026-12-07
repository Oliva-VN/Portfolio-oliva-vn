import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import type { ProjectData } from "@/data/projects";
import ProjectArtwork from "./ProjectArtwork";
import TechStack from "./TechStack";

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5ECE6] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#C8DED0] hover:shadow-[0_16px_36px_rgba(30,84,55,0.08)]"
    >
      <ProjectArtwork
        project={project}
        className="min-h-48 sm:min-h-56"
      />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-mint px-3 py-1.5 text-[10px] font-bold text-primary">
            {project.category}
          </span>
          {project.role && (
            <span className="text-[10px] font-medium text-[#7D8D81]">
              {project.role}
            </span>
          )}
        </div>
        <h3 className="font-heading text-lg font-bold text-dark">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-[#69766F]">
          {project.summary}
        </p>
        <div className="mt-4">
          <TechStack technologies={project.technologies} compact />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[#EDF1ED] pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:text-[#155B46]"
          >
            Project Details
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#66756B] transition-colors hover:text-primary"
            >
              <GithubOutlined aria-hidden="true" />
              GitHub
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#66756B] transition-colors hover:text-primary"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
