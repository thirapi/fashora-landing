# Batik store homepage, run batik-d (with skill stylish-no-slop, iteration 3)

Route: /demo/batik-d in the test project (not included). Screenshots: klowong-1440.jpg (desktop, scaled to 960px wide) and klowong-360.jpg (phone).

## Brand
**Klowong**, a fictional batik tulis workshop and shop in Laweyan, Solo. *Klowong* is the trade word for the first wax outline drawn over the pencil pattern. The name comes from the craft's own vocabulary rather than from a trend.

## Intensity: medium, leaning quiet
The user could not be asked, so I chose. Batik tulis costs Rp1.4 to 4.2 million a lembar and the buyers are adults buying for weddings, the office or gifts, so loud editorial treatment does not suit them. The cloth is already visually dense, so the page chrome has to stay calm or it fights the product. The page is "medium" rather than fully quiet because of three things: one dark nila band, dense spec tables, and one interactive signature.

## Design plan
- **Signature:** a *kaca pembesar* (loupe) over the hero cloth photo, at 3× from the original 1800px scan. Mouse: it follows the cursor. Touch: drag the circle, or tap a spot on the cloth. Keyboard: arrow keys (role=slider). It belongs to the subject because the real question a batik buyer has is "is this really tulis?", and the answer is in the wax line and the crackle up close. The hero copy tells the visitor what to look for.
- **Palette:**
  - ink #18202f (near nila)
  - muted #575d6b
  - background #f3f1ec (mori)
  - panel #e8e4db
  - accent soga #7b3f1c (prices, category, focus)
  - band nila #1c2a45, text on band #efebe2 / #b5bccb
- **Type:** one family, Schibsted Grotesk (next/font/google), with no serif.
  - H1 is weight 500, tracking -0.035em, leading 1.0: clamp(40px, 3.2vw + 14px, 64px), so about 60px at 1440 and 40px at 360.
  - H2 is clamp(32px, …, 52px), 32px at 360.
  - Body is 17px (16px on phones) at leading 1.5.
  - tabular-nums is used only on counters, because in this face it also widens commas and periods (found in the first screenshot and fixed).
- **Layout:**
  - Header: wordmark, 4 links and a "Tas n" pill. On phones it becomes wordmark, Tas and a Menu button that opens a link list.
  - Hero, desktop: two columns. Left holds the headline, lead and actions, with the cloth's spec table below them. Right holds the square cloth with the loupe. Phone order: text, cloth, specs.
  - "Kain bulan ini": filter pills (Semua/Tulis/Cap/Kombinasi with counts, scrolling sideways on phones) and a 4/3/2-column grid. Each card has technique, name, detail, size, price and a "Masukkan tas" toggle that updates the header count. One card is sold ("Terjual. Dibatik lagi Februari") to show that each tulis piece is one of a kind.
  - "Tulis, cap, atau kombinasi": three rows on a tinted panel, each a process photo plus how it is made, time taken, how to recognise it, and starting price. They stack on phones.
  - Care: the single dark nila band. The heading is "Cuci dengan lerak, jemur di tempat teduh", next to 4 care rows and a small lerak cair product.
  - Workshop visit: photo of a pembatik at the gawangan, a spec table (address, opening hours, Saturday class, shipping) and a WhatsApp CTA.
  - Footer: calm columns.
- **Radius:** hero frame and visit photo 10px, card and technique photos 6px, care product box 16px, controls fully round. I kept it deliberately low because cloth reads better with near-square corners than with 32px SaaS radii.
- **Motion:** a single hero sequence. The headline, lead and actions rise in a stagger, the cloth fades in, and the loupe pops in at 650ms. All of it sits only under `(scripting: enabled) and (prefers-reduced-motion: no-preference)`, and it is CSS-only, so nothing stays hidden if JS fails. The rest of the page is static apart from hover and click feedback.

## Tells: avoided, swapped, kept
- **Avoided:** eyebrows, tracked caps, mono labels, 01/02/03, an italic coloured word, slogan periods in headings, middot strings, icon tiles, gradients/blobs/glass, stat strips, logo rows, fade-up on every section, and drawn SVG cloth or motifs (every cloth on the page is a photo).
- **Swapped:**
  - Mono spec labels became body-face spec tables.
  - The "NEW COLLECTION" eyebrow idea became the plain heading "Kain bulan ini" plus a factual lead about uniqueness.
  - Middot meta ("Tulis · soga alam") became a technique line in the accent colour plus a comma-separated detail line.
- **Kept, with reasons:**
  - Cream background (#f3f1ec). It is the colour of mori, the cloth itself, and the default look is avoided on the other axes: grotesk instead of serif, nila ink and band instead of terracotta, and a loupe signature.
  - Thin hairlines, but only inside the spec tables, where they are real table rules.
  - Pills, but only for filters, the bag counter and buttons.
  - The "3×" chip on the loupe, because it states the magnification.
- **Tells per screen:** on the hero screen I count about 1 (the cream background, justified above) and on the other screens 0 to 1.

## Photos
All were downloaded from Unsplash with curl and converted to WebP with PIL. Nothing is hotlinked. The folder totals about 2.0 MB and full credits are in PHOTO-CREDITS.md.
- **Europeana museum scans:** semen-garuda (hero), kawung, parang-rusak, parang-barong, ceplok-peksi, truntum, lar-nila, sekar-lung, parang-klitik.
- **Ana Vicente (@avicente7):** proses-canting.
- **Agto Nugroho (@agto):** proses-cap.
- **Mahmur Marganti (@mahmur_marganti):** proses-isen.
- **Ghifari Akbar (@ghifariakbar):** bengkel.

The motif names given to each scan, plus all prices, people and the address, are fictional demo content. The Europeana pieces are 1891 museum cloths, not any brand's products.

## Audit
- **`scripts/audit.mjs`, final run:** 360, 390, 768 and 1440 are all "ok". There is no horizontal overflow, no small tap targets, no hidden text and no console errors.
- **First audit run:** it flagged the wordmark (22px tall) and the "Kain" nav link (29px wide) as small tap targets. Both were fixed.
- **Problems I found in the screenshots and fixed:**
  - Primary button text was invisible (a `.kw a` specificity issue).
  - The mobile Menu button had no background.
  - tabular-nums was spacing out punctuation.
  - The hero had an empty left column on desktop, fixed by moving the spec table under the text.
  - A first workshop photo had bright paint colours that clashed, so it was replaced.
- **Interaction check with Playwright:**
  - At 1440 the loupe follows the mouse (`--x` and `--y` update).
  - At 360, tapping the cloth moves the loupe.
  - "Masukkan tas" sets Tas to 1.
  - The Cap filter shows 2 cards.
  - The mobile menu opens, and scrollWidth stays 360.
- **Typecheck and lint:** `npx tsc --noEmit` shows no errors in batik-d files, and eslint on the three batik-d folders is clean.

## Not verified
- Dragging the loupe on a real touch device. Only the tap was tested in emulation; drag uses pointer capture.
- The touch hint text ("Seret lingkarannya") relies on `(hover: none)`, and Playwright's mobile emulation still reported hover, so the screenshots show the mouse hint.
- Real-device performance of the 524 KB hero scan, which the loupe loads in addition to the next/image version.

## Files created
- src/app/demo/batik-d/page.tsx
- src/components/demo/batik-d/loupe.tsx
- src/components/demo/batik-d/store.tsx
- src/components/demo/batik-d/sections.tsx
- src/demo/batik-d/content.ts
- src/styles/demo-batik-d.css
- public/assets/demo/batik-d/ (13 webp files, plus CREDITS.md)
