import { useState } from "react";
import { Button } from "antd";
import {
  ArrowRight,
  Code2,
  ExternalLink,
  Terminal,
} from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import type { Language } from "@/components/layouts/Navbar";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import ExerciseCard from "@/components/exercises/ExerciseCard";
import ExerciseCategory from "@/components/exercises/ExerciseCategory";
import { exerciseCategories, featuredExercises } from "@/data/exercises";
import useScrollReveal, {
  scrollRevealClassName,
} from "@/hooks/useScrollReveal";

function PracticeIllustration() {
  return (
    <div
      role="img"
      aria-label="Code editor and practice checklist"
      className="relative mx-auto flex min-h-[310px] w-full max-w-[540px] items-center justify-center sm:min-h-[390px]"
    >
      <div className="absolute size-64 rounded-full bg-[#E9F3ED] sm:size-80" />
      <div className="absolute h-52 w-[90%] rotate-[-12deg] rounded-[50%] border border-[#D6E9DC] sm:h-64" />

      <div className="relative z-10 w-[min(84%,430px)] rotate-2 overflow-hidden rounded-xl border border-[#DCE7DE] bg-[#17221F] shadow-[0_28px_70px_rgba(23,34,31,0.2)] transition-transform duration-500 hover:rotate-0">
        <div className="flex h-10 items-center gap-1.5 border-b border-white/10 bg-[#202D28] px-4">
          <span className="size-2 rounded-full bg-[#E7A09A]" />
          <span className="size-2 rounded-full bg-[#E9CB83]" />
          <span className="size-2 rounded-full bg-[#8BC5A1]" />
          <span className="ml-auto flex items-center gap-2 text-[10px] text-[#A7B7AC]">
            <Terminal size={13} aria-hidden="true" />
            practice-session
          </span>
        </div>
        <div className="grid grid-cols-[1fr_auto] gap-3 p-4 sm:gap-5 sm:p-6">
          <div className="space-y-3 overflow-hidden font-mono text-[10px] leading-relaxed sm:text-xs">
            <p className="text-[#82958A]">// solve, test, improve</p>
            <p className="text-[#C5D0C8]">
              <span className="text-[#C792EA]">function</span>{" "}
              <span className="text-[#82C7A0]">solve</span>(input) {"{"}
            </p>
            <p className="pl-4 text-[#C5D0C8]">
              <span className="text-[#C792EA]">const</span> result = input.
              map(transform);
            </p>
            <p className="pl-4 text-[#C5D0C8]">
              <span className="text-[#C792EA]">return</span> result;
            </p>
            <p className="text-[#C5D0C8]">{"}"}</p>
            <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[#9BAAA0]">
              <Code2 size={13} className="text-[#83C69E]" aria-hidden="true" />
              practice in progress
            </div>
          </div>
          <div className="mt-2 space-y-3 rounded-lg bg-white p-3 text-[9px] text-[#53645A] shadow-xl sm:p-4 sm:text-[10px]">
            <p className="mb-2 font-bold text-dark">Today’s practice</p>
            {["Understand", "Implement", "Review"].map((item) => (
              <p key={item} className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="grid size-3.5 place-items-center rounded bg-[#E9F3ED]">
                  <span className="size-1.5 rounded-full bg-primary" />
                </span>
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
      <span className="absolute right-[5%] top-[15%] z-20 grid size-12 place-items-center rounded-xl border border-[#E5ECE5] bg-white text-primary shadow-lg sm:right-[8%] sm:size-14">
        <Code2 size={24} aria-hidden="true" />
      </span>
      <span className="absolute bottom-[12%] left-[5%] z-20 grid size-11 place-items-center rounded-xl border border-[#E5ECE5] bg-white text-[#D18555] shadow-lg sm:left-[8%] sm:size-12">
        <ExternalLink size={20} aria-hidden="true" />
      </span>
    </div>
  );
}

export default function Exercises() {
  const [language, setLanguage] = useState<Language>("en");
  useScrollReveal();

  return (
    <MainLayout
      language={language}
      onLanguageChange={setLanguage}
      page="exercises"
    >
      <main className="overflow-hidden bg-white text-dark">
        <section className="bg-[#F7F9F6] px-6">
          <div className="mx-auto grid max-w-360 items-center gap-8 py-12 sm:py-16 lg:min-h-[550px] lg:grid-cols-[1fr_0.95fr] lg:gap-10 lg:px-[3.5%] lg:py-10">
            <div
              data-scroll-reveal
              className={`${scrollRevealClassName} relative z-10`}
            >
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8E9DD] bg-[#E9F3ED] px-4 py-2 text-[10px] font-bold tracking-[1.4px] text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                MY EXERCISES
              </span>
              <TextCustomer
                variant="h1"
                className="max-w-[620px] font-heading text-[clamp(2.6rem,5.4vw,4.5rem)] font-extrabold leading-[1.08] tracking-[-2.8px] text-dark"
              >
                Practice. Improve.
                <br />
                <span className="text-primary">Grow Stronger.</span>
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mt-5 max-w-[520px] text-sm leading-7 text-[#69766F] sm:text-base sm:leading-8"
              >
                A collection of coding exercises and personal challenges to
                sharpen my skills.
              </TextCustomer>
              <Button
                type="primary"
                size="large"
                href="#featured-exercises"
                className="!mt-7 !flex !h-12 !items-center !gap-3 !rounded-lg !bg-primary !px-5 !text-xs !font-bold !shadow-none transition hover:!-translate-y-0.5 hover:!bg-[#155B46]"
              >
                View My Projects
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
            <div data-scroll-reveal className={scrollRevealClassName}>
              <PracticeIllustration />
            </div>
          </div>
        </section>

        <section
          id="exercise-categories"
          className="scroll-mt-24 px-6 py-16 sm:py-20 lg:px-[5%]"
          aria-labelledby="exercise-categories-heading"
        >
          <div className="mx-auto max-w-360">
            <div
              data-scroll-reveal
              className={`${scrollRevealClassName} mb-9 flex items-center justify-center gap-4 sm:mb-11`}
            >
              <span className="hidden h-px w-14 bg-[#BBD6C4] sm:block" />
              <div className="text-center">
                <TextCustomer
                  variant="p"
                  className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
                >
                  PRACTICE WITH PURPOSE
                </TextCustomer>
                <TextCustomer
                  variant="h2"
                  className="font-heading text-2xl font-bold tracking-tight text-dark sm:text-3xl"
                >
                  <span id="exercise-categories-heading">
                    Coding Exercises
                  </span>
                </TextCustomer>
              </div>
              <span className="hidden h-px w-14 bg-[#BBD6C4] sm:block" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {exerciseCategories.map((category) => (
                <ExerciseCategory key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="featured-exercises"
          className="scroll-mt-24 bg-[#F7F9F6] px-6 py-16 sm:py-20 lg:px-[5%]"
          aria-labelledby="featured-exercises-heading"
        >
          <div className="mx-auto max-w-360">
            <div
              data-scroll-reveal
              className={`${scrollRevealClassName} mb-9 text-center`}
            >
              <TextCustomer
                variant="p"
                className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
              >
                A FEW THINGS TO PRACTICE
              </TextCustomer>
              <TextCustomer
                variant="h2"
                className="font-heading text-2xl font-bold tracking-tight text-dark sm:text-3xl"
              >
                <span id="featured-exercises-heading">Featured Exercises</span>
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#69766F]"
              >
                Practice ideas across problem-solving, interface work, APIs,
                and small full-stack builds.
              </TextCustomer>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {featuredExercises.map((exercise) => (
                <ExerciseCard key={exercise.id} exercise={exercise} />
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-[#7C8A80]">
              Repository and demo links are shown when they are available.
            </p>
          </div>
        </section>

        <section
          data-scroll-reveal
          className={`${scrollRevealClassName} mx-6 my-12 rounded-2xl bg-[#E9F3ED] px-6 py-8 sm:mx-[5%] sm:px-10 lg:mx-auto lg:max-w-[1296px]`}
        >
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-primary">
                <Code2 size={23} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-lg font-bold text-dark">
                  Keep Coding, Keep Growing!
                </h2>
                <p className="mt-1 text-sm text-[#69766F]">
                  Practice today for a better tomorrow.
                </p>
              </div>
            </div>
            <a
              href="/skills"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#155B46]"
            >
              Explore Skills
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
