import { useState } from "react";
import { Button } from "antd";
import { Code2, Menu, Moon, Sun, X } from "lucide-react";
import { Link } from "react-router-dom";
import CustomImage from "@/components/ImageCustomer/ImageCustomer";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import type { Theme } from "@/hooks/useTheme";

export type Language = "en" | "vi";
export type PageName =
  | "home"
  | "about"
  | "skills"
  | "exercises"
  | "contact"
  | "projects"
  | "projectDetails";

interface NavigationLink {
  label: string;
  href: string;
}

interface NavbarProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  theme: Theme;
  onThemeToggle: () => void;
  page: PageName;
}

const navigation: Record<Language, NavigationLink[]> = {
  en: [
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Exercises", href: "/exercises" },
    { label: "Experience", href: "/about#experience" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
  vi: [
    { label: "Giới thiệu", href: "/about" },
    { label: "Kỹ năng", href: "/skills" },
    { label: "Bài tập", href: "/exercises" },
    { label: "Kinh nghiệm", href: "/about#experience" },
    { label: "Dự án", href: "/projects" },
    { label: "Liên hệ", href: "/contact" },
  ],
};

const sectionNavigation: Record<
  PageName,
  Record<Language, NavigationLink[]>
> = {
  home: {
    en: [
      { label: "Home", href: "#home-overview" },
      { label: "About", href: "#about" },
    ],
    vi: [
      { label: "Trang chủ", href: "#home-overview" },
      { label: "Giới thiệu", href: "#about" },
    ],
  },
  about: {
    en: [
      { label: "About Me", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Life & Goals", href: "#life" },
      { label: "Contact", href: "#contact" },
    ],
    vi: [
      { label: "Giới thiệu", href: "#about" },
      { label: "Kinh nghiệm", href: "#experience" },
      { label: "Cuộc sống", href: "#life" },
      { label: "Liên hệ", href: "#contact" },
    ],
  },
  skills: {
    en: [
      { label: "My Skills", href: "#my-skills" },
      { label: "Technical Skills", href: "#technical-skills" },
      { label: "Soft Skills", href: "#soft-skills" },
      { label: "Journey", href: "#journey" },
    ],
    vi: [
      { label: "Kỹ năng", href: "#my-skills" },
      { label: "Kỹ năng chuyên môn", href: "#technical-skills" },
      { label: "Kỹ năng mềm", href: "#soft-skills" },
      { label: "Hành trình", href: "#journey" },
    ],
  },
  exercises: {
    en: [
      { label: "My Exercises", href: "#exercise-overview" },
      { label: "Categories", href: "#exercise-categories" },
      { label: "Featured Exercises", href: "#featured-exercises" },
    ],
    vi: [
      { label: "Bài tập", href: "#exercise-overview" },
      { label: "Danh mục", href: "#exercise-categories" },
      { label: "Bài tập nổi bật", href: "#featured-exercises" },
    ],
  },
  contact: {
    en: [
      { label: "Get in Touch", href: "#contact-overview" },
      { label: "Contact Details", href: "#contact-details" },
      { label: "Social Links", href: "#social-links" },
    ],
    vi: [
      { label: "Liên hệ", href: "#contact-overview" },
      { label: "Thông tin liên hệ", href: "#contact-details" },
      { label: "Mạng xã hội", href: "#social-links" },
    ],
  },
  projects: {
    en: [
      { label: "My Projects", href: "#projects-overview" },
      { label: "Featured Projects", href: "#featured-projects" },
      { label: "All Projects", href: "#all-projects" },
    ],
    vi: [
      { label: "Dự án", href: "#projects-overview" },
      { label: "Dự án nổi bật", href: "#featured-projects" },
      { label: "Tất cả dự án", href: "#all-projects" },
    ],
  },
  projectDetails: {
    en: [
      { label: "Overview", href: "#overview-heading" },
      { label: "Features", href: "#features-heading" },
      { label: "Responsibilities", href: "#responsibilities-heading" },
      { label: "Technologies", href: "#technologies-used-heading" },
      { label: "Gallery", href: "#gallery-heading" },
    ],
    vi: [
      { label: "Tổng quan", href: "#overview-heading" },
      { label: "Tính năng", href: "#features-heading" },
      { label: "Trách nhiệm", href: "#responsibilities-heading" },
      { label: "Công nghệ", href: "#technologies-used-heading" },
      { label: "Thư viện ảnh", href: "#gallery-heading" },
    ],
  },
};

const Navbar = ({
  language,
  onLanguageChange,
  theme,
  onThemeToggle,
  page,
}: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = navigation[language];
  const sectionLinks = sectionNavigation[page][language];
  const languageLabel =
    language === "en" ? "Switch to Vietnamese" : "Switch to English";
  const themeLabel =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  const renderLink = (link: NavigationLink, mobile = false) => {
    const className = mobile
      ? "text-sm font-medium text-[#53645A] transition-colors hover:text-primary"
      : "text-xs font-medium text-[#69766F] transition-colors hover:text-primary";
    const closeMenu = () => setMenuOpen(false);

    if (link.href.startsWith("/")) {
      return (
        <Link
          key={link.label}
          to={link.href}
          onClick={closeMenu}
          className={className}
        >
          {link.label}
        </Link>
      );
    }

    return (
      <a
        key={link.label}
        href={link.href}
        onClick={closeMenu}
        className={className}
      >
        {link.label}
      </a>
    );
  };

  return (
    <>
      <header className="relative z-40 border-b border-[#E5ECE6] bg-[#F7F9F6]">
      <div className="mx-auto flex h-20.5 w-full max-w-360 items-center justify-between px-6 lg:px-[3.5%] 2xl:px-12">
        <Link
          className="flex items-center gap-2.5 font-heading text-xl font-extrabold tracking-tight text-[#17221F]"
          to="/"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-mint text-primary">
            <Code2 size={20} aria-hidden="true" />
          </span>
          <TextCustomer
            variant="span"
            className="text-inherit"
            fontSize="inherit"
          >
            Nguyen Dinh Chinh
          </TextCustomer>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => renderLink(link))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            onClick={() =>
              onLanguageChange(language === "en" ? "vi" : "en")
            }
            aria-label={languageLabel}
            className="!flex !h-9 !w-9 !items-center !justify-center !rounded-lg !p-0 transition hover:!bg-mint"
          >
            <CustomImage
              src={
                language === "en"
                  ? "/image-svg/vietnam-flag-icon.svg"
                  : "/image-svg/united-states-flag-icon.svg"
              }
              alt={language === "en" ? "Vietnamese" : "English"}
              className="!h-5 !w-5"
              preview={false}
            />
          </Button>

          <Button
            onClick={onThemeToggle}
            aria-label={themeLabel}
            aria-pressed={theme === "dark"}
            className="!flex !h-9 !w-9 !items-center !justify-center !rounded-lg !p-0 transition hover:!bg-mint"
          >
            {theme === "light" ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </Button>

          <Button
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="!flex !h-9 !w-9 !items-center !justify-center !rounded-lg !p-0 md:!hidden"
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full flex flex-col gap-4 border-b border-[#E5ECE6] bg-[#F7F9F6] px-6 py-6 shadow-lg md:hidden"
        >
          {links.map((link) => renderLink(link, true))}
        </nav>
      )}

      </header>

      {page !== "home" && page !== "contact" && (
        <nav
          aria-label={language === "en" ? "Page sections" : "Mục trên trang"}
          className="sticky top-0 z-30 overflow-x-auto border-b border-[#E5ECE6] bg-[#F7F9F6]/95 px-6 py-3 shadow-sm backdrop-blur"
        >
          <div className="mx-auto flex w-max min-w-full items-center justify-center gap-2 sm:w-full sm:flex-wrap">
            {sectionLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex shrink-0 items-center rounded-full border border-[#D8E9DD] bg-[#E9F3ED] px-4 py-2 text-[10px] font-bold tracking-[0.8px] text-primary transition-colors hover:border-primary hover:bg-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;
