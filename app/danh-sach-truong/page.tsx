import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  GraduationCap,
  Landmark,
  Languages,
  Mail,
  MapPin,
  Phone,
  School,
} from "lucide-react";
import HeroSplitSlideshow from "@/components/HeroSplitSlideshow";
import UniversityDirectoryClient from "@/components/UniversityDirectoryClient";
import SmoothImage from "@/components/SmoothImage";
import { UNIVERSITIES } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Danh sách trường đối tác | AsiaEdu — Top Đại học Châu Á",
  description:
    "Khám phá 8 trường đại học hàng đầu tại Nhật Bản, Hàn Quốc, Trung Quốc và Đài Loan: UTokyo, Waseda, SNU, Yonsei, Thanh Hoa, Phúc Đán, NTU và NCKU.",
  openGraph: {
    title: "Danh sách trường đối tác | AsiaEdu",
    description:
      "Thông tin học phí, điều kiện đầu vào, thư viện ảnh khuôn viên và học bổng tại các trường đối tác hàng đầu châu Á.",
    images: ["/images/university_cover_university_of_tokyo_3x.webp"],
  },
};

const UNIVERSITY_HERO_SLIDES = UNIVERSITIES.map((uni) => ({
  src: uni.cover,
  alt: uni.coverAlt,
}));

const COUNTRY_COMPARISON = [
  {
    key: "japan" as const,
    country: "Nhật Bản",
    tuition: "Học phí TB: 120–160 triệu/năm",
    strength: "Kỹ thuật, AI, Kinh tế, Điều dưỡng",
    language: "Tiếng Nhật hoặc 100% Tiếng Anh",
    intake: "Tháng 4 & Tháng 9",
    perk: "✦ Làm thêm hợp pháp 28h/tuần",
  },
  {
    key: "korea" as const,
    country: "Hàn Quốc",
    tuition: "Học phí TB: 110–150 triệu/năm",
    strength: "Truyền thông, Bán dẫn, Kinh doanh",
    language: "Tiếng Hàn hoặc Hệ UIC Tiếng Anh",
    intake: "Tháng 3 & Tháng 9",
    perk: "✦ Nhiều suất giảm 40%–100% học phí",
  },
  {
    key: "china" as const,
    country: "Trung Quốc",
    tuition: "Học phí TB: 65–95 triệu/năm",
    strength: "Thương mại, Ngôn ngữ, Công nghệ",
    language: "Tiếng Trung hoặc Tiếng Anh",
    intake: "Tháng 9 (chính)",
    perk: "✦ Học bổng CSC & CIS bao KTX",
  },
  {
    key: "taiwan" as const,
    country: "Đài Loan",
    tuition: "Học phí TB: 75–105 triệu/năm",
    strength: "Bán dẫn, Điện tử, Quản trị",
    language: "Tiếng Hoa hoặc Song ngữ Hoa–Anh",
    intake: "Tháng 2 & Tháng 9",
    perk: "✦ Thực tập có lương tại khu công nghệ",
  },
];

