import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import HeroSplitSlideshow from "@/components/HeroSplitSlideshow";
import ScholarshipsClient from "@/components/ScholarshipsClient";
import FaqAccordion from "@/components/FaqAccordion";
import SmoothImage from "@/components/SmoothImage";
import {
  COST_COMPARISON_ROWS,
  SCHOLARSHIP_FACTORS,
  SCHOLARSHIP_FAQS,
  SITE_INFO,
} from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Học bổng du học 2026 | AsiaEdu — MEXT, GKS, CSC, MOE",
  description:
    "Tổng hợp học bổng Chính phủ và học bổng trường đối tác trị giá 30%–100% tại Nhật Bản, Hàn Quốc, Trung Quốc và Đài Loan kèm bảng so sánh chi phí thực tế.",
  openGraph: {
    title: "Học bổng du học 2026 | AsiaEdu",
    description:
      "Danh sách 8 học bổng trọng điểm năm 2026, bí quyết viết Study Plan và bảng dự toán chi phí sau học bổng.",
    images: ["/images/scholarships_hero_korea_campus_3x.webp"],
  },
};

const SCHOLARSHIP_HERO_SLIDES = [
  {
    src: "/images/scholarships_hero_korea_campus_3x.webp",
    alt: "Khuôn viên đại học danh tiếng tại Hàn Quốc mùa thu",
  },
  {
    src: "/images/scholarship_card_japan_mext_3x.webp",
    alt: "Giảng đường đại học đối tác tại Nhật Bản",
  },
  {
    src: "/images/scholarship_card_china_csc_3x.webp",
    alt: "Khuôn viên đại học trọng điểm tại Trung Quốc",
  },
  {
    src: "/images/scholarship_card_taiwan_moe_3x.webp",
    alt: "Sinh viên quốc tế tại Đài Loan",
  },
];

