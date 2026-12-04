import type { SkillCategoryData } from "@/data/skills";
import { scrollRevealClassName } from "@/hooks/useScrollReveal";
import SkillCard from "./SkillCard";

interface SkillCategoryProps {
  category: SkillCategoryData;
}

export default function SkillCategory({ category }: SkillCategoryProps) {
  const Icon = category.icon;

  return (
    <article
      data-scroll-reveal
      className={`${scrollRevealClassName} group rounded-2xl border border-[#E6EEE7] bg-[#E9F3ED] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C8DED0] hover:shadow-[0_16px_36px_rgba(30,84,55,0.09)] sm:p-6`}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-primary shadow-sm transition-transform duration-300 group-hover:scale-105">
          <Icon size={21} aria-hidden="true" />
        </span>
        <h3 className="font-heading text-base font-bold text-dark">
          {category.title}
        </h3>
      </div>
      <ul className="flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
        {category.skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </ul>
    </article>
  );
}
