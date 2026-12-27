import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import HeroSplitSlideshow from "@/components/HeroSplitSlideshow";
import ArticleListClient from "@/components/ArticleListClient";
import SmoothImage from "@/components/SmoothImage";
import { ARTICLES } from "@/lib/data/articles";

export const metadata: Metadata = {
  title: "Thông tin & Cẩm nang du học | AsiaEdu",
  description:
    "Tổng hợp tin tức học bổng 2026, kinh nghiệm xin visa Nhật Bản, Hàn Quốc, Trung Quốc, Đài Loan và góc nhìn đời sống du học sinh thực tế.",
  openGraph: {
    title: "Thông tin & Cẩm nang du học | AsiaEdu",
    description:
      "Cập nhật cẩm nang du học châu Á: học bổng Chính phủ MEXT/GKS/CSC, thủ tục visa D4-1/D2, chi phí sinh hoạt và so sánh trường.",
    images: ["/images/post_cover_01_japan_korea_scholarships_2026_3x.webp"],
  },
};

const EDITORIAL_HERO_SLIDES = [
  {
    src: "/images/post_cover_01_japan_korea_scholarships_2026_3x.webp",
    alt: "Khuôn viên chùa cổ Nhật Bản trong mùa thu rực rỡ",
  },
  {
    src: "/images/post_cover_03_korea_d4_1_d2_visa_guide_3x.webp",
    alt: "Đại lộ mùa thu tại Seoul, Hàn Quốc",
  },
  {
    src: "/images/post_cover_04_taiwan_living_cost_campus_life_3x.webp",
    alt: "Đời sống sinh viên quốc tế tại Đài Loan",
  },
  {
    src: "/images/post_cover_05_china_csc_study_plan_guide_3x.webp",
    alt: "Giảng đường đại học cổ kính tại Trung Quốc",
  },
];

export default function ArticleListPage() {
  const featured = ARTICLES[0];

  return (
    <>
      <HeroSplitSlideshow
        eyebrow="CẨM NANG & TIN TỨC DU HỌC"
        title="Hiểu sâu hơn. Vươn xa hơn."
        italicSubtitle="kinh nghiệm học bổng, visa & đời sống châu Á"
        description="Tổng hợp bài viết chuyên sâu từ đội ngũ cố vấn AsiaEdu và các du học sinh đang học tập tại Tokyo, Seoul, Đài Bắc và Thượng Hải."
        primaryCta={{ label: "Khám phá bài viết", href: "#all-articles" }}
        secondaryCta={{ label: "Đọc bài tiêu điểm", href: "#featured-story" }}
        slides={EDITORIAL_HERO_SLIDES}
      />

      {/* 1. Featured Cover Story */}
      <section
        id="featured-story"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-primary">
              BÀI VIẾT TIÊU ĐIỂM
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              ẤN PHẨM NỔI BẬT KỲ NÀY.
            </h2>
          </div>

          <Link
            href={`/thong-tin/${featured.slug}`}
            className="group bg-surface-container-low rounded-sm border border-primary/35 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-surface-container">
              <SmoothImage
                src={featured.cover}
                alt={featured.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase tracking-wider shadow-sm">
                {featured.badgeShort}
              </span>
            </div>

            <div className="lg:col-span-5 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-outline-variant">
                  <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                    {featured.categoryLabel}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    {featured.date}
                  </span>
                </div>
                <h3 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface group-hover:text-primary transition-colors leading-snug">
                  {featured.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {featured.excerpt}
                </p>
              </div>

              <span className="inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-md self-start group-hover:bg-accent transition-colors">
                <span>Đọc bài viết đầy đủ</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 2. Searchable & Filterable Articles Grid */}
      <section
        id="all-articles"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <ArticleListClient />
        </div>
      </section>

      {/* 3. Closing Panoramic Consultation CTA */}
      <section className="relative overflow-hidden bg-burgundy-deep text-on-primary py-section-lg lg:py-section-xl">
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-full lg:w-[58%] h-full overflow-hidden pointer-events-none select-none z-0"
        >
          <SmoothImage
            src="/images/cta_panoramic_asian_campus_3x.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-top opacity-85"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-burgundy-deep/85 via-burgundy-deep/75 to-burgundy-deep/65 lg:bg-gradient-to-r lg:from-burgundy-deep lg:from-[42%] lg:via-burgundy-deep/70 lg:via-[56%] lg:to-transparent pointer-events-none z-0"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-sand">
              TƯ VẤN CHUYÊN SÂU 1:1
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
              SẴN SÀNG XÂY DỰNG HỒ SƠ DU HỌC?
            </h2>
            <p className="font-headline italic text-headline-md text-sand -mt-1">
              biến thông tin thành lộ trình trúng tuyển rõ ràng
            </p>
            <p className="font-body text-body-md text-on-primary/95 max-w-prose mt-1">
              Đặt lịch trao đổi 45 phút cùng chuyên gia quốc gia để nhận danh
              sách trường phù hợp, chiến lược học bổng và dự toán chi phí minh
              bạch.
            </p>
            <div className="mt-gutter-lg flex flex-wrap items-center gap-gutter-md">
              <Link
                href="/dat-lich-tu-van"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-3.5 rounded-full bg-surface text-on-surface font-label text-label-lg hover:bg-sand transition-colors shadow-lg"
              >
                <span>Đặt lịch tư vấn miễn phí</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-gutter-xs font-body italic text-body-sm text-sand">
                <Clock className="w-4 h-4" aria-hidden="true" />
                Phản hồi trong 2 giờ làm việc
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
