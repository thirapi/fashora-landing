import { withBase } from "@/lib/base";
// Isi demo template "Larik" (rumah batik fiktif, hasil uji skill stylish-no-slop, ciri AI slop sudah dibersihkan). Semua teks berbahasa Indonesia, harga Rupiah.
// Demo hanya berisi beranda, jadi tautan ke halaman lain diarahkan ke bagian di halaman ini atau "#".
// Foto: lihat public/assets/demo/larik/CREDITS.md.

const IMG = withBase("/assets/demo/larik");

export const META = {
    title: "Larik — Batik tulis & cap (demo template)",
    description: "Kain batik tulis, cap, dan kombinasi dari bengkel kecil Larik. Setiap kain tulis hanya ada satu.",
};

export const BRAND = "Larik";

export const ANNOUNCE = "Kirim ke seluruh Indonesia. Mau sekalian dijahit? Tambah Rp 175.000 per kemeja.";

export const NAV = [
    { label: "Kain baru", href: "#kain" },
    { label: "Tulis & cap", href: "#teknik" },
    { label: "Motif", href: "#motif" },
    { label: "Perawatan", href: "#rawat" },
    { label: "Kunjungi", href: "#kunjungi" },
];

export type Technique = "Tulis" | "Cap" | "Kombinasi";

export type Product = {
    no: string;
    slug: string;
    name: string;
    technique: Technique;
    dye: string;
    form: string;
    size: string;
    days: number;
    price: number;
    note?: string;
    img: string;
};

export const PRODUCTS: Product[] = [
    {
        no: "014",
        slug: "parang-rusak-barong",
        name: "Parang Rusak Barong",
        technique: "Tulis",
        dye: "Soga alam",
        form: "Kain panjang",
        size: "105 × 250 cm",
        days: 38,
        price: 4200000,
        note: "Satu lembar",
        img: `${IMG}/parang-rusak-barong.webp`,
    },
    {
        no: "021",
        slug: "kawung-kemplung",
        name: "Kawung Kemplung",
        technique: "Cap",
        dye: "Soga alam",
        form: "Kain panjang",
        size: "105 × 250 cm",
        days: 6,
        price: 465000,
        img: `${IMG}/kawung-kemplung.webp`,
    },
    {
        no: "009",
        slug: "terang-wulan",
        name: "Terang Wulan",
        technique: "Tulis",
        dye: "Wedel & soga",
        form: "Kain panjang",
        size: "105 × 250 cm",
        days: 41,
        price: 5750000,
        note: "Satu lembar",
        img: `${IMG}/terang-wulan.webp`,
    },
    {
        no: "017",
        slug: "lung-adas",
        name: "Lung Adas",
        technique: "Kombinasi",
        dye: "Wedel",
        form: "Selendang",
        size: "55 × 210 cm",
        days: 12,
        price: 1150000,
        img: `${IMG}/lung-adas.webp`,
    },
    {
        no: "026",
        slug: "duda-gamblok",
        name: "Duda Gamblok",
        technique: "Cap",
        dye: "Soga alam",
        form: "Kain potong",
        size: "115 × 200 cm",
        days: 5,
        price: 385000,
        img: `${IMG}/duda-gamblok.webp`,
    },
    {
        no: "019",
        slug: "ripi-kuning",
        name: "Ripi Kuning",
        technique: "Kombinasi",
        dye: "Soga & wedel",
        form: "Kain panjang",
        size: "105 × 250 cm",
        days: 15,
        price: 1380000,
        img: `${IMG}/ripi-kuning.webp`,
    },
    {
        no: "023",
        slug: "ceplok-danureja",
        name: "Ceplok Danureja",
        technique: "Cap",
        dye: "Soga alam",
        form: "Kain potong",
        size: "115 × 200 cm",
        days: 5,
        price: 410000,
        img: `${IMG}/ceplok-danureja.webp`,
    },
    {
        no: "007",
        slug: "kali-ireng",
        name: "Kali Ireng",
        technique: "Tulis",
        dye: "Wedel & soga",
        form: "Kain panjang",
        size: "105 × 250 cm",
        days: 52,
        price: 6400000,
        note: "Satu lembar",
        img: `${IMG}/kali-ireng.webp`,
    },
];

export const FILTERS: ("Semua" | Technique)[] = ["Semua", "Tulis", "Cap", "Kombinasi"];

export const HERO = {
    title: ["Malam, canting,", "dan sabar"],
    lead: "Larik membuat kain batik tulis dan cap di satu bengkel kecil. Kain tulis kami hanya ada satu lembar per motif; kain cap kami cetak paling banyak dua puluh.",
    primary: { label: "Lihat 8 kain baru", href: "#kain" },
    secondary: { label: "Apa beda tulis dan cap?", href: "#teknik" },
    feature: "kali-ireng",
};

