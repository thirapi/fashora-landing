// Copy Fashora (Bahasa Indonesia): paket website/toko online fesyen + kasir & pembukuan untuk toko fesyen.
// Format paragraf: **tebal**, ==stabilo==, _miring_ (lihat lib/rich.tsx).
//
// Fakta harga & fitur SEMENTARA mengikuti landing Exa Commerce (website) dan ExaPOS (kasir):
//   Website: Rp2.999.999 tahun pertama, perpanjangan Rp2.000.000/tahun, tayang ±3 minggu.
//   Bundle (website + toko online + kasir): Rp6.999.999 tahun pertama, perpanjangan Rp6.000.000/tahun.
//   Kasir: Rp5.999.999 tahun pertama, perpanjangan Rp5.000.000/tahun, kasir + stok + kulakan/utang + kas + laba rugi + neraca + multi-cabang, varian ukuran.
// Bila produk/harga Fashora berbeda, ubah di sini.
// Jangan menambah testimoni, angka, atau kelangkaan yang tidak ada datanya.
//
// TODO (perlu keputusan sebelum tayang):
//   - Apakah stok website & kasir tersambung otomatis? Belum diklaim di mana pun di halaman ini.
//   - Apakah toko online mendukung varian ukuran/warna? Belum diklaim (hanya kasir yang terbukti).
//   - Situs klien fesyen asli untuk bagian bukti. Sementara belum ada bagian situs klien.
//   - Gambar di public/assets/shots/ masih screenshot Exa Commerce & ExaPOS (katalog.webp = website klien
//     Coco Katapiang, bukan fesyen). Ganti dengan tampilan produk Fashora sendiri.
//   - Pratinjau contoh desain (TEMPLATES[].domain kosong = tanpa link).
//   - Kata kunci WhatsApp penutup ("FASHION"), domain, dan nomor WhatsApp (sementara nomor di lib/whatsapp.ts).

import katalogImg from "../public/assets/shots/katalog.webp";
import havenImg from "../public/assets/shots/tpl-haven.webp";
import silkImg from "../public/assets/shots/tpl-silkstone.webp";
import dashLaptopImg from "../public/assets/shots/dashboard-laptop.webp";
import kasirTabletImg from "../public/assets/shots/kasir-tablet.webp";
import labaRugiImg from "../public/assets/shots/laba-rugi.webp";
import type { StaticImageData } from "next/image";

export type Item = { t: string; d: string };
export type Qa = { q: string; a: string };
/** Satu langkah Showcase: gambar UI asli + teks. */
export type ShowStep = { t: string; d: string; img: StaticImageData; alt: string; note?: string };
export type Template = { name: string; kind: string; domain: string; img: StaticImageData };

export const PRICES = {
    web: { name: "Website & toko online", amount: "Rp2.999.999", unit: "tahun pertama", renewal: "Tahun berikutnya Rp2.000.000/tahun." },
    pos: { name: "Kasir & pembukuan", amount: "Rp5.999.999", unit: "tahun pertama", renewal: "Tahun berikutnya Rp5.000.000/tahun." },
    bundle: {
        name: "Bundle website + kasir",
        amount: "Rp6.999.999",
        unit: "tahun pertama",
        renewal: "Tahun berikutnya Rp6.000.000/tahun.",
        // Selisih dari membeli dua paket terpisah: 2.999.999 + 5.999.999 − 6.999.999; (2 jt + 5 jt) − 6 jt.
        items: ["Semua isi paket website & toko online", "Semua isi paket kasir & pembukuan", "Hemat Rp2.000.000 di tahun pertama", "Hemat Rp1.000.000 setiap tahun berikutnya"],
    },
};

/** Catatan di bawah judul Harga. */
export const BUNDLE = { note: "Ambil salah satu, atau keduanya sekaligus dengan harga bundle." };

export const META = {
    title: "Fashora · Butik Anda, laku di toko dan di online.",
    description:
        "Website & toko online untuk brand fesyen, plus kasir yang paham ukuran dan pembukuan yang jadi sendiri. Dibangun dan didampingi tim Fashora.",
};

export const WA = {
    hero: "Halo Fashora, saya mau konsultasi website & kasir untuk toko fesyen saya.",
    price: "Halo Fashora, saya mau tanya paket bundle website + toko online + kasir.",
    priceWeb: "Halo Fashora, saya mau tanya paket website & toko online.",
    pricePos: "Halo Fashora, saya mau tanya paket kasir & pembukuan.",
    template: "Halo Fashora, saya mau diskusi desain website untuk brand fesyen saya.",
    final: "FASHION",
};

