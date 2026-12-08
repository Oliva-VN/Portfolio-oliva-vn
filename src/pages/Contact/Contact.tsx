import { useState } from "react";
import { Button, Form, Input, message } from "antd";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GithubOutlined, LinkedinOutlined } from "@ant-design/icons";
import MainLayout from "@/layouts/MainLayout";
import type { Language } from "@/components/layouts/Navbar";
import TextCustomer from "@/components/TextCustomer/TextCustomer";
import useScrollReveal, {
  scrollRevealClassName,
} from "@/hooks/useScrollReveal";

const copy = {
  en: {
    eyebrow: "GET IN TOUCH",
    title: ["Have a project", "in mind?"],
    description:
      "Whether you have an opportunity, a project idea, or just want to say hello, my inbox is always open.",
    availability: "Available for opportunities",
    detailsLabel: "CONTACT DETAILS",
    emailLabel: "Email",
    locationLabel: "Location",
    location: "Vietnam · Remote friendly",
    responseLabel: "Response time",
    response: "Usually within 24–48 hours",
    socialLabel: "FIND ME ONLINE",
    formLabel: "SEND A MESSAGE",
    formTitle: "Let’s start a conversation.",
    name: "Your name",
    email: "Email address",
    subject: "Subject",
    message: "Tell me about your project...",
    send: "Send Message",
    requiredName: "Please enter your name",
    requiredEmail: "Please enter a valid email",
    requiredSubject: "Please add a subject",
    requiredMessage: "Please write a message",
    success: "Opening your email app...",
  },
  vi: {
    eyebrow: "LIÊN HỆ",
    title: ["Có ý tưởng", "dự án?"],
    description:
      "Bạn đang có cơ hội hợp tác, ý tưởng dự án hoặc chỉ muốn trò chuyện? Hãy gửi lời nhắn cho tôi.",
    availability: "Sẵn sàng cho cơ hội mới",
    detailsLabel: "THÔNG TIN LIÊN HỆ",
    emailLabel: "Email",
    locationLabel: "Địa điểm",
    location: "Việt Nam · Làm việc từ xa",
    responseLabel: "Thời gian phản hồi",
    response: "Thường trong 24–48 giờ",
    socialLabel: "TÌM TÔI TRÊN MẠNG",
    formLabel: "GỬI LỜI NHẮN",
    formTitle: "Hãy bắt đầu cuộc trò chuyện.",
    name: "Tên của bạn",
    email: "Địa chỉ email",
    subject: "Tiêu đề",
    message: "Hãy chia sẻ về dự án của bạn...",
    send: "Gửi lời nhắn",
    requiredName: "Vui lòng nhập tên",
    requiredEmail: "Vui lòng nhập email hợp lệ",
    requiredSubject: "Vui lòng thêm tiêu đề",
    requiredMessage: "Vui lòng nhập lời nhắn",
    success: "Đang mở ứng dụng email...",
  },
};

interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [language, setLanguage] = useState<Language>("en");
  const [form] = Form.useForm<ContactValues>();
  const text = copy[language];
  useScrollReveal();

  const handleSubmit = (values: ContactValues) => {
    const subject = encodeURIComponent(values.subject);
    const body = encodeURIComponent(
      `Hi Nguyen Dinh Chinh,\n\n${values.message}\n\nFrom: ${values.name}\nEmail: ${values.email}`,
    );

    message.success(text.success);
    window.location.href = `mailto:dinhnguyendev1123@gmail.com?subject=${subject}&body=${body}`;
  };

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
  ];

  return (
    <MainLayout
      language={language}
      onLanguageChange={setLanguage}
      page="contact"
    >
      <main className="min-h-screen overflow-hidden bg-white text-dark">
        <section
          id="contact-overview"
          className="border-b border-[#E5ECE6] bg-[#F7F9F6] px-6 py-14 sm:py-18"
        >
          <div className="mx-auto grid max-w-360 items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:px-[5%] lg:py-8">
            <div
              data-scroll-reveal
              className={`${scrollRevealClassName} lg:pr-10`}
            >
              <TextCustomer
                variant="p"
                className="mb-5 text-[10px] font-bold tracking-[2px] text-primary"
              >
                {text.eyebrow}
              </TextCustomer>
              <TextCustomer
                variant="h1"
                className="font-heading text-[clamp(2.8rem,6vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-4px] text-dark"
              >
                {text.title[0]}
                <br />
                <span className="text-primary">{text.title[1]}</span>
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mt-6 max-w-lg text-sm leading-7 text-[#69766F] sm:text-base sm:leading-8"
              >
                {text.description}
              </TextCustomer>
              <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#DCEBE0] bg-[#F0F8F1] px-4 py-2 text-xs font-semibold text-[#4B765D]">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-[#35A36F] shadow-[0_0_0_4px_#E1F2E6]"
                />
                {text.availability}
              </div>
            </div>

            <div
              data-scroll-reveal
              className={`${scrollRevealClassName} rounded-2xl border border-[#E1EAE3] bg-white p-5 shadow-[0_20px_60px_rgba(30,84,55,0.07)] sm:p-8`}
            >
              <TextCustomer
                variant="p"
                className="mb-2 text-[10px] font-bold tracking-[1.8px] text-primary"
              >
                {text.formLabel}
              </TextCustomer>
              <TextCustomer
                variant="h2"
                className="mb-7 font-heading text-2xl font-bold tracking-tight text-dark"
              >
                {text.formTitle}
              </TextCustomer>

              <Form
                form={form}
                layout="vertical"
                requiredMark={false}
                onFinish={handleSubmit}
                className="contact-form"
              >
                <div className="grid gap-x-4 sm:grid-cols-2">
                  <Form.Item
                    name="name"
                    label={text.name}
                    rules={[{ required: true, message: text.requiredName }]}
                  >
                    <Input
                      size="large"
                      placeholder={text.name}
                      className="!rounded-lg"
                    />
                  </Form.Item>
                  <Form.Item
                    name="email"
                    label={text.email}
                    rules={[
                      {
                        required: true,
                        type: "email",
                        message: text.requiredEmail,
                      },
                    ]}
                  >
                    <Input
                      size="large"
                      placeholder="you@example.com"
                      className="!rounded-lg"
                    />
                  </Form.Item>
                </div>
                <Form.Item
                  name="subject"
                  label={text.subject}
                  rules={[{ required: true, message: text.requiredSubject }]}
                >
                  <Input
                    size="large"
                    placeholder={text.subject}
                    className="!rounded-lg"
                  />
                </Form.Item>
                <Form.Item
                  name="message"
                  label={text.message}
                  rules={[{ required: true, message: text.requiredMessage }]}
                >
                  <Input.TextArea
                    rows={5}
                    placeholder={text.message}
                    className="!rounded-lg"
                  />
                </Form.Item>
                <Button
                  htmlType="submit"
                  type="primary"
                  size="large"
                  className="!flex !h-12 !w-full !items-center !justify-center !gap-2 !rounded-lg !bg-primary !text-xs !font-bold !shadow-none hover:!bg-[#155B46]"
                >
                  {text.send}
                  <Send size={16} aria-hidden="true" />
                </Button>
              </Form>
            </div>
          </div>
        </section>

        <section id="contact-details" className="px-6 py-14 sm:py-18">
          <div className="mx-auto grid max-w-360 gap-5 lg:grid-cols-3 lg:px-[5%]">
            <article
              data-scroll-reveal
              className={`${scrollRevealClassName} rounded-xl border border-[#E5ECE6] p-6`}
            >
              <span className="mb-5 grid size-11 place-items-center rounded-xl bg-mint text-primary">
                <Mail size={20} aria-hidden="true" />
              </span>
              <TextCustomer
                variant="p"
                className="text-[10px] font-bold tracking-[1.5px] text-primary"
              >
                {text.emailLabel}
              </TextCustomer>
              <a
                href="mailto:dinhnguyendev1123@gmail.com"
                className="mt-2 block text-sm font-semibold text-dark transition-colors hover:text-primary"
              >
                dinhnguyendev1123@gmail.com
              </a>
            </article>

            <article
              data-scroll-reveal
              className={`${scrollRevealClassName} rounded-xl border border-[#E5ECE6] p-6`}
            >
              <span className="mb-5 grid size-11 place-items-center rounded-xl bg-mint text-primary">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <TextCustomer
                variant="p"
                className="text-[10px] font-bold tracking-[1.5px] text-primary"
              >
                {text.locationLabel}
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mt-2 text-sm font-semibold text-dark"
              >
                {text.location}
              </TextCustomer>
            </article>

            <article
              data-scroll-reveal
              className={`${scrollRevealClassName} rounded-xl border border-[#E5ECE6] p-6`}
            >
              <span className="mb-5 grid size-11 place-items-center rounded-xl bg-mint text-primary">
                <Clock3 size={20} aria-hidden="true" />
              </span>
              <TextCustomer
                variant="p"
                className="text-[10px] font-bold tracking-[1.5px] text-primary"
              >
                {text.responseLabel}
              </TextCustomer>
              <TextCustomer
                variant="p"
                className="mt-2 text-sm font-semibold text-dark"
              >
                {text.response}
              </TextCustomer>
            </article>
          </div>

          <div
            id="social-links"
            data-scroll-reveal
            className={`${scrollRevealClassName} mx-auto mt-12 flex max-w-360 flex-col items-start justify-between gap-5 border-t border-[#E5ECE6] pt-8 sm:flex-row sm:items-center lg:mx-auto lg:px-[5%]`}
          >
            <TextCustomer
              variant="p"
              className="text-[10px] font-bold tracking-[1.8px] text-primary"
            >
              {text.socialLabel}
            </TextCustomer>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#DCE5DD] px-4 text-xs font-bold text-dark transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-[15px]" aria-hidden="true" />
                  {label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
