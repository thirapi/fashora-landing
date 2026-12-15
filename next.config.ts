import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Image Docker kecil untuk Railway (lihat Dockerfile).
    output: "standalone",
    poweredByHeader: false,
    // 90 untuk screenshot aplikasi (teks kecil buram di kualitas 75); foto biasa tetap 75 (bawaan).
    images: { qualities: [75, 90] },
    // Pratinjau lama desain baru; sekarang sudah jadi halaman utama.
    async redirects() {
        return [{ source: "/v2", destination: "/", permanent: true }];
    },
};

export default nextConfig;
