import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navbar, {
  type Language,
  type PageName,
} from "@/components/layouts/Navbar";
import { useTheme } from "@/hooks/useTheme";

interface MainLayoutProps {
  children: ReactNode;
  language: Language;
  onLanguageChange: (language: Language) => void;
  page: PageName;
}

export default function MainLayout({
  children,
  language,
  onLanguageChange,
  page,
}: MainLayoutProps) {
  const { pathname, hash } = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    const targetId = decodeURIComponent(hash.slice(1));
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView();
    });
  }, [hash, pathname]);

  return (
    <>
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        theme={theme}
        onThemeToggle={toggleTheme}
        page={page}
      />
      {children}
    </>
  );
}
