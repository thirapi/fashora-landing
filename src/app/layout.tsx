import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = { title: "Fashora" };

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="id">
            <body>{children}</body>
        </html>
    );
}
