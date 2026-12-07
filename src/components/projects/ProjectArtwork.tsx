import {
  CalendarDays,
  Check,
  Clock3,
  ShoppingBag,
  Users,
} from "lucide-react";
import type { ProjectData } from "@/data/projects";

interface ProjectArtworkProps {
  project: Pick<ProjectData, "artwork" | "title">;
  className?: string;
}

export default function ProjectArtwork({
  project,
  className = "",
}: ProjectArtworkProps) {
  const isPeakPool = project.artwork === "booking";

  return (
    <div
      role="img"
      aria-label={`Illustrative cover artwork for ${project.title}`}
      className={`relative flex min-h-56 items-center justify-center overflow-hidden bg-[#E9F3ED] p-6 sm:min-h-64 ${className}`}
    >
      <div className="absolute -left-12 -top-20 size-48 rounded-full border border-[#CFE2D5]" />
      <div className="absolute -bottom-28 -right-10 size-64 rounded-full border border-[#CFE2D5]" />

      {isPeakPool ? (
        <div className="relative z-10 w-full max-w-[410px] rotate-[-2deg] rounded-2xl border border-[#E1EAE3] bg-white p-4 shadow-[0_20px_50px_rgba(30,84,55,0.12)] transition-transform duration-500 hover:rotate-0 sm:p-5">
          <div className="mb-4 flex items-center justify-between border-b border-[#EDF1ED] pb-3">
            <div className="flex items-center gap-2 text-xs font-bold text-dark">
              <span className="grid size-8 place-items-center rounded-lg bg-mint text-primary">
                <CalendarDays size={16} aria-hidden="true" />
              </span>
              Booking schedule
            </div>
            <span className="rounded-full bg-[#F0F8F1] px-2.5 py-1 text-[9px] font-semibold text-primary">
              Schedule
            </span>
          </div>
          <div className="grid grid-cols-[48px_repeat(3,1fr)] gap-1.5 text-[9px] text-[#7D8D81]">
            <span />
            {["09:00", "11:00", "13:00"].map((time) => (
              <span key={time} className="pb-1 text-center">
                {time}
              </span>
            ))}
            {["Team A", "Team B", "Team C"].map((team, index) => (
              <div key={team} className="contents">
                <span className="flex items-center gap-1.5 py-2 font-semibold text-[#52665A]">
                  <Users size={11} aria-hidden="true" />
                  {team}
                </span>
                {[0, 1, 2].map((slot) => (
                  <span
                    key={slot}
                    className={`grid min-h-9 place-items-center rounded-lg ${
                      (index + slot) % 2 === 0
                        ? "bg-[#E9F3ED] text-primary"
                        : "bg-[#F7F9F6] text-[#8A978E]"
                    }`}
                  >
                    {(index + slot) % 2 === 0 ? (
                      <Check size={13} aria-hidden="true" />
                    ) : (
                      <Clock3 size={12} aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="relative z-10 flex w-full max-w-[410px] rotate-[2deg] gap-3 transition-transform duration-500 hover:rotate-0">
          <div className="flex-1 rounded-2xl border border-[#E1EAE3] bg-white p-4 shadow-[0_20px_50px_rgba(30,84,55,0.12)] sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="grid size-8 place-items-center rounded-lg bg-mint text-primary">
                <ShoppingBag size={16} aria-hidden="true" />
              </span>
              <span className="rounded-full bg-[#F7F9F6] px-2.5 py-1 text-[9px] font-semibold text-[#69766F]">
                Product browsing
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {["#DCEBE0", "#F1E8D8", "#E6EAF1", "#E9F3ED"].map(
                (color, index) => (
                  <div
                    key={color}
                    className="rounded-xl bg-[#F7F9F6] p-2"
                  >
                    <span
                      className="mb-2 block h-14 rounded-lg"
                      style={{ backgroundColor: color }}
                    />
                    <span className="block h-1.5 w-3/4 rounded-full bg-[#CFD9D0]" />
                    <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-[#E3EAE4]" />
                    <span className="sr-only">Product {index + 1}</span>
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="mt-10 hidden w-28 self-start rounded-xl border border-[#E1EAE3] bg-white p-3 shadow-lg sm:block">
            <span className="mb-3 flex items-center gap-2 text-[9px] font-bold text-dark">
              <ShoppingBag size={12} className="text-primary" aria-hidden="true" />
              Shopping cart
            </span>
            <span className="mb-2 block h-1.5 w-full rounded-full bg-[#E9F3ED]" />
            <span className="mb-2 block h-1.5 w-4/5 rounded-full bg-[#F0F3F0]" />
            <span className="block h-7 rounded-lg bg-primary" />
          </div>
        </div>
      )}
    </div>
  );
}