export default function ScholarshipsPage() {
  return (
    <>
      <HeroSplitSlideshow
        eyebrow="HỌC BỔNG DU HỌC CHÂU Á 2026"
        title="Chi tiết Học bổng Du học Châu Á."
        italicSubtitle="từ 30% đến 100% học phí tại Nhật Bản, Hàn Quốc, Trung Quốc & Đài Loan"
        description="Tổng hợp điều kiện xét tuyển, giá trị hỗ trợ và mốc thời gian nộp hồ sơ cho 08 chương trình học bổng nổi bật năm 2026."
        primaryCta={{ label: "Xem danh mục học bổng", href: "#scholarship-list" }}
        secondaryCta={{ label: "Đánh giá hồ sơ", href: "/dat-lich-tu-van" }}
        slides={SCHOLARSHIP_HERO_SLIDES}
      />

      <section
        id="scholarship-list"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <ScholarshipsClient />
        </div>
      </section>

      <section className="bg-surface-container-low text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start gap-gutter-lg">
              <div className="flex items-center gap-gutter-md">
                <div className="w-36 sm:w-40 shrink-0 bg-surface p-2 pb-5 border border-outline-variant shadow-md -rotate-3 transition-transform hover:rotate-0">
                  <div className="relative w-full aspect-square overflow-hidden">
                    <SmoothImage
                      src="/images/scholarships_polaroid_campus_life_3x.webp"
                      alt="Đời sống sinh viên nhận học bổng tại châu Á"
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="bg-burgundy-deep text-on-burgundy-deep px-gutter-md py-gutter-md flex flex-col items-center text-center gap-1 shadow-lg ticket-mask">
                  <span className="font-label text-label-sm uppercase tracking-wider text-sand">
                    Tối ưu ngân sách
                  </span>
                  <span className="font-headline text-headline-md text-on-burgundy-deep leading-none">
                    Tiết kiệm 50–100%
                  </span>
                  <span className="font-body text-body-sm text-sand/90">
                    chi phí học tập hàng năm
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                  BẢNG SO SÁNH TÀI CHÍNH
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  CHI PHÍ DỰ TOÁN SAU HỌC BỔNG.
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant max-w-prose">
                  Số liệu quy đổi tham khảo theo năm học (12 tháng) giúp phụ
                  huynh dễ dàng hoạch định ngân sách dài hạn.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-x-auto rounded-sm border border-outline-variant bg-surface shadow-sm">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-primary text-on-primary">
                      <th className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider">
                        Quốc gia
                      </th>
                      <th className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider">
                        Học phí / năm
                      </th>
                      <th className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider">
                        Mức học bổng
                      </th>
                      <th className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider">
                        Sinh hoạt phí / năm
                      </th>
                      <th className="px-4 py-3.5 font-label text-label-sm uppercase tracking-wider">
                        Làm thêm
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COST_COMPARISON_ROWS.map((row, idx) => (
                      <tr
                        key={row.country}
                        className={`border-t border-outline-variant ${
                          idx % 2 === 1 ? "bg-surface-container-low" : "bg-surface"
                        }`}
                      >
                        <td className="px-4 py-3.5 font-title text-title-md text-on-surface">
                          {row.country}
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-sm text-on-surface-variant">
                          {row.tuition}
                        </td>
                        <td className="px-4 py-3.5 font-label text-label-md text-primary">
                          {row.scholarship}
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-sm text-on-surface-variant">
                          {row.living}
                        </td>
                        <td className="px-4 py-3.5 font-body text-body-sm text-on-surface">
                          {row.partTime}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary text-on-primary py-section-md lg:py-section-lg">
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
            <div className="lg:col-span-5 relative">
              <div className="relative pt-3 pl-3">
                <div
                  className="absolute top-0 left-0 right-4 bottom-4 border border-sand/40 rounded-sm pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-sm aspect-[4/5] shadow-lg">
                  <SmoothImage
                    src="/images/scholarships_advisor_interview_prep_3x.webp"
                    alt="Chuyên gia AsiaEdu luyện phỏng vấn học bổng 1:1 cùng học viên"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative sm:absolute sm:right-0 sm:-bottom-5 z-10 mt-gutter-md sm:mt-0 bg-surface text-on-surface px-gutter-lg py-gutter-md shadow-lg inline-flex items-center gap-gutter-md seal-mask">
                  <span className="font-headline text-display-lg-mobile text-accent tabular-nums leading-none">
                    94%
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                      ĐẠT HỌC BỔNG
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Hồ sơ chuẩn bị trước 6 tháng
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-sand">
                  BÍ QUYẾT TỪ HỘI ĐỒNG CỐ VẤN
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
                  3 YẾU TỐ QUYẾT ĐỊNH SUẤT HỌC BỔNG.
                </h2>
                <p className="font-headline italic text-headline-md text-sand -mt-1">
                  tối ưu từng điểm chạm từ học bạ đến vòng phỏng vấn
                </p>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {SCHOLARSHIP_FACTORS.map((factor) => (
                  <article
                    key={factor.num}
                    className="bg-burgundy-deep/75 border border-sand/30 rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
                  >
                    <div className="flex items-center justify-between gap-2 pb-gutter-xs border-b border-sand/25">
                      <span className="font-headline text-headline-md text-sand tabular-nums leading-none">
                        {factor.num}
                      </span>
                      <span className="font-label text-label-sm uppercase tracking-wider text-sand/90">
                        {factor.timing}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-on-primary">
                      {factor.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-primary/90">
                      {factor.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {factor.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full border border-sand/40 text-sand font-label text-label-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface text-on-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                  GIẢI ĐÁP HỌC BỔNG
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  CÂU HỎI THƯỜNG GẶP.
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Những thắc mắc phổ biến nhất của học sinh và phụ huynh khi bắt
                  đầu chuẩn bị hồ sơ săn học bổng châu Á.
                </p>
              </div>

              <div className="relative rounded-sm overflow-hidden aspect-[4/3] border border-outline-variant shadow-sm">
                <SmoothImage
                  src="/images/scholarships_faq_consultation_3x.webp"
                  alt="Buổi tư vấn lộ trình học bổng tại AsiaEdu"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="bg-surface-container-low rounded-sm border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                  CẦN RÀ SOÁT HỒ SƠ RIÊNG?
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Gửi bảng điểm và chứng chỉ hiện có để nhận đánh giá cơ hội học
                  bổng chính xác trong 24 giờ.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-md pt-1">
                  <Link
                    href="/dat-lich-tu-van"
                    className="inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-accent transition-colors"
                  >
                    <span>Đặt lịch tư vấn 1:1</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={`tel:${SITE_INFO.hotline.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary hover:text-accent transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{SITE_INFO.hotline}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordion items={SCHOLARSHIP_FAQS} numbered />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
