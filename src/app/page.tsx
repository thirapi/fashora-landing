import type { Metadata } from "next";
import { Amarna, Cormorant_Garamond, Jost } from "next/font/google";
import { Close, Designs, Faq, Footer, Header, Hero, How, Pricing, Sticky, Why, Wanted } from "@/components/velo/sections";
import { Film } from "@/components/velo/film";
import { VeloMotion } from "@/components/velo/velo-motion";
import { Tracker } from "@/components/tracker";
import { WA_NUMBER } from "@/lib/whatsapp";
import { EVENT, META } from "@/velo/content";
import "@/styles/velo.css";
import { withBase } from "@/lib/base";

// Landing Fashora: website fesyen + kasir fesyen. Alur & gaya diturunkan dari Framer "Velo Store".
// Isi di src/velo/content.ts (fakta harga/fitur dari src/content.ts); komponen di components/velo/; gaya di styles/velo.css.

// Tipografi Brand Identity 2026: Cormorant Garamond untuk judul, Amarna untuk nama brand, Jost untuk teks & antarmuka.
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-serif", display: "swap" });
const wordmark = Amarna({ subsets: ["latin"], weight: ["400"], variable: "--font-amarna", display: "swap" });
const sans = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const wa = WA_NUMBER;

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: META.title,
    description: META.description,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    icons: { icon: withBase("/assets/fashora-mark.svg") },
    openGraph: {
        type: "website",
        locale: "id_ID",
        title: META.title,
        description: META.description,
        url: "/",
        images: [{ url: withBase("/assets/shots/kasir-tablet.webp"), width: 2360, height: 1640 }],
    },
    twitter: { card: "summary_large_image", title: META.title, description: META.description },
};

export default function FashoraPage() {
    return (
        <div className={`vl ${serif.variable} ${wordmark.variable} ${sans.variable}`} id="top">
            <Tracker event={EVENT} />
            <VeloMotion rootId="top" />
            <Header number={wa} />
            <main>
                <Hero number={wa} />
                <Film />
                <Wanted />
                <Why />
                <How />
                <Designs number={wa} />
                <Pricing number={wa} />
                <Faq />
                <Close number={wa} />
            </main>
            <Footer />
            <Sticky number={wa} />
        </div>
    );
}
