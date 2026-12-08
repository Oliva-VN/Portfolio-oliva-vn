import { useEffect, useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import type { Language } from "@/components/layouts/Navbar";
import AboutCTA from "./components/AboutCTA";
import AboutHero from "./components/AboutHero";
import ExperienceTimeline from "./components/ExperienceTimeline";
import PersonalLife from "./components/PersonalLife";
import { getAboutCopy } from "./content";
import "./About.css";

export default function About() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = getAboutCopy(language);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".about-reveal");
    const revealAll = () =>
      sections.forEach((section) => section.classList.add("is-visible"));

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <MainLayout
      language={language}
      onLanguageChange={setLanguage}
      page="about"
    >
      <main className="min-h-screen overflow-hidden bg-white text-dark">
        <AboutHero copy={copy.hero} />
        <ExperienceTimeline copy={copy.experience} />
        <PersonalLife copy={copy.life} />
        <AboutCTA copy={copy.cta} />
      </main>
    </MainLayout>
  );
}