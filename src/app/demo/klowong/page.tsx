import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { Care, Footer, Hero, Techniques, Workshop } from "@/components/demo/klowong/sections";
import { BagProvider, Header, Shop } from "@/components/demo/klowong/store";
import { META } from "@/demo/klowong/content";
import "@/styles/demo-klowong.css";

// Demo template "Klowong": toko batik tulis fiktif.
// Isi di src/demo/klowong/content.ts; komponen di components/demo/klowong/; gaya di styles/demo-klowong.css (semua di bawah .kw).
// Satu keluarga huruf, Schibsted Grotesk, untuk judul dan isi.
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--kw-font", display: "swap" });

export const metadata: Metadata = {
    title: META.title,
    description: META.description,
    robots: { index: false, follow: false },
};

export default function KlowongDemoPage() {
    return (
        <div className={`kw ${schibsted.variable}`} id="top">
            <BagProvider>
                <Header />
                <main>
                    <Hero />
                    <Shop />
                    <Techniques />
                    <Care />
                    <Workshop />
                </main>
                <Footer />
            </BagProvider>
        </div>
    );
}
