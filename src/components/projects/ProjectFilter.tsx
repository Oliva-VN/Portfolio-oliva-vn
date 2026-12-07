import type { ProjectCategory } from "@/data/projects";

export type ProjectFilterValue = "All" | ProjectCategory;

const filters: ProjectFilterValue[] = [
  "All",
  "Full-stack",
  "Frontend",
  "Backend",
];

interface ProjectFilterProps {
  selected: ProjectFilterValue;
  onChange: (filter: ProjectFilterValue) => void;
}

export default function ProjectFilter({
  selected,
  onChange,
}: ProjectFilterProps) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2"
      role="group"
      aria-label="Filter projects by category"
    >
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={selected === filter}
          onClick={() => onChange(filter)}
          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
            selected === filter
              ? "border-primary bg-primary text-white"
              : "border-[#DCE5DD] bg-white text-[#69766F] hover:border-primary hover:text-primary"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
