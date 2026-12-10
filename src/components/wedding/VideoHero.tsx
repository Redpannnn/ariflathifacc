"use client";

import { useEffect, useRef, useState } from "react";
import { ASSET } from "@/lib/config";

type VideoHeroProps = {
  /** Fallback chain sumber video (CDN → RAW). Default ke ASSET.hero */
  srcs?: readonly string[];
  label?: string;
};

/**
 * Section video dengan tinggi natural (mengikuti rasio asli video tanpa jarak).
 * Autoplay saat terlihat di viewport, pause saat tidak terlihat.
 */
export default function VideoHero({
  srcs = ASSET.hero,
  label = "Video undangan",
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [srcIdx, setSrcIdx] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* autoplay bisa diblok — diabaikan */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#e8edf0]"
      aria-label={label}
    >
      <video
        ref={videoRef}
        src={srcs[Math.min(srcIdx, srcs.length - 1)]}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        onError={() => {
          setSrcIdx((i) => (i < srcs.length - 1 ? i + 1 : i));
        }}
        className="block h-auto w-full"
      />
    </section>
  );
}
