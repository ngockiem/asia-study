"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

interface SmoothImageProps extends Omit<ImageProps, "onLoad" | "onError"> {
  wrapperClassName?: string;
}

export default function SmoothImage({
  className = "",
  priority = false,
  quality = 80,
  alt,
  src,
  ...props
}: SmoothImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else if (!priority) {
      setLoaded(false);
    }
  }, [src, priority]);

  return (
    <Image
      {...props}
      ref={imgRef}
      src={src}
      alt={alt}
      quality={quality}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      decoding={priority ? "sync" : "async"}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={`${className} transition-opacity duration-300 ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
