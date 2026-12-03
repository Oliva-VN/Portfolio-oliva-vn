import { useEffect, useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import type { Language } from "@/components/layouts/Navbar";
import AboutCTA from "./components/AboutCTA";
import AboutHero from "./components/AboutHero";
import AboutStory from "./components/AboutStory";
import JourneyTimeline from "./components/JourneyTimeline";
import PersonalPhilosophy from "./components/PersonalPhilosophy";
import WhatIDo from "./components/WhatIDo";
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
        <AboutStory copy={copy.story} />
        <WhatIDo copy={copy.services} />
        <JourneyTimeline copy={copy.journey} />
        <PersonalPhilosophy copy={copy.philosophy} />
        <AboutCTA copy={copy.cta} />
      </main>
    </MainLayout>
  );
}