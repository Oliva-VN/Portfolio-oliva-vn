import type { Language } from "@/components/layouts/Navbar";

const content = {
  en: {
    hero: {
      label: "ABOUT ME",
      title: "A little about who I am.",
      intro:
        "I’m Nguyen Dinh Chinh, a developer interested in building useful, reliable web applications.",
      description:
        "I focus on backend engineering and frontend development, bringing thoughtful APIs and clear, user-friendly interfaces together.",
      availability: "Available for opportunities",
      profileLabel: "Developer avatar for Nguyen Dinh Chinh",
    },
    life: {
      eyebrow: "LIFE OUTSIDE WORK",
      title: "Games, travel, and life beyond code.",
      paragraphs: [
        "I enjoy playing games and traveling to new places. I like discovering new environments and seeing more of the world.",
        "I hope to be recognized for who I am and for the value I bring.",
      ],
      interests: ["Gaming", "Travel"],
    },
    experience: {
      eyebrow: "MY EXPERIENCE",
      title: "From graduation to building real products.",
      description:
        "I built on my formal training through practical work on web and app projects.",
      steps: [
        {
          period: "2024",
          title: "Graduated from FPT Polytechnic",
          description:
            "Completed my college studies at FPT Polytechnic and began my professional journey in software development.",
          projects: [],
        },
        {
          period: "2024–2026 · 2 years",
          title: "Software developer · AgileTech",
          description:
            "Contributed to projects across different areas, including:",
          projects: [
            "Fashion and Cisco projects",
            "Management website for an English center",
            "Backend and admin dashboard for the Peakalapool app",
          ],
        },
      ],
    },
    cta: {
      eyebrow: "WHAT'S NEXT",
      title: "Let’s make something meaningful.",
      description:
        "Explore what I’m building, get in touch, or take a look at my CV.",
      projects: "Explore my projects",
      contact: "Contact me",
      cv: "Download CV",
    },
  },
  vi: {
    hero: {
      label: "GIỚI THIỆU",
      title: "Đôi nét về tôi.",
      intro:
        "Tôi là Nguyễn Đình Chính, một lập trình viên quan tâm đến việc xây dựng các ứng dụng web hữu ích và đáng tin cậy.",
      description:
        "Tôi tập trung vào kỹ thuật backend và phát triển frontend, kết hợp API rõ ràng với giao diện thân thiện, dễ sử dụng.",
      availability: "Sẵn sàng cho cơ hội mới",
      profileLabel: "Ảnh đại diện lập trình viên Nguyễn Đình Chính",
    },
    life: {
      eyebrow: "CUỘC SỐNG NGOÀI CÔNG VIỆC",
      title: "Game, du lịch và cuộc sống ngoài lập trình.",
      paragraphs: [
        "Tôi thích chơi game và đi du lịch đến những nơi mới. Tôi thích khám phá những không gian khác nhau và ngắm nhìn thế giới rộng lớn hơn.",
        "Tôi mong muốn được mọi người công nhận con người và những đóng góp của mình.",
      ],
      interests: ["Chơi game", "Du lịch"],
    },
    experience: {
      eyebrow: "KINH NGHIỆM CỦA TÔI",
      title: "Từ tốt nghiệp đến xây dựng sản phẩm thực tế.",
      description:
        "Tôi vận dụng kiến thức được đào tạo vào các dự án website và ứng dụng thực tế.",
      steps: [
        {
          period: "2024",
          title: "Tốt nghiệp FPT Polytechnic",
          description:
            "Hoàn thành chương trình cao đẳng tại FPT Polytechnic và bắt đầu hành trình làm việc chuyên nghiệp trong lĩnh vực phần mềm.",
          projects: [],
        },
        {
          period: "2024–2026 · 2 năm",
          title: "Lập trình viên · AgileTech",
          description:
            "Tham gia các dự án thuộc nhiều lĩnh vực, bao gồm:",
          projects: [
            "Các dự án thời trang và Cisco",
            "Website quản lý cho trung tâm tiếng Anh",
            "Backend và admin dashboard cho ứng dụng Peakalapool",
          ],
        },
      ],
    },
    cta: {
      eyebrow: "BƯỚC TIẾP THEO",
      title: "Cùng tạo nên điều ý nghĩa.",
      description:
        "Khám phá những gì tôi đang xây dựng, liên hệ với tôi hoặc xem CV.",
      projects: "Khám phá dự án",
      contact: "Liên hệ",
      cv: "Tải CV",
    },
  },
};

export type AboutCopy = (typeof content)["en"];

export const getAboutCopy = (language: Language): AboutCopy =>
  content[language];
