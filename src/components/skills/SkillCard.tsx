import { Check } from "lucide-react";
import type { Skill } from "@/data/skills";

interface SkillCardProps {
  skill: Skill;
}

export default function SkillCard({ skill }: SkillCardProps) {
  return (
    <li className="flex items-center gap-2 rounded-lg border border-white/80 bg-white/75 px-3 py-2 text-sm font-medium text-[#42564A] transition duration-200 hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(30,84,55,0.08)] motion-reduce:transform-none motion-reduce:transition-none">
      <Check size={14} className="shrink-0 text-primary" aria-hidden="true" />
      {skill.name}
    </li>
  );
}
