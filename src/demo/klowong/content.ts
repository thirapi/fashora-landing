import { withBase } from "@/lib/base";
// Isi demo "Klowong" (toko batik fiktif). Semua nama, harga, ukuran, dan orang di sini karangan.
// Foto: public/assets/demo/klowong/ (lihat CREDITS.md di folder itu).

const IMG = withBase("/assets/demo/klowong");

export const META = {
    title: "Klowong, batik tulis Laweyan",
    description: "Kain batik tulis, cap, dan kombinasi dari bengkel kecil di Laweyan, Solo. Satu lembar per motif, pewarna soga alam dan nila.",
};

export const NAV = [
    { label: "Kain", href: "#kain" },
    { label: "Teknik", href: "#teknik" },
    { label: "Perawatan", href: "#perawatan" },
    { label: "Bengkel", href: "#bengkel" },
];

export const HERO = {
    title: "Batik tulis yang garisnya bisa kamu periksa sendiri",
    lead: "Klowong membatik kain panjang dengan canting di bengkel kecil di Laweyan, Solo. Geser kaca pembesar di atas kain: garis yang sedikit goyang dan retak halus di warna soga adalah bekas tangan, bukan cacat cetak.",
    cta: { label: "Lihat kain bulan ini", href: "#kain" },
    link: { label: "Kelas membatik, Sabtu pagi", href: "#bengkel" },
    cloth: {
        image: `${IMG}/semen-garuda.webp`,
        alt: "Kain batik tulis motif semen garuda: sayap garuda dan lung-lungan coklat soga dengan garis nila di atas latar putih, retak malam terlihat halus",
        // Titik awal kaca pembesar (0–1 dari lebar/tinggi foto): deretan cecek putih di garis nila.
        loupeStart: { x: 0.5, y: 0.28 },
        zoom: 3,
        hint: "Geser kaca pembesar",
        hintTouch: "Seret lingkarannya",
        specs: [
            { k: "Kain", v: "Semen garuda, soga alam dan nila" },
            { k: "Ukuran", v: "250 × 105 cm, katun primissima" },
            { k: "Dikerjakan", v: "14 minggu oleh Bu Sumarni" },
            { k: "Harga", v: "Rp4.200.000" },
        ],
    },
};

export type Technique = "Tulis" | "Cap" | "Kombinasi";

export type Cloth = {
    id: string;
    name: string;
    technique: Technique;
    detail: string;
    size: string;
    price: number;
    image: string;
    alt: string;
    sold?: string;
};

export const CLOTHS: Cloth[] = [
    {
        id: "parang-barong",
        name: "Parang barong",
        technique: "Tulis",
        detail: "Soga alam, retak malam tipis",
        size: "250 × 105 cm",
        price: 3650000,
        image: `${IMG}/parang-barong.webp`,
        alt: "Batik parang barong: lengkung parang besar coklat dan putih berderet miring",
    },
    {
        id: "kawung",
        name: "Kawung picis",
        technique: "Cap",
        detail: "Coklat soga di latar mori",
        size: "250 × 105 cm",
        price: 465000,
        image: `${IMG}/kawung.webp`,
        alt: "Batik kawung: bulatan lonjong putih bersusun empat di atas garis coklat",
    },
    {
        id: "ceplok-peksi",
        name: "Ceplok peksi",
        technique: "Tulis",
        detail: "Soga dan nila, burung di tiap ceplok",
        size: "250 × 105 cm",
        price: 2900000,
        image: `${IMG}/ceplok-peksi.webp`,
        alt: "Batik ceplok berisi burung kecil, coklat soga dan nila gelap",
    },
    {
        id: "parang-rusak",
        name: "Parang rusak",
        technique: "Kombinasi",
        detail: "Parang dicap, mlinjon dicanting",
        size: "250 × 105 cm",
        price: 825000,
        image: `${IMG}/parang-rusak.webp`,
        alt: "Batik parang rusak: lajur miring coklat tua dan putih",
    },
    {
        id: "truntum",
        name: "Truntum latar ireng",
        technique: "Tulis",
        detail: "Nila dan soga, latar hampir hitam",
        size: "200 × 105 cm",
        price: 1950000,
        image: `${IMG}/truntum.webp`,
        alt: "Batik truntum: bunga kecil coklat muda bertabur di latar gelap",
        sold: "Terjual. Dibatik lagi Februari",
    },
    {
        id: "lar-nila",
        name: "Lar sawat nila",
        technique: "Tulis",
        detail: "Celup nila tiga kali",
        size: "250 × 105 cm",
        price: 3100000,
        image: `${IMG}/lar-nila.webp`,
        alt: "Batik biru nila tua dengan sayap dan sulur coklat",
    },
    {
        id: "sekar-lung",
        name: "Sekar lung",
        technique: "Tulis",
        detail: "Latar putih, dua warna soga",
        size: "200 × 105 cm",
        price: 1450000,
        image: `${IMG}/sekar-lung.webp`,
        alt: "Batik latar putih dengan bunga dan daun coklat soga yang lepas-lepas",
    },
    {
        id: "parang-klitik",
        name: "Parang klitik",
        technique: "Cap",
        detail: "Parang kecil, cocok untuk kemeja",
        size: "200 × 105 cm",
        price: 385000,
        image: `${IMG}/parang-klitik.webp`,
        alt: "Batik parang klitik: lajur miring kecil coklat dan krem",
    },
];

