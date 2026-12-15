import { withBase } from "@/lib/base";
// Demo template "Stride": toko perlengkapan lari fiktif di Jakarta (Kebayoran Baru, dekat GBK Senayan).
// Bentuk awalnya dari beranda template Framer "Stride", lalu diubah: aset, bahasa, harga Rupiah, hero, bagian ukuran sepatu,
// dan jadwal lari bareng. Semua teks, harga, dan path gambar ada di sini; markup di src/components/demo/stride/,
// gaya di src/styles/demo-stride.css. Sumber foto & video: public/assets/demo/stride/CREDITS.md.

const A = withBase("/assets/demo/stride");
export const img = (name: string) => `${A}/${name}`;

export const META = {
    title: "Stride, perlengkapan lari Jakarta (demo template)",
    description: "Kaos lari dan sepatu untuk lari pagi di Jakarta. Lari bareng gratis tiap minggu dari GBK Senayan.",
};

export const LOGO = { name: "Stride" };

export const TICKER = "Ongkir gratis di atas Rp500.000, tukar ukuran 14 hari";

export const NAV = [
    { label: "Belanja", href: "#shop-all" },
    { label: "Ukuran sepatu", href: "#ukuran" },
    { label: "Lari bareng", href: "#lari-bareng" },
];

export const HERO = {
    video: img("lari-pagi.mp4"),
    poster: img("lari-pagi-poster.webp"),
    title: "Dibuat untuk pagi Jakarta yang lembap",
    lead: "Kaos yang cepat kering, sepatu untuk aspal Sudirman, dan lari bareng gratis empat kali seminggu. Semua diuji dulu di GBK.",
    cta: { label: "Belanja sekarang", href: "#shop-all" },
    next: {
        label: "Lari bareng berikutnya",
        when: "Kamis, 05.15",
        where: "Pintu 7 GBK, 6 km",
        href: "#lari-bareng",
    },
};

export type Product = {
    slug: string;
    tag: string;
    title: string;
    price: number;
    description: string;
    specs: [string, string][];
    sizes: string[];
    image: string;
    width: number;
    height: number;
};

const APPAREL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SHOE_SIZES = ["39", "40", "41", "42", "43", "44", "45"];

const p = (
    slug: string,
    tag: string,
    title: string,
    price: number,
    description: string,
    specs: [string, string][],
    sizes: string[],
): Product => ({
    slug,
    tag,
    title,
    price,
    description,
    specs,
    sizes,
    image: img(`p-${slug}.webp`),
    width: 900,
    height: 1125,
});

