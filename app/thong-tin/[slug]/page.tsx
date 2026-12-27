import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import SmoothImage from "@/components/SmoothImage";
import {
  ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/data/articles";
import { SITE_INFO } from "@/lib/data/site";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return {
      title: "Không tìm thấy bài viết | AsiaEdu",
    };
  }
  return {
    title: `${article.title} | AsiaEdu`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [article.cover],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article.slug, 3);

  return (
    <>
      {/* 1. Deep Burgundy Editorial Header (NO author, NO reading time) */}
      <section className="relative overflow-hidden bg-primary text-on-primary pt-28 lg:pt-32 pb-section-md lg:pb-section-lg border-b border-sand/25">
        <div
          className="absolute top-0 right-0 w-[260px] sm:w-[340px] lg:w-[440px] aspect-[16/10] pointer-events-none select-none z-0 overflow-hidden mask-corner-tr"
          aria-hidden="true"
        >
          <SmoothImage
            src="/images/shared_section_2d_east_asian_culture_motif_3x.webp"
            alt=""
            fill
            priority
            sizes="440px"
            className="object-cover object-right-top opacity-40 mix-blend-lighten"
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
            className="object-cover object-left-bottom opacity-35 mix-blend-lighten"
          />
        </div>

        <div className="relative z-10 max-w-[1160px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-md">
          <Link
            href="/thong-tin"
            className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wider text-sand hover:text-on-primary transition-colors self-start"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Quay lại Cẩm nang &amp; Tin tức</span>
          </Link>

          <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
            <span className="px-3 py-1 rounded-sm bg-burgundy-deep border border-sand/40 font-label text-label-sm uppercase tracking-wider text-sand">
              {article.categoryLabel}
            </span>
            <span className="font-label text-label-sm text-on-primary/90 tabular-nums">
              {article.date}
            </span>
          </div>

          <h1 className="font-headline text-headline-lg-mobile lg:text-display-lg text-on-primary max-w-4xl">
            {article.title}
          </h1>

          <p className="font-body text-body-lg text-sand max-w-3xl">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* 2. Cover Image + Article Body + Sticky Sidebar */}
      <section className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant">
        <div className="max-w-[1160px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="relative aspect-[16/9] rounded-sm overflow-hidden border border-outline-variant shadow-md bg-surface-container">
            <SmoothImage
              src={article.cover}
              alt={article.coverAlt}
              fill
              priority
              sizes="(max-width: 1160px) 100vw, 1100px"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Main Article Body (8 cols) */}
            <article className="lg:col-span-8 flex flex-col gap-gutter-xl">
              <p className="font-body text-body-lg text-on-surface leading-relaxed pb-gutter-lg border-b border-outline-variant">
                {article.lead}
              </p>

              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 flex flex-col gap-gutter-md"
                >
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((p) => (
                    <p
                      key={p}
                      className="font-body text-body-md text-on-surface-variant leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="flex flex-col gap-2.5 pl-1">
                      {section.bullets.map((b, idx) => (
                        <li
                          key={`${section.id}-b-${idx}`}
                          className="flex items-start gap-2.5 font-body text-body-md text-on-surface-variant leading-relaxed"
                        >
                          <span
                            className="text-accent leading-none mt-1.5 shrink-0"
                            aria-hidden="true"
                          >
                            ✦
                          </span>
                          <span>
                            {b.lead && (
                              <strong className="font-semibold text-on-surface">
                                {b.lead}{" "}
                              </strong>
                            )}
                            {b.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.ordered && (
                    <ol className="flex flex-col gap-3">
                      {section.ordered.map((item, idx) => (
                        <li
                          key={`${section.id}-o-${idx}`}
                          className="flex items-start gap-3 bg-surface-container-low rounded-sm border border-outline-variant p-gutter-md"
                        >
                          <span className="font-headline text-headline-md text-accent tabular-nums leading-none shrink-0 mt-0.5">
                            0{idx + 1}
                          </span>
                          <span className="font-body text-body-md text-on-surface-variant leading-relaxed">
                            {item.lead && (
                              <strong className="font-semibold text-on-surface">
                                {item.lead}{" "}
                              </strong>
                            )}
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto rounded-sm border border-outline-variant bg-surface-container-low shadow-sm">
                      <table className="w-full text-left border-collapse min-w-[540px]">
                        <thead>
                          <tr className="bg-primary text-on-primary">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-3 font-label text-label-sm uppercase tracking-wider"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={`row-${rIdx}`}
                              className={`border-t border-outline-variant ${
                                rIdx % 2 === 1
                                  ? "bg-surface"
                                  : "bg-surface-container-low"
                              }`}
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={`cell-${rIdx}-${cIdx}`}
                                  className={`px-4 py-3 font-body text-body-sm ${
                                    cIdx === 0
                                      ? "font-semibold text-on-surface"
                                      : "text-on-surface-variant"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.callout && (
                    <div className="bg-primary/5 border-l-4 border-primary p-gutter-lg rounded-r-sm flex flex-col gap-1">
                      <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                        ✦ {section.callout.label}
                      </span>
                      <p className="font-body text-body-md text-on-surface leading-relaxed">
                        {section.callout.text}
                      </p>
                    </div>
                  )}
                </section>
              ))}

              {/* Inline Consultation CTA */}
              <div className="bg-burgundy-deep text-on-primary rounded-sm p-gutter-lg lg:p-gutter-xl shadow-md ticket-mask flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase tracking-wider text-sand">
                    TƯ VẤN CÁ NHÂN HÓA 1:1
                  </span>
                  <h3 className="font-headline text-headline-md text-on-primary">
                    Cần đánh giá hồ sơ học bổng của riêng bạn?
                  </h3>
                  <p className="font-body text-body-sm text-sand/95">
                    Cố vấn AsiaEdu phản hồi lộ trình trường &amp; chi phí trong
                    2 giờ làm việc.
                  </p>
                </div>
                <Link
                  href="/dat-lich-tu-van"
                  className="inline-flex items-center justify-center gap-1.5 px-gutter-lg py-3 rounded-full bg-surface text-on-surface font-label text-label-md hover:bg-sand transition-colors shrink-0"
                >
                  <span>Đặt lịch ngay</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Sticky Sidebar (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
              {/* TOC */}
              <div className="bg-surface-container-low rounded-sm border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-primary pb-2 border-b border-outline-variant">
                  Nội dung bài viết
                </span>
                <nav aria-label="Mục lục bài viết" className="flex flex-col gap-2">
                  {article.sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors py-0.5"
                    >
                      {sec.tocLabel}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Office Contact Card */}
              <div className="bg-surface-container-low rounded-sm border border-primary/30 p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-1 pb-2 border-b border-outline-variant">
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                    VĂN PHÒNG ASIAEDU
                  </span>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    Hỗ trợ trực tiếp tại TP.HCM
                  </h3>
                </div>
                <ul className="flex flex-col gap-2.5 font-body text-body-sm text-on-surface-variant">
                  <li className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{SITE_INFO.address}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${SITE_INFO.hotline.replace(/\s+/g, "")}`}
                      className="font-semibold text-on-surface hover:text-primary transition-colors"
                    >
                      {SITE_INFO.hotline}
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="hover:text-primary transition-colors"
                    >
                      {SITE_INFO.email}
                    </a>
                  </li>
                </ul>
                <Link
                  href="/dat-lich-tu-van"
                  className="inline-flex items-center justify-center gap-1.5 w-full px-gutter-md py-2.5 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-accent transition-colors"
                >
                  <span>Đặt lịch tư vấn miễn phí</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Related Articles (3 cards, no author/reading time) */}
      <section className="bg-surface-container-low text-on-surface py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                ĐỌC TIẾP CẨM NANG
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                BÀI VIẾT LIÊN QUAN.
              </h2>
            </div>
            <Link
              href="/thong-tin"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-primary border-b border-primary pb-0.5 hover:text-accent hover:border-accent transition-colors"
            >
              <span>Xem tất cả bài viết</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/thong-tin/${item.slug}`}
                className="group bg-surface rounded-sm border border-outline-variant overflow-hidden shadow-sm hover:border-primary/45 transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
                  <SmoothImage
                    src={item.cover}
                    alt={item.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 32vw"
                    className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-surface/95 text-on-surface font-label text-label-sm uppercase tracking-wider shadow-sm">
                    {item.badgeShort}
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-2 flex-1 justify-between">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-primary uppercase tracking-wider truncate">
                        {item.categoryLabel}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                        {item.date}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface group-hover:text-primary transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm text-primary pt-2">
                    <span>Đọc bài viết</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
