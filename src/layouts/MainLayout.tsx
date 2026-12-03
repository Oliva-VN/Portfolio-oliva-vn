import type { ReactNode } from "react";
import Navbar, { type Language, type PageName } from "@/components/layouts/Navbar";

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
