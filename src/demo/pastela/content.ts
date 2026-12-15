import { withBase } from "@/lib/base";
// Isi demo template "Pastela": label pakaian kasual perempuan (fiktif) dari Bandung, basic pastel yang dicelup setelah dijahit.
// Semua tautan ke halaman lain diarahkan ke "#" / bagian di halaman ini, karena demo hanya berisi beranda.
// Foto: Unsplash (lihat public/assets/demo/pastela/CREDITS.md). Ulasan dan nama pembeli adalah data contoh.

const IMG = withBase("/assets/demo/pastela");

export const META = {
    title: "Pastela — Demo template",
    description: "Kaus cotton combed, jeans 13 oz, dan tas kecil dalam warna pastel, dicelup setelah dijahit di Bandung.",
};

export const BRAND = "pastela";

export const NAV = [
    { label: "Belanja", href: "#bestsellers" },
    { label: "Ukuran", href: "#ukuran" },
    { label: "Bahan", href: "#why" },
    { label: "Ulasan", href: "#reviews" },
];

/** Baris menu laci (tablet & ponsel). */
export const DRAWER = [
    { label: "Beranda", href: "#top" },
    { label: "Belanja", href: "#bestsellers" },
    { label: "Baru datang", href: "#new" },
    { label: "Panduan ukuran", href: "#ukuran" },
    { label: "Bahan dan pewarnaan", href: "#why" },
    { label: "Ulasan", href: "#reviews" },
    { label: "Akun saya", href: "#footer" },
];

/** Warna yang tersedia untuk Kaus Gembul (juga dipakai di kartu harga hero). */
export const COLOURS = [
    { name: "Mawar", hex: "#f2a7bd" },
    { name: "Mentega", hex: "#fbe7a1" },
    { name: "Langit", hex: "#c2ddf7" },
    { name: "Lavender", hex: "#d8c6f6" },
    { name: "Mint", hex: "#c3ebd7" },
] as const;

export const HERO = {
    title: "Warna permen, bahan yang tebal",
    lead: "Kaus cotton combed 24s, jeans 13 oz, dan tas kecil yang dicelup setelah dijahit di Bandung. Warnanya lembut, dan tiap potong sedikit berbeda.",
    primary: { label: "Lihat yang paling laku", href: "#bestsellers" },
    trust: [
        { icon: "truck", label: "Gratis ongkir se-Jawa di atas Rp300.000" },
        { icon: "returns", label: "Tukar ukuran 14 hari" },
    ],
    /** Dua kartu "bantal" berfoto di sisi kanan hero. */
    photos: {
        main: { src: `${IMG}/kaus-gembul-mawar.webp`, alt: "Kaus Gembul warna mawar terlipat, ditumpuk di atas kaus putih dan hitam" },
        side: { src: `${IMG}/jeans-barrel.webp`, alt: "Jeans Barrel biru sedang, dilipat di atas latar abu-abu muda" },
    },
    tag: { name: "Kaus Gembul", price: "Rp149.000", meta: "S–XXL, 5 warna" },
} as const;

export type Product = { slug: string; title: string; type: string; price: string; image: string; hover: string; alt: string };

const p = (slug: string, title: string, type: string, price: string, alt: string): Product => ({
    slug,
    title,
    type,
    price,
    alt,
    image: `${IMG}/${slug}.webp`,
    hover: `${IMG}/${slug}-alt.webp`,
});

export const BESTSELLERS = {
    title: "Paling laku bulan ini",
    cta: { label: "Lihat semua", href: "#new" },
    products: [
        p("kaus-gembul-mawar", "Kaus Gembul, mawar", "Cotton combed 24s, 220 gsm", "Rp149.000", "Kaus Gembul warna mawar, dilipat"),
        p("jeans-barrel", "Jeans Barrel", "Denim 13 oz, pinggang 27–34", "Rp389.000", "Jeans Barrel biru sedang, dilipat"),
        p("tas-mini", "Tas Mini Bantal", "Kulit sintetis, tali rantai", "Rp219.000", "Dua tas mini warna mint dan merah muda dengan tali rantai"),
    ],
};

export const NEW_IN = {
    title: "Baru datang",
    cta: { label: "Lihat yang baru", href: "#new" },
    products: [
        p("kaus-mint", "Kaus Harian, mint", "Cotton combed 30s, 180 gsm", "Rp139.000", "Kaus warna mint pucat, dilipat"),
        p("kemeja-pastel", "Kemeja Oxford", "Katun oxford, 5 warna", "Rp259.000", "Tumpukan kemeja oxford warna merah muda, abu, putih, dan biru muda"),
        p("jeans-lurus", "Jeans Lurus", "Denim 12 oz, biru tua", "Rp349.000", "Jeans potongan lurus biru tua, dilipat"),
        p("tote-kanvas", "Tote Kanvas", "Kanvas 12 oz, warna pasir", "Rp129.000", "Tas tote kanvas warna pasir dengan tali pendek"),
    ],
};