export const NAV = [
    { href: "#cara-kerja", label: "Cara kerja" },
    { href: "#paket", label: "Isi paket" },
    { href: "#desain", label: "Desain" },
    { href: "#harga", label: "Harga" },
    { href: "#tanya", label: "Tanya jawab" },
];

export const HERO = {
    title: "Butik Anda, laku di toko dan di online.",
    lead: "Website & toko online untuk brand fesyen, plus kasir untuk toko fisik. Kami yang membangun, ==Anda fokus ke koleksi dan pembeli.==",
    points: [
        "Website sesuai merek, domain .com & hosting termasuk",
        "Toko online, transfer bank & QRIS",
        "Kasir paham ukuran, stok per ukuran terlihat",
        "Laporan untung-rugi jadi sendiri, semua cabang",
    ],
    cta: "Konsultasi gratis via WhatsApp",
    domain: "fashora.com/kasir", // TODO: domain asli
    img: kasirTabletImg,
    imgAlt: "Kasir di tablet: keranjang berisi kaos, jeans, dan topi dengan PPN 11%, dan kartu produk berfoto dengan harga dan stok",
    card: { img: silkImg, label: "Website toko", alt: "Contoh desain website fesyen Silk & Stone (merek fiktif)" },
};

export const SHOWCASE = {
    title: "Dari etalase online sampai laporan tutup toko",
    lead: "Langkah 1–2 untuk pembeli online, 3–5 untuk toko fisik dan pemiliknya.",
    steps: [
        {
            t: "Website yang terasa seperti brand Anda",
            d: "Warna, logo, foto lookbook, dan cerita brand Anda sendiri, bukan templat mentah. Tampil dua bahasa, Indonesia & Inggris.",
            img: silkImg,
            alt: "Contoh desain website fesyen Silk & Stone",
            note: "Silk & Stone adalah merek fiktif, bukan klien.",
        },
        {
            t: "Koleksi mudah dicari, pesanan masuk 24 jam",
            d: "Kategori dan pencarian membantu pembeli menemukan produk sendiri. Keranjang, transfer bank & QRIS, dan ongkir otomatis ==sudah termasuk.==",
            img: katalogImg,
            alt: "Katalog website dengan filter kategori dan pencarian",
            note: "Contoh tampilan katalog.",
        },
        {
            t: "Kasir yang paham ukuran",
            d: "Cari barang, pilih ukuran, stok tiap ukuran langsung terlihat. ==Ukuran yang habis tidak bisa dijual==, jadi tidak ada cerita sudah dibayar tapi barangnya kosong.",
            img: kasirTabletImg,
            alt: HERO.imgAlt,
        },
        {
            t: "Tahu untung bersih, bukan cuma omzet",
            d: "Harga modal dihitung ulang tiap kulakan. Laporan untung-rugi dan neraca jadi sendiri setiap hari.",
            img: labaRugiImg,
            alt: "Laporan laba rugi",
        },
        {
            t: "Pantau semua cabang dari HP",
            d: "Omzet hari ini, barang paling laku, dan barang yang harus segera kulakan. Dibandingkan dengan kemarin di jam yang sama.",
            img: dashLaptopImg,
            alt: "Dashboard: penjualan hari ini, transaksi, laba kotor, saldo kas, dan produk terlaris",
        },
    ] as ShowStep[],
};

export const PACKAGE = {
    title: "Semua yang dibutuhkan toko fesyen",
    lead: "Website untuk pembeli online, kasir untuk toko fisik. ==Ambil salah satu atau keduanya.==",
    groups: [
        {
            t: "Website & toko online",
            items: ["Desain sesuai merek", "Domain .com, hosting & keamanan", "Katalog & toko dengan keranjang", "Transfer bank & QRIS", "Ongkir otomatis", "Tombol WhatsApp", "Indonesia & Inggris", "SEO & Search Console"],
        },
        {
            t: "Kasir & pembukuan",
            items: ["Kasir di HP, tablet, atau laptop", "Stok per ukuran", "Diskon & PPN otomatis", "Tunai, QRIS, debit", "Struk printer thermal 58/80 mm", "Kulakan & utang ke grosir", "Laporan untung-rugi & neraca", "Semua cabang dalam satu akun"],
        },
        { t: "Untuk tim Anda", items: ["Editor website tanpa koding", "Dasbor pengunjung", "Hak akses kasir & pemilik", "Input konten & pelatihan"] },
    ],
    total: "Website tayang dalam sekitar tiga minggu; kasir bisa langsung dipakai dari browser.",
};

