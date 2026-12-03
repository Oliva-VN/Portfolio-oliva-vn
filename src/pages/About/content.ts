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
    story: {
      eyebrow: "MY STORY",
      title: "Learning by building.",
      mindset: "THINK DEEP. WORK HARD.",
      paragraphs: [
        "My interest in software development grew from wanting to understand how digital products work and how code can solve practical problems.",
        "I started by learning programming fundamentals and gradually moved toward building real applications. Each project gives me another opportunity to practice, ask better questions, and improve.",
        "Today, I enjoy working across backend engineering and frontend development. I’m committed to learning continuously and making each solution clearer, more reliable, and more useful.",
      ],
    },
    services: {
      eyebrow: "WHAT I DO",
      title: "Building from both sides of the stack.",
      description:
        "I bring together backend foundations, frontend craft, and a steady engineering mindset.",
      cards: [
        {
          title: "Backend Development",
          description:
            "Building structured application services and dependable APIs.",
          skills: [
            "PHP / Laravel",
            "Node.js / NestJS",
            "REST APIs",
            "MySQL",
            "Redis",
            "Authentication & Authorization",
          ],
        },
        {
          title: "Frontend Development",
          description:
            "Creating responsive interfaces with a focus on clarity and usability.",
          skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Ant Design"],
        },
        {
          title: "Engineering Mindset",
          description:
            "Approaching each problem with care, curiosity, and a willingness to improve.",
          skills: [
            "Clean Code",
            "Problem Solving",
            "Scalable Architecture",
            "Continuous Learning",
          ],
        },
      ],
    },
    journey: {
      eyebrow: "MY JOURNEY",
      title: "A practice of steady progress.",
      description:
        "A learning journey, not a list of job titles—focused on the steps that keep me growing as a developer.",
      steps: [
        {
          title: "Discovering software",
          description:
            "An interest in how software works sparked my curiosity about programming and the problems it can solve.",
        },
        {
          title: "Learning the foundations",
          description:
            "I began learning programming concepts and developing a stronger understanding through practice.",
        },
        {
          title: "Building applications",
          description:
            "I started applying what I learned by building real applications and exploring both backend and frontend work.",
        },
        {
          title: "Continuing to improve",
          description:
            "I keep learning, refining my approach, and looking for ways to make my work more thoughtful and reliable.",
        },
      ],
    },
    philosophy: {
      eyebrow: "PERSONAL PHILOSOPHY",
      quote: "Think Deep. Work Hard.",
      description:
        "I believe good work starts with thinking problems through, then meeting them with persistence and discipline. Stay curious, learn from each step, and keep improving.",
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
    story: {
      eyebrow: "CÂU CHUYỆN CỦA TÔI",
      title: "Học hỏi qua việc xây dựng.",
      mindset: "NGHĨ SÂU. LÀM HẾT MÌNH.",
      paragraphs: [
        "Sự quan tâm của tôi đến phát triển phần mềm bắt đầu từ mong muốn tìm hiểu cách sản phẩm số hoạt động và cách mã nguồn có thể giải quyết vấn đề thực tế.",
        "Tôi bắt đầu với những kiến thức lập trình nền tảng, rồi dần tiến tới xây dựng ứng dụng thực tế. Mỗi dự án là một cơ hội để thực hành, đặt câu hỏi tốt hơn và tiến bộ.",
        "Hiện tại, tôi yêu thích công việc ở cả backend lẫn frontend. Tôi luôn học hỏi và cố gắng làm cho mỗi giải pháp rõ ràng, đáng tin cậy và hữu ích hơn.",
      ],
    },
    services: {
      eyebrow: "TÔI LÀM GÌ",
      title: "Phát triển toàn diện hai phía của ứng dụng.",
      description:
        "Tôi kết hợp nền tảng backend, sự chỉn chu ở frontend và tư duy kỹ thuật bền bỉ.",
      cards: [
        {
          title: "Phát triển Backend",
          description: "Xây dựng dịch vụ ứng dụng có cấu trúc và API đáng tin cậy.",
          skills: [
            "PHP / Laravel",
            "Node.js / NestJS",
            "REST APIs",
            "MySQL",
            "Redis",
            "Xác thực & Phân quyền",
          ],
        },
        {
          title: "Phát triển Frontend",
          description:
            "Tạo giao diện linh hoạt, chú trọng sự rõ ràng và dễ sử dụng.",
          skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Ant Design"],
        },
        {
          title: "Tư duy kỹ thuật",
          description:
            "Tiếp cận vấn đề cẩn trọng, ham học hỏi và luôn sẵn sàng cải thiện.",
          skills: [
            "Mã nguồn rõ ràng",
            "Giải quyết vấn đề",
            "Kiến trúc có khả năng mở rộng",
            "Học hỏi liên tục",
          ],
        },
      ],
    },
    journey: {
      eyebrow: "HÀNH TRÌNH CỦA TÔI",
      title: "Không ngừng tiến bộ từng bước.",
      description:
        "Đây là hành trình học hỏi, không phải danh sách chức danh—tập trung vào những bước giúp tôi trưởng thành hơn.",
      steps: [
        {
          title: "Khám phá phần mềm",
          description:
            "Sự tò mò về cách phần mềm hoạt động đã khơi gợi hứng thú của tôi với lập trình và những vấn đề có thể giải quyết.",
        },
        {
          title: "Học kiến thức nền tảng",
          description:
            "Tôi bắt đầu tìm hiểu các khái niệm lập trình và củng cố kiến thức thông qua thực hành.",
        },
        {
          title: "Xây dựng ứng dụng",
          description:
            "Tôi áp dụng kiến thức đã học vào các ứng dụng thực tế và khám phá cả backend lẫn frontend.",
        },
        {
          title: "Tiếp tục hoàn thiện",
          description:
            "Tôi tiếp tục học hỏi, trau dồi cách làm và tìm hướng để công việc ngày càng chỉn chu, đáng tin cậy.",
        },
      ],
    },
    philosophy: {
      eyebrow: "TRIẾT LÝ CÁ NHÂN",
      quote: "Nghĩ sâu. Làm hết mình.",
      description:
        "Tôi tin rằng công việc tốt bắt đầu bằng việc suy nghĩ thấu đáo, sau đó kiên trì và kỷ luật để giải quyết vấn đề. Luôn tò mò, học từ mỗi bước và không ngừng tiến bộ.",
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
