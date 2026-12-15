import type { NextConfig } from "next";

// GITHUB_PAGES=true: situs dibangun jadi file statis (folder out/) untuk GitHub Pages di
// https://thirapi.github.io/fashora-landing/. Tanpa variabel itu, build tetap seperti biasa (server Node).
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/fashora-landing" : "";

const nextConfig: NextConfig = isPages
    ? {
          output: "export",
          basePath,
          trailingSlash: true,
          // GitHub Pages tidak punya server pengolah gambar; file gambar dikirim apa adanya.
          images: { unoptimized: true },
          env: { NEXT_PUBLIC_BASE_PATH: basePath },
      }
    : {
          // Image Docker kecil untuk Railway (lihat Dockerfile).
          output: "standalone",
          poweredByHeader: false,
          // 90 untuk screenshot aplikasi (teks kecil buram di kualitas 75); foto biasa tetap 75 (bawaan).
          images: { qualities: [75, 90] },
          env: { NEXT_PUBLIC_BASE_PATH: basePath },
          // Pratinjau lama desain baru; sekarang sudah jadi halaman utama.
          async redirects() {
              return [{ source: "/v2", destination: "/", permanent: true }];
          },
      };

export default nextConfig;