export const TPL = {
    title: "Contoh arah desain",
    lead: "Arah desain untuk fesyen dan ritel. Website Anda tetap disesuaikan dengan logo, warna, foto, dan koleksi Anda sendiri.",
};

export const TEMPLATES: Template[] = [
    { name: "Silk & Stone", kind: "Tekstil & fesyen", domain: "", img: silkImg },
    { name: "Haven", kind: "Ritel", domain: "", img: havenImg },
];
export const TEMPLATE_NOTE = "Stride, Pastela, dan Klowong memakai merek fiktif. Mistake adalah pratinjau untuk merek streetwear asli.";

export const STEPS = [
    { when: "Minggu 1", t: "Rapat awal", d: "Kami pelajari brand, koleksi, dan pembeli Anda." },
    { when: "Minggu 1", t: "Materi", d: "Logo, foto, dan daftar produk kami kumpulkan bersama Anda." },
    { when: "Minggu 2", t: "Pembangunan", d: "Website dibangun dan kasir disiapkan, Anda tinggal meninjau." },
    { when: "Minggu 3", t: "Peluncuran", d: "Uji coba, pelatihan tim toko, lalu tayang." },
];

export const NEEDS = ["Logo & materi merek", "Daftar produk, ukuran, harga & foto", "Satu orang penghubung dari tim Anda", "Sekitar 2 jam untuk pelatihan"];

export const PRICE_SEC = {
    title: "Harga",
    cta: "Tanya penawaran via WhatsApp",
    processTitle: "Tayang dalam sekitar tiga minggu",
    needsTitle: "Yang perlu Anda siapkan",
};

export const FAQ_HEAD = { title: "Pertanyaan yang sering muncul" };

export const FAQ: Qa[] = [
    { q: "Toko saya cuma offline. Perlu website juga?", a: "Tidak harus. Kasir & pembukuan bisa diambil sendiri. Website membantu pembeli menemukan koleksi Anda di luar jam buka toko." },
    { q: "Saya cuma jualan online.", a: "Website & toko online bisa diambil sendiri: keranjang, transfer bank & QRIS, dan ongkir otomatis sudah termasuk." },
    { q: "Barang saya punya banyak ukuran.", a: "Di kasir, stok setiap ukuran terlihat saat memilih barang, dan ==ukuran yang habis tidak bisa dijual.==" },
    { q: "Bisa ubah foto koleksi sendiri?", a: "Bisa. Teks, foto, dan produk diubah lewat editor, tanpa koding. Tim Anda kami latih." },
    { q: "Saya punya beberapa cabang.", a: "Semua cabang bisa dipantau dari satu akun pemilik, dari mana saja." },
    { q: "Harus beli mesin kasir mahal?", a: "Tidak perlu. Kasir dibuka lewat browser di HP, tablet, atau laptop yang sudah ada. Printer thermal 58/80 mm juga bisa dipakai." },
    { q: "Takut kasir main-main.", a: "Setiap transaksi tercatat atas nama kasir. ==Laporan keuangan dan harga modal hanya bisa dilihat pemilik.==" },
    { q: "Ada biaya tersembunyi?", a: "Tidak ada. Website Rp2.999.999 di tahun pertama sudah termasuk domain .com, hosting, pemeliharaan, dan keamanan. Setelahnya Rp2.000.000 per tahun. Kasir Rp5.999.999 di tahun pertama, lalu Rp5.000.000 per tahun. Ambil keduanya sebagai bundle: Rp6.999.999 di tahun pertama, lalu Rp6.000.000 per tahun." },
];

export const CLOSE = {
    title: "Kirim “FASHION” ke WhatsApp kami",
    lead: "Dapatkan rekomendasi website dan kasir untuk toko fesyen Anda, gratis.",
    contactLabel: "Hubungi langsung",
    team: "Tim Fashora",
    cta: "Chat sekarang",
    tagline: "Dilihat. Dicoba. Dibeli.",
};

export const STICKY = { title: "Website + kasir", label: "Konsultasi gratis" };