export const SHOP = {
    title: "Kain bulan ini",
    lead: "Setiap kain tulis hanya ada satu. Kalau sudah terjual, motifnya kami canting lagi dengan warna lain, dua sampai tiga bulan kemudian.",
    filters: ["Semua", "Tulis", "Cap", "Kombinasi"] as const,
    add: "Masukkan tas",
    added: "Ada di tas",
};

export const TECHNIQUES = {
    title: "Tulis, cap, atau kombinasi",
    lead: "Bedanya ada di waktu pengerjaan, dan itu yang menentukan harga. Ketiganya tetap memakai malam dan pewarna celup.",
    rows: [
        {
            name: "Tulis",
            image: `${IMG}/proses-canting.webp`,
            alt: "Tangan pembatik memegang canting kuningan di atas kain yang sudah digambar pola pensil",
            how: "Pola digambar pensil, lalu seluruh garis dan isen ditarik dengan canting, di dua sisi kain.",
            specs: [
                { k: "Lama", v: "2–4 bulan per lembar" },
                { k: "Cirinya", v: "Garis tak sama tebal, sisi balik sama jelas" },
                { k: "Mulai", v: "Rp1.450.000" },
            ],
        },
        {
            name: "Cap",
            image: `${IMG}/proses-cap.webp`,
            alt: "Tangan memegang cap tembaga di atas kain putih yang sudah tercetak motif malam",
            how: "Cap tembaga dicelup ke malam panas dan ditekan ke kain, satu bidang 20 cm sekali tekan.",
            specs: [
                { k: "Lama", v: "2–3 minggu" },
                { k: "Cirinya", v: "Motif berulang persis, ada sambungan tipis" },
                { k: "Mulai", v: "Rp385.000" },
            ],
        },
        {
            name: "Kombinasi",
            image: `${IMG}/proses-isen.webp`,
            alt: "Pembatik menambahkan isen dengan canting pada kain yang sudah dicap",
            how: "Bidang besar dicap, lalu cecek dan isen-isen ditambah dengan canting supaya motif tidak kaku.",
            specs: [
                { k: "Lama", v: "4–6 minggu" },
                { k: "Cirinya", v: "Motif rapi, titik-titik kecil tak seragam" },
                { k: "Mulai", v: "Rp725.000" },
            ],
        },
    ],
};

export const CARE = {
    title: "Cuci dengan lerak, jemur di tempat teduh",
    lead: "Soga alam memudar pelan kalau dirawat dengan benar, dan justru makin bagus. Yang merusaknya deterjen dan matahari siang.",
    items: [
        { k: "Mencuci", v: "Rendam sebentar di air dingin dengan lerak. Jangan dikucek atau disikat, cukup diangkat-turunkan." },
        { k: "Menjemur", v: "Angin-anginkan di tempat teduh dengan sisi dalam di luar. Jangan diperas." },
        { k: "Menyetrika", v: "Dari sisi balik, suhu sedang, atau lapisi dengan kain tipis." },
        { k: "Menyimpan", v: "Lipat dan beri alas kertas, ganti lipatannya tiap beberapa bulan supaya tidak getas." },
    ],
    product: { name: "Lerak cair 250 ml", price: 28000, note: "Dibuat dari buah lerak rebus, cukup untuk 10–12 kali cuci." },
};

export const WORKSHOP = {
    title: "Datang ke bengkel",
    lead: "Kain yang ada di halaman ini juga dipajang di bengkel. Kamu boleh memegang, membalik, dan melihat sisi belakangnya sebelum membeli.",
    image: `${IMG}/bengkel.webp`,
    alt: "Pembatik tua berbaju merah mencanting kain yang tersampir di gawangan, garis malam keemasan menutupi kain",
    rows: [
        { k: "Alamat", v: "Kampung Laweyan, Surakarta (alamat demo)" },
        { k: "Buka", v: "Selasa–Minggu, 09.00–16.00" },
        { k: "Kelas", v: "Sabtu 08.00–12.00, maksimal 8 orang, Rp175.000. Pulang membawa saputangan 50 × 50 cm yang kamu canting sendiri." },
        { k: "Kirim", v: "Dari Solo tiap Senin dan Kamis, 2–4 hari ke kota di Jawa" },
    ],
    cta: { label: "Daftar kelas lewat WhatsApp", href: "#" },
};

export const FOOTER = {
    blurb: "Bengkel batik tulis di Laweyan, Solo. Merek dan isi halaman ini fiktif, dibuat sebagai template demo.",
    cols: [
        { title: "Belanja", links: ["Kain tulis", "Kain cap", "Kombinasi", "Lerak cair"] },
        { title: "Bantuan", links: ["Pengiriman", "Penukaran", "Ukuran kain", "Cara merawat"] },
        { title: "Kontak", links: ["WhatsApp bengkel", "Instagram", "Email"] },
    ],
    note: "© 2026 Klowong. Foto kain: koleksi Europeana via Unsplash.",
};

export const rupiah = (n: number) => "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
