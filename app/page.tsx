import Link from "next/link";
import { ArrowRight, Clock, Plane } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import StoriesCarousel from "@/components/StoriesCarousel";
import SmoothImage from "@/components/SmoothImage";
import {
  DESTINATIONS,
  JOURNEY_STEPS,
  WHY_US_PILLARS,
} from "@/lib/data/site";
import { ARTICLES } from "@/lib/data/articles";

const FOUNDATION_PROGRAMS = [
  {
    title: "Du học THPT (15–18 tuổi)",
    desc: "Làm quen sớm, bước đệm đại học top",
  },
  {
    title: "Du học nghề hưởng lương",
    desc: "Học lý thuyết kết hợp thực tập doanh nghiệp",
  },
  {
    title: "Khóa học tiếng (6–12 tháng)",
    desc: "Chuẩn bị ngoại ngữ bản xứ trước chuyên ngành",
  },
];

const DEGREE_PROGRAMS = [
  {
    title: "Du học cao đẳng (2–3 năm)",
    desc: "Thực hành chuyên sâu, chi phí tối ưu",
  },
  {
    title: "Du học đại học (Cử nhân)",
    desc: "Trường danh tiếng với nhiều suất học bổng",
  },
  {
    title: "Sau đại học (Thạc sĩ · Tiến sĩ)",
    desc: "Nghiên cứu học thuật, mở rộng mạng lưới",
  },
];

