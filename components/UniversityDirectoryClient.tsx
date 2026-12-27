"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Building2,
  Expand,
  GraduationCap,
  Landmark,
  LayoutGrid,
  School,
} from "lucide-react";
import SmoothImage from "./SmoothImage";
import UniversityLightbox from "./UniversityLightbox";
import {
  UNIVERSITIES,
  type CountryKey,
  type UniversityItem,
} from "@/lib/data/site";

type FilterValue = "all" | CountryKey;

const FILTER_TABS: {
  id: FilterValue;
  label: string;
  count: string;
  icon: "all" | CountryKey;
}[] = [
  { id: "all", label: "Tất cả", count: "(08)", icon: "all" },
  { id: "japan", label: "Nhật Bản", count: "(02)", icon: "japan" },
  { id: "korea", label: "Hàn Quốc", count: "(02)", icon: "korea" },
  { id: "china", label: "Trung Quốc", count: "(02)", icon: "china" },
  { id: "taiwan", label: "Đài Loan", count: "(02)", icon: "taiwan" },
];

function FilterIcon({ icon }: { icon: "all" | CountryKey }) {
  const cls = "w-4 h-4 shrink-0";
  switch (icon) {
    case "all":
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case "japan":
      return <Landmark className={cls} aria-hidden="true" />;
    case "korea":
      return <Building2 className={cls} aria-hidden="true" />;
    case "china":
      return <School className={cls} aria-hidden="true" />;
    case "taiwan":
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

export default function UniversityDirectoryClient() {
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [lightboxState, setLightboxState] = useState<{
    university: UniversityItem;
    index: number;
  } | null>(null);

  useEffect(() => {
    const param = searchParams.get("country");
    if (
      param === "japan" ||
      param === "korea" ||
      param === "china" ||
      param === "taiwan"
    ) {
      setActiveFilter(param);
    }
  }, [searchParams]);

  const filteredUniversities =
    activeFilter === "all"
      ? UNIVERSITIES
      : UNIVERSITIES.filter((uni) => uni.country === activeFilter);

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Full-Width Header + Dedicated Filter Tabs Row */}
      <div className="flex flex-col gap-gutter-lg pb-gutter-lg border-b border-outline-variant">
        <div className="w-full flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase tracking-widest text-primary">
            TRƯỜNG ĐỐI TÁC NỔI BẬT
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Các trường đại học hàng đầu châu Á.
          </h2>
          <p className="font-headline italic text-headline-md text-primary -mt-1">
            chọn quốc gia mục tiêu để xem hình ảnh khuôn viên, ngành thế mạnh &amp; học bổng trực tiếp
          </p>
        </div>

        {/* Interactive Filter Pills on Dedicated Row with Icons */}
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="tablist"
          aria-label="Lọc trường đại học theo quốc gia"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change ${
                  isActive
                    ? "bg-primary text-on-primary border border-primary"
                    : "border border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary hover:text-primary"
                }`}
              >
                <FilterIcon icon={tab.icon} />
                <span>
                  {tab.label} {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* University Rows (2/8 Editorial Split: 20% Cover Left / 80% 3-Row Detail Right) */}
      <div id="university-grid" className="flex flex-col gap-gutter-xl">
        <AnimatePresence mode="popLayout">
          {filteredUniversities.map((uni) => (
            <motion.article
              key={uni.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              data-country={uni.country}
              className={`grid grid-cols-1 lg:grid-cols-10 bg-surface-container-low rounded-sm overflow-hidden shadow-sm ${
                uni.featuredBorder
                  ? "border border-primary/35 border-t-4 border-t-primary"
                  : "border border-outline-variant"
              }`}
            >
              {/* Left 2/10: Cover Photo */}
              <button
                type="button"
                onClick={() =>
                  setLightboxState({ university: uni, index: 0 })
                }
                aria-label={`Phóng to ảnh khuôn viên ${uni.name}`}
                className="group lg:col-span-2 relative min-h-[240px] lg:min-h-[320px] h-full w-full overflow-hidden bg-burgundy-deep text-left cursor-pointer"
              >
                <SmoothImage
                  src={uni.cover}
                  alt={uni.coverAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 22vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-burgundy-deep/65 text-on-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-sand/30"
                  aria-hidden="true"
                >
                  <Expand className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-1.5">
                  <span
                    className={`self-start px-2.5 py-1 rounded-sm font-label text-label-sm uppercase tracking-wider ${
                      uni.badgeTopTone === "sand"
                        ? "bg-sand text-on-sand"
                        : "bg-surface/95 text-primary"
                    }`}
                  >
                    {uni.badgeTop}
                  </span>
                  <span className="self-start px-2.5 py-1 rounded-sm bg-burgundy-deep/90 text-sand font-label text-label-sm tabular-nums uppercase tracking-wider border border-sand/30">
                    {uni.badgeBottom}
                  </span>
                </div>
              </button>

              {/* Right 8/10: 3 Stacked Rows (6 Photos / Info / Scholarships) */}
              <div className="lg:col-span-8 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md justify-between">
                {/* Row 1: 6-Photo Gallery */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {uni.gallery.map((photo, gIdx) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          university: uni,
                          index: gIdx + 1,
                        })
                      }
                      aria-label={`Xem ảnh ${gIdx + 1}: ${photo.alt}`}
                      className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-outline-variant bg-surface-container hover:border-primary transition-colors cursor-pointer"
                    >
                      <SmoothImage
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 32vw, 13vw"
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>

                {/* Row 2: University Information */}
                <div className="flex flex-col gap-gutter-sm py-gutter-sm border-y border-outline-variant">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {uni.name}
                    </h3>
                    <span className="font-title text-title-md text-primary tabular-nums shrink-0">
                      {uni.tuition}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {uni.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm font-body text-body-sm text-on-surface">
                    <div className="flex items-start gap-2">
                      <span className="text-accent leading-5" aria-hidden="true">
                        ✦
                      </span>
                      <span>
                        <strong>Thế mạnh:</strong> {uni.strengths}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-accent leading-5" aria-hidden="true">
                        ✦
                      </span>
                      <span>
                        <strong>Đầu vào:</strong> {uni.requirements}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Row 3: University Scholarships */}
                <div className="bg-surface border border-outline-variant rounded-sm p-gutter-md flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                    ✦ Học bổng trường áp dụng
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm font-body text-body-sm">
                    {uni.scholarships.map((sch) => (
                      <div
                        key={sch.name}
                        className="p-2.5 rounded-sm bg-surface-container-low border border-outline-variant"
                      >
                        <div className="font-title text-title-md text-primary">
                          {sch.name}
                        </div>
                        <div className="text-on-surface-variant">
                          {sch.benefit}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <UniversityLightbox
        universityName={lightboxState?.university.name ?? ""}
        photos={
          lightboxState
            ? [
                {
                  src: lightboxState.university.cover,
                  alt: lightboxState.university.coverAlt,
                },
                ...lightboxState.university.gallery,
              ]
            : []
        }
        currentIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) =>
            prev ? { ...prev, index: nextIndex } : null
          )
        }
      />
    </div>
  );
}
