"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ASSET } from "@/lib/config";
import CoverSlide from "./CoverSlide";
import VideoHero from "./VideoHero";
import ImageSlide from "./ImageSlide";
import BrideGroomSlide from "./BrideGroomSlide";
import GiftGallerySlide from "./GiftGallerySlide";
import RsvpSlide from "./RsvpSlide";

/**
 * Urutan slide:
 *  1. Cover SLIDE1.jpg — fixed overlay, HILANG PERMANEN setelah tombol Buka
 *  2. SLIDE2.mp4 — video pembuka (hero)
 *  3. SLIDE3.mp4 — video slide 3
 *  4. SLIDE4.jpg — Bride & Groom + Countdown
 *  5. BG — Gift & Gallery
 *  6. BG — RSVP
 *  7. CLOSING.jpg (ASSET.slide10) — Penutup
 */
export default function Invitation() {
  const searchParams = useSearchParams();
  const code = (searchParams.get("to") ?? "").trim();

  const [opened, setOpened] = useState(false);
  // Nama tamu hasil lookup (null = belum/belum perlu lookup)
  const [resolvedName, setResolvedName] = useState<string | null>(null);

  // Nama default: literal dari URL ?to=..., atau "Tamu Undangan"
  const literalName = code
    ? decodeURIComponent(code).replace(/\+/g, " ")
    : "Tamu Undangan";
  const guestName = resolvedName ?? literalName;

  // Resolusi nama tamu: /?to=<kode> → cek ke database.
  // Kalau kode tidak terdaftar → tetap pakai literal dari URL.
  useEffect(() => {
    if (!code) return;
    let alive = true;
    fetch(`/api/guests/lookup?code=${encodeURIComponent(code.toLowerCase())}`)
      .then((r) => r.json())
      .then((data: { name?: string | null }) => {
        if (alive) setResolvedName(data?.name ?? literalName);
      })
      .catch(() => {
        if (alive) setResolvedName(literalName);
      });
    return () => {
      alive = false;
    };
  }, [code, literalName]);

  // Kunci scroll selama cover terbuka
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const handleOpen = () => {
    setOpened(true);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-svh w-full bg-[#52697e]">
      {!opened && <CoverSlide guestName={guestName} onOpen={handleOpen} />}

      {opened && (
        <main className="relative mx-auto w-full max-w-[480px] shadow-[0_0_80px_rgba(0,0,0,0.45)]">
          {/* Slide 2 — video pembuka */}
          <VideoHero srcs={ASSET.hero} label="Video pembuka undangan" />

          {/* Slide 3 — video slide 3 (menyambung tanpa jarak) */}
          <VideoHero srcs={ASSET.slide3} label="We Found Love — QS. Ar-Rum: 21" />

          {/* Slide 4 — Bride & Groom + Countdown */}
          <BrideGroomSlide />

          {/* Gift & Gallery */}
          <GiftGallerySlide />

          {/* RSVP */}
          <RsvpSlide guestName={guestName} />

          {/* Penutup */}
          <ImageSlide srcs={ASSET.slide10} alt="Penutup — terima kasih Arif & Lathifa" />
        </main>
      )}
    </div>
  );
}
