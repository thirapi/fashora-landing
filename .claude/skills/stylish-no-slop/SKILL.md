---
name: stylish-no-slop
description: Design or restyle web pages (landing pages, storefronts, product pages, portfolios, any marketing or brand site) so they look stylish and made by a designer, never AI-generated, and never get uglier while being edited. Distilled from pages a human designer judged good, with a worked example. Use it whenever the user asks to build, redesign, restyle, "make it look better", "make it not look like AI", remove AI slop, explore a new visual direction, add a section, or tweak copy/layout on a web page, and also before any change to an existing page that already looks good, even when they don't mention design.
---

# Stylish, not slop

The skill was distilled from five pages that a human designer judged good and not AI-made. Their code is not bundled; what matters about each is described here and in `references/`. One worked example, Klowong, is bundled with screenshots in `examples/klowong/` (relative to this skill's base directory): look at it when you need to see what "good" means.

| Reference | Intensity | What it is good at |
|---|---|---|
| Fashora home | Quiet | Clear product story: real UI mockups, short sentences, one blue accent, one motion moment |
| Klowong (batik store, `examples/klowong/`) | Medium, leaning quiet | Real cloth photography, one interactive signature (a 3× loupe on the hero cloth to check the hand-drawn wax line), spec tables, one dark indigo band, one sans family |
| Larik (batik catalogue) | Medium | Big Bodoni headlines, real cloth photos, dense specs, technique table, navy footer band. Started full of tells and was cleaned by swapping them, so it shows cleaning can keep a page's character |
| Stride (running brand) | Loud | Editorial athletic: full-bleed video, huge tight headlines, black/white with one orange |
| Pastela (womenswear) | Loud, playful | Tactile: puffy pastel "pillow" cards, chunky display face, soft inset shadows |

If the project already has pages the user likes, treat those as calibration too, ahead of these.

They look nothing alike, and that is the lesson: the shared quality is not a style, it is a set of decisions. This skill is those decisions plus a guard against making things worse.

## What the reference sites have in common

1. **One signature, everything else quiet.** Fashora: device mockups with real data. Stride: the video hero and the giant footer wordmark. Pastela: the pillow cards. Each page spends its character in one place. Everything around it is plain type on a calm background.
2. **The subject supplies the visuals.** Product photos, real interface screens, garments, running shoes. No abstract blobs, gradients, glows, dot grids, or icon tiles standing in for content.
3. **Typography does the work.** One or two families, a big jump between headline and body (roughly 3–5×), negative tracking on large sizes only (-0.02 to -0.04em), tight headline leading (0.94–1.05), comfortable body leading (1.35–1.55), lines under ~70 characters. Sentence case everywhere.
4. **Few colours, used with intent.** One neutral ink (not pure grey text at five opacities), one background, one accent. Pastela has more hues, but they are the product colours (butter, sky, rose), not decoration.
5. **Radius has hierarchy.** Big containers get big radii (32–48px), cards medium (18–24px), small controls small or fully round. Not one radius on everything.
6. **Motion is one moment.** A single page-load sequence in the hero; the rest of the page simply is there. Hover states are subtle, and motion that answers a click (drawer, cart, size picker) is welcome.
7. **Copy is plain and specific.** "Heavyweight tees, wide-leg denim, and soft bags in garment-dyed pastels." Concrete nouns, no "elevate/seamless/unlock", no "we don't just X, we Y", no slogan periods in headings.
8. **Mobile is designed, not squeezed.** Things stack on purpose, horizontal scrollers show a peek of the next card, tap targets are big enough, nothing overflows at 360px.

Concrete numbers (type scales, palettes, spacing, component recipes) are in `references/patterns.md`. Read it before writing CSS.

## Character, at the intensity the brief calls for

The tells list is a filter, not a style. Removing tells does not make a page good, and neither does making it louder. What every reference has is **character**: a signature that belongs to the subject, real material, precise type and specific words. How loud that character is depends on the brand:

- **Quiet and refined:** generous space, restrained type sizes, one accent, real photography doing the talking, small precise details (a paper price tag, a careful spec line). Fashora's home page sits here. This is a complete, often preferred, direction, not a weaker version of loud.
- **Medium:** a distinctive display face or one interactive signature, one darker band, denser product detail (Larik, Klowong).
- **Loud and editorial:** huge tight headlines, full-bleed video, high contrast (Stride), or chunky playful material (Pastela).

Choose the intensity from the brand, audience and subject: a luxury cloth house, a clinic or a cashier app usually wants quiet; a streetwear drop or a sports brand can take loud. If the brief doesn't settle it, ask the user, or show two directions at different intensities and let them choose. Do not push a page louder by default, and do not treat calm as a defect.

**Calm is not bland.** A bland page has no signature, stock or generic visuals, vague copy, and could belong to any brand. A calm page has all the character, just at low volume. When a quiet page feels empty, the fix is usually better material (real photos, truer copy, a sharper signature), not more volume.

**Real material beats drawn decoration.** For physical products use real photographs of the actual thing (cloth, garments, food, rooms). Do not draw the product or its patterns as homemade SVG/CSS illustrations: they read as machine-made immediately, which is exactly the slop this skill exists to avoid. Simple SVG is fine for icons, logos and diagrams the brand would really draw. If real photos are not available, say so and use honest placeholders (a neutral box with the intended photo described) rather than illustrated stand-ins.

**Swap, don't strip.** When a tell is carrying personality, replace it with a non-tell that carries the same energy instead of deleting it:

| Tell | Same energy, without the tell |
|---|---|
| One italic coloured word in the headline | Set the whole headline in the expressive face, or make one full line much larger |
| Tracked caps eyebrow ("NEW COLLECTION 2026") | Put that fact in the heading itself or in a dated caption under the image |
| Mono labels for specs ("NO. 014") | Body face with `tabular-nums`, laid out as a small spec table |
| 01/02/03 on a non-sequence | Make each row distinct by its image or name instead |
| Middot meta "Tulis · Soga alam" | "Tulis, soga alam" or two short lines |
| Period at the end of a slogan headline | Keep the rhythm with line breaks, drop the period |

**Subject-derived palettes are allowed** even when they resemble a "default look". Batik really is cream cloth and soga brown; a coffee roaster really is kraft and dark roast. Use the subject's colours, then move at least one axis away from the cliché (an indigo band, a modern sans instead of the expected serif, an unexpected layout) so it reads as chosen, not defaulted.

## Workflow

### 1. Before touching anything: baseline

If the page already exists, take a baseline before changing it. This is what stops "improvements" from quietly making the page worse.

```bash
node <skill-base-dir>/scripts/audit.mjs http://localhost:3000/<route> before
```

`<skill-base-dir>` is the folder this SKILL.md is in (for example `~/.claude/skills/stylish-no-slop`). The script needs Playwright with Chromium; if the project lacks it, install it there (`npm i -D playwright && npx playwright install chromium`) or point `PW_DIR` at a folder that has it. If you cannot run it at all, check the same things by hand at 360px and 1440px. It saves full-page screenshots at 360, 390, 768 and 1440px to the scratchpad (or `./audit-shots/`) and prints horizontal overflow, small tap targets, hidden text and console errors. Look at the screenshots; note what currently works so you protect it.

### 2. Ground it in the subject

Name the subject, the audience, and the page's one job in a sentence. Then list the most characteristic *things* in that world: materials, objects, rituals, vocabulary. A running brand has tracks, shoes, weather. A cashier app has receipts, sizes, stock counts. The signature element comes from this list, not from a trend.

### 3. Pick the signature and the quiet rest

Write a short plan before coding:

- **Signature:** the one memorable element, and why it belongs to this subject.
- **Intensity:** quiet, medium or loud, and the one-sentence reason from the brand and audience (or the question you will ask the user).
- **Palette:** 3–5 named hex values (ink, background, one accent, plus product colours only if the subject has them).
- **Type:** family/families and roles, plus the headline/body sizes at desktop and 360px.
- **Layout:** one sentence per section, alignment, and how it stacks on mobile.

Then check the plan against `references/slop-tells.md`. If a choice is on that list, either justify it in one sentence ("the ticker is the store's real shipping promise") or swap it for a non-tell with the same energy (table above). Cut it outright only when it carries nothing. When the plan looks like what you would produce for any similar brief, change the part that is generic. `references/directions.md` shows how to find a fresh direction for subjects unlike the references.

### 4. Build

- Keep content (copy, prices, image paths) in a content file and markup separate, as the reference sites do, so copy edits never risk layout.
- Scope CSS under one root class (`.vl`, `.ch`, `.cl` in the references) to avoid collisions.
- Load fonts through the framework (`next/font` in Next.js) and use optical-size axes where the family has them. In Next.js 16, `next/image` uses `preload` (or `loading="eager"`) instead of the deprecated `priority`. The skill is framework-agnostic; adapt these notes to the stack in use.
- Write content like the trade would: real specs, sizes, times, places, care instructions. Richness of true-sounding detail is a large part of what makes a page feel designed rather than generated.
- Use real photographs or real UI. An honest placeholder is better than a drawn or decorative fake (see "Real material beats drawn decoration").
- Respect `prefers-reduced-motion`. Pre-hide animated elements only under `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)`, with a CSS safety reveal after ~3s, so nothing stays invisible if JS fails.

### 5. Audit and compare

```bash
node <skill-base-dir>/scripts/audit.mjs http://localhost:3000/<route> after
```

Then compare before/after screenshots side by side at 360 and 1440 at least, and answer honestly:

- Is the signature still the strongest thing on screen?
- **Character check:** compare the 1440 screenshot with `examples/klowong/klowong-1440.jpg`. Does it have a signature that belongs to this subject, real material, and specific copy, at the intensity you chose? If it feels bland, improve the material and the signature before adding volume.
- Did any section lose contrast, rhythm or breathing room?
- Did copy get longer or vaguer?
- Count the tells from `references/slop-tells.md` on each screen. One or two deliberate ones is a choice; five is a template.
- Does it still pass the audit (no overflow at 360, tap targets ≥ ~32px, no console errors, no hidden text)?

If the "after" is worse in any of these, revert that part instead of layering fixes on top. Removing a tell should never remove the page's personality: if cutting something makes the page bland, swap it for something with the same energy rather than leaving a hole. A page that got cleaner but lost its character has not improved; neither has one that got louder than the brand wants.

### 6. Report

Tell the user what changed, what you deliberately kept (and why it is not slop), and what you checked. Name anything you could not verify. The audit and the tells count are hygiene checks; they do not decide whether a design is good. Show the result and let the user judge the look, and do not claim one design is better because it scored higher on checks you wrote yourself.

## Things that look like rules but are judgement calls

- **Testimonials, ratings, "2,000+" numbers:** in demos and templates they are placeholder data; leave them unless the user asks. On a real business page, numbers need a source.
- **Pills:** fine for buttons, filters and status. Not as decoration under every heading.
- **Marquees/tickers:** acceptable when the text is real and not repeated elsewhere on the same screen.
- **Giant footer wordmark:** a legitimate signature when the brand name is short and the rest of the footer is calm.
- **Matching an original template 1:1** wins over this skill when the user asks for a faithful copy; apply the slop pass only when asked.