/** Urutan "Pilihan kami"; urutan harga dihitung dari sini (sort stabil). Semua foto produk dari satu sesi foto (dinding bata putih). */
export const PRODUCTS: Product[] = [
    p(
        "sepatu-harian-kemang",
        "Sepatu",
        "Sepatu Harian Kemang",
        1490000,
        "Sepatu latihan harian dengan upper rajut bertekstur dan sol busa putih. Empuk untuk easy run 8–15 km di aspal Sudirman.",
        [
            ["Berat", "248 g (nomor 42)"],
            ["Drop", "8 mm"],
            ["Ukuran", "Agak kecil, naik setengah nomor"],
        ],
        SHOE_SIZES,
    ),
    p(
        "kaos-lari-bareng",
        "Kaos",
        "Kaos Lari Bareng, Biru",
        249000,
        "Kaos yang dipakai pacer di lari bareng Selasa dan Kamis. Biru tua supaya noda keringat tidak terlihat di foto.",
        [
            ["Bahan", "Poliester daur ulang 100%, 125 g/m²"],
            ["Potongan", "Reguler, panjang sampai pinggul"],
            ["Cuci", "Air dingin, jangan dikeringkan dengan mesin"],
        ],
        APPAREL_SIZES,
    ),
    p(
        "kaos-tempo",
        "Kaos",
        "Kaos Tempo, Ungu",
        339000,
        "Kaos paling ringan di toko, untuk tempo run dan interval di lintasan Madya. Kering sekitar 20 menit setelah lari.",
        [
            ["Bahan", "Poliester mikro berpori, 98 g/m²"],
            ["Potongan", "Agak pas badan, lengan pendek"],
            ["Jahitan", "Rata di bahu dan sisi, tidak menggesek"],
        ],
        APPAREL_SIZES,
    ),
    p(
        "sepatu-latihan-senopati",
        "Sepatu",
        "Sepatu Latihan Senopati",
        1290000,
        "Sepatu hitam penuh dengan kerah kaus kaki dan pelindung tumit. Untuk lari pendek, treadmill, dan langsung dipakai ke kantor sesudahnya.",
        [
            ["Berat", "265 g (nomor 42)"],
            ["Drop", "10 mm"],
            ["Ukuran", "Sesuai nomor biasa"],
        ],
        SHOE_SIZES,
    ),
    p(
        "kaos-hujan",
        "Musim hujan",
        "Kaos Cepat Kering, Hijau",
        299000,
        "Untuk lari subuh di musim hujan. Kainnya tidak menyerap air, jadi tidak berat dan tidak menempel waktu gerimis.",
        [
            ["Bahan", "Poliester 90%, spandeks 10%, lapisan anti-air ringan"],
            ["Potongan", "Reguler"],
            ["Catatan", "Tidak tahan hujan deras, pakai jaket di atasnya"],
        ],
        APPAREL_SIZES,
    ),
    p(
        "kaos-latihan-ringan",
        "Kaos",
        "Kaos Latihan Ringan, Toska",
        289000,
        "Kaos harian untuk easy run dan latihan beban. Rajutan sedikit tebal, tetap jatuh rapi setelah dicuci puluhan kali.",
        [
            ["Bahan", "Poliester 88%, spandeks 12%, 140 g/m²"],
            ["Potongan", "Reguler, bahu sedikit turun"],
            ["Cuci", "Air dingin, bagian dalam di luar"],
        ],
        APPAREL_SIZES,
    ),
    p(
        "sepatu-kemang-lebar",
        "Sepatu",
        "Sepatu Harian Kemang, Lebar",
        1540000,
        "Model Kemang dengan bagian depan lebih lebar (2E) untuk kaki yang melebar setelah lari jauh.",
        [
            ["Berat", "256 g (nomor 42)"],
            ["Lebar", "2E, depan 4 mm lebih lega"],
            ["Ukuran", "Agak kecil, naik setengah nomor"],
        ],
        SHOE_SIZES,
    ),
    p(
        "kaos-cfd",
        "Kaos",
        "Kaos Car Free Day, Merah",
        229000,
        "Merah terang supaya mudah dicari teman di tengah ramainya Sudirman hari Minggu. Katun campur, enak dipakai sesudah lari.",
        [
            ["Bahan", "Katun 60%, poliester 40%, 160 g/m²"],
            ["Potongan", "Reguler"],
            ["Cuci", "Pisahkan dari pakaian putih di cucian pertama"],
        ],
        APPAREL_SIZES,
    ),
    p(
        "kaos-pemulihan",
        "Kaos",
        "Kaos Pemulihan, Abu",
        319000,
        "Kaos lembut untuk hari istirahat dan perjalanan pulang dari race. Tidak untuk lari jauh, kainnya menahan keringat.",
        [
            ["Bahan", "Modal 50%, katun 50%, 180 g/m²"],
            ["Potongan", "Longgar"],
            ["Cuci", "Air dingin, jemur di tempat teduh"],
        ],
        APPAREL_SIZES,
    ),
    p(
        "sepatu-senopati-lebar",
        "Sepatu",
        "Sepatu Latihan Senopati, Lebar",
        1340000,
        "Senopati dengan bagian depan 2E. Pilihan untuk kaki lebar atau yang biasa memakai kaus kaki tebal.",
        [
            ["Berat", "272 g (nomor 42)"],
            ["Lebar", "2E"],
            ["Ukuran", "Sesuai nomor biasa"],
        ],
        SHOE_SIZES,
    ),
];

const bySlug = (slug: string) => PRODUCTS.find((x) => x.slug === slug)!;

