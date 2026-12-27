import type { Metadata } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import DemoNotice from "@/components/DemoNotice";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageTopButton from "@/components/PageTopButton";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://asia-edu.nklamweb.com"),
  title: {
    default: "AsiaEdu — Tư vấn Du học Châu Á | Nhật, Hàn, Trung, Đài",
    template: "%s",
  },
  description:
    "Nền tảng tư vấn du học Nhật Bản, Hàn Quốc, Trung Quốc và Đài Loan chuyên sâu: cẩm nang quốc gia, danh sách trường đối tác, học bổng 2026 và đặt lịch tư vấn 1:1 miễn phí.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "AsiaEdu",
    title: "AsiaEdu — Tư vấn Du học Châu Á",
    description:
      "Lộ trình cá nhân hóa, học bổng 30%–100% và tỷ lệ đậu visa 98% tại Nhật Bản, Hàn Quốc, Trung Quốc & Đài Loan.",
    images: ["/images/destination_japan_3x.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "AsiaEdu — Tư vấn Du học Châu Á",
    description:
      "Tư vấn du học Nhật Bản, Hàn Quốc, Trung Quốc và Đài Loan chuyên sâu 1:1.",
    images: ["/images/destination_japan_3x.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${jakarta.variable} ${beVietnam.variable}`}
    >
      <body className="font-body bg-surface text-on-surface antialiased overflow-x-clip min-h-screen flex flex-col">
        <SmoothScrollProvider>
          <DemoNotice />
          <SiteHeader />
          <main id="top" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <PageTopButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
