import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import type { Language } from "@/components/layouts/Navbar";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectCTA from "@/components/projects/ProjectCTA";
import ProjectFilter, {
  type ProjectFilterValue,
} from "@/components/projects/ProjectFilter";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectHero from "@/components/projects/ProjectHero";
import TechStack from "@/components/projects/TechStack";
import { projects, projectTechnologies } from "@/data/projects";
import useScrollReveal, {
  scrollRevealClassName,
} from "@/hooks/useScrollReveal";

export default function Projects() {
  const [language, setLanguage] = useState<Language>("en");
  const [filter, setFilter] = useState<ProjectFilterValue>("All");
  useScrollReveal();

  const featuredProjects = projects.filter((project) => project.featured);
  const visibleProjects = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <MainLayout
      language={language}
      onLanguageChange={setLanguage}
      page="projects"
    >
      <main className="overflow-hidden bg-white text-dark">
        <ProjectHero />

        <section
          id="featured-projects"
          className="scroll-mt-24 px-6 py-16 sm:py-20 lg:px-[5%]"
          aria-labelledby="featured-projects-heading"
        >
          <div className="mx-auto max-w-360">
            <div
              data-scroll-reveal
              className={`${scrollRevealClassName} mb-10 text-center`}
            >
              <TextCustomer
                variant="p"
                className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
              >
                SELECTED WORK
              </TextCustomer>
              <TextCustomer
                variant="h2"
                className="font-heading text-2xl font-bold tracking-tight text-dark sm:text-3xl"
              >
                <span id="featured-projects-heading">Featured Projects</span>
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#69766F]"
              >
                A closer look at products built around real features and
                practical needs.
              </TextCustomer>
            </div>

            <div className="space-y-6">
              {featuredProjects.map((project, index) => (
                <FeaturedProject
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="all-projects"
          className="scroll-mt-24 bg-soft-gray px-6 py-16 sm:py-20 lg:px-[5%]"
          aria-labelledby="all-projects-heading"
        >
          <div className="mx-auto max-w-360">
            <div
              data-scroll-reveal
              className={`${scrollRevealClassName} mb-8 text-center`}
            >
              <TextCustomer
                variant="p"
                className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
              >
                THE PROJECT ARCHIVE
              </TextCustomer>
              <TextCustomer
                variant="h2"
                className="font-heading text-2xl font-bold tracking-tight text-dark sm:text-3xl"
              >
                <span id="all-projects-heading">All Projects</span>
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#69766F]"
              >
                Browse by the part of the stack each project brings together.
              </TextCustomer>
            </div>

            <div data-scroll-reveal className={`${scrollRevealClassName} mb-8`}>
              <ProjectFilter selected={filter} onChange={setFilter} />
            </div>
            <ProjectGrid projects={visibleProjects} />
          </div>
        </section>

        <section
          id="technologies"
          className="scroll-mt-24 px-6 py-16 sm:py-20 lg:px-[5%]"
          aria-labelledby="technologies-heading"
        >
          <div className="mx-auto max-w-360">
            <div
              data-scroll-reveal
              className={`${scrollRevealClassName} mb-9 text-center`}
            >
              <TextCustomer
                variant="p"
                className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
              >
                TOOLS OF THE TRADE
              </TextCustomer>
              <TextCustomer
                variant="h2"
                className="font-heading text-2xl font-bold tracking-tight text-dark sm:text-3xl"
              >
                <span id="technologies-heading">Technology Overview</span>
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#69766F]"
              >
                Main technologies used across my projects.
              </TextCustomer>
            </div>
            <div data-scroll-reveal className={scrollRevealClassName}>
              <TechStack technologies={projectTechnologies} />
            </div>
            <div className="mt-8 text-center">
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 text-xs font-bold text-primary transition-colors hover:text-[#155B46]"
              >
                Explore all skills
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <ProjectCTA />
      </main>
    </MainLayout>
  );
}