/** Tiga produk di desktop/tablet; ponsel menampilkan empat (kartu ke-4 disembunyikan di atas 810px). */
export const FEATURED = {
    title: "Baru masuk",
    link: { label: "Lihat semua", href: "#shop-all" },
    products: ["kaos-hujan", "sepatu-kemang-lebar", "kaos-tempo", "kaos-cfd"].map(bySlug),
};

/** Bagian sepatu + panduan ukuran (mengganti panel "Highlight" template). */
export const FIT = {
    image: img("fit-shoes.webp"),
    imageAlt: "Sepasang Sepatu Harian Kemang hitam bersol putih di lantai kayu, depan dinding bata putih",
    title: "Ukur kaki dulu, baru pilih nomor",
    body: "Ukur panjang telapak sore hari, saat kaki sudah sedikit mengembang. Untuk lari di atas 10 km, sisakan sekitar satu jari di depan jempol.",
    table: {
        caption: "Panjang kaki ke nomor sepatu Stride",
        head: ["Panjang kaki", "Nomor EU", "Nomor UK"],
        rows: [
            ["24,5 cm", "39", "6"],
            ["25,5 cm", "40", "6,5"],
            ["26 cm", "41", "7,5"],
            ["26,5 cm", "42", "8"],
            ["27,5 cm", "43", "9"],
            ["28 cm", "44", "9,5"],
            ["29 cm", "45", "10,5"],
        ],
    },
    note: "Masih ragu di antara dua nomor? Kirim ukuran kaki ke WhatsApp toko, kami bantu pilihkan.",
    cta: { label: "Lihat sepatu", href: "#shop-all" },
};

export const SHOP_ALL = {
    title: "Semua produk",
    lead: "Sepatu harian dan kaos lari, difoto apa adanya di dinding toko. Urutkan berdasarkan harga atau lihat semuanya.",
    sorts: [
        { id: "featured", label: "Pilihan kami" },
        { id: "asc", label: "Termurah" },
        { id: "desc", label: "Termahal" },
    ] as const,
    results: (n: number) => `${n} produk`,
    pageSize: 9,
    loadMore: "Tampilkan semua",
    clearFilter: (tag: string) => `Hapus filter ${tag}`,
};

export type SortId = (typeof SHOP_ALL.sorts)[number]["id"];

export const TESTIMONIALS = {
    title: "Kata pelari lain",
    items: [
        {
            user: "@dinda.lari",
            rating: 5,
            text: "Kaos Tempo sudah saya pakai di tiga half marathon. Tidak menempel di badan, dan bekas peniti nomor dada tidak bikin kainnya sobek.",
            image: img("ulasan-1.webp"),
        },
        {
            user: "@rizal_km21",
            rating: 4,
            text: "Sepatu Harian Kemang empuk untuk easy run 10 km di Sudirman. Ukurannya agak kecil, saya naik setengah nomor.",
            image: img("ulasan-2.webp"),
        },
        {
            user: "@tari.pace7",
            rating: 4,
            text: "Kaos Cepat Kering lumayan waktu gerimis Desember di Senayan. Kalau hujan deras tetap basah, tapi kering lagi sebelum sampai parkiran.",
            image: img("ulasan-3.webp"),
        },
    ],
};

/** Jadwal lari bareng (mengganti panel "About" template). */
export const RUNS = {
    image: img("lari-bareng.webp"),
    imageAlt: "Pelari dan pesepeda di jalan raya yang ditutup untuk car free day pagi, dilihat dari atas",
    title: "Lari bareng, gratis, empat kali seminggu",
    body: "Tidak perlu beli apa-apa dan tidak perlu daftar. Datang 10 menit sebelum jam mulai, titip tas di meja kami, lalu pilih kelompok pace.",
    head: ["Hari", "Jam", "Kumpul di", "Latihan"],
    rows: [
        { day: "Selasa", time: "05.15", place: "Pintu 7 GBK Senayan", plan: "6 km, pace 5:30, 6:30, dan 7:30 per km" },
        { day: "Kamis", time: "05.15", place: "Stadion Madya GBK", plan: "Interval 8 × 400 m di lintasan" },
        { day: "Sabtu", time: "06.00", place: "Taman Langsat, Kebayoran Baru", plan: "10 km santai ke Blok M dan kembali" },
        { day: "Minggu", time: "06.00", place: "Bundaran Senayan, saat car free day", plan: "Long run 14–21 km Sudirman–Thamrin" },
    ],
    note: "Kalau hujan deras, Selasa dan Kamis pindah ke selasar Stadion Madya. Kabar batal dikirim ke grup WhatsApp paling lambat 04.30.",
};

