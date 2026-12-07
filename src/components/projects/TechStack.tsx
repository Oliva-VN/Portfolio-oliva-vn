import { Braces, Code2, Database, Server } from "lucide-react";

interface TechStackProps {
  technologies: string[];
  compact?: boolean;
}

function getTechIcon(technology: string) {
  if (["MySQL", "Redis"].includes(technology)) return Database;
  if (["PHP", "Laravel", "NestJS"].includes(technology)) return Server;
  if (["TypeScript", "JavaScript"].includes(technology)) return Braces;
  return Code2;
}

export default function TechStack({
  technologies,
  compact = false,
}: TechStackProps) {
  if (compact) {
    return (
      <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
        {technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-[#E4ECE5] bg-[#F7F9F6] px-2.5 py-1 text-[10px] font-semibold text-[#52665A]"
          >
            {technology}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {technologies.map((technology) => {
        const Icon = getTechIcon(technology);

        return (
          <li
            key={technology}
            className="flex min-h-16 items-center gap-3 rounded-xl border border-[#E5ECE6] bg-white px-3 py-3 transition duration-300 hover:-translate-y-0.5 hover:border-[#C8DED0] hover:shadow-[0_10px_26px_rgba(30,84,55,0.07)] sm:px-4"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-mint text-primary">
              <Icon size={17} aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold text-[#34483C]">
              {technology}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
