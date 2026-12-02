import { useState } from "react";
import { Button } from "antd";
import {
  Mail,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
  // Menu,
  // X,
} from "lucide-react";
import CustomImage from "@/components/ImageCustomer/ImageCustomer";

// type Language = "en" | "vi";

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

const navTargets = ["about", "skills", "experience", "projects", "contact"];

export default function Home() {
  const [language, setLanguage] = useState<"en" | "vi">("en");
  const [menuOpen, setMenuOpen] = useState(false);

  const translation = translations[language];

  return (
    <div className="min-h-screen overflow-hidden bg-[#F7F9F6] text-[#17221F]">
      <div className="relative z-20 mx-20 flex h-20.5 max-w-360 items-center justify-between border-b border-[#E5ECE6] px-6 lg:px-[7%]">
        <a
          className="flex items-center gap-2.5 font-heading text-xl font-extrabold tracking-tight"
          href="/"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-mint text-primary">
            <Code2 size={20} />
          </span>
          <span>
            Nguyen Dinh Chinh<span className="text-primary">.</span>
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden items-center gap-7 md:flex">
          {translation.nav.map((item) => (
            <a
              key={item}
              className="text-xs font-medium text-[#69766F] transition-colors hover:text-primary"
              href={`#${navTargets[translation.nav.indexOf(item)]}`}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Language Switcher */}
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setLanguage(language === "en" ? "vi" : "en")}
            className="!flex !h-9 !w-9 !items-center !justify-center !rounded-lg !p-0 transition hover:!bg-mint"
          >
            <CustomImage
              src={
                language === "en"
                  ? "/image-svg/vietnam-flag-icon.svg"
                  : "/image-svg/united-states-flag-icon.svg"
              }
              alt={language === "en" ? "Vietnam" : "English"}
              className="!h-5 !w-5"
              preview={false}
            />
          </Button>

          {/* <Button
            type="primary"
            href={`${navTargets[4]}`}
            className="hidden! h-10! items-center! gap-2! rounded-lg! px-4! text-xs! font-semibold! shadow-none! hover:bg-[#155b46]! sm:flex!"
          >
            {translation.nav[4]}
            <ArrowRight size={15} />
          </Button> */}

          {/* <Button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-[#17221F] md:hidden"
            aria-label="toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button> */}
        </div>
        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <nav className="absolute left-0 right-0 top-20.25 flex flex-col gap-4 border-b border-[#E5ECE6] bg-[#F7F9F6] px-6 py-6 shadow-lg md:hidden">
            {translation.nav.map((item, index) => (
              <a
                key={item}
                href={navTargets[index]}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#53645A] hover:text-primary"
              >
                {item}
              </a>
            ))}
          </nav>
        )}
      </div>

      <div className="relative mx-auto grid min-h-170 max-w-360 items-center gap-12 px-6 py-16 md:grid-cols-2 lg:px-[7%]">
        <div className="relative z-10">
          {/* AVAILABILITY */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#DCEBE0] bg-[#F0F8F1] px-4 py-2 text-[11px] font-semibold text-[#4B765D]">
            <span className="size-2 rounded-full bg-[#35A36F] shadow-[0_0_0_4px_#E1F2E6]" />
            {translation.status}
          </div>

          <p className="mb-4 text-[10px] font-bold tracking-[2px] text-primary">
            {translation.role}
          </p>

          {/* HEADING */}
          <h1 className="font-heading text-[clamp(42px,5vw,68px)] font-extrabold leading-[1.13] tracking-[-3px] text-dark">
            {translation.title[0]}
            <br />

            <span className="text-primary">{translation.title[1]}</span>

            <br />

            {translation.title[2]}
          </h1>

          <p className="mt-6 max-w-122.5 text-sm leading-8 text-[#6B7870]">
            {translation.description}
          </p>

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
          {/* SOCIAL LINKS */}
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="https://github.com/YOUR_GITHUB"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs font-semibold text-[#66756B] transition hover:text-primary"
            >
              <CustomImage src="/images/github.png" alt="GitHub" />
              GitHub
              <ArrowUpRight size={12} />
            </a>

            {/* <a
              href="https://linkedin.com/in/YOUR_LINKEDIN"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs font-semibold text-[#66756B] transition hover:text-primary"
            >
              <Linkedin size={17} />
              LinkedIn
              <ArrowUpRight size={12} />
            </a> */}

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="flex items-center gap-2 text-xs font-semibold text-[#66756B] transition hover:text-primary"
            >
              <Mail size={17} />
              Email
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
        {/* RIGHT VISUAL */}
        <div className="relative mx-auto flex min-h-105 w-full max-w-130 items-center justify-center">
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

              <span className="flex items-center gap-2">
                <Code2 size={13} />
                developer.ts
              </span>

              <span>•••</span>
            </div>

            <div className="space-y-2.5 p-7 font-mono text-xs leading-relaxed text-[#52665A]">
              <p className="mb-5 text-[10px] text-[#9AA79E]">
                {translation.comment}
              </p>

              <p>
                <span className="text-[#9161B5]">const</span> developer = {"{"}
              </p>

              <p className="pl-5">
                name: <span className="text-primary">"Your Name"</span>,
              </p>

              <p className="pl-5">
                role: <span className="text-primary">"Full-stack"</span>,
              </p>

              <p className="pl-5">skills: [</p>

              {["Laravel", "NestJS", "React", "Next.js"].map((skill) => (
                <p key={skill} className="pl-10 text-[#3983A0]">
                  "{skill}",
                </p>
              ))}

              <p className="pl-5">],</p>

              <p className="pl-5">
                available: <span className="text-[#C58A3B]">true</span>
              </p>

              <p>{"};"}</p>
            </div>
          </div>
          {/* FLOATING CARD */}
          <div className="absolute right-0 top-10 z-20 flex items-center gap-2 rounded-xl border border-[#E4ECE5] bg-white px-4 py-3 text-[11px] font-bold text-[#52665A] shadow-lg">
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
          className="absolute top-10 right-4 flex items-center gap-3 text-[9px] tracking-[2px] text-[#9AA69D] transition hover:text-primary"
        >
          {translation.scroll}
          <ArrowDown size={14} className="text-primary" />
        </a>
      </div>

      {/* QUICK INTRO */}
      <div
        id="about"
        className="mx-auto flex max-w-360 items-center gap-5 border-t border-[#E5ECE6] px-6 py-7 lg:px-[7%]"
      >
        <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint text-primary">
          <Code2 size={21} />
        </div>

        <div>
          <p className="mb-1 text-[9px] font-bold tracking-[1.5px] text-primary">
            CURRENTLY FOCUSED ON
          </p>

          <p className="text-xs leading-6 text-[#66756B]">
            Creating maintainable solutions with a balance of engineering
            quality and user experience.
          </p>
        </div>

        <span className="ml-auto hidden whitespace-nowrap text-[10px] tracking-wider text-[#A4AFA6] sm:block">
          01 — 05
        </span>
      </div>
    </div>
  );
}
