import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { scrollRevealClassName } from "@/hooks/useScrollReveal";

export default function ProjectCTA() {
  return (
    <section
      data-scroll-reveal
      className={`${scrollRevealClassName} mx-6 my-12 rounded-2xl bg-mint px-6 py-9 sm:mx-[5%] sm:px-10 sm:py-10 lg:mx-auto lg:max-w-[1296px]`}
    >
      <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-primary">
            <MessageCircle size={22} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-bold text-dark sm:text-xl">
              Have an Idea? Let&apos;s Build Something Together.
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[#69766F]">
              I&apos;m always interested in building meaningful products and
              solving challenging problems.
            </p>
          </div>
        </div>
        <Link
          to="/contact"
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#155B46]"
        >
          Get In Touch
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