function CountryCardIcon({ country }: { country: "japan" | "korea" | "china" | "taiwan" }) {
  const cls = "w-5 h-5 text-primary shrink-0";
  switch (country) {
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

export default function UniversityDirectoryPage() {
  return (
    <>
      <HeroSplitSlideshow
        eyebrow="ĐỐI TÁC CHÂU Á 2026"
        title="Danh sách Trường đại học."
        italicSubtitle="120+ trường top tại Nhật, Hàn, Trung & Đài Loan"
        description="Tra cứu nhanh học phí, ngành thế mạnh, điều kiện đầu vào và học bổng từng trường."
        primaryCta={{ label: "Xem danh sách trường", href: "#university-catalog" }}
        secondaryCta={{ label: "Đặc trưng đào tạo", href: "#country-overview" }}
        slides={UNIVERSITY_HERO_SLIDES}
      />

      <section
        id="university-catalog"
        className="bg-surface text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <Suspense
            fallback={
              <div className="py-12 text-center font-body text-body-md text-on-surface-variant">
                Đang tải danh sách trường...
              </div>
            }
          >
            <UniversityDirectoryClient />
          </Suspense>
        </div>
      </section>

      <section
        id="country-overview"
        className="bg-surface-container text-on-surface py-section-md lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="w-full flex flex-col gap-gutter-xs pb-gutter-lg border-b border-outline">
            <span className="font-label text-label-sm uppercase tracking-widest text-primary">
              ĐẶC TRƯNG ĐÀO TẠO
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              So sánh môi trường học tập theo quốc gia.
            </h2>
            <p className="font-headline italic text-headline-md text-primary -mt-1">
              đối chiếu thế mạnh ngành, ngôn ngữ giảng dạy, học phí và cơ hội việc làm
            </p>
          </div>

          {/* Editorial Network Spotlight Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center bg-surface border border-outline-variant rounded-sm p-gutter-lg shadow-sm">
            <div className="lg:col-span-5 relative aspect-[16/10] overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
              <SmoothImage
                src="/images/university_polaroid_library_3x.webp"
                alt="Thư viện đại học tại châu Á với không gian học tập yên tĩnh"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="inline-block px-3 py-1 rounded-sm bg-burgundy-deep/90 text-sand font-label text-label-sm uppercase tracking-wider border border-sand/30">
                  Thư viện &amp; phòng lab mở cửa 24/7
                </span>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase tracking-widest text-accent">
                  ✦ MẠNG LƯỚI CHÍNH THỨC
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  120+ trường đối tác xét tuyển trực tiếp tại 4 quốc gia
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Hồ sơ được gửi thẳng tới ban tuyển sinh quốc tế của từng trường,
                  không qua trung gian, tối ưu cơ hội học bổng và hỗ trợ chỗ ở ký
                  túc xá ngay từ năm nhất.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-outline-variant font-body text-body-sm">
                <div className="flex items-start gap-2">
                  <BadgeCheck
                    className="w-4 h-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Xét tuyển thẳng với ban tuyển sinh trường</span>
                </div>
                <div className="flex items-start gap-2">
                  <Languages
                    className="w-4 h-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Đa dạng hệ tiếng Anh &amp; song ngữ bản địa</span>
                </div>
                <div className="flex items-start gap-2">
                  <Briefcase
                    className="w-4 h-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Hỗ trợ việc làm thêm &amp; thực tập tại tập đoàn</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Country Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {COUNTRY_COMPARISON.map((item) => (
              <article
                key={item.key}
                className="bg-surface border border-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex flex-col gap-1 pb-gutter-xs border-b border-outline-variant">
                    <div className="flex items-center gap-2">
                      <CountryCardIcon country={item.key} />
                      <h3 className="font-headline text-headline-md text-on-surface">
                        {item.country}
                      </h3>
                    </div>
                    <span className="font-label text-label-sm text-accent tabular-nums">
                      {item.tuition}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
                    <li>
                      <strong className="text-on-surface">Ngành mạnh:</strong>{" "}
                      {item.strength}
                    </li>
                    <li>
                      <strong className="text-on-surface">Ngôn ngữ:</strong>{" "}
                      {item.language}
                    </li>
                    <li>
                      <strong className="text-on-surface">Kỳ nhập học:</strong>{" "}
                      {item.intake}
                    </li>
                  </ul>
                </div>
                <div className="pt-gutter-xs border-t border-outline-variant font-label text-label-sm text-primary">
                  {item.perk}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="school-matching"
        className="relative overflow-hidden bg-primary text-on-primary py-section-md lg:py-section-lg border-b border-sand/20"
      >
        <div
          className="hidden md:block absolute top-0 right-0 w-80 lg:w-[460px] h-48 lg:h-64 pointer-events-none select-none overflow-hidden [mask-image:radial-gradient(ellipse_85%_85%_at_80%_20%,#000_35%,transparent_78%)]"
          aria-hidden="true"
        >
          <SmoothImage
            src="/images/shared_section_2d_east_asian_culture_motif_3x.webp"
            alt=""
            fill
            sizes="460px"
            className="object-cover object-center opacity-35 mix-blend-lighten"
          />
        </div>
        <div
          className="hidden md:block absolute bottom-0 left-0 w-72 lg:w-[380px] h-56 lg:h-72 pointer-events-none select-none overflow-hidden [mask-image:radial-gradient(ellipse_85%_85%_at_20%_80%,#000_35%,transparent_78%)]"
          aria-hidden="true"
        >
          <SmoothImage
            src="/images/shared_section_2d_floral_corner_motif_3x.webp"
            alt=""
            fill
            sizes="380px"
            className="object-cover object-left-bottom opacity-35 mix-blend-lighten"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left 7/12: Editorial Message on Extended Network */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-widest text-sand">
              MẠNG LƯỚI TRƯỜNG &amp; HỌC BỔNG MỞ RỘNG
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
              Còn rất nhiều trường đại học &amp; học bổng khác đang chờ bạn.
            </h2>
            <p className="font-headline italic text-headline-md text-sand -mt-1">
              danh sách trên chỉ là 08 trường tiêu biểu trong hệ thống 120+ trường đối tác tại châu Á
            </p>
            <p className="font-body text-body-lg text-on-primary/90 max-w-prose">
              Tùy theo điểm GPA, trình độ ngoại ngữ, ngành học mục tiêu và ngân
              sách gia đình, AsiaEdu sở hữu danh sách mở rộng gồm các trường công
              lập, tư thục và học viện chuyên ngành tại Nhật Bản, Hàn Quốc, Trung
              Quốc &amp; Đài Loan cùng nhiều suất học bổng nội bộ chưa công bố
              rộng rãi.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
              <div className="bg-burgundy-deep/75 border border-sand/25 rounded-sm p-gutter-md flex flex-col gap-1">
                <span className="font-headline text-headline-md text-sand tabular-nums leading-none">
                  120+
                </span>
                <span className="font-body text-body-sm text-on-primary/85">
                  Trường đối tác chính thức tại 4 quốc gia
                </span>
              </div>
              <div className="bg-burgundy-deep/75 border border-sand/25 rounded-sm p-gutter-md flex flex-col gap-1">
                <span className="font-headline text-headline-md text-sand tabular-nums leading-none">
                  30%–100%
                </span>
                <span className="font-body text-body-sm text-on-primary/85">
                  Học bổng trường, tỉnh thành &amp; Chính phủ
                </span>
              </div>
              <div className="bg-burgundy-deep/75 border border-sand/25 rounded-sm p-gutter-md flex flex-col gap-1">
                <span className="font-headline text-headline-md text-sand tabular-nums leading-none">
                  1:1
                </span>
                <span className="font-body text-body-sm text-on-primary/85">
                  Lọc danh sách trường phù hợp từng hồ sơ
                </span>
              </div>
            </div>
          </div>

          {/* Right 5/12: Contact Center Card */}
          <div className="lg:col-span-5 bg-surface text-on-surface border border-sand/40 rounded-sm p-gutter-lg lg:p-gutter-xl shadow-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-widest text-accent">
                ✦ LIÊN HỆ TRUNG TÂM ASIAEDU
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">
                Nhận danh sách trường &amp; học bổng phù hợp với bạn
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Liên hệ trực tiếp để cố vấn gửi trọn bộ danh sách trường đối tác,
                chỉ tiêu học bổng kỳ mới nhất và đánh giá khả năng trúng tuyển
                miễn phí.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 py-gutter-sm border-y border-outline-variant font-body text-body-sm text-on-surface">
              <div className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <strong>Hotline:</strong>{" "}
                  <a
                    href="tel:18001234"
                    className="hover:text-primary transition-colors"
                  >
                    1800 1234
                  </a>{" "}
                  (08:30 – 20:30 hằng ngày)
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:tuvan@asiaedu.vn"
                    className="hover:text-primary transition-colors"
                  >
                    tuvan@asiaedu.vn
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong>TP. Hồ Chí Minh:</strong> Tầng 9, 142 Nguyễn Đình
                  Chiểu, P. Võ Thị Sáu, Quận 3
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-gutter-sm pt-1">
              <Link
                href="/dat-lich-tu-van"
                className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors duration-state-change hover:bg-burgundy-deep"
              >
                <span>Liên hệ tư vấn ngay</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/hoc-bong-du-hoc"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full border border-primary text-primary font-label text-label-md transition-colors duration-state-change hover:bg-surface-container"
              >
                <span>Xem học bổng</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
