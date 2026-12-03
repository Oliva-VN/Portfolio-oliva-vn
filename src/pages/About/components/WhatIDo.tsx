import {
  BrainCircuit,
  Code2,
  Database,
  type LucideIcon,
} from "lucide-react";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import type { AboutCopy } from "../content";

interface WhatIDoProps {
  copy: AboutCopy["services"];
}

const cardIcons: LucideIcon[] = [Database, Code2, BrainCircuit];

export default function WhatIDo({ copy }: WhatIDoProps) {
  return (
    <section
      id="what-i-do"
      className="mx-auto max-w-360 px-6 py-20 sm:py-24 lg:px-[7%]"
    >
      <div className="about-reveal mb-10 max-w-2xl">
        <TextCustomer
          variant="p"
          className="mb-4 text-[10px] font-bold tracking-[2px] text-primary"
        >
          {copy.eyebrow}
        </TextCustomer>
        <TextCustomer
          variant="h2"
          className="font-heading text-3xl font-bold leading-tight tracking-tight text-dark sm:text-4xl"
        >
          {copy.title}
        </TextCustomer>
        <TextCustomer
          variant="p"
          className="mt-4 text-sm leading-7 text-[#69766F]"
        >
          {copy.description}
        </TextCustomer>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {copy.cards.map((card, index) => {
          const Icon = cardIcons[index];

          return (
            <article
              key={card.title}
              className={`about-reveal about-stagger-${index + 1} rounded-2xl border border-[#E3EBE4] bg-white p-6 shadow-[0_10px_30px_rgba(30,84,36,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C8DCCE] hover:shadow-[0_18px_40px_rgba(30,84,36,0.09)]`}
            >
              <span className="mb-5 grid size-11 place-items-center rounded-xl bg-mint text-primary">
                <Icon size={21} aria-hidden="true" />
              </span>
              <TextCustomer
                variant="h3"
                className="font-heading text-lg font-bold text-dark"
              >
                {card.title}
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mt-2 min-h-12 text-sm leading-6 text-[#69766F]"
              >
                {card.description}
              </TextCustomer>
              <ul className="mt-5 flex flex-wrap gap-2">
                {card.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-[#F2F6F2] px-3 py-1.5 text-[11px] font-medium text-[#53645A]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
