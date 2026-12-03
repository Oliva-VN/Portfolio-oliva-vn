import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import type { AboutCopy } from "../content";

interface AboutCTAProps {
  copy: AboutCopy["cta"];
}

export default function AboutCTA({ copy }: AboutCTAProps) {
  return (
    <section
      id="contact"
      className="border-t border-[#E5ECE6] bg-[#F7F9F6] px-6 py-16 sm:py-20"
    >
      <div className="about-reveal mx-auto flex max-w-360 flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:px-[7%]">
        <div className="max-w-2xl">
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

        <div className="flex flex-wrap gap-3">
          <a
            href="/#projects"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-bold text-white transition-colors hover:bg-[#155B46]"
          >
            {copy.projects}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <a
            href="mailto:dinhnguyendev1123@gmail.com"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#DCE5DD] bg-white px-4 text-xs font-bold text-dark transition-colors hover:border-primary hover:text-primary"
          >
            <Mail size={15} aria-hidden="true" />
            {copy.contact}
          </a>
          <a
            href="/cv.pdf"
            download
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#DCE5DD] bg-white px-4 text-xs font-bold text-dark transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowDown size={15} aria-hidden="true" />
            {copy.cv}
          </a>
        </div>
      </div>
    </section>
  );
}
