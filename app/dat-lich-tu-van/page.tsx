import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import HeroSplitSlideshow from "@/components/HeroSplitSlideshow";
import BookingFormClient from "@/components/BookingFormClient";
import FaqAccordion from "@/components/FaqAccordion";
import SmoothImage from "@/components/SmoothImage";
import { ADVISORS, BOOKING_FAQS, SITE_INFO } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Đặt lịch tư vấn du học 1:1 miễn phí | AsiaEdu",
  description:
    "Đăng ký buổi tư vấn 45 phút miễn phí cùng đội ngũ cố vấn chuyên trách Nhật Bản, Hàn Quốc, Trung Quốc và Đài Loan tại AsiaEdu.",
  openGraph: {
    title: "Đặt lịch tư vấn 1:1 | AsiaEdu",
    description:
      "Nhận đánh giá hồ sơ học bổng, danh sách trường gợi ý và bảng dự toán chi phí minh bạch trong 24 giờ.",
    images: ["/images/booking_hero_consultation_studio_3x.webp"],
  },
};

const BOOKING_HERO_SLIDES = [
  {
    src: "/images/booking_hero_consultation_studio_3x.webp",
    alt: "Không gian tư vấn du học 1:1 ấm cúng tại AsiaEdu",
  },
  {
    src: "/images/booking_hero_east_asian_library_3x.webp",
    alt: "Thư viện đại học Đông Á nơi học viên AsiaEdu theo học",
  },
  {
    src: "/images/booking_hero_scholarship_dossier_3x.webp",
    alt: "Hồ sơ học bổng và lộ trình du học được chuẩn bị tỉ mỉ",
  },
];

const SESSION_BENEFITS = [
  "Đánh giá điểm mạnh học bạ, ngoại ngữ và hoạt động ngoại khóa.",
  "Đề xuất 3–5 trường đối tác phù hợp ngân sách gia đình.",
  "Lập bảng dự toán học phí, sinh hoạt phí và mức học bổng khả thi.",
  "Phác thảo mốc thời gian nộp hồ sơ COE / KVAC / JW202 chi tiết.",
];

const PREP_CHECKLIST = [
  "Ảnh chụp bảng điểm / học bạ 2–3 năm gần nhất (nếu có).",
  "Điểm thi chứng chỉ ngoại ngữ hiện tại (JLPT, TOPIK, HSK, IELTS...).",
  "Nhóm ngành yêu thích hoặc định hướng nghề nghiệp sơ bộ.",
  "Khoảng ngân sách dự kiến hàng năm để cố vấn chọn đúng trường.",
];

