import { Code2, ExternalLink } from "lucide-react";
import type { ExerciseData } from "@/data/exercises";
import { scrollRevealClassName } from "@/hooks/useScrollReveal";
import CustomImage from "../ImageCustomer/ImageCustomer";

interface ExerciseCardProps {
  exercise: ExerciseData;
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  return (
    <article
      id={`exercise-${exercise.categoryId}`}
      data-scroll-reveal
      className={`${scrollRevealClassName} flex h-full flex-col rounded-2xl border border-[#E5ECE6] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C8DED0] hover:shadow-[0_16px_36px_rgba(30,84,55,0.08)] sm:p-6`}
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#E9F3ED] text-primary">
          <Code2 size={19} aria-hidden="true" />
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {exercise.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#E4ECE5] bg-[#F7F9F6] px-2.5 py-1 text-[10px] font-semibold text-[#52665A]"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
      <h3 className="font-heading text-base font-bold text-dark">
        {exercise.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#69766F]">
        {exercise.description}
      </p>
      {(exercise.repositoryUrl || exercise.demoUrl) && (
        <div className="mt-5 flex flex-wrap gap-4 border-t border-[#EDF1ED] pt-4">
          {exercise.repositoryUrl && (
            <a
              href={exercise.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:text-[#155B46]"
            >
              <CustomImage
                src="/image-svg/github.svg"
                className="size-3.5"
                aria-hidden="true"
              />
              Repository
            </a>
          )}
          {exercise.demoUrl && (
            <a
              href={exercise.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:text-[#155B46]"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Live demo
            </a>
          )}
        </div>
      )}
    </article>
  );
}
