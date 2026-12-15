import type { Metadata } from "next";
import { Close, Designs, Faq, Footer, Header, Hero, How, Pricing, Sticky, Why, Wanted } from "@/components/velo/sections";
import { VeloMotion } from "@/components/velo/velo-motion";
import { Tracker } from "@/components/tracker";
import { WA_NUMBER } from "@/lib/whatsapp";
import { EVENT, META } from "@/velo/content";
import "@/styles/velo.css";
import { withBase } from "@/lib/base";

// Landing Fashora: website fesyen + kasir fesyen. Alur & gaya diturunkan dari Framer "Velo Store".
// Isi di src/velo/content.ts (fakta harga/fitur dari src/content.ts); komponen di components/velo/; gaya di styles/velo.css.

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
        <div className="vl" id="top">
            <Tracker event={EVENT} />
            <VeloMotion rootId="top" />
            <Header number={wa} />
            <main>
                <Hero number={wa} />
                <Wanted />
                <Why />
                <How />
                <Pricing number={wa} />
                <Designs number={wa} />
                <Faq />
                <Close number={wa} />
            </main>
            <Footer number={wa} />
            <Sticky number={wa} />
        </div>
    );
}