export default function BookingPage() {
  return (
    <>
      <HeroSplitSlideshow
        eyebrow="TƯ VẤN CÁ NHÂN HÓA 1:1"
        title="Đặt lịch Tư vấn."
        italicSubtitle="cùng chuyên gia hồ sơ học bổng Châu Á"
        description="Đánh giá năng lực học bạ miễn phí, đối chiếu chỉ tiêu học bổng 30%–100% và xây dựng lộ trình 6–9 tháng riêng cho bạn."
        primaryCta={{ label: "Đăng ký lịch hẹn", href: "#booking-form" }}
        secondaryCta={{ label: "Đội ngũ cố vấn", href: "#advisors" }}
        slides={BOOKING_HERO_SLIDES}
      />

      {/* 1. Booking Form + Benefits Sidebar */}
      <section
        id="booking-form"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7">
              <BookingFormClient />
            </div>

            <aside className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
              <div className="bg-burgundy-deep text-on-primary rounded-sm p-gutter-lg lg:p-gutter-xl shadow-md ticket-mask flex flex-col gap-gutter-md">
                <div className="flex items-center gap-2 text-sand">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <span className="font-label text-label-sm uppercase tracking-wider">
                    Hoàn toàn miễn phí · Không ràng buộc
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-primary">
                  Bạn nhận được gì sau 45 phút tư vấn?
                </h3>
                <ul className="flex flex-col gap-3">
                  {SESSION_BENEFITS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-body-sm text-sand"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-sand shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-surface-container-low rounded-sm border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-1 pb-2 border-b border-outline-variant">
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                    VĂN PHÒNG TP. HỒ CHÍ MINH
                  </span>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    Liên hệ nhanh qua Hotline
                  </h3>
                </div>
                <ul className="flex flex-col gap-3 font-body text-body-sm text-on-surface-variant">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{SITE_INFO.address}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${SITE_INFO.hotline.replace(/\s+/g, "")}`}
                      className="font-semibold text-on-surface hover:text-primary transition-colors"
                    >
                      {SITE_INFO.hotline}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="hover:text-primary transition-colors"
                    >
                      {SITE_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>{SITE_INFO.hours}</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Four Advisors Grid */}
      <section
        id="advisors"
        className="bg-surface-container-low text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-outline-variant">
            <span className="font-label text-label-sm uppercase tracking-widest text-primary">
              ĐỘI NGŨ CHUYÊN GIA
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              ĐỒNG HÀNH CÙNG CỰU HỌC GIẢ.
            </h2>
            <p className="font-headline italic text-headline-md text-primary -mt-1">
              mỗi quốc gia có một cố vấn chuyên trách am hiểu sâu quy trình tuyển sinh
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {ADVISORS.map((advisor) => (
              <article
                key={advisor.name}
                className="bg-surface rounded-sm border border-outline-variant overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-surface-container">
                  <SmoothImage
                    src={advisor.image}
                    alt={advisor.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
                    className="object-cover object-top"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-sm font-label text-label-sm uppercase tracking-wider shadow-sm ${
                      advisor.badgeTone === "sand"
                        ? "bg-sand text-on-sand"
                        : "bg-surface text-on-surface"
                    }`}
                  >
                    {advisor.badge}
                  </span>
                </div>
                <div className="p-gutter-md flex flex-col gap-2 flex-1 justify-between">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {advisor.name}
                    </h3>
                    <span className="font-label text-label-sm text-primary">
                      {advisor.credential}
                    </span>
                    <p className="font-body text-body-sm text-on-surface-variant pt-1">
                      {advisor.bio}
                    </p>
                  </div>
                  <span className="pt-2 border-t border-outline-variant font-label text-label-sm text-accent">
                    {advisor.stat}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Booking FAQ */}
      <section className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                CHUẨN BỊ TRƯỚC BUỔI HẸN
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                CÂU HỎI THƯỜNG GẶP.
              </h2>
              <div className="bg-surface-container-low rounded-sm border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                  Gợi ý chuẩn bị nhẹ nhàng
                </span>
                <ul className="flex flex-col gap-2.5">
                  {PREP_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant"
                    >
                      <span
                        className="text-accent leading-none mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        ✦
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={BOOKING_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom Commitment Burgundy CTA */}
      <section className="relative overflow-hidden bg-primary text-on-primary py-section-md lg:py-section-lg">
        <div
          className="absolute top-0 right-0 w-[260px] sm:w-[340px] lg:w-[400px] aspect-[16/10] pointer-events-none select-none z-0 overflow-hidden mask-corner-tr"
          aria-hidden="true"
        >
          <SmoothImage
            src="/images/shared_section_2d_east_asian_culture_motif_3x.webp"
            alt=""
            fill
            sizes="400px"
            className="object-cover object-right-top opacity-40 mix-blend-lighten"
          />
        </div>
        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-1 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-sand">
              CAM KẾT MINH BẠCH TỪ ASIAEDU
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-primary">
              Rõ ràng học phí, đồng hành tận tâm trước và sau khi nhập học.
            </h2>
          </div>
          <Link
            href="#booking-form"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-3.5 rounded-full bg-surface text-on-surface font-label text-label-lg hover:bg-sand transition-colors shadow-lg shrink-0"
          >
            <span>Đăng ký tư vấn ngay</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
