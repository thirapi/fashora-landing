# AI design tells, and how the reference sites avoid them

Based on "30 AI Design Slop Indicators" (carlodagnolo.com/resources/posts/ai-design-tells, Nov 2026) plus the fixes applied to the reference sites in this repo. The article's own rule: pick one thing that is yours and let it carry the page; for every other tell, ask why it is there; one or two per page is a choice, five on one screen is a template.

## Type
| Tell | Instead |
|---|---|
| One word in serif italic / different colour inside a sans headline | Let the whole headline carry the voice; change size or weight, not one word |
| Italics everywhere | Italic only for real emphasis or titles |
| Over-tight huge headlines where letters touch | -0.02 to -0.04em, check at 360px |
| Eyebrow label above every heading | Delete it unless the page is long and the label adds information |
| 01 / 02 / 03 section numbers | Numbers only for real sequences (Fashora's 4-week timeline) |
| ALL CAPS tracked subtitles / labels | Sentence case in the body family (Stride: "All weather", "13 results") |
| Mono font for labels, menus, buttons | Body family + `tabular-nums` for numbers (Stride dropped Geist Mono) |
| Periods in slogan headings ("Fast. Secure.") | No period on headings (Stride: "…goes the distance") |
| Gradient text | Solid ink (Stride footer wordmark lost its gradient mask) |

## Layout
| Tell | Instead |
|---|---|
| Over-detailed dashboard mockup covered in badges | Real-looking screens with data a user would actually see (Fashora's laba-rugi card) |
| Boxes inside boxes | Group with background tint and space |
| A divider between everything | Space; keep a line only where it separates controls from content |
| Hero formula: pill badge + "supercharge" headline + grey line + two buttons | Subject-first hero: product, video, or the thing itself; one primary action |
| Three icon feature cards | Stacked rows or real screenshots (Pastela "Built to wear on repeat") |
| Bento grid of tiny charts | Fewer, larger, real items |
| Stat strip "10x · 99.9% · 24/7" | Only numbers with a source; demos may keep placeholder data |
| Fake logo row | Real logos or nothing |

## Decoration
| Tell | Instead |
|---|---|
| Pills under every heading | Pills only for buttons, filters, status |
| Purple/blue gradient blobs | Real image or flat calm background |
| Text at many opacities | Ink, muted, faint at most |
| Dithering, ASCII art | Only if it is the brand's own signature |
| Gradient squircle icon tiles | No icon tiles; if icons, simple line icons inline with text |
| Code breadcrumbs / traffic lights on non-windows | Window chrome only on an actual window mockup |
| Diagram with 15 dashed arrows | A sentence or a short list |
| Frosted glass cards | Opaque surfaces |
| Dot-grid backgrounds | Nothing |
| Sparkles, green live dots, ⌘K, "Ask AI", arrows on every link | Only where they mean something |
| Homemade SVG/CSS illustrations of the product or its patterns (drawn cloth, drawn food, geometric "motifs", blob people) | Real photographs of the real thing; honest placeholders if none are available |

## Motion
| Tell | Instead |
|---|---|
| Count-ups, typewriters, fade-in on every block | One hero sequence; the rest is static |

## Copy
| Tell | Instead |
|---|---|
| "We don't just X, we Y", em-dash flourishes, everything in threes, one-word sentences, "seamless / elevate / unlock / supercharge / meticulously crafted / journey" | Concrete nouns and verbs: what it is, for whom, what happens next |
| Middle-dot meta strings "A · B · C" | Commas or separate lines |
| Title Case Buttons | Sentence case ("Load more", "Add to cart") |
| Copy that repeats the same promise in three places | Say it once, where it matters |

## Also from the frontend-design guidance (common default looks)
Cream #F4F1EA + serif + terracotta; near-black + acid green; broadsheet hairlines with zero radius; identical rounded SaaS cards with one grey shadow; tracked caps eyebrows, monospace labels and '→' on every link. Each is fine when the brief asks for it, a tell when it shows up by default.
