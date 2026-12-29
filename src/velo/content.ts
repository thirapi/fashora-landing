// Isi halaman /v2: alur dari Framer "Velo Store", isi Fashora.
// Fakta harga, fitur, langkah, dan FAQ diambil dari src/content.ts (landing lama) supaya tetap satu sumber kebenaran.
// Jangan menambah testimoni, rating, angka pengguna, atau kelangkaan yang tidak ada datanya.
//
// TODO sebelum tayang:
//   - Foto produk & benda 3D di public/assets/velo/ (p-*, app-*, obj-*) masih aset template Framer. Ganti dengan foto Fashora/klien.
//   - Toko di layar ponsel ("Nusantara Fashion") dan produknya adalah contoh ilustrasi, sama seperti di screenshot kasir.
//   - Semua TODO di src/content.ts (harga paket gabungan, nomor WhatsApp, domain) juga berlaku di sini.

import { BUNDLE, CLOSE as C, FAQ as F, NEEDS, PACKAGE, PRICES, STEPS, TEMPLATE_NOTE, WA as W } from "@/content";
import kasirImg from "../../public/assets/shots/kasir-tablet.webp";
import strideImg from "../../public/assets/shots/tpl-stride.webp";
import pastelaImg from "../../public/assets/shots/tpl-pastela.webp";
import klowongImg from "../../public/assets/shots/tpl-klowong.webp";
import mistakeImg from "../../public/assets/shots/tpl-mistake.webp";
import dashImg from "../../public/assets/shots/dashboard-laptop.webp";
import type { StaticImageData } from "next/image";
import { withBase } from "@/lib/base";

const A = withBase("/assets/velo");
export const img = (name: string) => `${A}/${name}`;

export const BRAND = "Fashora";
export const EVENT = "fashora";
export const WA = W;

export const META = {
    title: "Fashora · Butik Anda, laku di toko dan di online",
    description:
        "Website & toko online untuk brand fesyen, plus kasir yang paham ukuran dan pembukuan yang jadi sendiri. Dibangun dan didampingi tim Fashora.",
};

export const NAV = [
    { href: "#cara-kerja", label: "Cara kerja" },
    { href: "#desain", label: "Desain" },
    { href: "#harga", label: "Harga" },
    { href: "#tanya", label: "Tanya jawab" },
];
export const NAV_CTA = "Chat WhatsApp";

export const HERO = {
    title: "Butik Anda, laku di toko dan di online",
    lead: "Kami membangun website & toko online untuk brand fesyen, plus kasir untuk toko fisik. Anda tinggal mengurus koleksi dan pembeli.",
    cta: "Konsultasi gratis via WhatsApp",
    /** Benda 3D melayang di sekitar hero (aset template, ganti sebelum tayang): posisi dalam % lebar hero, `depth` = kekuatan parallax. */
    objects: [
        { src: "obj-dress.png", x: 7.5, y: 18, w: 64, depth: 1.2, r: -6 },
        { src: "obj-hanger.png", x: 87.5, y: 19, w: 60, depth: 0.8, r: 8 },
        { src: "obj-heel.png", x: 9.5, y: 38, w: 80, depth: 1.6, r: 0 },
        { src: "obj-bag.png", x: 84, y: 41, w: 60, depth: 1, r: 6 },
        { src: "obj-sock.png", x: 4, y: 78, w: 54, depth: 1.4, r: -4 },
        { src: "obj-glasses.png", x: 93, y: 84, w: 80, depth: 0.9, r: 0 },
        { src: "obj-sneaker.png", x: 6, y: 118, w: 68, depth: 1.3, r: -8 },
    ],
    /** Gelembung chat: tim toko contoh "Nusantara" (persona demo, sama dengan nama di screenshot kasir & dashboard).
     *  Foto avatar = aset template Framer; ganti dengan foto tim/klien asli bila tersedia. */
    cards: [
        { from: "Sari · admin toko online", avatar: "av-sari.jpg", text: "Pesanan masuk: Kemeja Linen Putih, ukuran M, dibayar lewat QRIS", side: "l", y: 42 },
        { from: "Andi · kasir", avatar: "av-andi.jpg", text: "Ukuran XL habis, jadi tidak bisa dijual", side: "r", y: 4 },
        { from: "Rina · pemilik", avatar: "av-rina.jpg", text: "Penjualan hari ini Rp2.813.850, laba kotor Rp1.173.000", side: "l", y: 80 },
        { from: "Budi · gudang", avatar: "av-budi.jpg", text: "8 produk stok menipis, saatnya kulakan", side: "r", y: 76 },
    ],
};

