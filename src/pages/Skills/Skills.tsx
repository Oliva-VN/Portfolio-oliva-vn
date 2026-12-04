import { useEffect, useState } from "react";
import { Button } from "antd";
import {
  ArrowDownRight,
  ArrowRight,
  Braces,
  Code2,
  CodeXml,
  Cpu,
  GitBranch,
  Lightbulb,
  Rocket,
} from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import type { Language } from "@/components/layouts/Navbar";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import SkillCategory from "@/components/skills/SkillCategory";
import { learningJourney, skillCategories, softSkills } from "@/data/skills";
import "./Skills.css";

const softSkillIcons = [Lightbulb, Braces, GitBranch, Code2, Rocket];

function DeveloperIllustration() {
  return (
    <div
      className="skills-illustration relative mx-auto flex min-h-80 w-full max-w-[540px] items-center justify-center sm:min-h-[390px]"
      role="img"
      aria-label="Illustration of a developer working with code"
    >
      <div className="absolute size-64 rounded-full bg-[#E9F3ED] sm:size-80" />
      <div className="absolute h-52 w-[90%] rotate-[-12deg] rounded-[50%] border border-[#D6E9DC] sm:h-64" />
      <div className="absolute h-60 w-[75%] rotate-[18deg] rounded-[50%] border border-[#D6E9DC] sm:h-72" />

      <div className="relative z-10 w-[min(82%,400px)] -rotate-3 overflow-hidden rounded-2xl border border-[#DFE9E1] bg-white shadow-[0_28px_70px_rgba(30,84,55,0.14)] transition-transform duration-500 hover:rotate-0">
        <div className="flex h-11 items-center gap-1.5 border-b border-[#EDF1ED] bg-[#F8FAF8] px-4">
          <span className="size-2 rounded-full bg-[#E7A09A]" />
          <span className="size-2 rounded-full bg-[#E9CB83]" />
          <span className="size-2 rounded-full bg-[#8BC5A1]" />
          <span className="ml-auto flex items-center gap-2 text-[10px] text-[#7D8D81]">
            <Code2 size={13} aria-hidden="true" />
            building-great-things.ts
          </span>
        </div>
        <div className="space-y-3 px-5 py-6 font-mono text-[11px] leading-relaxed sm:px-8 sm:py-8 sm:text-xs">
          <p className="text-[#96A59A]">// A little curiosity goes a long way</p>
          <p>
            <span className="text-[#9B65B2]">const</span>{" "}
            <span className="text-[#1E7257]">developer</span> = {"{"}
          </p>
          <p className="pl-5 text-[#52665A]">
            mindset: <span className="text-[#C17A43]">"keep learning"</span>,
          </p>
          <p className="pl-5 text-[#52665A]">
            frontend: <span className="text-[#C17A43]">"React"</span>,
          </p>
          <p className="pl-5 text-[#52665A]">
            backend: <span className="text-[#C17A43]">"Laravel"</span>,
          </p>
          <p className="pl-5 text-[#52665A]">
            focus: <span className="text-[#C17A43]">"build with purpose"</span>
          </p>
          <p>{"};"}</p>
          <div className="flex items-center gap-2 border-t border-[#EDF1ED] pt-4 text-[#718078]">
            <span className="size-2 rounded-full bg-[#5CA57C]" />
            ready for the next challenge
          </div>
        </div>
      </div>

      <span className="absolute left-[5%] top-[18%] z-20 grid size-12 place-items-center rounded-xl border border-[#E5ECE5] bg-white text-[#48A6C8] shadow-lg sm:left-[8%] sm:size-14">
        <CodeXml size={25} aria-hidden="true" />
      </span>
      <span className="absolute right-[4%] top-[24%] z-20 grid size-12 place-items-center rounded-xl border border-[#E5ECE5] bg-white text-primary shadow-lg sm:right-[8%] sm:size-14">
        <Cpu size={24} aria-hidden="true" />
      </span>
      <span className="absolute bottom-[13%] right-[7%] z-20 grid size-11 place-items-center rounded-xl border border-[#E5ECE5] bg-white text-[#D18555] shadow-lg sm:right-[12%] sm:size-12">
        <Braces size={21} aria-hidden="true" />
      </span>
    </div>
  );
}

