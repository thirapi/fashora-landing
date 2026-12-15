import type { Metadata } from "next";
import localFont from "next/font/local";
import { ClubModal, Featured, Fit, Footer, Header, Hero, Runs, Testimonials } from "@/components/demo/stride/sections";
import { ShopAll } from "@/components/demo/stride/shop-all";
import { StrideMotion } from "@/components/demo/stride/stride-motion";
import { StrideStoreProvider, StoreOverlays } from "@/components/demo/stride/store-ui";
import { META } from "@/demo/stride/content";
import "@/styles/demo-stride.css";

// Demo template "Stride": toko lari fiktif di Jakarta. Berangkat dari template Framer "Stride", lalu diubah
// (aset, bahasa Indonesia + Rupiah, komposisi hero, bagian ukuran sepatu, jadwal lari bareng). Isi di src/demo/stride/content.ts; komponen di components/demo/stride/; gaya di styles/demo-stride.css (semua di bawah .ch).

// Satu keluarga huruf: Rethink Sans (judul, isi, dan label). Geist Mono dari situs aslinya sengaja tidak dipakai.
// Rethink Sans sengaja file lokal: Framer memakai build Google Fonts v7 (variabel, subset latin), sedangkan next/font/google
// mengunduh build lebih baru yang lebar hurufnya beda ±5% (judul tebal lebih lebar), sehingga baris teks pecah di tempat lain.
const rethink = localFont({
    src: "../../../../public/assets/demo/stride/fonts/rethink-sans-v7-latin.woff2",
    weight: "400 700",
    style: "normal",
    variable: "--font-rethink",
    display: "swap",
    fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
    title: META.title,
    description: META.description,
    robots: { index: false, follow: false },
};

export default function StrideDemoPage() {
    return (
        <div className={`ch ${rethink.variable}`} id="top" lang="id">
            <StrideStoreProvider>
                <StrideMotion rootId="top" />
                <Header />
                <main>
                    <Hero />
                    <Featured />
                    <Fit />
                    <ShopAll />
                    <Testimonials />
                    <Runs />
                </main>
                <Footer />
                <ClubModal />
                <StoreOverlays />
            </StrideStoreProvider>
        </div>
    );
}
