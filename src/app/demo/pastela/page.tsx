import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { PastelaMotion } from "@/components/demo/pastela/pastela-motion";
import { Footer, Header, Hero, Newsletter, Products, Reviews, Sizes, Why } from "@/components/demo/pastela/sections";
import { BESTSELLERS, META, NEW_IN } from "@/demo/pastela/content";
import "@/styles/demo-pastela.css";

// Demo template "Pastela": label pakaian kasual (fiktif) dari Bandung. Bahasa gaya berawal dari template Framer
// (possible-league-171103.framer.app), tapi hero, panduan ukuran, isi, dan foto sudah dibuat ulang.
// Isi di src/demo/pastela/content.ts; komponen di components/demo/pastela/; gaya di styles/demo-pastela.css.

// Bricolage Grotesque (judul, logo) dan DM Sans (isi), dari Google Fonts.
// Sumbu opsz dimuat agar bisa dipatok ke 14 (nilai bawaan potongan statis yang dipakai Framer).
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--cl-display", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--cl-body", display: "swap" });

export const metadata: Metadata = {
    title: META.title,
    description: META.description,
    robots: { index: false, follow: false },
};

export default function PastelaDemoPage() {
    return (
        <div className={`cl ${bricolage.variable} ${dmSans.variable}`} id="top" lang="id">
            <PastelaMotion rootId="top" />
            <Header />
            <main>
                <Hero />
                <Products id="bestsellers" data={BESTSELLERS} cols={3} />
                <Sizes />
                <Products id="new" data={NEW_IN} cols={4} />
                <Why />
                <Reviews />
                <Newsletter />
            </main>
            <Footer />
        </div>
    );
}
