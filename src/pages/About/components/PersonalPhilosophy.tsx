import { Quote } from "lucide-react";
import type { AboutCopy } from "../content";

interface PersonalPhilosophyProps {
  copy: AboutCopy["philosophy"];
}

export default function PersonalPhilosophy({
  copy,
}: PersonalPhilosophyProps) {
  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="about-reveal mx-auto max-w-5xl rounded-3xl bg-[#17221F] px-7 py-12 text-center sm:px-12 sm:py-16">
        <p className="mb-6 text-[10px] font-bold tracking-[2px] text-[#A7D1B8]">
          {copy.eyebrow}
        </p>
        <Quote
          className="mx-auto mb-4 text-[#A7D1B8]"
          size={25}
          aria-hidden="true"
        />
        <h2 className="font-heading text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-tight tracking-tight text-white">
          {copy.quote}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#C2CEC6] sm:text-base">
          {copy.description}
        </p>
      </div>
    </section>
  );
}
