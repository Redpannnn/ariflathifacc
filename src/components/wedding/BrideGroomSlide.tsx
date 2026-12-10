"use client";

import { useEffect, useState } from "react";
import { ASSET, WEDDING_DATE } from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 4 — Bride & Groom + Countdown Hari, Jam, Menit, Detik di bagian bawah.
 */
export default function BrideGroomSlide() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(WEDDING_DATE).getTime();

    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section
      className="relative w-full overflow-hidden"
      aria-label="Bride & Groom dan hitung mundur acara"
    >
      {/* Gambar Slide 4 */}
      <SmartImage
        srcs={ASSET.slide4}
        alt="Bride & Groom — Arif & Lathifa"
        className="block h-auto w-full object-cover"
      />

      {/* Countdown di bagian bawah Slide 4 */}
      <div className="absolute inset-x-0 bottom-7 z-10 px-6">
        <div className="mx-auto grid max-w-[340px] grid-cols-4 gap-2">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-white/75 bg-white/85 py-2.5 shadow-[0_8px_24px_rgba(35,52,68,0.3)] backdrop-blur-md"
            >
              <span className="font-elegant text-xl font-bold tabular-nums text-[#4c542a]">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="text-[11px] font-medium text-[#46617a]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
