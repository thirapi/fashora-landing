import type { Metadata } from "next";
import { Bodoni_Moda, IBM_Plex_Sans } from "next/font/google";
import { Care, Collection, Footer, Header, Hero, Motifs, Tailor, Techniques } from "@/components/demo/larik/sections";
import { META } from "@/demo/larik/content";
import "@/styles/demo-larik.css";

// Demo template "Larik": beranda rumah batik fiktif.
// Isi di src/demo/larik/content.ts; komponen di components/demo/larik/; gaya di styles/demo-larik.css.

// Bodoni Moda (judul, kontras tinggi ala katalog kain) dan IBM Plex Sans (isi, label, angka tabular).
const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--lk-display", display: "swap" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], variable: "--lk-body", display: "swap" });

export const metadata: Metadata = {
    title: META.title,
    description: META.description,
    robots: { index: false, follow: false },
};

export default function LarikDemoPage() {
    return (
        <div className={`lk ${bodoni.variable} ${plex.variable}`} id="top">
            <Header />
            <main>
                <Hero />
                <Collection />
                <Techniques />
                <Motifs />
                <Tailor />
                <Care />
            </main>
            <Footer />
        </div>
    );
}
