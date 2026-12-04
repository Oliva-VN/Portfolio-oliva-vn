import { ArrowUpRight } from "lucide-react";
import type { ExerciseCategoryData } from "@/data/exercises";
import { scrollRevealClassName } from "@/hooks/useScrollReveal";

interface ExerciseCategoryProps {
  category: ExerciseCategoryData;
}

export default function ExerciseCategory({
  category,
}: ExerciseCategoryProps) {
  const Icon = category.icon;

  return (
    <article
      data-scroll-reveal
      className={`${scrollRevealClassName} group flex h-full flex-col rounded-2xl border border-[#E5ECE6] bg-white p-5 shadow-[0_8px_24px_rgba(23,34,31,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#C8DED0] hover:shadow-[0_16px_36px_rgba(30,84,55,0.09)] sm:p-6`}
    >
      <span className="mb-5 grid size-12 place-items-center rounded-xl bg-[#E9F3ED] text-primary transition-transform duration-300 group-hover:scale-105">
        <Icon size={22} aria-hidden="true" />
      </span>
      <h3 className="font-heading text-base font-bold text-dark">
        {category.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-[#69766F]">
        {category.description}
      </p>
      {category.completedCount !== undefined && (
        <p className="mt-4 text-xs font-semibold text-primary">
          {category.completedCount} completed
        </p>
      )}
      <a
        href={`#exercise-${category.id}`}
        className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:text-[#155B46]"
      >
        View Details
        <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </article>
  );
}