export default function HomePage() {
  const featuredArticle = ARTICLES[0];
  const journalRows = [ARTICLES[1], ARTICLES[2], ARTICLES[3]];

  return (
    <>
      <HomeHero />

      {/* 2. DESTINATIONS — ASYMMETRIC BENTO GRID */}
      <section
        id="destinations"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-gutter-md lg:sticky lg:top-24">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                ĐIỂM ĐẾN DU HỌC
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase">
                MỘT CHÂU Á. NHIỀU CON ĐƯỜNG TƯƠNG LAI.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Khám phá môi trường giáo dục, văn hóa bản địa và cơ hội phát
                triển sự nghiệp tại những điểm đến học tập hàng đầu châu Á.
              </p>
              <div className="pt-gutter-xs">
                <Link
                  href="/quoc-gia-du-hoc"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors"
                >
                  <span>Tìm hiểu các quốc gia</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 md:grid-rows-[250px_250px] gap-gutter-md">
              <Link
                href={DESTINATIONS[0].href}
                className="group sm:col-span-2 md:col-span-6 md:row-span-2 relative overflow-hidden rounded-sm block min-h-[340px] md:min-h-0"
              >
                <SmoothImage
                  src={DESTINATIONS[0].image}
                  alt={DESTINATIONS[0].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-gutter-lg flex flex-col gap-gutter-xs text-surface">
                  <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-surface">
                    {DESTINATIONS[0].name}
                  </h3>
                  <p className="font-body text-body-sm text-surface opacity-90">
                    {DESTINATIONS[0].subtitle}
                  </p>
                  <span className="pt-gutter-xs inline-flex items-center gap-gutter-xs font-label text-label-md text-surface">
                    Khám phá →
                  </span>
                </div>
              </Link>

              <Link
                href={DESTINATIONS[1].href}
                className="group sm:col-span-2 md:col-span-6 md:row-span-1 relative overflow-hidden rounded-sm block min-h-[220px] md:min-h-0"
              >
                <SmoothImage
                  src={DESTINATIONS[1].image}
                  alt={DESTINATIONS[1].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-gutter-md flex flex-col gap-gutter-xs text-surface">
                  <h3 className="font-headline text-headline-md text-surface">
                    {DESTINATIONS[1].name}
                  </h3>
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <p className="font-body text-body-sm text-surface opacity-90">
                      {DESTINATIONS[1].subtitle}
                    </p>
                    <span className="font-label text-label-md text-surface shrink-0">
                      Khám phá →
                    </span>
                  </div>
                </div>
              </Link>

              <Link
                href={DESTINATIONS[2].href}
                className="group md:col-span-3 md:row-span-1 relative overflow-hidden rounded-sm block min-h-[220px] md:min-h-0"
              >
                <SmoothImage
                  src={DESTINATIONS[2].image}
                  alt={DESTINATIONS[2].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 22vw"
                  className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-gutter-md flex flex-col gap-gutter-xs text-surface">
                  <h3 className="font-headline text-headline-md text-surface">
                    {DESTINATIONS[2].name}
                  </h3>
                  <p className="font-body text-body-sm text-surface opacity-90">
                    {DESTINATIONS[2].subtitle}
                  </p>
                  <span className="font-label text-label-md text-surface">
                    Khám phá →
                  </span>
                </div>
              </Link>

              <Link
                href={DESTINATIONS[3].href}
                className="group md:col-span-3 md:row-span-1 relative overflow-hidden rounded-sm block min-h-[220px] md:min-h-0"
              >
                <SmoothImage
                  src={DESTINATIONS[3].image}
                  alt={DESTINATIONS[3].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 22vw"
                  className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-gutter-md flex flex-col gap-gutter-xs text-surface">
                  <h3 className="font-headline text-headline-md text-surface">
                    {DESTINATIONS[3].name}
                  </h3>
                  <p className="font-body text-body-sm text-surface opacity-90">
                    {DESTINATIONS[3].subtitle}
                  </p>
                  <span className="font-label text-label-md text-surface">
                    Khám phá →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EDUCATION PROGRAMS — EDITORIAL COLLAGE & TICKET SHOWCASE */}
      <section
        id="programs"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary mb-1">
                  CHƯƠNG TRÌNH ĐÀO TẠO
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  TÌM ĐÚNG CON ĐƯỜNG HỌC TẬP.
                </h2>
                <p className="font-headline italic text-headline-md text-primary -mt-1 leading-snug">
                  lộ trình riêng cho từng ước mơ du học
                </p>
              </div>

              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Từ bậc phổ thông đến sau đại học, mỗi chương trình được thiết kế
                theo năng lực thực tế, ngân sách gia đình và định hướng nghề
                nghiệp dài hạn.
              </p>

              <div className="flex items-center gap-gutter-lg pt-gutter-sm">
                <div className="w-40 sm:w-44 shrink-0 bg-surface-container-low p-2.5 pb-6 border border-outline-variant shadow-md -rotate-3 transition-transform duration-state-change hover:rotate-0">
                  <div className="relative w-full aspect-square overflow-hidden">
                    <SmoothImage
                      src="/images/home_programs_polaroid_3x.webp"
                      alt="Khoảnh khắc thực tế sinh viên du học châu Á sải bước trên sân trường đại học"
                      fill
                      sizes="176px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2 min-w-0">
                  <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
                    Không có một khuôn mẫu chung — điều quan trọng nhất là lộ
                    trình vừa vặn với bạn.
                  </p>
                  <span className="font-body italic text-body-sm text-primary">
                    *Đánh giá hồ sơ 1:1 miễn phí
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <div className="lg:col-span-5 relative z-0">
                  <div className="relative overflow-hidden rounded-sm shadow-sm aspect-[4/5] lg:aspect-[3/4]">
                    <SmoothImage
                      src="/images/home_programs_editorial_3x.webp"
                      alt="Nữ sinh viên châu Á thanh lịch cầm sổ tay đỏ trầm trong thư viện đại học"
                      fill
                      sizes="(max-width: 1024px) 100vw, 30vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-gutter-xl pt-1 lg:pb-24">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm">
                      <h3 className="font-headline text-title-lg text-on-surface border-b border-outline-variant pb-2">
                        Nền tảng &amp; Thực hành
                      </h3>
                      <ul className="flex flex-col gap-3">
                        {FOUNDATION_PROGRAMS.map((p) => (
                          <li key={p.title}>
                            <Link
                              href="/danh-sach-truong"
                              className="group flex items-start gap-2.5 text-on-surface-variant hover:text-primary transition-colors"
                            >
                              <span
                                className="text-accent text-title-md leading-none mt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                ✦
                              </span>
                              <div className="flex flex-col">
                                <span className="font-body text-body-md font-medium text-on-surface group-hover:text-primary transition-colors">
                                  {p.title}
                                </span>
                                <span className="font-body text-body-sm text-on-surface-variant">
                                  {p.desc}
                                </span>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                      <h3 className="font-headline text-title-lg text-on-surface border-b border-outline-variant pb-2">
                        Đại học &amp; Sau đại học
                      </h3>
                      <ul className="flex flex-col gap-3">
                        {DEGREE_PROGRAMS.map((p) => (
                          <li key={p.title}>
                            <Link
                              href="/danh-sach-truong"
                              className="group flex items-start gap-2.5 text-on-surface-variant hover:text-primary transition-colors"
                            >
                              <span
                                className="text-accent text-title-md leading-none mt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                ✦
                              </span>
                              <div className="flex flex-col">
                                <span className="font-body text-body-md font-medium text-on-surface group-hover:text-primary transition-colors">
                                  {p.title}
                                </span>
                                <span className="font-body text-body-sm text-on-surface-variant">
                                  {p.desc}
                                </span>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-gutter-lg lg:-mt-20 lg:ml-36 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="bg-burgundy-deep text-on-burgundy-deep px-gutter-lg py-gutter-lg flex flex-col items-center text-center gap-gutter-sm shadow-lg ticket-mask">
                  <h4 className="font-headline text-headline-md text-on-burgundy-deep">
                    Hệ Phổ thông &amp; Đại học
                  </h4>
                  <p className="font-body text-body-sm text-sand max-w-[26ch]">
                    Lộ trình học thuật chuẩn mực tại Nhật Bản, Hàn Quốc, Trung
                    Quốc &amp; Đài Loan
                  </p>
                  <span className="font-headline italic text-headline-md text-on-burgundy-deep leading-none">
                    Học bổng 30–100%
                  </span>
                  <Link
                    href="/dat-lich-tu-van"
                    className="mt-1 inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-surface text-on-surface font-label text-label-md hover:bg-sand transition-colors"
                  >
                    Đăng ký tư vấn lộ trình
                  </Link>
                </div>

                <div className="bg-burgundy-deep text-on-burgundy-deep px-gutter-lg py-gutter-lg flex flex-col items-center text-center gap-gutter-sm shadow-lg ticket-mask">
                  <h4 className="font-headline text-headline-md text-on-burgundy-deep">
                    Hệ Nghề &amp; Ngôn ngữ
                  </h4>
                  <p className="font-body text-body-sm text-sand max-w-[26ch]">
                    Thực hành chuyên sâu, chi phí tối ưu cùng cơ hội thực tập
                    &amp; việc làm sau tốt nghiệp
                  </p>
                  <span className="font-headline italic text-headline-md text-on-burgundy-deep leading-none">
                    6 – 36 tháng linh hoạt
                  </span>
                  <Link
                    href="/danh-sach-truong"
                    className="mt-1 inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-surface text-on-surface font-label text-label-md hover:bg-sand transition-colors"
                  >
                    Khám phá chương trình
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US — LAYERED DEEP BURGUNDY */}
      <section
        id="why-us"
        className="relative overflow-hidden bg-primary text-on-primary py-section-md lg:py-section-lg"
      >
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
        <div
          className="hidden lg:block absolute top-0 left-0 w-[280px] aspect-[4/3] pointer-events-none select-none z-0 overflow-hidden mask-corner-tl"
          aria-hidden="true"
        >
          <SmoothImage
            src="/images/shared_hero_2d_university_gatehouse_top_3x.webp"
            alt=""
            fill
            sizes="280px"
            className="object-cover object-left-top opacity-30 mix-blend-lighten"
          />
        </div>
        <div
          className="hidden lg:block absolute bottom-0 right-0 w-[300px] aspect-[4/3] pointer-events-none select-none z-0 overflow-hidden mask-corner-br"
          aria-hidden="true"
        >
          <SmoothImage
            src="/images/shared_hero_2d_scroll_compass_bottom_3x.webp"
            alt=""
            fill
            sizes="300px"
            className="object-cover object-right-bottom opacity-35 mix-blend-lighten"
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
                <div className="relative overflow-hidden rounded-sm shadow-lg aspect-[4/5]">
                  <SmoothImage
                    src="/images/home_1_1_advisor_session_3x.webp"
                    alt="Chuyên viên tư vấn AsiaEdu đang trao đổi cùng học sinh và phụ huynh"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/65 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="relative sm:absolute sm:right-0 sm:-bottom-5 z-10 mt-gutter-md sm:mt-0 bg-surface text-on-surface px-gutter-lg py-gutter-md shadow-lg inline-flex items-center gap-gutter-md seal-mask">
                  <span className="font-headline text-display-lg-mobile text-accent tabular-nums leading-none">
                    98%
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                      TỶ LỆ ĐẬU VISA
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      12+ năm kinh nghiệm thực chiến
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-sand">
                  VÌ SAO CHỌN ASIAEDU
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
                  MỘT HÀNH TRÌNH XA. MỘT NGƯỜI ĐỒNG HÀNH TIN CẬY.
                </h2>
                <p className="font-headline italic text-headline-md text-sand -mt-1">
                  minh bạch, tận tâm và đồng hành trọn vẹn cùng gia đình
                </p>
                <p className="font-body text-body-md text-on-primary opacity-90 max-w-prose mt-1">
                  Với kinh nghiệm thực chiến và sự thấu hiểu từng học viên,
                  AsiaEdu xây dựng lộ trình du học tối ưu, rõ ràng chi phí và
                  bền vững cho tương lai.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-xl gap-y-gutter-lg pt-gutter-lg border-t border-sand/30">
                {WHY_US_PILLARS.map((pillar) => (
                  <div key={pillar.num} className="flex items-start gap-gutter-md">
                    <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-sand tabular-nums leading-none shrink-0">
                      {pillar.num}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-lg text-on-primary">
                        {pillar.title}
                      </h3>
                      <p className="font-body text-body-sm text-sand">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. YOUR JOURNEY — 6-STAGE ARCHITECTURAL GRID */}
      <section
        id="journey"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end pb-gutter-lg border-b border-outline-variant">
            <div className="lg:col-span-7 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                LỘ TRÌNH ĐỒNG HÀNH
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                TỪ GIẤC MƠ ĐẾN GIẢNG ĐƯỜNG.
              </h2>
              <p className="font-headline italic text-headline-md text-primary -mt-1">
                6 bước đồng hành liền mạch từ Việt Nam đến giảng đường châu Á
              </p>
            </div>
            <p className="lg:col-span-5 font-body text-body-md text-on-surface-variant max-w-prose lg:text-right">
              Sáu giai đoạn minh bạch giúp phụ huynh và học viên kiểm soát trọn
              vẹn tiến độ từ buổi định hướng đầu tiên đến khi ổn định cuộc sống
              tại nước ngoài.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {JOURNEY_STEPS.map((step) => (
              <div
                key={step.num}
                className={
                  step.highlight
                    ? "bg-primary text-on-primary rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
                    : "bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
                }
              >
                <div
                  className={`flex items-center justify-between border-b pb-gutter-sm ${
                    step.highlight ? "border-sand/30" : "border-outline-variant"
                  }`}
                >
                  <span
                    className={`font-headline text-display-lg-mobile tabular-nums leading-none ${
                      step.highlight ? "text-sand" : "text-accent"
                    }`}
                  >
                    {step.num}
                  </span>
                  {step.highlight ? (
                    <Plane className="w-5 h-5 text-sand" aria-hidden="true" />
                  ) : (
                    <span
                      className="text-primary text-title-md leading-none"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                  )}
                </div>
                <h3
                  className={`font-headline text-headline-md ${
                    step.highlight ? "text-on-primary" : "text-on-surface"
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`font-body text-body-sm ${
                    step.highlight ? "text-sand" : "text-on-surface-variant"
                  }`}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STUDENT STORIES — EDITORIAL CURTAIN CAROUSEL */}
      <section
        id="stories"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end pb-gutter-lg border-b border-outline-variant">
            <div className="lg:col-span-7 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                CÂU CHUYỆN DU HỌC SINH
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                CHIA SẺ TỪ DU HỌC SINH.
              </h2>
              <p className="font-headline italic text-headline-md text-primary -mt-1">
                những trải nghiệm thật tại Tokyo, Seoul và Đài Bắc
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-xs lg:items-end lg:text-right">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                ✦ 2.500+ HỌC VIÊN ĐÃ NHẬP HỌC
              </span>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Lắng nghe góc nhìn chân thực từ những bạn trẻ đã tự tin chinh
                phục học bổng và trưởng thành nơi giảng đường quốc tế.
              </p>
            </div>
          </div>

          <StoriesCarousel />
        </div>
      </section>

      {/* 7. INSIGHTS & JOURNAL — MAGAZINE COVER SPREAD */}
      <section
        id="insights"
        className="bg-surface-container-low text-on-surface py-section-md lg:py-section-lg"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end pb-gutter-lg border-b border-outline-variant">
            <div className="lg:col-span-7 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                CẨM NANG &amp; TIN TỨC
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                HIỂU SÂU HƠN. VƯƠN XA HƠN.
              </h2>
              <p className="font-headline italic text-headline-md text-primary -mt-1">
                cẩm nang học bổng, kinh nghiệm visa &amp; đời sống du học
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:items-end lg:text-right">
              <Link
                href="/thong-tin"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors"
              >
                <span>Xem tất cả bài viết</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <Link
              href={`/thong-tin/${featuredArticle.slug}`}
              className="group lg:col-span-6 relative overflow-hidden rounded-sm min-h-[380px] flex flex-col justify-end p-gutter-lg lg:p-gutter-xl shadow-sm"
            >
              <SmoothImage
                src="/images/insight_featured_kyoto_autumn_3x.webp"
                alt={featuredArticle.coverAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-on-surface/95 via-on-surface/65 to-on-surface/15"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="px-2.5 py-1 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase tracking-wider">
                    Học bổng 2026
                  </span>
                  <span className="font-label text-label-sm text-surface tabular-nums">
                    {featuredArticle.date}
                  </span>
                </div>
                <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-surface group-hover:text-sand transition-colors">
                  Tổng hợp học bổng du học Nhật Bản &amp; Hàn Quốc 2026
                </h3>
                <p className="font-body text-body-sm text-surface/90 max-w-prose">
                  Cập nhật điều kiện xét tuyển MEXT, GKS và danh sách học bổng
                  trường trị giá từ 30% đến 100% học phí.
                </p>
              </div>
            </Link>

            <div className="lg:col-span-6 flex flex-col justify-between border-t border-outline-variant">
              {journalRows.map((art) => (
                <Link
                  key={art.slug}
                  href={`/thong-tin/${art.slug}`}
                  className="group py-gutter-lg border-b border-outline-variant flex items-center justify-between gap-gutter-md transition-colors hover:bg-surface px-gutter-sm"
                >
                  <div className="flex items-start gap-gutter-md min-w-0">
                    <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-accent tabular-nums leading-none shrink-0">
                      {art.shortDate}
                    </span>
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                        {art.categoryLabel}
                      </span>
                      <h4 className="font-headline text-headline-md text-on-surface group-hover:text-primary transition-colors">
                        {art.title}
                      </h4>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA — SIGNATURE CLOSING */}
      <section
        id="consultation"
        className="relative overflow-hidden bg-burgundy-deep text-on-primary py-section-lg lg:py-section-xl"
      >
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
              TƯ VẤN CHUYÊN SÂU
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
              TƯƠNG LAI CỦA BẠN BẮT ĐẦU TỪ HÔM NAY.
            </h2>
            <p className="font-headline italic text-headline-md text-sand -mt-1">
              tư vấn lộ trình 1:1 cùng chuyên gia AsiaEdu
            </p>
            <p className="font-body text-body-md text-on-primary opacity-95 max-w-prose mt-1">
              Hãy chia sẻ dự định của bạn. Đội ngũ cố vấn AsiaEdu sẽ cùng bạn
              và gia đình tìm ra lộ trình du học châu Á phù hợp nhất.
            </p>

            <div className="mt-gutter-md pt-gutter-md border-t border-sand/30 flex flex-wrap items-center gap-gutter-sm">
              <span className="px-3 py-1 rounded-full bg-burgundy-deep/85 border border-sand/40 font-label text-label-sm uppercase tracking-wider text-on-primary">
                ✦ Đánh giá hồ sơ miễn phí
              </span>
              <span className="px-3 py-1 rounded-full bg-burgundy-deep/85 border border-sand/40 font-label text-label-sm uppercase tracking-wider text-on-primary">
                ✦ Lộ trình cá nhân hóa
              </span>
              <span className="px-3 py-1 rounded-full bg-burgundy-deep/85 border border-sand/40 font-label text-label-sm uppercase tracking-wider text-on-primary">
                ✦ Minh bạch chi phí
              </span>
            </div>

            <div className="mt-gutter-lg flex flex-wrap items-center gap-gutter-md">
              <Link
                href="/dat-lich-tu-van"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-4 rounded-full bg-surface text-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-sand shadow-lg"
              >
                <span>Liên hệ tư vấn ngay</span>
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
