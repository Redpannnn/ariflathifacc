/**
 * Konfigurasi utama website undangan pernikahan
 * The Wedding of Arif & Lathifa
 */

const CDN_W =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/ARIF-LATHIFA";
const CDN_M =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/ARIF-LATHIFA";
const RAW_W =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/ARIF-LATHIFA";
const RAW_M =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/ARIF-LATHIFA";

export const ASSET = {
  /** Slide 1 — cover undangan (gambar jpg) */
  cover: [`${CDN_W}/SLIDE1P2.jpg`, `${RAW_W}/SLIDE1P2.jpg`],
  /** Slide 2 — video pembuka */
  hero: [`${CDN_W}/SLIDE2P2.mp4`, `${RAW_W}/SLIDE2P2.mp4`],
  /** Slide 3 — video */
  slide3: [`${CDN_W}/SLIDE3P2.mp4`, `${RAW_W}/SLIDE3P2.mp4`],
  /** Slide 4 — gambar */
  slide4: [`${CDN_W}/SLIDE4P2.jpg`, `${RAW_W}/SLIDE4P2.jpg`],

  /** Wallpaper gift & RSVP */
  bg: [`${CDN_W}/BGP2.jpg`, `${RAW_W}/BGP2.jpg`],

  /** Slide penutup */
  slide10: [`${CDN_W}/CLOSINGP2.jpg`, `${RAW_W}/CLOSINGP2.jpg`],

  /** Foto galeri — masing-masing punya fallback chain sendiri */
  gallery: [
    [`${CDN_M}/P1P2.jpg`, `${RAW_M}/P1P2.jpg`],
    [`${CDN_M}/P2P2.jpg`, `${RAW_M}/P2P2.jpg`],
    [`${CDN_M}/P3P2.jpg`, `${RAW_M}/P3P2.jpg`],
    [`${CDN_M}/P4P2.jpg`, `${RAW_M}/P4P2.jpg`],
    [`${CDN_M}/P5P2.jpg`, `${RAW_M}/P5P2.jpg`],
  ],
} as const;

export const WEDDING = {
  couple: "Arif & Lathifa",
  groomShort: "Arif",
  brideShort: "Lathifa",
  groomFull: "Maestro Ade Pratama",
  groomParents: "Bapak Arif & Ibu Dewi",
  brideFull: "Farida Septiani",
  brideParents: "Bapak Anto & Ibu Umi",

  /** Target countdown — acara akad nikah */
  akad: {
    dateISO: "2027-07-10T08:00:00+07:00",
    dateLabel: "Sabtu, 10 Juli 2027",
    timeLabel: "Pukul 08.00 - 09.00 WIB",
    venue: "Rumah Mempelai Wanita",
    address:
      "Jl. Supriyadi, RT 10, RW 02, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur",
  },
  resepsi: {
    dateLabel: "Sabtu, 10 Juli 2027",
    timeLabel: "Pukul 09.00 - Selesai",
    venue: "Rumah Mempelai Wanita",
    address:
      "Jl. Supriyadi, RT 10, RW 02, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur",
  },
};

/** Alias tanggal countdown untuk BrideGroomSlide (Slide 4) */
export const WEDDING_DATE = WEDDING.akad.dateISO;

/** Hadiah — edit bebas sesuai kebutuhan. */
export const GIFTS = [
  { bank: "BCA", account: "1234567890", holder: "Farida Septiani" },
  { bank: "MANDIRI", account: "1630011226407", holder: "Maestro Ade Pratama" },
];

/** Alamat kirim kado fisik (opsional, tampil di kartu hadiah). */
export const GIFT_ADDRESS =
  "Jl. Supriyadi, RT 10, RW 02, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur";

/**
 * Posisi overlay di SLIDE1.jpg (1080x1920) — cover undangan.
 * Semua nilai dalam persen terhadap ukuran natural media.
 */
export const COVER_LAYOUT = {
  natW: 1080,
  natH: 1920,
  /** Tepi-atas nama tamu — persis di bawah teks "Kepada Yth." */
  nameTopPct: 0.9,
  /** Tepi-atas tombol Buka — di atas gambar rumah */
  buttonTopPct: 0.75,
};

/**
 * Posisi kotak countdown.
 * 4 kotak lengkung: Hari / Jam / Menit / Detik.
 * centersX = pusat-x kotak kiri & kanan (% lebar gambar).
 * rowsY    = pusat-y area angka baris atas & bawah (% tinggi gambar).
 */
export const COUNTDOWN_BOX = {
  natW: 1080,
  natH: 1120,
  centersXPct: [34.8, 64.8],
  rowsYPct: [40.2, 71.3],
  /** Ukuran font angka, % dari lebar gambar */
  fontSizePct: 10.5,
};
