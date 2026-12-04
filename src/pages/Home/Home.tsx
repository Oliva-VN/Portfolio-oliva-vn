import { useState } from "react";
import { Button } from "antd";
import { ArrowRight, ArrowDown, Code2, Sparkles } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import type { Language } from "@/components/layouts/Navbar";
import TextCustomer from "@/components/TextCustomer/TextCustomer";

const translations = {
  en: {
    nav: ["About", "Skills", "Experience", "Projects", "Contact"],
    status: "Available for opportunities",
    role: "FULL-STACK DEVELOPER",
    title: ["Building digital", "experiences", "with purpose."],
    description:
      "I turn ideas into reliable web applications — from well-structured APIs to thoughtful, user-friendly interfaces.",
    explore: "Explore My Work",
    download: "Download CV",
    scroll: "SCROLL TO EXPLORE",
    comment: "// Always learning. Always building.",
    footer: "Based in Vietnam · Open to remote opportunities",
  },
  vi: {
    nav: ["Giới thiệu", "Kỹ năng", "Kinh nghiệm", "Dự án", "Liên hệ"],
    status: "Sẵn sàng cho cơ hội mới",
    role: "LẬP TRÌNH VIÊN FULL-STACK",
    title: ["Xây dựng sản phẩm", "số hữu ích", "bằng tư duy kỹ thuật."],
    description:
      "Tôi biến ý tưởng thành ứng dụng web ổn định — từ API có cấu trúc tốt đến giao diện trực quan, thân thiện với người dùng.",
    explore: "Khám phá dự án",
    download: "Tải CV",
    scroll: "CUỘN ĐỂ KHÁM PHÁ",
    comment: "// Luôn học hỏi. Luôn xây dựng.",
    footer: "Việt Nam · Sẵn sàng làm việc từ xa",
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");

  const translation = translations[language];

  return (
    <MainLayout language={language} onLanguageChange={setLanguage} page="home">
      <main className="min-h-screen overflow-hidden bg-[#F7F9F6] text-[#17221F]">
        <div className="relative mx-auto grid max-w-360 items-center gap-8 px-6 py-9 sm:py-12 md:gap-8 lg:min-h-[588px] lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.78fr)] lg:gap-[clamp(24px,4vw,72px)] lg:px-[3.5%] lg:py-[42px] 2xl:px-12">
          <div className="relative z-10 max-w-[650px]">
            <div className="mb-6 flex items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-[#DCEBE0] bg-[#F0F8F1] px-4 py-2 text-[11px] font-semibold text-[#4B765D]">
                <span className="size-2 rounded-full bg-[#35A36F] shadow-[0_0_0_4px_#E1F2E6]" />
                {translation.status}
              </div>

              <TextCustomer
                variant="p"
                className="whitespace-nowrap text-[10px] font-bold tracking-[2px] text-primary"
              >
                {translation.role}
              </TextCustomer>
            </div>

            {/* HEADING */}
            <TextCustomer
              variant="h1"
              className="m-0 font-heading text-[clamp(38px,12vw,52px)] font-extrabold leading-[1.08] tracking-[-2px] text-dark sm:text-[clamp(44px,9vw,64px)] sm:leading-[1.06] sm:tracking-[-3.2px] lg:text-[clamp(48px,4.25vw,68px)]"
            >
              {translation.title[0]}
              <br />

              <TextCustomer variant="span" className="text-primary">
                {translation.title[1]}
              </TextCustomer>

              <br />

              {translation.title[2]}
            </TextCustomer>

            <TextCustomer
              variant="p"
              className="mt-6 max-w-122.5 text-sm leading-8 text-[#6B7870]"
            >
              {translation.description}
            </TextCustomer>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                type="primary"
                size="large"
                href="#projects"
                className="flex! h-12! items-center! gap-3! rounded-lg! bg-primary! px-5! text-xs! font-bold! shadow-none! hover:bg-[#155B46]!"
              >
                {translation.explore}
                <ArrowRight size={17} />
              </Button>

              <Button
                size="large"
                href="/cv.pdf"
                className="!flex !h-12 !items-center !gap-3 !rounded-lg !border-[#DCE5DD] !bg-white !px-5 !text-xs !font-bold !text-dark"
              >
                <ArrowDown size={16} />
                {translation.download}
              </Button>
            </div>
          </div>
          {/* RIGHT VISUAL */}
          <div className="relative mx-auto flex min-h-[360px] w-full max-w-[520px] items-center justify-center sm:min-h-[420px]">
            {/* DECORATIVE CIRCLES */}
            <div className="absolute h-75 w-110 rotate-[-25deg] rounded-[50%] border border-[#DDEBE0]" />
            <div className="absolute h-97.5 w-90 rotate-30 rounded-[50%] border border-[#DDEBE0]" />

            {/* CODE CARD */}
            <div className="relative z-10 w-full max-w-105 -rotate-3 overflow-hidden rounded-2xl border border-[#E3EBE4] bg-white shadow-[0_25px_70px_rgba(30,84,36,0.09)] transition-transform duration-500 hover:rotate-0">
              <div className="flex h-12 items-center justify-between border-b border-[#E9EFEA] bg-[#F7FAF7] px-5 text-[10px] text-[#8A978E]">
                <div className="flex gap-1.5">
                  <span className="size-1.75 rounded-full bg-[#D2DDD4]" />
                  <span className="size-1.75 rounded-full bg-[#D2DDD4]" />
                  <span className="size-1.75 rounded-full bg-[#D2DDD4]" />
                </div>

                <div className="flex items-center gap-2">
                  <Code2 size={13} />
                  <TextCustomer variant="span" className="text-inherit">
                    developer.ts
                  </TextCustomer>
                </div>

                <TextCustomer variant="span" className="text-inherit">
                  •••
                </TextCustomer>
              </div>

              <div className="space-y-2.5 p-7 font-mono text-xs leading-relaxed text-[#52665A]">
                <TextCustomer
                  variant="p"
                  className="mb-5 text-[10px] text-[#9AA79E]"
                >
                  {translation.comment}
                </TextCustomer>

                <TextCustomer
                  variant="p"
                  className="text-xs leading-relaxed text-inherit"
                >
                  <TextCustomer variant="span" className="text-[#9161B5]">
                    const
                  </TextCustomer>{" "}
                  developer ={" "}
                  {"{"}
                </TextCustomer>

                <TextCustomer
                  variant="p"
                  className="pl-5 text-xs leading-relaxed text-inherit"
                >
                  name:{" "}
                  <TextCustomer variant="span" className="text-primary">
                    "Your Name"
                  </TextCustomer>
                  ,
                </TextCustomer>

                <TextCustomer
                  variant="p"
                  className="pl-5 text-xs leading-relaxed text-inherit"
                >
                  role:{" "}
                  <TextCustomer variant="span" className="text-primary">
                    "Full-stack"
                  </TextCustomer>
                  ,
                </TextCustomer>

                <TextCustomer
                  variant="p"
                  className="pl-5 text-xs leading-relaxed text-inherit"
                >
                  skills: [
                </TextCustomer>

                {["Laravel", "NestJS", "React", "Next.js"].map((skill) => (
                  <TextCustomer
                    variant="p"
                    key={skill}
                    className="pl-10 text-xs leading-relaxed text-[#3983A0]"
                  >
                    "{skill}",
                  </TextCustomer>
                ))}

                <TextCustomer
                  variant="p"
                  className="pl-5 text-xs leading-relaxed text-inherit"
                >
                  ],
                </TextCustomer>

                <TextCustomer
                  variant="p"
                  className="pl-5 text-xs leading-relaxed text-inherit"
                >
                  available:{" "}
                  <TextCustomer variant="span" className="text-[#C58A3B]">
                    true
                  </TextCustomer>
                </TextCustomer>

                <TextCustomer
                  variant="p"
                  className="text-xs leading-relaxed text-inherit"
                >
                  {"};"}
                </TextCustomer>
              </div>
            </div>
            {/* FLOATING CARD */}
            <div className="absolute right-0 top-10 z-20 hidden items-center gap-2 rounded-xl border border-[#E4ECE5] bg-white px-4 py-3 text-[11px] font-bold text-[#52665A] shadow-lg lg:flex">
              <Sparkles size={16} className="text-primary" />
              Clean Code
            </div>

            <div className="absolute bottom-5 right-0 text-[9px] tracking-[2px] text-[#A4B0A6]">
              DESIGN · DEVELOP · DELIVER
            </div>
          </div>

          {/* SCROLL INDICATOR */}
          <a
            href="#about"
            className="absolute right-4 top-10 hidden items-center gap-3 text-[9px] tracking-[2px] text-[#9AA69D] transition hover:text-primary lg:flex"
          >
            {translation.scroll}
            <ArrowDown size={14} className="text-primary" />
          </a>
        </div>

        {/* QUICK INTRO */}
        <div
          id="about"
          className="mx-auto flex min-h-[86px] w-full max-w-360 items-center gap-5 border-t border-[#E5ECE6] px-6 py-7 lg:px-[3.5%] 2xl:px-12"
        >
          <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint text-primary">
            <Code2 size={21} />
          </div>

          <div>
            <TextCustomer
              variant="p"
              className="mb-1 text-[9px] font-bold tracking-[1.5px] text-primary"
            >
              CURRENTLY FOCUSED ON
            </TextCustomer>

            <TextCustomer
              variant="p"
              className="text-xs leading-6 text-[#66756B]"
            >
              Creating maintainable solutions with a balance of engineering
              quality and user experience.
            </TextCustomer>
          </div>

          <TextCustomer
            variant="span"
            className="ml-auto hidden whitespace-nowrap text-[10px] tracking-wider text-[#A4AFA6] sm:block"
          >
            01 — 05
          </TextCustomer>
        </div>
      </main>
    </MainLayout>
  );
}
