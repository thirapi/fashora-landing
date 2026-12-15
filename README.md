# Fashora — landing page

Landing satu halaman untuk paket **website & toko online fesyen + kasir (POS) untuk toko fesyen**.
Struktur, komponen, gerak, dan gaya awalnya diambil dari landing Exa Commerce.

Next.js 16, halaman statis, CSS biasa (tanpa Tailwind).

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build && npm start
```

## Struktur

```
src/
  content.ts            semua teks halaman + TODO keputusan bisnis
  app/page.tsx          susunan halaman + metadata
  app/layout.tsx        font (Plus Jakarta Sans)
  components/landing.tsx  Window, Shot, Showcase, Package, Templates, Weeks, Faq, StickyBar, WaBtn
  components/motion.tsx   gerak GSAP (dimuat dinamis); halaman tetap utuh tanpa JS
  components/tracker.tsx  PostHog: fashora_view, fashora_wa_click (properti cta dari data-cta)
  lib/whatsapp.ts       nomor WhatsApp tujuan
  lib/rich.tsx          format copy: **tebal**, ==stabilo==, _miring_
  styles/landing.css    gaya dasar (.ec-*); fashora.css tambahan (.ef-*)
```

**Mengubah teks:** edit `src/content.ts`.

## Env

- `NEXT_PUBLIC_SITE_URL` — URL produksi (untuk metadata/OG). Default `http://localhost:3000`.
- `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST` — opsional; kosong = tracking mati. Dibaca saat build.

## Belum diputuskan

Lihat TODO di atas `src/content.ts`: harga paket gabungan, klaim stok website ↔ kasir, varian ukuran di toko online,
situs klien fesyen, kata kunci WhatsApp, domain, dan nomor WhatsApp (`src/lib/whatsapp.ts`, masih nomor Exantara).
Gambar di `public/assets/shots/` sementara memakai screenshot Exa Commerce & ExaPOS.