export const CLUB = {
    title: "Gabung klub Stride",
    offer: "Potongan 10% untuk belanja pertama, plus jadwal lari bareng tiap Senin.",
    image: img("klub-cfd.webp"),
    placeholder: "nama@email.com",
    submit: "Daftar",
    done: "Terdaftar",
    close: "Tutup",
};

export const STORE_UI = {
    a11y: {
        search: "Cari",
        cart: "Keranjang",
        cartCount: (n: number) => `Keranjang, ${n} barang`,
        menu: "Menu",
        closeMenu: "Tutup menu",
        close: "Tutup",
        decrease: (t: string) => `Kurangi jumlah ${t}`,
        increase: (t: string) => `Tambah jumlah ${t}`,
        review: (u: string) => `Ulasan dari ${u}`,
        stars: (n: number) => `${n} dari 5 bintang`,
        prev: "Ulasan sebelumnya",
        next: "Ulasan berikutnya",
        dot: (i: number) => `Ulasan ${i}`,
        sort: "Urutkan produk",
        home: (name: string) => `${name}, kembali ke atas`,
        main: "Navigasi utama",
    },
    search: {
        title: "Cari",
        placeholder: "Cari sepatu, singlet, atau kategori",
        empty: "Tidak ada produk yang cocok.",
        results: (n: number) => `${n} produk`,
    },
    pdp: {
        sizeLabel: "Ukuran",
        addToCart: "Masukkan keranjang",
    },
    cart: {
        title: "Keranjang",
        emptyTitle: "Keranjang masih kosong",
        emptyBody: "Pilih barang dari katalog untuk mulai belanja.",
        shopAll: "Lihat semua produk",
        remove: "Hapus",
        subtotal: "Subtotal",
        shippingNote: "Gratis ongkir Jabodetabek untuk belanja di atas Rp500.000. Tukar ukuran gratis 14 hari selama label masih terpasang.",
        checkout: "Lanjut ke pembayaran",
        doneTitle: "Checkout demo selesai",
        doneBody: "Terima kasih sudah mencoba demo toko Stride. Tidak ada pembayaran atau pesanan sungguhan.",
        continueShopping: "Lanjut belanja",
    },
};

export const FOOTER = {
    groups: [
        {
            title: "Belanja",
            links: [
                { label: "Semua produk", href: "#shop-all" },
                { label: "Ukuran sepatu", href: "#ukuran" },
                { label: "Lari bareng", href: "#lari-bareng" },
            ],
        },
        {
            title: "Bantuan",
            links: [
                { label: "Pengiriman", href: "#footer" },
                { label: "Tukar dan retur", href: "#footer" },
                { label: "WhatsApp toko", href: "#footer" },
            ],
        },
    ],
    store: ["Jl. Pakubuwono VI No. 12", "Kebayoran Baru, Jakarta Selatan", "Buka tiap hari 07.00–21.00"],
    club: "Gabung klub",
    wordmark: "Stride",
    copyright: "©2026 Stride",
    tagline: "Toko fiktif untuk demo",
    socials: [
        { id: "instagram", label: "Instagram", href: "https://instagram.com" },
        { id: "tiktok", label: "TikTok", href: "https://tiktok.com" },
        { id: "youtube", label: "YouTube", href: "https://youtube.com" },
    ],
};

/** Rupiah tanpa spasi dan tanpa desimal: 1490000 → "Rp1.490.000" (manual agar sama di server dan browser). */
export const price = (n: number) => `Rp${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
