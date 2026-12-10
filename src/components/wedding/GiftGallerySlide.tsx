"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Gift,
  MapPin,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ASSET, GIFTS, GIFT_ADDRESS } from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 8 — Gift & Gallery (wallpaper BG).
 * Galeri foto prewedding (preview utama + thumbnail) + kartu hadiah
 * dengan tombol untuk hide/unhide isi hadiahnya.
 */
export default function GiftGallerySlide() {
  const [showGift, setShowGift] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const gallery = ASSET.gallery ?? [];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const copyAccount = async (account: string, bank: string) => {
    try {
      await navigator.clipboard.writeText(account);
      toast.success(`Nomor ${bank} disalin`, { description: account });
    } catch {
      toast.error("Gagal menyalin nomor", { description: account });
    }
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(GIFT_ADDRESS);
      toast.success("Alamat kirim kado disalin");
    } catch {
      toast.error("Gagal menyalin alamat");
    }
  };

  return (
    <section
      className="relative min-h-svh w-full overflow-hidden bg-[#5d788c]"
      aria-label="Galeri dan hadiah"
    >
      {/* Wallpaper */}
      <SmartImage
        srcs={ASSET.bg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-white/10" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-[440px] space-y-14 px-5 py-16">
        {/* ── Galeri ── */}
        {gallery.length > 0 && (
          <div>
            <h2 className="text-center font-script text-4xl text-[#4c542a] drop-shadow-sm">
              Our Gallery
            </h2>
            <p className="mt-1 text-center font-elegant text-sm italic text-[#4c542a] [text-shadow:0_1px_6px_rgba(255,255,255,0.5)]">
              Momen bahagia yang telah kami lalui
            </p>

            {/* Preview Besar */}
            <div className="relative mt-6 overflow-hidden rounded-3xl border-[3px] border-white bg-white/40 shadow-[0_12px_32px_rgba(35,52,68,0.35)] backdrop-blur-sm">
              <SmartImage
                srcs={gallery[activeIndex]}
                alt={`Galeri prewedding Maestro & Farida ${activeIndex + 1}`}
                className="block max-h-[420px] w-full object-contain transition-all duration-300"
              />

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#4c542a] shadow transition hover:bg-white active:scale-95"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#4c542a] shadow transition hover:bg-white active:scale-95"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </button>
                </>
              )}
            </div>

            {/* Preview Kecil (Thumbnail Strip) */}
            {gallery.length > 1 && (
              <div className="mt-3.5 grid grid-cols-5 gap-2">
                {gallery.map((srcs, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={srcs[0]}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Lihat foto ${i + 1}`}
                      className={`overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                        isActive
                          ? "scale-[1.03] border-[#4c542a] ring-2 ring-[#4c542a]/30"
                          : "border-white/80 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <SmartImage
                        srcs={srcs}
                        alt={`Thumbnail ${i + 1}`}
                        className="block aspect-[3/4] h-auto w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── Hadiah ── */}
        <div className="rounded-[3rem] border border-white/70 bg-white/85 px-7 py-10 text-center shadow-[0_20px_60px_rgba(35,52,68,0.35)] backdrop-blur-md">
          <h2 className="font-script text-4xl text-[#4c542a]">
            Wedding Gift
          </h2>

          <p className="mt-4 font-elegant text-[15px] leading-relaxed text-[#4c542a]">
            Doa restu anda merupakan karunia yang sangat berarti bagi kami,
            dan jika memberi adalah tanda kasih, anda dapat memberikan kado
            secara online.
          </p>

          <Button
            onClick={() => setShowGift((v) => !v)}
            aria-expanded={showGift}
            className="mt-7 gap-2 rounded-full bg-[#46617a] px-7 py-2.5 hover:bg-[#4c542a]"
          >
            {showGift ? (
              <EyeOff className="h-4 w-4" aria-hidden />
            ) : (
              <Gift className="h-4 w-4" aria-hidden />
            )}
            {showGift ? "Tutup Hadiah" : "Lihat Hadiah"}
          </Button>

          {showGift && (
            <div className="animate-fade-in mt-6 space-y-4 text-left">
              {GIFTS.map((gift) => (
                <div
                  key={gift.bank}
                  className="rounded-2xl border border-[#46617a]/15 bg-white/95 p-4 shadow-sm"
                >
                  <p className="flex items-center gap-2 font-elegant font-semibold text-[#46617a]">
                    <Wallet className="h-4 w-4" aria-hidden />
                    {gift.bank}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4c542a]">
                    a.n. {gift.holder}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <p className="font-mono text-sm tracking-wider text-[#4c542a]">
                      {gift.account}
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyAccount(gift.account, gift.bank)}
                      className="h-8 gap-1.5 rounded-full border-[#46617a]/30 px-3 text-xs text-[#46617a] hover:bg-[#46617a] hover:text-white"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden />
                      Salin
                    </Button>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-[#46617a]/15 bg-white/95 p-4 shadow-sm">
                <p className="flex items-center gap-2 font-elegant font-semibold text-[#4c542a]">
                  <MapPin className="h-4 w-4" aria-hidden />
                  Kirim Kado Fisik
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#4a6478]">
                  {GIFT_ADDRESS}
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={copyAddress}
                  className="mt-3 h-8 gap-1.5 rounded-full border-[#46617a]/30 px-3 text-xs text-[#46617a] hover:bg-[#46617a] hover:text-white"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden />
                  Salin Alamat
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
