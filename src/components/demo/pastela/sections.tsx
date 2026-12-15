import Image from "next/image";
import type { CSSProperties } from "react";
import * as I from "@/components/demo/pastela/icons";
import { BESTSELLERS, BRAND, COLOURS, DRAWER, FOOTER, HERO, NAV, NEWSLETTER, REVIEWS, SIZES, WHY, type Product } from "@/demo/pastela/content";

// Bagian beranda demo Pastela. Semua server component; menu, favorit, dan animasi masuk
// ditambahkan oleh pastela-motion.tsx lewat data-attribute.

const ICONS = {
    truck: I.Truck,
    returns: I.Returns,
    instagram: I.Instagram,
    tiktok: I.TikTok,
    pinterest: I.Pinterest,
} as const;

function Btn({ href, label, kind }: { href: string; label: string; kind: "primary" | "secondary" }) {
    return (
        <a className={`cl-btn ${kind}`} href={href}>
            <span>{label}</span>
        </a>
    );
}

function Titles({ title }: { title: string }) {
    return (
        <div className="cl-titles">
            <h2>{title}</h2>
        </div>
    );
}

export function Header() {
    return (
        <header className="cl-top" data-top>
            <div className="bar">
                <a className="cl-logo" href="#top" translate="no">
                    {BRAND}
                </a>
                <nav className="links" aria-label="Menu utama">
                    {NAV.map((n) => (
                        <a key={n.label} href={n.href}>
                            {n.label}
                        </a>
                    ))}
                </nav>
                <div className="icons">
                    <a className="cl-round soft account" href="#footer" aria-label="Akun">
                        <I.User width={22} height={22} />
                    </a>
                    <a className="cl-round soft" href="#bestsellers" aria-label="Cari">
                        <I.Search />
                    </a>
                    <button type="button" className="cl-round dark cart" aria-label="Keranjang, 0 barang">
                        <I.Bag />
                        <span className="badge">0</span>
                    </button>
                    <button type="button" className="cl-round lilac menu" aria-label="Buka menu" aria-expanded="false" aria-controls="cl-drawer" data-menu>
                        <I.Menu className="open" />
                        <I.Close className="close" />
                    </button>
                </div>
            </div>
            <nav className="drawer" id="cl-drawer" aria-label="Menu" data-drawer>
                {DRAWER.map((n) => (
                    <a key={n.label} href={n.href}>
                        {n.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}

export function Hero() {
    return (
        <section className="cl-hero" aria-labelledby="cl-hero-title">
            <div className="card">
                <div className="copy">
                    <h1 id="cl-hero-title" data-appear>
                        {HERO.title}
                    </h1>
                    <p className="lead">{HERO.lead}</p>
                    <div className="btns">
                        <Btn kind="primary" {...HERO.primary} />
                    </div>
                    <ul className="trust">
                        {HERO.trust.map((t) => {
                            const Icon = ICONS[t.icon];
                            return (
                                <li key={t.label}>
                                    <Icon />
                                    {t.label}
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <div className="stage">
                    <a className="pillow main" href="#bestsellers" aria-label={`${HERO.tag.name}, ${HERO.tag.price}`}>
                        <span className="photo">
                            <Image src={HERO.photos.main.src} alt={HERO.photos.main.alt} fill sizes="(min-width: 1200px) 360px, (min-width: 810px) 320px, 240px" preload />
                        </span>
                    </a>
                    <a className="pillow side" href="#bestsellers" aria-label="Jeans Barrel">
                        <span className="photo">
                            <Image src={HERO.photos.side.src} alt={HERO.photos.side.alt} fill sizes="(min-width: 810px) 220px, 150px" />
                        </span>
                    </a>
                    <div className="tag">
                        <p className="name">{HERO.tag.name}</p>
                        <p className="price">{HERO.tag.price}</p>
                        <p className="meta">{HERO.tag.meta}</p>
                        <ul className="dots" aria-label="Warna tersedia">
                            {COLOURS.map((c) => (
                                <li key={c.name} title={c.name} style={{ "--bg": c.hex } as CSSProperties}>
                                    <span className="sr">{c.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ProductCard({ p, sizes }: { p: Product; sizes: string }) {
    return (
        <div className="cl-item">
            <div className="media">
                <Image src={p.image} alt={p.alt} fill sizes={sizes} />
                <Image className="alt" src={p.hover} alt="" fill sizes={sizes} />
                <a className="hit" href="#bestsellers" aria-label={p.title} />
                <button type="button" className="fav" aria-label={`Simpan ${p.title} ke favorit`} aria-pressed="false" data-fav>
                    <I.Heart w={2} />
                </button>
            </div>
            <div className="info">
                <h3>{p.title}</h3>
                <p className="type">{p.type}</p>
                <p className="price">{p.price}</p>
            </div>
        </div>
    );
}

export function Products({ id, data, cols }: { id: string; data: typeof BESTSELLERS; cols: 3 | 4 }) {
    const sizes = cols === 3 ? "(min-width: 1200px) 411px, (min-width: 810px) 31vw, 250px" : "(min-width: 1200px) 302px, (min-width: 810px) 47vw, 250px";
    return (
        <section className="cl-sec" id={id} aria-label={data.title}>
            <div className="wrap">
                <div className="cl-head">
                    <Titles title={data.title} />
                    <Btn kind="secondary" {...data.cta} />
                </div>
                <div className={`cl-products c${cols}`}>
                    {data.products.map((p) => (
                        <ProductCard key={p.slug} p={p} sizes={sizes} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function SizeTable({ t, tone }: { t: (typeof SIZES)["tee"] | (typeof SIZES)["jeans"]; tone: string }) {
    return (
        <div className="size-card" style={{ "--bg": tone } as CSSProperties}>
            <h3>{t.title}</h3>
            <p className="fit">{t.fit}</p>
            <table>
                <thead>
                    <tr>
                        {t.head.map((h) => (
                            <th key={h} scope="col">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {t.rows.map((r) => (
                        <tr key={r[0]}>
                            <th scope="row">{r[0]}</th>
                            <td>{r[1]}</td>
                            <td>{r[2]}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function Sizes() {
    return (
        <section className="cl-sec cl-sizes" id="ukuran" aria-labelledby="cl-sizes-title">
            <div className="wrap">
                <div className="intro">
                    <h2 id="cl-sizes-title">{SIZES.title}</h2>
                    <p>{SIZES.lead}</p>
                    <p className="model">{SIZES.model}</p>
                </div>
                <div className="tables">
                    <SizeTable t={SIZES.tee} tone="var(--butter)" />
                    <SizeTable t={SIZES.jeans} tone="var(--sky)" />
                </div>
            </div>
        </section>
    );
}

export function Why() {
    return (
        <section className="cl-sec" id="why" aria-label={WHY.title}>
            <div className="wrap">
                <div className="cl-head">
                    <Titles title={WHY.title} />
                </div>
                <ul className="cl-why-list">
                    {WHY.features.map((f) => (
                        <li key={f.title} style={{ "--bg": f.color } as CSSProperties}>
                            <h3>
                                <span className="swatch" aria-hidden="true" />
                                {f.title}
                            </h3>
                            <p>{f.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export function Reviews() {
    return (
        <section className="cl-sec" id="reviews" aria-label={REVIEWS.title}>
            <div className="wrap">
                <div className="cl-head">
                    <Titles title={REVIEWS.title} />
                </div>
                <div className="cl-reviews">
                    {REVIEWS.items.map((r) => (
                        <figure key={r.name} className="review">
                            <div className="top">
                                <span className="stars" role="img" aria-label="5 dari 5 bintang">
                                    {[0, 1, 2, 3, 4].map((i) => (
                                        <I.Star key={i} />
                                    ))}
                                </span>
                                <blockquote>{r.quote}</blockquote>
                            </div>
                            <figcaption>
                                <strong>{r.name}</strong>
                                <span>{r.meta}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Newsletter() {
    return (
        <section className="cl-sec cl-news" id="newsletter" aria-labelledby="cl-news-title">
            <div className="wrap">
                <div className="card">
                    <h2 id="cl-news-title">{NEWSLETTER.title}</h2>
                    <p className="text">{NEWSLETTER.text}</p>
                    <form className="form" action="#newsletter" data-news>
                        <input type="email" name="email" required placeholder={NEWSLETTER.placeholder} aria-label="Alamat email" autoComplete="email" />
                        <button type="submit" className="cl-btn primary">
                            <span>{NEWSLETTER.button}</span>
                        </button>
                    </form>
                    <p className="note">{NEWSLETTER.note}</p>
                </div>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="cl-footer" id="footer">
            <div className="card">
                <div className="top">
                    <div className="brand">
                        <a className="cl-logo" href="#top" translate="no">
                            {BRAND}
                        </a>
                        <p>{FOOTER.blurb}</p>
                        <div className="socials">
                            {FOOTER.socials.map((s) => {
                                const Icon = ICONS[s.icon];
                                return (
                                    <a key={s.label} href="#footer" aria-label={s.label}>
                                        <Icon />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                    <div className="cols">
                        {FOOTER.columns.map((c) => (
                            <nav key={c.title} aria-label={c.title}>
                                <h3 className="col-title">{c.title}</h3>
                                {c.links.map((l) => (
                                    <a key={l} href="#footer">
                                        {l}
                                    </a>
                                ))}
                            </nav>
                        ))}
                    </div>
                </div>
                <hr />
                <div className="bottom">
                    <p>{FOOTER.copyright}</p>
                    <button type="button">{FOOTER.cookie}</button>
                    <p>{FOOTER.note}</p>
                </div>
                {/* Wordmark raksasa: seperti Framer, teks di dalam SVG yang lebarnya pas dengan viewBox (63.8 × 16 em, di sini ×10 agar tidak ada pembulatan piksel). */}
                <svg className="wordmark" viewBox="0 0 638 160" aria-hidden="true">
                    <foreignObject width="100%" height="100%">
                        <p>{BRAND}</p>
                    </foreignObject>
                </svg>
            </div>
        </footer>
    );
}
