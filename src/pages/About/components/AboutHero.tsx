import {
  ArrowUpRight,
  Mail,
} from "lucide-react";
import { GithubOutlined, LinkedinOutlined } from "@ant-design/icons";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import type { AboutCopy } from "../content";

interface AboutHeroProps {
  copy: AboutCopy["hero"];
}

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/YOUR_GITHUB",
    icon: GithubOutlined,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/YOUR_LINKEDIN",
    icon: LinkedinOutlined,
  },
  {
    label: "Email",
    href: "mailto:dinhnguyendev1123@gmail.com",
    icon: Mail,
  },
];

export default function AboutHero({ copy }: AboutHeroProps) {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-360 items-center gap-14 px-6 py-20 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:px-[7%] lg:py-28"
    >
      <div className="about-reveal">
        <TextCustomer
          variant="p"
          className="mb-5 text-[10px] font-bold tracking-[2px] text-primary"
        >
          {copy.label}
        </TextCustomer>
        <TextCustomer
          variant="h1"
          className="max-w-3xl font-heading text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[1.05] tracking-[-0.045em] text-dark"
        >
          {copy.title}
        </TextCustomer>
        <TextCustomer
          variant="p"
          className="mt-7 max-w-2xl text-lg leading-8 text-[#53645A]"
        >
          {copy.intro}
        </TextCustomer>
        <TextCustomer
          variant="p"
          className="mt-4 max-w-2xl text-sm leading-7 text-[#69766F]"
        >
          {copy.description}
        </TextCustomer>

        <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#DCEBE0] bg-[#F0F8F1] px-4 py-2 text-xs font-semibold text-[#4B765D]">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[#35A36F] shadow-[0_0_0_4px_#E1F2E6]"
          />
          {copy.availability}
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noreferrer"}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#66756B] transition-colors hover:text-primary"
            >
              <Icon className="size-[17px]" aria-hidden="true" />
              {label}
              {label !== "Email" && (
                <ArrowUpRight size={13} aria-hidden="true" />
              )}
            </a>
          ))}
        </div>
      </div>

      <div className="about-reveal about-stagger-1 flex justify-center lg:justify-end">
        <div className="relative grid aspect-square w-full max-w-95 place-items-center rounded-[2rem] border border-[#DFEAE1] bg-[#E9F3ED] p-5 shadow-[0_25px_70px_rgba(30,84,36,0.08)]">
          <div
            role="img"
            aria-label={copy.profileLabel}
            className="grid size-[min(70vw,17rem)] place-items-center rounded-full border-[10px] border-white bg-[#1E7257] font-heading text-6xl font-extrabold tracking-tight text-white shadow-xl"
          >
            NC
          </div>
          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-[#E5ECE6] bg-white px-4 py-3 text-xs font-semibold text-[#53645A] shadow-lg">
            Nguyen Dinh Chinh
          </div>
        </div>
      </div>
    </section>
  );
}
