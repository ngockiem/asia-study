import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  Mail,
  MapPin,
  Phone,
  PlaneTakeoff,
} from "lucide-react";
import HeroSplitSlideshow from "@/components/HeroSplitSlideshow";
import CountryGuideClient from "@/components/CountryGuideClient";
import SmoothImage from "@/components/SmoothImage";
import { SITE_INFO, VISA_ROADMAP_STEPS } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Quốc gia du học | AsiaEdu — Nhật Bản, Hàn Quốc, Trung Quốc & Đài Loan",
  description:
    "Cẩm nang chi tiết về chi phí sinh hoạt, quy định làm thêm, học bổng và thủ tục visa khi du học Nhật Bản, Hàn Quốc, Trung Quốc và Đài Loan.",
  openGraph: {
    title: "Quốc gia du học | AsiaEdu",
    description:
      "So sánh chi phí sinh hoạt, cơ hội làm thêm và lộ trình visa tại 4 quốc gia du học hàng đầu châu Á.",
    images: ["/images/country_guide_japan_tokyo_street_3x.webp"],
  },
};

const COUNTRY_HERO_SLIDES = [
  {
    src: "/images/country_guide_japan_tokyo_street_3x.webp",
    alt: "Khu phố đại học tại Tokyo, Nhật Bản",
  },
  {
    src: "/images/country_guide_korea_seoul_boulevard_3x.webp",
    alt: "Đại lộ mùa thu tại Seoul, Hàn Quốc",
  },
  {
    src: "/images/country_guide_china_shanghai_campus_3x.webp",
    alt: "Đại lộ đại học tại Thượng Hải, Trung Quốc",
  },
  {
    src: "/images/country_guide_taiwan_taipei_avenue_3x.webp",
    alt: "Đại lộ hàng cọ hướng tháp Taipei 101, Đài Loan",
  },
];

function RoadmapIcon({ icon }: { icon: "explore" | "book" | "file" | "plane" }) {
  const cls = "w-5 h-5 text-primary";
  switch (icon) {
    case "explore":
      return <Compass className={cls} aria-hidden="true" />;
    case "book":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "file":
      return <FileText className={cls} aria-hidden="true" />;
    case "plane":
      return <PlaneTakeoff className={cls} aria-hidden="true" />;
  }
}

