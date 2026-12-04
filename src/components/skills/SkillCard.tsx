import { Check } from "lucide-react";
import type { Skill } from "@/data/skills";

interface SkillCardProps {
  skill: Skill;
}

export default function SkillCard({ skill }: SkillCardProps) {
  return (
    <li className="skill-chip flex items-center gap-2 rounded-lg border border-white/80 bg-white/75 px-3 py-2 text-sm font-medium text-[#42564A]">
      <Check size={14} className="shrink-0 text-primary" aria-hidden="true" />
      {skill.name}
    </li>
  );
}
