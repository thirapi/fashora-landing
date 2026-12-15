# Patterns from the reference sites

Numbers are taken from the live CSS of the reference sites (Fashora, Stride, Pastela). Use them as calibrated starting points, not as a template to copy verbatim. For a quieter, photo-led example see `examples/klowong/notes.md`.

## Contents
1. Typography
2. Colour
3. Space and layout
4. Radius and depth
5. Motion
6. Components
7. Mobile at 360px

## 1. Typography

| | Fashora | Stride | Pastela |
|---|---|---|---|
| Families | Inter with `opsz` axis (becomes Inter Display at large sizes), features `cv03 cv04 cv09 cv11` | Rethink Sans only (one family for everything) | Bricolage Grotesque 800 (display, opsz) + DM Sans (body, opsz 14) |
| H1 desktop | clamp(38px, 4vw + 2px, 60px), weight 500 | 84px, weight 700 | 96px, weight 800 |
| H1 at 360 | ~38px | ~44px | 48px |
| H2 | clamp(34px, 2.6vw + 10px, 48px) | 72px | 64px |
| Headline tracking | -0.04em | -0.025em | -0.03em |
| Headline leading | 1.05 | 0.94 | 0.95–1.0 |
| Body | 16–18px, muted ink | 18–20px | 16–20px, leading 1.55 |
| Lead paragraph | 18px, max 480px | 32px (editorial lead), max 816px | 20px, max 500px |

Takeaways:
- Pick weight by personality: 500 reads calm and product-like, 700–800 reads loud and editorial. Don't default to 600/700.
- Negative tracking only at display sizes; body text stays at 0 or near it.
- `text-wrap: balance` on headings, `pretty` on paragraphs.
- Labels and categories are sentence case in the body family (Stride's "All weather"), not tracked-out mono caps.
- Numbers that line up (prices, counts) use `font-variant-numeric: tabular-nums` instead of a mono font.

## 2. Colour

| Role | Fashora | Stride | Pastela |
|---|---|---|---|
| Ink | #141831 (blue-tinted navy) | #000 | #22192e (plum) |
| Muted text | #5a6080 | #474747 | #5e5470 |
| Background | #fff + #f4f5fb panels | #f9f7f6 warm off-white | #fbf6f1 cream |
| Accent | #2f4bff (one brand blue) | #d14812 (one orange) | #b8336f for small details; pastels are product colours |
| Lines | #e3e6f2 | #d1d1d1 | rgba(ink, .1) |

Takeaways:
- The ink is tinted toward the brand (navy, plum) or is true black; it is never a generic #111.
- Muted text is one fixed colour, not a ladder of opacities.
- The accent appears on actions and a few highlights only. If everything is accent, nothing is.
- Background panels are a very light tint of the brand hue, which groups content without borders.

## 3. Space and layout

- Section padding: 120px desktop, 80–90px tablet, 72–80px phone. Big gaps between sections, smaller gaps inside: grouping by space, not by dividers.
- Content width: 1120–1200px wrap; text columns much narrower (18ch headlines, 380–500px leads).
- Left-aligned by default for reading content; centred only for short section heads and closing CTAs.
- Grids: 2 or 3 columns of real content (products, screens). Feature lists become stacked rows (Pastela's "Built to wear on repeat"), not three icon cards.
- Full-bleed is reserved for the signature (Stride's video, the Highlight panel).

## 4. Radius and depth

- Hierarchy: page-level panels 32–48px (Pastela hero 48px, Fashora 32px), cards 18–24px, images inside cards 12–18px, controls fully round (999px) or 10–12px.
- Shadows are specific to the material, not one generic shadow:
  - Fashora: long soft device shadows (`0 40px 80px -20px rgba(ink,.18)`) only under mockups.
  - Pastela: inset "puff" highlights (`0 -8px 16px rgba(ink,.06) inset, 0 6px 12px rgba(255,255,255,.75) inset`) that make cards feel squishy. This is the signature, so it is allowed to be rich.
  - Stride: almost no shadows; flat photography carries depth.

## 5. Motion

- One orchestrated load sequence in the hero:
  - Fashora: header drops (0.8s), headline words rise with blur (1s, stagger .05, ease ≈ expo.out), lead and button follow, devices rise (1.5s), objects drop in with back.out.
  - Stride: header slides down, headline words stagger (0.02s), button and lead follow.
  - Pastela: only the hero title rises (0.7s, back.out(1.15)).
- Below the hero, content is static. No fade-up on every section, no count-ups, no typewriters.
- Interaction motion is fine: drawers, carts, size pickers, image swap on product hover, slight lift on cards.
- Always: `prefers-reduced-motion` turns entrances off; pre-hide only with JS present; 3s CSS safety reveal.

## 6. Components

- **Buttons:** one primary style (filled ink or accent, fully round, 44–54px tall), one secondary (white or outline). Labels say the action: "Shop the drop", "Tanya paket kasir". No arrows appended by default.
- **Product card:** image (portrait 3:4 or so, light neutral bg) → small category in accent colour → name → price. No borders; space separates cards.
- **Nav:** logo left, 2–4 links, utility icons right. On mobile, icons plus a menu button; the bar stays simple.
- **Real UI mockups** (Fashora): desktop window + tilted phone, built in HTML/CSS with real-looking data in the user's language, sized with container queries (`cqi`) so they scale.
- **Footer:** calm columns, small type, optional giant wordmark as the closing signature.
- **Chat bubbles** (Fashora): grey bubble, curved tail via CSS mask, avatar photo, appear one by one. Only when the subject is conversational (WhatsApp sales).

## 7. Mobile at 360px

Checklist that every reference passes:
- `document.documentElement.scrollWidth === 360` (no sideways scroll).
- Hero CTA and supporting text stack vertically instead of sharing a row.
- Prices and units: put the unit on its own line if it would wrap awkwardly.
- Horizontal scrollers show ~1.5–2 cards so the peek signals "swipe".
- Filter/sort pills fit on one line or scroll; they don't wrap into a messy second row.
- Footer links ≥ 36–40px tall tap area; social icons padded to ~32px+.
- Headline sizes drop to roughly 44–48px; nothing breaks one word per line.