export const COLLECTION = {
    title: "Kain baru musim kemarau",
    note: "Harga sudah termasuk kemasan kertas & kartu motif. Ongkir dihitung saat checkout.",
};

export const TECHNIQUES = {
    title: "Tulis, cap, atau kombinasi",
    lead: "Ketiganya batik: kainnya sama-sama ditutup malam (lilin) lalu dicelup. Yang berbeda adalah cara malam itu sampai ke kain, dan itulah yang membuat harganya jauh berbeda.",
    photos: [
        { src: `${IMG}/proses-canting.webp`, alt: "Tangan menorehkan malam dengan canting di atas kain mori", caption: "Tulis: malam ditorehkan dengan canting, garis demi garis." },
        { src: `${IMG}/proses-cap.webp`, alt: "Cap tembaga berlapis malam ditekan ke kain", caption: "Cap: malam dicetak dengan stempel tembaga." },
    ],
    rows: [
        { name: "Tulis", how: "Canting, tangan", days: "30–60 hari", price: "Rp 2,4–7 jt", tell: "Garis tak pernah persis sama; motif tembus rata di kedua sisi kain." },
        { name: "Cap", how: "Stempel tembaga", days: "4–7 hari", price: "Rp 350–650 rb", tell: "Pola berulang rapi; kadang terlihat sambungan antar-cap." },
        { name: "Kombinasi", how: "Cap, lalu isen-isen ditulis", days: "10–20 hari", price: "Rp 900 rb–1,8 jt", tell: "Kerangka motif seragam, isian halus tetap bergaya tangan." },
    ],
};

export const MOTIFS = {
    title: "Membaca motif",
    lead: "Empat keluarga motif yang paling sering kami kerjakan.",
    items: [
        { name: "Parang", text: "Lereng diagonal yang tak terputus, seperti ombak yang terus memukul karang.", img: `${IMG}/parang-rusak-barong.webp`, count: 1 },
        { name: "Kawung", text: "Empat bulatan yang bertemu di satu titik, diambil dari irisan buah aren.", img: `${IMG}/kawung-kemplung.webp`, count: 1 },
        { name: "Ceplok", text: "Bidang geometris yang diulang dalam kotak-kotak, mudah dipadukan.", img: `${IMG}/ceplok-danureja.webp`, count: 2 },
        { name: "Lung-lungan", text: "Sulur tanaman merambat yang mengisi kain tanpa arah tetap.", img: `${IMG}/lung-adas.webp`, count: 2 },
    ],
};

export const TAILOR = {
    img: `${IMG}/hero-kemeja.webp`,
    alt: "Pria berkemeja batik berjalan di lorong yang terkena cahaya sore",
    title: "Belum punya penjahit?",
    text: "Pilih kain, kirim ukuran badanmu lewat WhatsApp, dan penjahit langganan kami menjadikannya kemeja dalam 9 hari kerja.",
    price: "Rp 175.000 per kemeja",
    cta: { label: "Tanya ukuran lewat WhatsApp", href: "#kunjungi" },
};

export const CARE = {
    title: "Merawat batik",
    items: [
        { t: "Cuci dengan tangan", d: "Pakai lerak atau sampo bayi dan air dingin. Jangan direndam lebih dari lima menit." },
        { t: "Jangan diperas", d: "Tekan pelan di dalam handuk, lalu jemur terbalik di tempat teduh." },
        { t: "Setrika dari balik kain", d: "Suhu sedang. Soga alam memudar lebih cepat bila terkena panas langsung." },
        { t: "Simpan bersama merica", d: "Bungkus dengan kertas, selipkan merica atau akar wangi. Hindari kapur barus." },
    ],
};

export const VISIT = {
    title: "Kunjungi bengkel",
    address: ["Kampung Sogan, Gang Tiga No. 14", "Bengkel di belakang, toko di depan"],
    hours: [
        { d: "Selasa–Minggu", h: "09.00–16.00" },
        { d: "Senin", h: "Tutup, hari mencelup" },
    ],
    contact: [
        { label: "WhatsApp", value: "0812-0000-1414", href: "#" },
        { label: "Surel", value: "halo@larik.example", href: "#" },
    ],
};

export const FOOTER = {
    cols: [
        { title: "Belanja", links: ["Kain panjang", "Selendang", "Kain potong", "Jasa jahit"] },
        { title: "Bantuan", links: ["Pengiriman", "Penukaran", "Panduan ukuran", "Perawatan"] },
    ],
    small: "Demo template. Larik adalah merek fiktif; foto dari Unsplash, lihat CREDITS.md.",
};

export function rupiah(n: number) {
    // Format manual (titik ribuan) agar hasil server & browser selalu sama.
    return "Rp " + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
