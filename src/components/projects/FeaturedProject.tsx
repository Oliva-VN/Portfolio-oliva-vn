import {
  ArrowRight,
  BriefcaseBusiness,
  ExternalLink,
} from "lucide-react";
import { GithubOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import type { ProjectData } from "@/data/projects";
import { scrollRevealClassName } from "@/hooks/useScrollReveal";
import ProjectArtwork from "./ProjectArtwork";
import TechStack from "./TechStack";

interface FeaturedProjectProps {
  project: ProjectData;
  index: number;
}

export default function FeaturedProject({
  project,
  index,
}: FeaturedProjectProps) {
  const reverseLayout = index % 2 === 1;

  return (
    <article
      data-scroll-reveal
      className={`${scrollRevealClassName} grid overflow-hidden rounded-2xl border border-[#E5ECE6] bg-white shadow-[0_12px_36px_rgba(23,34,31,0.04)] transition duration-300 hover:border-[#C8DED0] hover:shadow-[0_20px_48px_rgba(30,84,55,0.09)] lg:grid-cols-2`}
    >
      <ProjectArtwork
        project={project}
        className={`min-h-[270px] sm:min-h-[330px] ${reverseLayout ? "lg:order-2" : ""}`}
      />
      <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-mint px-3 py-1.5 text-[10px] font-bold text-primary">
            {project.category}
          </span>
          {project.role && (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#758279]">
              <BriefcaseBusiness size={13} aria-hidden="true" />
              {project.role}
            </span>
          )}
        </div>
        <h3 className="font-heading text-2xl font-bold leading-tight tracking-tight text-dark sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-[#69766F]">
          {project.summary}
        </p>
        <div className="mt-5">
          <TechStack technologies={project.technologies} compact />
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#155B46]"
          >
            View Details
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#DCE5DD] px-4 text-xs font-bold text-dark transition-colors hover:border-primary hover:text-primary"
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
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#DCE5DD] px-4 text-xs font-bold text-dark transition-colors hover:border-primary hover:text-primary"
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