/** Film brand (Brand Video 16x9, dikompres ke 720p ±9 MB; diunduh hanya saat diputar). Teks di dalam video berbahasa Inggris. */
export const FILM = {
    label: "Video Fashora",
    src: withBase("/assets/film/fashora-film-720.mp4"),
    poster: withBase("/assets/film/fashora-film-poster.webp"),
    title: "Kenapa koleksi Anda butuh tempat\u00a0sendiri",
    length: "Video 1 menit, dengan suara",
    heroLink: "Tonton video 1\u00a0menit",
};

/** Isi layar ponsel: contoh toko online klien (merek ilustrasi). */
export const APP_SCREEN = {
    store: "Nusantara",
    tabs: ["Wanita", "Pria", "Kemeja", "Celana", "Aksesori"],
    edit: { kicker: "Koleksi baru", title: "Tailoring warna gading", img: "app-editorial.jpg" },
    newIn: "Terbaru",
    viewAll: "Lihat semua",
    items: [
        { house: "Sandal", name: "Sandal Tali Krem", price: "Rp289.000", img: "app-new-1.jpg" },
        { house: "Tas", name: "Tas Hobo Kulit", price: "Rp459.000", img: "app-new-2.jpg" },
    ],
};

/** Tampilan desktop toko yang sama, ditampilkan di samping ponsel. */
export const DESK_SCREEN = {
    url: "nusantara.id",
    nav: ["Wanita", "Pria", "Kemeja", "Celana", "Aksesori"],
    hero: { kicker: "Koleksi baru", title: "Tailoring warna gading", cta: "Belanja sekarang", img: "app-editorial.jpg" },
    items: [
        { name: "Sandal Tali Krem", price: "Rp289.000", img: "app-new-1.jpg" },
        { name: "Tas Hobo Kulit", price: "Rp459.000", img: "app-new-2.jpg" },
        { name: "Slip Dress Satin", price: "Rp399.000", img: "p-slip.png" },
        { name: "Tote Kulit Hitam", price: "Rp529.000", img: "p-tote.png" },
    ],
};

export const WANTED = {
    title: "Pembeli bisa belanja sendiri, kapan saja",
    lead: "Katalog dengan foto besar, harga jelas, kategori, pencarian, dan keranjang.",
    note: "Produk di atas hanya contoh tampilan.",
    items: [
        { name: "Sandal Hak Tali", house: "Alas kaki", price: "Rp349.000", img: "p-sandal.png" },
        { name: "Tote Kulit Hitam", house: "Tas", price: "Rp529.000", img: "p-tote.png" },
        { name: "Mantel Sabuk Camel", house: "Outer", price: "Rp789.000", img: "p-coat.png" },
        { name: "Sneakers Kulit", house: "Alas kaki", price: "Rp459.000", img: "p-sneaker.png" },
        { name: "Eau de Parfum 50ml", house: "Wewangian", price: "Rp189.000", img: "p-fragrance.png" },
        { name: "Kacamata Bulat", house: "Aksesori", price: "Rp159.000", img: "p-sunglasses.png" },
        { name: "Slip Dress Satin", house: "Dress", price: "Rp399.000", img: "p-slip.png" },
        { name: "Jam Tangan Mesh", house: "Aksesori", price: "Rp349.000", img: "p-watch.png" },
    ],
};

