import { useState } from "react";
import { Button } from "antd";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";

type Language = "EN" | "VI";

const translations = {
  EN: {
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
  VI: {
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
      <div className="relative z-20 mx-20 flex h-[82px] max-w-[1440px] items-center justify-between border-b border-[#E5ECE6] px-6 lg:px-[7%]">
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
          {translation.nav.map((item, index) => (
            <a
              key={item}
              className="text-xs font-medium text-[#69766F] transition-colors hover:text-primary"
              href={`#${navTargets[translation.nav.indexOf(item)]}`}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
