import Link from "next/link";
import { Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { SITE_INFO } from "@/lib/data/site";

const FOOTER_LINKS = [
  { label: "Trang chủ", href: "/" },
  { label: "Quốc gia du học", href: "/quoc-gia-du-hoc" },
  { label: "Danh sách trường", href: "/danh-sach-truong" },
  { label: "Học bổng du học", href: "/hoc-bong-du-hoc" },
  { label: "Đặt lịch tư vấn", href: "/dat-lich-tu-van" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-burgundy-deep text-on-burgundy-deep border-t border-sand/30 py-gutter-xl">
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
        <Link
          href="#top"
          className="text-on-burgundy-deep hover:text-sand transition-colors shrink-0"
          aria-label="AsiaEdu — Về đầu trang"
        >
          <BrandLogo size="footer" showSubtitleOnMobile />
        </Link>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-gutter-lg"
        >
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-body text-body-sm text-on-burgundy-deep opacity-85 hover:opacity-100 transition-opacity"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-lg shrink-0">
          <div className="flex items-center gap-gutter-sm">
            <Link
              href="/dat-lich-tu-van"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full border border-sand/60 inline-flex items-center justify-center text-on-burgundy-deep hover:bg-accent transition-colors"
            >
              <span className="font-label text-label-sm">FB</span>
            </Link>
            <Link
              href="/dat-lich-tu-van"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full border border-sand/60 inline-flex items-center justify-center text-on-burgundy-deep hover:bg-accent transition-colors"
            >
              <span className="font-label text-label-sm">YT</span>
            </Link>
            <Link
              href="/dat-lich-tu-van"
              aria-label="Zalo"
              className="w-8 h-8 rounded-full border border-sand/60 inline-flex items-center justify-center text-on-burgundy-deep hover:bg-accent transition-colors"
            >
              <span className="font-label text-label-sm">ZL</span>
            </Link>
          </div>
          <a
            href={`tel:${SITE_INFO.hotline.replace(/\s+/g, "")}`}
            className="flex items-center gap-gutter-xs hover:text-sand transition-colors"
          >
            <Phone className="w-4 h-4 text-sand" aria-hidden="true" />
            <span className="font-title text-title-md text-on-burgundy-deep tabular-nums">
              {SITE_INFO.hotline}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
