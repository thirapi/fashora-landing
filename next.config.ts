import type { NextConfig } from "next";

// GITHUB_PAGES=true: situs dibangun jadi file statis (folder out/) untuk GitHub Pages.
// Di domain sendiri (https://fashora.exantara.com) situs ada di akar, jadi PAGES_BASE_PATH="" (diatur di workflow).
// Tanpa PAGES_BASE_PATH tetap "/fashora-landing" untuk alamat lama thirapi.github.io/fashora-landing/.
// Tanpa GITHUB_PAGES, build tetap seperti biasa (server Node).
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? (process.env.PAGES_BASE_PATH ?? "/fashora-landing") : "";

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
