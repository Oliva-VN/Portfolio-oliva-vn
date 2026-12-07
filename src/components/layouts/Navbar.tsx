import { useState } from "react";
import { Button } from "antd";
import { Code2, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import CustomImage from "@/components/ImageCustomer/ImageCustomer";
import TextCustomer from "@/components/TextCustomer/TextCustomer";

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
  page: PageName;
}

const navigation: Record<PageName, Record<Language, NavigationLink[]>> = {
  home: {
    en: [
      { label: "About", href: "/about" },
      { label: "Skills", href: "/skills" },
      { label: "Exercises", href: "/exercises" },
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
    vi: [
      { label: "Giới thiệu", href: "/about" },
      { label: "Kỹ năng", href: "/skills" },
      { label: "Bài tập", href: "/exercises" },
      { label: "Kinh nghiệm", href: "#experience" },
      { label: "Dự án", href: "/projects" },
      { label: "Liên hệ", href: "/contact" },
    ],
  },
  about: {
    en: [
      { label: "Home", href: "/" },
      { label: "My Story", href: "#story" },
      { label: "What I Do", href: "#what-i-do" },
      { label: "Journey", href: "#journey" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
    vi: [
      { label: "Trang chủ", href: "/" },
      { label: "Câu chuyện", href: "#story" },
      { label: "Tôi làm gì", href: "#what-i-do" },
      { label: "Hành trình", href: "#journey" },
      { label: "Dự án", href: "/projects" },
      { label: "Liên hệ", href: "/contact" },
    ],
  },
  skills: {
    en: [
      { label: "Home", href: "/" },
      { label: "Technical Skills", href: "#technical-skills" },
      { label: "Exercises", href: "/exercises" },
      { label: "Soft Skills", href: "#soft-skills" },
      { label: "Journey", href: "#journey" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
    vi: [
      { label: "Trang chủ", href: "/" },
      { label: "Kỹ năng chuyên môn", href: "#technical-skills" },
      { label: "Bài tập", href: "/exercises" },
      { label: "Kỹ năng mềm", href: "#soft-skills" },
      { label: "Hành trình", href: "#journey" },
      { label: "Dự án", href: "/projects" },
      { label: "Liên hệ", href: "/contact" },
    ],
  },
  exercises: {
    en: [
      { label: "Home", href: "/" },
      { label: "Skills", href: "/skills" },
      { label: "Categories", href: "#exercise-categories" },
      { label: "Featured", href: "#featured-exercises" },
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
    vi: [
      { label: "Trang chủ", href: "/" },
      { label: "Kỹ năng", href: "/skills" },
      { label: "Danh mục", href: "#exercise-categories" },
      { label: "Nổi bật", href: "#featured-exercises" },
      { label: "Dự án", href: "/projects" },
      { label: "Liên hệ", href: "/contact" },
    ],
  },
  contact: {
    en: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects" },
      { label: "About", href: "/about" },
      { label: "Skills", href: "/skills" },
      { label: "Exercises", href: "/exercises" },
    ],
    vi: [
      { label: "Trang chủ", href: "/" },
      { label: "Dự án", href: "/projects" },
      { label: "Giới thiệu", href: "/about" },
      { label: "Kỹ năng", href: "/skills" },
      { label: "Bài tập", href: "/exercises" },
    ],
  },
  projects: {
    en: [
      { label: "Home", href: "/" },
      { label: "Featured", href: "#featured-projects" },
      { label: "All Projects", href: "#all-projects" },
      { label: "Technologies", href: "#technologies" },
      { label: "Contact", href: "/contact" },
    ],
    vi: [
      { label: "Trang chủ", href: "/" },
      { label: "Nổi bật", href: "#featured-projects" },
      { label: "Tất cả dự án", href: "#all-projects" },
      { label: "Công nghệ", href: "#technologies" },
      { label: "Liên hệ", href: "/contact" },
    ],
  },
  projectDetails: {
    en: [
      { label: "Home", href: "/" },
      { label: "Featured", href: "/projects#featured-projects" },
      { label: "All Projects", href: "/projects#all-projects" },
      { label: "Technologies", href: "/projects#technologies" },
      { label: "Contact", href: "/contact" },
    ],
    vi: [
      { label: "Trang chủ", href: "/" },
      { label: "Nổi bật", href: "/projects#featured-projects" },
      { label: "Tất cả dự án", href: "/projects#all-projects" },
      { label: "Công nghệ", href: "/projects#technologies" },
      { label: "Liên hệ", href: "/contact" },
    ],
  },
};

const Navbar = ({
  language,
  onLanguageChange,
  page,
}: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = navigation[page][language];
  const languageLabel =
    language === "en" ? "Switch to Vietnamese" : "Switch to English";

  const renderLink = (link: NavigationLink, mobile = false) => {
    const className = mobile
      ? "text-sm font-medium text-[#53645A] transition-colors hover:text-primary"
      : "text-xs font-medium text-[#69766F] transition-colors hover:text-primary";
    const closeMenu = () => setMenuOpen(false);

    if (link.href.startsWith("/") && !link.href.includes("#")) {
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
    <header className="relative z-20 border-b border-[#E5ECE6] bg-[#F7F9F6]">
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
  );
};

export default Navbar;
