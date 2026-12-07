import { Button } from "antd";
import {
  ArrowDown,
  ArrowRight,
  Braces,
  Layers3,
  Rocket,
} from "lucide-react";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import { scrollRevealClassName } from "@/hooks/useScrollReveal";

export default function ProjectHero() {
  return (
    <section className="bg-soft-gray px-6">
      <div className="mx-auto grid max-w-360 items-center gap-8 py-12 sm:py-16 lg:min-h-[550px] lg:grid-cols-[1fr_0.95fr] lg:gap-10 lg:px-[3.5%] lg:py-10">
        <div
          data-scroll-reveal
          className={`${scrollRevealClassName} relative z-10`}
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8E9DD] bg-mint px-4 py-2 text-[10px] font-bold tracking-[1.4px] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            MY PROJECTS
          </span>
          <TextCustomer
            variant="h1"
            className="max-w-[660px] font-heading text-[clamp(2.6rem,5.4vw,4.5rem)] font-extrabold leading-[1.08] tracking-[-2.8px] text-dark"
          >
            Turning Ideas Into
            <br />
            <span className="text-primary">Real Products.</span>
          </TextCustomer>
          <TextCustomer
            variant="p"
            className="mt-5 max-w-[520px] text-sm leading-7 text-[#69766F] sm:text-base sm:leading-8"
          >
            A collection of projects where I transform ideas into functional,
            scalable, and user-focused applications.
          </TextCustomer>
          <Button
            type="primary"
            size="large"
            href="#featured-projects"
            className="!mt-7 !flex !h-12 !items-center !gap-3 !rounded-lg !bg-primary !px-5 !text-xs !font-bold !shadow-none transition hover:!-translate-y-0.5 hover:!bg-[#155B46]"
          >
            Explore Projects
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>

        <div
          data-scroll-reveal
          className={`${scrollRevealClassName} relative mx-auto flex min-h-[310px] w-full max-w-[540px] items-center justify-center sm:min-h-[390px]`}
        >
          <div className="absolute size-64 rounded-full bg-mint sm:size-80" />
          <div className="absolute h-52 w-[90%] rotate-[-12deg] rounded-[50%] border border-[#D6E9DC] sm:h-64" />
          <div className="absolute h-60 w-[75%] rotate-[18deg] rounded-[50%] border border-[#D6E9DC] sm:h-72" />
          <div className="relative z-10 w-[min(82%,400px)] -rotate-2 overflow-hidden rounded-2xl border border-[#DFE9E1] bg-white shadow-[0_28px_70px_rgba(30,84,55,0.14)] transition-transform duration-500 hover:rotate-0">
            <div className="flex h-11 items-center gap-1.5 border-b border-[#EDF1ED] bg-[#F8FAF8] px-4">
              <span className="size-2 rounded-full bg-[#E7A09A]" />
              <span className="size-2 rounded-full bg-[#E9CB83]" />
              <span className="size-2 rounded-full bg-[#8BC5A1]" />
              <span className="ml-auto flex items-center gap-2 text-[10px] text-[#7D8D81]">
                <Layers3 size={13} aria-hidden="true" />
                selected-work
              </span>
            </div>
            <div className="space-y-4 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-mint text-primary">
                  <Rocket size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-dark">Ideas, built</p>
                  <p className="mt-1 text-[10px] text-[#7D8D81]">
                    From concept to application
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Booking & scheduling", icon: Layers3 },
                  { label: "Online commerce", icon: Braces },
                ].map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[#E8EEE9] bg-[#FAFBFA] p-3"
                  >
                    <Icon
                      size={16}
                      className="mb-3 text-primary"
                      aria-hidden="true"
                    />
                    <p className="text-[10px] font-semibold leading-4 text-[#52665A]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 border-t border-[#EDF1ED] pt-4 text-[10px] text-[#718078]">
                <span className="size-2 rounded-full bg-[#5CA57C]" />
                Thoughtfully made, feature by feature
              </div>
            </div>
          </div>
          <span className="absolute right-[5%] top-[15%] z-20 grid size-12 place-items-center rounded-xl border border-[#E5ECE5] bg-white text-primary shadow-lg sm:right-[8%] sm:size-14">
            <Braces size={23} aria-hidden="true" />
          </span>
          <span className="absolute bottom-[12%] left-[5%] z-20 grid size-11 place-items-center rounded-xl border border-[#E5ECE5] bg-white text-[#D18555] shadow-lg sm:left-[8%] sm:size-12">
            <ArrowDown size={19} aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
