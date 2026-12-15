import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

// Inter variabel dengan sumbu optical size: di ukuran judul otomatis memakai potongan "Inter Display",
// sama dengan font situs Framer acuan (Inter untuk isi, Inter Display untuk judul).
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = { title: "Fashora" };

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="id" className={inter.variable}>
            <body>{children}</body>
        </html>
    );
}