export default function CountryGuidePage() {
  return (
    <>
      <HeroSplitSlideshow
        eyebrow="CẨM NANG ĐIỂM ĐẾN CHÂU Á"
        title="Quốc gia Du học."
        italicSubtitle="Nhật Bản, Hàn Quốc, Trung Quốc & Đài Loan"
        description="Tổng hợp chi phí sinh hoạt thực tế, quy định làm thêm, thủ tục visa và cơ hội việc làm sau tốt nghiệp."
        primaryCta={{ label: "Khám phá từng quốc gia", href: "#country-explorer" }}
        secondaryCta={{ label: "Lộ trình hồ sơ", href: "#visa-roadmap" }}
        slides={COUNTRY_HERO_SLIDES}
      />

      <section
        id="country-explorer"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Suspense
            fallback={
              <div className="py-12 text-center font-body text-body-md text-on-surface-variant">
                Đang tải cẩm nang quốc gia...
              </div>
            }
          >
            <CountryGuideClient />
          </Suspense>
        </div>
      </section>

      <section
        id="visa-roadmap"
        className="bg-surface-container text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end pb-gutter-lg border-b border-outline-variant">
            <div className="lg:col-span-7 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                LỘ TRÌNH CHUẨN BỊ VISA
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                TỪ ĐỊNH HƯỚNG ĐẾN NGÀY XUẤT CẢNH.
              </h2>
              <p className="font-headline italic text-headline-md text-primary -mt-1">
                4 cột mốc rõ ràng trước kỳ nhập học 8–9 tháng
              </p>
            </div>
            <p className="lg:col-span-5 font-body text-body-md text-on-surface-variant max-w-prose lg:text-right">
              Mỗi quốc gia có thời điểm chốt hồ sơ COE, KVAC hoặc JW202 riêng.
              Lên kế hoạch sớm giúp bạn giữ trọn suất học bổng đợt đầu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {VISA_ROADMAP_STEPS.map((step, idx) => (
              <article
                key={step.title}
                className="bg-surface-container-low rounded-sm border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant">
                    <span className="font-headline text-headline-lg text-accent tabular-nums leading-none">
                      0{idx + 1}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-surface border border-outline-variant flex items-center justify-center">
                      <RoadmapIcon icon={step.icon} />
                    </span>
                  </div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                    {step.step}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {step.desc}
                  </p>
                </div>
                <span className="pt-gutter-sm border-t border-outline-variant font-label text-label-sm text-primary">
                  {step.badge}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary text-on-primary py-section-lg lg:py-section-xl">
        <div
          className="absolute top-0 right-0 w-[260px] sm:w-[340px] lg:w-[420px] aspect-[16/10] pointer-events-none select-none z-0 overflow-hidden mask-corner-tr"
          aria-hidden="true"
        >
          <SmoothImage
            src="/images/shared_section_2d_east_asian_culture_motif_3x.webp"
            alt=""
            fill
            sizes="420px"
            className="object-cover object-right-top opacity-45 mix-blend-lighten"
          />
        </div>
        <div
          className="absolute bottom-0 left-0 w-[220px] sm:w-[280px] lg:w-[340px] aspect-[4/3] pointer-events-none select-none z-0 overflow-hidden mask-corner-bl"
          aria-hidden="true"
        >
          <SmoothImage
            src="/images/shared_section_2d_floral_corner_motif_3x.webp"
            alt=""
            fill
            sizes="340px"
            className="object-cover object-left-bottom opacity-45 mix-blend-lighten"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-sand">
                  TƯ VẤN CHỌN QUỐC GIA 1:1
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
                  CHƯA CHẮC NÊN CHỌN ĐIỂM ĐẾN NÀO?
                </h2>
                <p className="font-headline italic text-headline-md text-sand -mt-1">
                  để chuyên gia giúp bạn đối chiếu học lực và ngân sách thực tế
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div className="bg-burgundy-deep/80 border border-sand/30 rounded-sm p-gutter-md flex flex-col gap-1">
                  <span className="font-headline text-display-lg-mobile text-sand tabular-nums leading-none">
                    04
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-primary">
                    Quốc gia trọng điểm
                  </span>
                  <span className="font-body text-body-sm text-sand">
                    Nhật · Hàn · Trung · Đài
                  </span>
                </div>
                <div className="bg-burgundy-deep/80 border border-sand/30 rounded-sm p-gutter-md flex flex-col gap-1">
                  <span className="font-headline text-display-lg-mobile text-sand tabular-nums leading-none">
                    98%
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-primary">
                    Tỷ lệ đậu Visa
                  </span>
                  <span className="font-body text-body-sm text-sand">
                    Thẩm định hồ sơ kỹ lưỡng
                  </span>
                </div>
                <div className="bg-burgundy-deep/80 border border-sand/30 rounded-sm p-gutter-md flex flex-col gap-1">
                  <span className="font-headline text-display-lg-mobile text-sand tabular-nums leading-none">
                    45&apos;
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-primary">
                    Tư vấn miễn phí
                  </span>
                  <span className="font-body text-body-sm text-sand">
                    Trực tiếp hoặc online
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <Link
                  href="/dat-lich-tu-van"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-3.5 rounded-full bg-surface text-on-surface font-label text-label-lg hover:bg-sand transition-colors shadow-lg"
                >
                  <span>Đặt lịch tư vấn quốc gia</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface text-on-surface rounded-sm p-gutter-lg lg:p-gutter-xl shadow-lg border border-sand/40 flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-1 pb-gutter-sm border-b border-outline-variant">
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                    VĂN PHÒNG TP. HỒ CHÍ MINH
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    Kết nối đội ngũ cố vấn AsiaEdu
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
                </ul>
                <span className="font-body italic text-body-sm text-primary pt-gutter-sm border-t border-outline-variant">
                  Giờ mở cửa: {SITE_INFO.hours}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