export default function Skills() {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".skills-reveal");
    const revealAll = () =>
      sections.forEach((section) => section.classList.add("is-visible"));

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <MainLayout
      language={language}
      onLanguageChange={setLanguage}
      page="skills"
    >
      <main className="skills-page overflow-hidden bg-white text-dark">
        <section className="skills-hero bg-[#F7F9F6] px-6">
          <div className="mx-auto grid max-w-360 items-center gap-8 py-12 sm:py-16 lg:min-h-[550px] lg:grid-cols-[1fr_0.95fr] lg:gap-10 lg:px-[3.5%] lg:py-10">
            <div className="skills-reveal relative z-10">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8E9DD] bg-[#E9F3ED] px-4 py-2 text-[10px] font-bold tracking-[1.4px] text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                MY SKILLS
              </span>
              <TextCustomer
                variant="h1"
                className="max-w-[620px] font-heading text-[clamp(2.6rem,5.4vw,4.5rem)] font-extrabold leading-[1.08] tracking-[-2.8px] text-dark"
              >
                Skills That
                <br />
                <span className="text-primary">Drive My Work</span>
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mt-5 max-w-[520px] text-sm leading-7 text-[#69766F] sm:text-base sm:leading-8"
              >
                I bring ideas to life with thoughtful frontend experiences and
                reliable backend foundations. I keep learning, experimenting,
                and sharpening my skills with every project.
              </TextCustomer>
              <Button
                type="primary"
                size="large"
                href="#technical-skills"
                className="!mt-7 !flex !h-12 !items-center !gap-3 !rounded-lg !bg-primary !px-5 !text-xs !font-bold !shadow-none transition hover:!-translate-y-0.5 hover:!bg-[#155B46]"
              >
                Explore My Work
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
            <div className="skills-reveal">
              <DeveloperIllustration />
            </div>
          </div>
        </section>

        <section
          id="technical-skills"
          className="scroll-mt-24 px-6 py-16 sm:py-20 lg:px-[5%]"
          aria-labelledby="technical-skills-heading"
        >
          <div className="mx-auto max-w-360">
            <div className="skills-section-heading skills-reveal mb-9 flex items-center justify-center gap-4 sm:mb-11">
              <span className="hidden h-px w-14 bg-[#BBD6C4] sm:block" />
              <div className="text-center">
                <TextCustomer
                  variant="p"
                  className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
                >
                  WHAT I WORK WITH
                </TextCustomer>
                <TextCustomer
                  variant="h2"
                  className="font-heading text-2xl font-bold tracking-tight text-dark sm:text-3xl"
                >
                  <span id="technical-skills-heading">Technical Skills</span>
                </TextCustomer>
              </div>
              <span className="hidden h-px w-14 bg-[#BBD6C4] sm:block" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {skillCategories.map((category, index) => (
                <SkillCategory
                  key={category.title}
                  category={category}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="soft-skills"
          className="scroll-mt-24 bg-[#F7F9F6] px-6 py-16 sm:py-20"
          aria-labelledby="soft-skills-heading"
        >
          <div className="mx-auto max-w-360 lg:px-[3.5%]">
            <div className="skills-reveal mb-9 text-center">
              <TextCustomer
                variant="p"
                className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
              >
                HOW I WORK
              </TextCustomer>
              <TextCustomer
                variant="h2"
                className="font-heading text-2xl font-bold tracking-tight text-dark sm:text-3xl"
              >
                <span id="soft-skills-heading">Soft Skills</span>
              </TextCustomer>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {softSkills.map((skill, index) => {
                const Icon = softSkillIcons[index];

                return (
                  <li
                    key={skill}
                    className={`skills-reveal skills-stagger-${(index % 4) + 1} flex min-h-28 items-center gap-3 rounded-xl border border-[#E5ECE6] bg-white p-4 shadow-[0_6px_20px_rgba(23,34,31,0.03)] transition duration-300 hover:-translate-y-1 hover:border-[#C9DFD0] hover:shadow-md`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#E9F3ED] text-primary">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-[#34483C]">
                      {skill}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section
          id="journey"
          className="scroll-mt-24 px-6 py-16 sm:py-20 lg:px-[5%]"
          aria-labelledby="journey-heading"
        >
          <div className="mx-auto max-w-360">
            <div className="skills-reveal mb-12 text-center">
              <TextCustomer
                variant="p"
                className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
              >
                ALWAYS MOVING FORWARD
              </TextCustomer>
              <TextCustomer
                variant="h2"
                className="font-heading text-2xl font-bold tracking-tight text-dark sm:text-3xl"
              >
                <span id="journey-heading">My Learning Journey</span>
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#69766F]"
              >
                Growth is a continuous process. Each stage adds a new
                perspective and a reason to keep building.
              </TextCustomer>
            </div>

            <ol className="skills-timeline grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {learningJourney.map((step, index) => (
                <li
                  key={step.title}
                  className={`skills-reveal skills-stagger-${index + 1} relative`}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#D4E5D9] bg-[#E9F3ED] text-primary">
                      <span className="text-xs font-bold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    {index < learningJourney.length - 1 && (
                      <span className="hidden h-px flex-1 bg-[#D5E5D9] lg:block" />
                    )}
                  </div>
                  <TextCustomer
                    variant="p"
                    className="text-[10px] font-bold tracking-[1.2px] text-primary"
                  >
                    {step.period}
                  </TextCustomer>
                  <TextCustomer
                    variant="h3"
                    className="mt-1 font-heading text-base font-bold text-dark"
                  >
                    {step.title}
                  </TextCustomer>
                  <TextCustomer
                    variant="p"
                    className="mt-2 text-xs leading-6 text-[#69766F]"
                  >
                    {step.description}
                  </TextCustomer>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="skills-reveal mx-6 mb-12 rounded-2xl bg-[#E9F3ED] px-6 py-8 sm:mx-[5%] sm:px-10 lg:mx-auto lg:max-w-[1296px]">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-primary">
                <Rocket size={23} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-lg font-bold text-dark">
                  Keep Learning, Keep Building.
                </h2>
                <p className="mt-1 text-sm text-[#69766F]">
                  Every project is a chance to grow.
                </p>
              </div>
            </div>
            <Button
              type="primary"
              href="/"
              className="!inline-flex !h-11 !items-center !gap-2 !rounded-lg !bg-primary !px-5 !text-xs !font-bold transition hover:!-translate-y-0.5 hover:!bg-[#155B46]"
            >
              Explore My Work
              <ArrowDownRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
