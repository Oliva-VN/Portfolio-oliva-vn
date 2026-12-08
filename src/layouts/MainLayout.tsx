import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navbar, {
  type Language,
  type PageName,
} from "@/components/layouts/Navbar";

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

  useEffect(() => {
    if (!hash) return;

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
        page={page}
      />
      {children}
    </>
  );
}
