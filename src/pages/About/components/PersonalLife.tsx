import { Gamepad2, Plane } from "lucide-react";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import type { AboutCopy } from "../content";

interface PersonalLifeProps {
  copy: AboutCopy["life"];
}

export default function PersonalLife({ copy }: PersonalLifeProps) {
  return (
    <div
      id="life"
      className="border-y border-[#E5ECE6] bg-[#F7F9F6] px-6 py-20 sm:py-24"
    >
      <div className="about-reveal mx-auto grid max-w-360 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-[7%]">
        <div>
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
        </div>

        <div className="space-y-5">
          {copy.paragraphs.map((paragraph) => (
            <TextCustomer
              variant="p"
              key={paragraph}
              className="text-sm leading-8 text-[#53645A] sm:text-base"
            >
              {paragraph}
            </TextCustomer>
          ))}
          <ul className="flex flex-wrap gap-2 pt-2">
            {copy.interests.map((interest, index) => {
              const Icon = index === 0 ? Gamepad2 : Plane;

              return (
                <li
                  key={interest}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E9F3ED] px-3 py-2 text-xs font-semibold text-primary"
                >
                  <Icon size={14} aria-hidden="true" />
                  {interest}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
