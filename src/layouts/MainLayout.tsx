import type { ReactNode } from "react";
import { Button } from "antd";
import { ArrowLeft } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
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
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const backLabel = language === "en" ? "Back" : "Quay lại";

  return (
    <>
      <Navbar
        language={language}
        onLanguageChange={onLanguageChange}
        page={page}
      />
      {pathname !== "/" && !pathname.startsWith("/projects/") && (
        <Button
          onClick={() => {
            if (window.history.state?.idx > 0) {
              navigate(-1);
              return;
            }
            navigate("/");
          }}
          aria-label={
            language === "en"
              ? "Go back to the previous page"
              : "Quay lại trang trước"
          }
          className="!fixed !top-25 !left-22 !z-30 !inline-flex !h-11 !items-center !gap-2 !rounded-full !border-[#DCE5DD] !bg-white !px-4 !text-xs !font-semibold !text-dark !shadow-lg transition hover:!-translate-y-0.5 hover:!border-primary hover:!text-primary"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {backLabel}
        </Button>
      )}
      {children}
    </>
  );
}
