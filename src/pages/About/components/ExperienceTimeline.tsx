import { ArrowDown, BookOpen, Code2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import type { AboutCopy } from "../content";

interface ExperienceTimelineProps {
  copy: AboutCopy["experience"];
}

const stepIcons: LucideIcon[] = [BookOpen, Code2];

export default function ExperienceTimeline({
  copy,
}: ExperienceTimelineProps) {
  return (
    <div
      id="experience"
      className="border-y border-[#E5ECE6] bg-[#F7F9F6] px-6 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-360 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-[7%]">
        <div className="about-reveal">
          <TextCustomer
            variant="p"
            className="mb-4 text-[10px] font-bold tracking-[2px] text-primary"
          >
            {copy.eyebrow}
          </TextCustomer>
          <TextCustomer
            variant="h2"
            className="max-w-sm font-heading text-3xl font-bold leading-tight tracking-tight text-dark sm:text-4xl"
          >
            {copy.title}
          </TextCustomer>
          <TextCustomer
            variant="p"
            className="mt-4 max-w-md text-sm leading-7 text-[#69766F]"
          >
            {copy.description}
          </TextCustomer>
          <ArrowDown className="mt-8 text-primary" size={22} aria-hidden="true" />
        </div>

        <ol className="relative space-y-0 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-[#CFE0D2]">
          {copy.steps.map((step, index) => {
            const Icon = stepIcons[index];

            return (
              <li
                key={step.title}
                className={`about-reveal about-stagger-${index + 1} relative flex gap-5 pb-8 last:pb-0`}
              >
                <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-[#D6E5D9] bg-white text-primary">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <div className="rounded-xl border border-[#E3EBE4] bg-white p-5">
                  <TextCustomer
                    variant="span"
                    className="text-[10px] font-bold tracking-[1.5px] text-primary"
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
                    className="mt-2 text-sm leading-6 text-[#69766F]"
                  >
                    {step.description}
                  </TextCustomer>
                  {step.projects.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {step.projects.map((project) => (
                        <li
                          key={project}
                          className="flex gap-2 text-sm leading-6 text-[#53645A]"
                        >
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                          {project}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