export const WHY = {
    title: "Dibuat untuk toko fesyen",
    lead: "Dua hal yang paling sering bikin repot: stok per ukuran dan untung yang sebenarnya.",
    size: {
        product: "Kemeja Linen Putih",
        price: "Rp259.000",
        label: "Pilih ukuran",
        sizes: [
            { s: "S", stock: 12 },
            { s: "M", stock: 2 },
            { s: "L", stock: 5 },
            { s: "XL", stock: 0 },
        ],
        stockLabel: (n: number) => (n === 0 ? "Habis, tidak bisa dijual" : `Stok ${n} pcs`),
        cta: "Tambah ke pesanan",
        t: "Kasir yang paham ukuran",
        d: "Saat kasir memilih ukuran, stoknya langsung terlihat. Ukuran yang habis tidak bisa dijual, jadi tidak ada barang dibayar tapi ternyata kosong. Coba klik ukurannya.",
    },
    report: {
        head: "Laba rugi · bulan ini",
        rows: [
            { k: "Penjualan bersih", v: "Rp45.729.000" },
            { k: "Modal barang (HPP)", v: "−Rp24.247.000" },
            { k: "Biaya operasional", v: "−Rp5.425.000" },
        ],
        total: { k: "Laba bersih", v: "Rp16.057.000" },
        /** Porsi dari setiap Rp100 penjualan: HPP, biaya, laba. */
        bar: [53, 12, 35],
        t: "Untung bersih dihitung sendiri",
        d: "Harga modal diperbarui setiap kulakan, jadi laporan untung-rugi dan neraca selalu siap tanpa rekap manual.",
    },
};

export type HowStep = { t: string; d: string; points: string[]; img: StaticImageData; alt: string; note?: string };

export const HOW = {
    title: "Dari etalase online sampai laporan tutup toko",
    lead: "Website untuk pembeli online, kasir untuk toko fisik. Anda bisa ambil salah satu atau keduanya.",
    steps: [
        {
            t: "Website yang terasa seperti brand Anda",
            d: "Dibangun dari warna, logo, foto lookbook, dan cerita brand Anda. Keranjang, transfer bank & QRIS, dan ongkir otomatis sudah termasuk.",
            points: ["Domain .com, hosting, dan keamanan sudah termasuk", "Teks, foto, dan produk bisa Anda ubah sendiri tanpa koding"],
            img: pastelaImg,
            alt: "Contoh desain website fesyen Pastela",
            note: "Pastela adalah merek fiktif, bukan klien.",
        },
        {
            t: "Kasir di HP, tablet, atau laptop",
            d: "Dibuka lewat browser di perangkat yang sudah ada. Cari barang, pilih ukuran, bayar tunai, QRIS, atau debit, lalu cetak struk.",
            points: ["Diskon dan PPN dihitung otomatis", "Bisa cetak struk di printer thermal 58/80 mm", "Setiap transaksi tercatat atas nama kasir", "Tidak perlu membeli mesin kasir"],
            img: kasirImg,
            alt: "Kasir di tablet: keranjang berisi kaos, jeans, dan topi dengan PPN 11%, dan kartu produk berfoto dengan harga dan stok",
        },
        {
            t: "Semua cabang dalam satu akun",
            d: "Omzet hari ini, barang paling laku, dan stok yang menipis, dibandingkan dengan kemarin di jam yang sama.",
            points: ["Kulakan dan utang ke grosir ikut tercatat", "Laporan keuangan dan harga modal hanya bisa dilihat pemilik"],
            img: dashImg,
            alt: "Dashboard: penjualan hari ini, transaksi, laba kotor, saldo kas, dan produk terlaris",
        },
    ] as HowStep[],
};