/** Panduan ukuran: semua angka dalam cm, diukur rata (bukan melingkar) untuk kaus. */
export const SIZES = {
    title: "Cari ukuran yang pas",
    lead: "Ukur kaus atau jeans favoritmu di rumah, lalu bandingkan dengan tabel ini. Semua angka dalam cm, selisih 1–2 cm masih wajar.",
    model: "Model kami tingginya 163 cm, memakai kaus M dan jeans 28.",
    tee: {
        title: "Kaus Gembul",
        fit: "Potongan boxy, bahu turun. Suka yang pas badan? Ambil satu ukuran lebih kecil.",
        head: ["Ukuran", "Lebar dada", "Panjang"],
        rows: [
            ["S", "50", "64"],
            ["M", "53", "66"],
            ["L", "56", "68"],
            ["XL", "59", "70"],
            ["XXL", "62", "72"],
        ],
    },
    jeans: {
        title: "Jeans Barrel",
        fit: "Pinggang tinggi, lebar di paha, mengecil di mata kaki. Panjang 100 cm, kami potong gratis kalau kamu tulis tinggi badan di catatan pesanan.",
        head: ["Ukuran", "Pinggang", "Pinggul"],
        rows: [
            ["27", "70", "94"],
            ["28", "72", "97"],
            ["29", "75", "99"],
            ["30", "77", "102"],
            ["31", "80", "104"],
            ["32", "82", "107"],
            ["33", "85", "109"],
            ["34", "87", "112"],
        ],
    },
} as const;

export const WHY = {
    title: "Dibuat untuk dipakai berulang",
    features: [
        { title: "Kain yang tebal", text: "Kaus cotton combed 24s dari Majalaya dan denim 13 oz yang tetap berbentuk setelah puluhan kali dicuci.", color: "#fbe7a1" },
        { title: "Dicelup setelah dijahit", text: "Setiap potong dicelup di bengkel kami di Cigondewah, jadi benang jahitnya ikut berwarna dan warnanya lembut seperti baju lama.", color: "#d8c6f6" },
        { title: "Untuk banyak bentuk badan", text: "Kaus S sampai XXL, jeans pinggang 27 sampai 34, dengan catatan fit dan ukuran model di setiap produk.", color: "#c3ebd7" },
    ],
} as const;

export const REVIEWS = {
    title: "Kata yang sudah memakai",
    items: [
        { quote: "Kausnya tebal tapi tetap adem, dipakai seharian di kantor nggak gerah. Warna mawarnya lebih kalem dari di foto, aku malah suka.", name: "Nadia P., Jakarta", meta: "Kaus Gembul, mawar, ukuran M" },
        { quote: "Jeans barrelnya pas di pinggang dan longgar di paha. Panjangnya dipotong sesuai tinggiku, sampai di Surabaya tiga hari kemudian.", name: "Intan S., Surabaya", meta: "Jeans Barrel, ukuran 29" },
        { quote: "Tas mininya muat HP, dompet kartu, dan lip tint. Talinya bisa dipanjangkan, jadi bisa dipakai selempang juga.", name: "Rara A., Yogyakarta", meta: "Tas Mini Bantal, mint" },
    ],
};

export const NEWSLETTER = {
    title: "Kabar warna baru",
    text: "Diskon 10% untuk pesanan pertama, dan kabar lebih dulu setiap ada warna baru keluar dari bak celup.",
    placeholder: "email@kamu.com",
    button: "Gabung",
    note: "Dengan bergabung, kamu setuju dengan Kebijakan Privasi kami. Bisa berhenti kapan saja.",
};

export const FOOTER = {
    blurb: "Basic pastel yang dicelup di Bandung. Kaus tebal, jeans lebar, dan tas kecil untuk dipakai tiap hari.",
    socials: [
        { icon: "instagram", label: "Instagram" },
        { icon: "tiktok", label: "TikTok" },
        { icon: "pinterest", label: "Pinterest" },
    ],
    columns: [
        { title: "Belanja", links: ["Semua produk", "Kaus", "Jeans", "Tas"] },
        { title: "Bantuan", links: ["Panduan ukuran", "Pengiriman", "Tukar dan retur", "Cara bayar", "Lacak pesanan"] },
        { title: "Pastela", links: ["Tentang kami", "Toko di Bandung", "Kontak", "Syarat dan ketentuan", "Kebijakan privasi"] },
    ],
    copyright: "© 2026 Pastela, Bandung",
    cookie: "Pengaturan cookie",
    note: "Harga dalam Rupiah, sudah termasuk PPN",
} as const;
