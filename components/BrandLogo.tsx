interface BrandLogoProps {
  subtitle?: string;
  size?: "header" | "footer";
  showSubtitleOnMobile?: boolean;
}

export default function BrandLogo({
  subtitle = "Tư vấn Du học Châu Á",
  size = "header",
  showSubtitleOnMobile = false,
}: BrandLogoProps) {
  const iconClass = size === "footer" ? "w-7 h-7" : "w-8 h-8";

  return (
    <span className="flex items-center gap-gutter-sm min-w-0 shrink-0">
      <svg
        className={`${iconClass} shrink-0 text-current`}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        {/* Stylized A with calligraphy brush tip */}
        <path
          d="M13.5 5.5C14.6 5.2 15.8 5.5 16.4 6.7L22.2 24.5H18.4L16.3 17.8L12.6 18.8L10.7 24.2L8.4 22.8L13.5 5.5ZM14.6 10.6L13.1 15.8L15.6 15.1L14.6 10.6Z"
          fill="currentColor"
        />
        {/* Calligraphy brush nib at bottom-left */}
        <path
          d="M9.6 22.4C7.8 23.4 6.2 25.0 4.6 26.2C6.4 26.5 8.6 25.8 10.1 24.1L9.6 22.4Z"
          fill="currentColor"
        />
        {/* Ascending 3-feather wing */}
        <path
          d="M8.5 18.8C12.2 19.6 15.2 16.2 19.0 12.6C22.4 9.4 25.6 7.4 27.6 5.4C26.9 9.2 24.6 12.2 21.4 14.2C23.8 13.4 25.8 12.2 27.2 10.6C26.3 13.8 24.0 16.0 20.6 17.4C22.6 17.0 24.4 16.2 25.6 15.0C24.4 17.8 21.6 19.6 17.6 19.8C14.2 20.0 10.8 20.6 8.5 18.8Z"
          fill="currentColor"
        />
        {/* Sand gold accent ribbon */}
        <path
          d="M12.8 18.5C16.2 17.8 19.4 15.2 23.6 11.4"
          stroke="#D7C7B3"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-headline text-title-lg tracking-tight ${
            size === "footer" ? "leading-none" : ""
          }`}
        >
          AsiaEdu
        </span>
        <span
          className={`font-label text-label-sm text-sand leading-none mt-1 ${
            size === "footer"
              ? "uppercase tracking-widest"
              : showSubtitleOnMobile
                ? "opacity-90"
                : "opacity-90 hidden sm:block"
          }`}
        >
          {subtitle}
        </span>
      </span>
    </span>
  );
}
