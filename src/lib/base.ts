/**
 * Awalan alamat situs. Kosong di server biasa; "/fashora-landing" saat dibangun untuk GitHub Pages
 * (diatur di next.config.ts). Pakai untuk path aset dan tautan yang ditulis sebagai string biasa,
 * karena hanya next/link dan import gambar yang otomatis diberi awalan.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => `${BASE_PATH}${path}`;