export const PRICING = {
    title: "Harga",
    lead: BUNDLE.note,
    plans: [
        {
            name: PRICES.web.name,
            price: PRICES.web.amount,
            unit: PRICES.web.unit,
            d: PRICES.web.renewal,
            items: PACKAGE.groups[0].items,
            cta: "Tanya paket website",
            ctaId: "price-web",
            message: W.priceWeb,
        },
        {
            name: PRICES.pos.name,
            price: PRICES.pos.amount,
            unit: PRICES.pos.unit,
            d: PRICES.pos.renewal,
            items: PACKAGE.groups[1].items,
            cta: "Tanya paket kasir",
            ctaId: "price-pos",
            message: W.pricePos,
        },
        {
            name: PRICES.bundle.name,
            price: PRICES.bundle.amount,
            unit: PRICES.bundle.unit,
            d: PRICES.bundle.renewal,
            items: PRICES.bundle.items,
            cta: "Tanya paket bundle",
            ctaId: "price-bundle",
            message: W.price,
            featured: true,
        },
    ],
};

/** Di bawah kartu harga: yang didapat tim, urutan tiga minggu, dan yang dibutuhkan dari klien.
 *  Nada: mengajak, bukan menyuruh ("Dari Anda, cukup ini", bukan "Yang perlu Anda siapkan"). */
export const PROCESS = {
    teamTitle: PACKAGE.groups[2].t,
    team: PACKAGE.groups[2].items,
    title: "Tayang dalam sekitar tiga minggu",
    steps: STEPS,
    needsTitle: "Dari Anda, cukup ini",
    needs: NEEDS,
    needsNote: "Sisanya kami yang kerjakan.",
};

export const DESIGNS = {
    title: "Contoh arah desain",
    lead: "Arah desain untuk fesyen dan ritel. Website Anda tetap disesuaikan dengan logo, warna, foto, dan koleksi Anda sendiri.",
    /** demo: alamat situs contoh yang dibuka di tab baru. Kosongkan bila belum ada. */
    items: [
        {
            name: "Stride",
            kind: "Pakaian olahraga",
            desc: "Tampilan tegas dengan video di halaman utama, cocok untuk merek pakaian olahraga dan aktif.",
            img: strideImg,
            demo: withBase("/demo/stride/"),
        },
        {
            name: "Pastela",
            kind: "Busana wanita",
            desc: "Tampilan lembut bernuansa pastel dengan foto produk yang menonjol dan tabel ukuran, cocok untuk busana kasual wanita.",
            img: pastelaImg,
            demo: withBase("/demo/pastela/"),
        },
        {
            name: "Klowong",
            kind: "Batik & kain",
            desc: "Tampilan tenang dengan foto kain yang bisa diperbesar dan tabel detail produk, cocok untuk toko batik, tenun, dan wastra.",
            img: klowongImg,
            demo: withBase("/demo/klowong/"),
        },
        {
            name: "Mistake",
            kind: "Streetwear",
            desc: "Foto kampanye penuh layar dengan harga di tiap foto, rilis koleksi, dan halaman berita, cocok untuk merek streetwear yang hidup dari drop.",
            img: mistakeImg,
            demo: "https://thirapi.github.io/mistake/",
        },
    ],
    demoLabel: "Buka demo",
    note: TEMPLATE_NOTE,
    cta: "Diskusikan desain via WhatsApp",
};

export const FAQ = {
    title: "Pertanyaan yang sering muncul",
    lead: "Kalau jawabannya belum ada di sini, tanyakan saja lewat WhatsApp.",
    items: F,
};

export const CLOSE = {
    title: ["Kirim “FASHION”", "ke WhatsApp kami"],
    lead: C.lead,
    cta: C.cta,
    contactLabel: C.contactLabel,
    team: C.team,
};

export const FOOTER = { copy: "© 2026 Fashora" };

export const STICKY = { title: "Website + kasir", label: "Konsultasi gratis" };
