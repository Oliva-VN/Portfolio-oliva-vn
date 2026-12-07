import { useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GithubOutlined } from "@ant-design/icons";
import { Link, Navigate, useParams } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import type { Language } from "@/components/layouts/Navbar";
import ProjectArtwork from "@/components/projects/ProjectArtwork";
import ProjectCTA from "@/components/projects/ProjectCTA";
import TechStack from "@/components/projects/TechStack";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import { projects } from "@/data/projects";
import useScrollReveal, {
  scrollRevealClassName,
} from "@/hooks/useScrollReveal";

function ProjectDetailsContent() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.slug === slug);
  const [language, setLanguage] = useState<Language>("en");
  useScrollReveal();

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <MainLayout
      language={language}
      onLanguageChange={setLanguage}
      page="projectDetails"
    >
      <main className="overflow-hidden bg-white text-dark">
        <section className="bg-soft-gray px-6 py-12 sm:py-16 lg:px-[5%]">
          <div className="mx-auto max-w-360">
            <Link
              to="/projects"
              className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#69766F] transition-colors hover:text-primary"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to Projects
            </Link>
            <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
              <div data-scroll-reveal className={scrollRevealClassName}>
                <span className="mb-5 inline-flex rounded-full border border-[#D8E9DD] bg-mint px-4 py-2 text-[10px] font-bold tracking-[1.2px] text-primary">
                  {project.category.toUpperCase()}
                </span>
                <TextCustomer
                  variant="h1"
                  className="font-heading text-[clamp(2.2rem,4.8vw,4rem)] font-extrabold leading-[1.08] tracking-[-2.5px] text-dark"
                >
                  {project.title}
                </TextCustomer>
                <TextCustomer
                  variant="p"
                  className="mt-5 max-w-xl text-sm leading-7 text-[#69766F] sm:text-base sm:leading-8"
                >
                  {project.overview}
                </TextCustomer>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#69766F]">
                  {project.role && <span>{project.role}</span>}
                  {project.period && <span>{project.period}</span>}
                  {project.teamSize && (
                    <span>Team of {project.teamSize} developers</span>
                  )}
                </div>
              </div>
              <div data-scroll-reveal className={scrollRevealClassName}>
                <ProjectArtwork
                  project={project}
                  className="min-h-[300px] rounded-2xl border border-[#E1EAE3] shadow-[0_20px_60px_rgba(30,84,55,0.08)] sm:min-h-[380px]"
                />
                <p className="mt-2 text-right text-[10px] text-[#89958C]">
                  Illustrative project artwork
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-360 gap-10 px-6 py-14 sm:py-18 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-[5%]">
          <div className="space-y-10">
            <section
              data-scroll-reveal
              className={scrollRevealClassName}
              aria-labelledby="overview-heading"
            >
              <TextCustomer
                variant="h2"
                className="font-heading text-xl font-bold text-dark"
              >
                <span id="overview-heading">Project Overview</span>
              </TextCustomer>
              <p className="mt-3 text-sm leading-7 text-[#69766F]">
                {project.overview}
              </p>
            </section>

            <section
              data-scroll-reveal
              className={scrollRevealClassName}
              aria-labelledby="problem-heading"
            >
              <TextCustomer
                variant="h2"
                className="font-heading text-xl font-bold text-dark"
              >
                <span id="problem-heading">Problem & Objectives</span>
              </TextCustomer>
              <p className="mt-3 text-sm leading-7 text-[#69766F]">
                {project.problemStatement}
              </p>
              <ul className="mt-4 space-y-3">
                {project.objectives.map((objective) => (
                  <li
                    key={objective}
                    className="flex gap-3 text-sm leading-6 text-[#53645A]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {objective}
                  </li>
                ))}
              </ul>
            </section>

            <section
              data-scroll-reveal
              className={scrollRevealClassName}
              aria-labelledby="features-heading"
            >
              <TextCustomer
                variant="h2"
                className="font-heading text-xl font-bold text-dark"
              >
                <span id="features-heading">Key Features</span>
              </TextCustomer>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-xl border border-[#E5ECE6] bg-[#FAFBFA] px-4 py-4 text-sm font-semibold text-[#53645A]"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              {project.integrations && (
                <>
                  <h3 className="mt-6 text-sm font-bold text-dark">
                    Integrations
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.integrations.map((integration) => (
                      <li
                        key={integration}
                        className="rounded-full border border-[#E4ECE5] bg-white px-3 py-1.5 text-xs font-semibold text-[#52665A]"
                      >
                        {integration}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>

            <section
              data-scroll-reveal
              className={scrollRevealClassName}
              aria-labelledby="responsibilities-heading"
            >
              <TextCustomer
                variant="h2"
                className="font-heading text-xl font-bold text-dark"
              >
                <span id="responsibilities-heading">My Responsibilities</span>
              </TextCustomer>
              {project.responsibilities?.length ? (
                <ul className="mt-3 space-y-3">
                  {project.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="text-sm leading-7 text-[#69766F]"
                    >
                      {responsibility}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-7 text-[#69766F]">
                  A specific role or responsibilities were not included in the
                  project information provided.
                </p>
              )}
            </section>

            <section
              data-scroll-reveal
              className={scrollRevealClassName}
              aria-labelledby="challenges-heading"
            >
              <TextCustomer
                variant="h2"
                className="font-heading text-xl font-bold text-dark"
              >
                <span id="challenges-heading">Technical Challenges</span>
              </TextCustomer>
              {project.technicalChallenges?.length ? (
                <ul className="mt-3 space-y-3">
                  {project.technicalChallenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="text-sm leading-7 text-[#69766F]"
                    >
                      {challenge}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-7 text-[#69766F]">
                  Specific technical challenges were not included in the
                  project information provided.
                </p>
              )}
            </section>

            <section
              data-scroll-reveal
              className={scrollRevealClassName}
              aria-labelledby="solutions-heading"
            >
              <TextCustomer
                variant="h2"
                className="font-heading text-xl font-bold text-dark"
              >
                <span id="solutions-heading">Solutions & Implementation</span>
              </TextCustomer>
              {project.solutions?.length ? (
                <ul className="mt-3 space-y-3">
                  {project.solutions.map((solution) => (
                    <li
                      key={solution}
                      className="text-sm leading-7 text-[#69766F]"
                    >
                      {solution}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-7 text-[#69766F]">
                  Implementation-specific details were not included in the
                  project information provided.
                </p>
              )}
            </section>
          </div>

          <aside className="h-fit space-y-6 rounded-2xl border border-[#E5ECE6] bg-[#FAFBFA] p-5 sm:p-6">
            <section aria-labelledby="technologies-used-heading">
              <h2
                id="technologies-used-heading"
                className="font-heading text-sm font-bold text-dark"
              >
                Technologies Used
              </h2>
              <div className="mt-4">
                <TechStack technologies={project.technologies} compact />
              </div>
            </section>
            {(project.repositoryUrl || project.demoUrl) && (
              <section className="border-t border-[#E5ECE6] pt-5">
                <h2 className="font-heading text-sm font-bold text-dark">
                  Project Links
                </h2>
                <div className="mt-3 flex flex-col gap-3">
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-[#155B46]"
                    >
                      <GithubOutlined aria-hidden="true" />
                      GitHub Repository
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-[#155B46]"
                    >
                      Live Demo
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </section>
            )}
          </aside>
        </div>

        <section
          data-scroll-reveal
          className={`${scrollRevealClassName} mx-6 mb-12 sm:mx-[5%] lg:mx-auto lg:max-w-[1296px]`}
          aria-labelledby="gallery-heading"
        >
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <TextCustomer
                variant="h2"
                className="font-heading text-xl font-bold text-dark"
              >
                <span id="gallery-heading">Project Gallery</span>
              </TextCustomer>
              <p className="mt-2 text-xs text-[#69766F]">
                Illustrative artwork; actual project screenshots were not
                supplied.
              </p>
            </div>
            {!project.repositoryUrl && !project.demoUrl && (
              <p className="text-xs text-[#89958C]">
                Repository and demo links were not supplied.
              </p>
            )}
          </div>
          <ProjectArtwork
            project={project}
            className="min-h-[280px] rounded-2xl border border-[#E1EAE3] sm:min-h-[380px]"
          />
        </section>
        <ProjectCTA />
      </main>
    </MainLayout>
  );
}

export default function ProjectDetails() {
  return <ProjectDetailsContent />;
}
