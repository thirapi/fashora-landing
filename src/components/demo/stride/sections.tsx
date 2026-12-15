import Image from "next/image";
import { CLUB, FEATURED, FIT, FOOTER, HERO, LOGO, NAV, RUNS, STORE_UI, TESTIMONIALS, TICKER } from "@/demo/stride/content";
import { CARD_SIZES, ProductCard } from "@/components/demo/stride/product-card";
import * as I from "@/components/demo/stride/icons";
import { fxProps, Words } from "@/components/demo/stride/split";
import { HeaderActions, ShopShoesBtn } from "@/components/demo/stride/store-ui";

// Bagian beranda demo Stride (server component). Interaksi & gerak ditambahkan oleh stride-motion.tsx lewat data-attribute:
// [data-fx] efek teks per kata/baris, [data-rise] naik + muncul saat masuk layar, [data-head] header, [data-club] modal, [data-reviews] carousel ponsel.

/** Logo teks: cincin oranye + nama merek. Warna teks mengikuti header (putih di atas video, hitam setelah scroll). */
function Logo() {
    return (
        <a className="ch-logo" href="#top" aria-label={STORE_UI.a11y.home(LOGO.name)}>
            <svg viewBox="0 0 26 16" aria-hidden="true">
                <ellipse cx="13" cy="8" rx="10.5" ry="5.5" transform="rotate(-12 13 8)" />
            </svg>
            <span>{LOGO.name}</span>
        </a>
    );
}

export function Btn({ href, children, dark, rise }: { href: string; children: string; dark?: boolean; rise?: { y: number; delay?: number } }) {
    return (
        <a className={dark ? "ch-btn dark" : "ch-btn"} href={href} {...(rise ? { "data-rise": rise.y, "data-delay": rise.delay ?? 0 } : {})}>
            {children}
        </a>
    );
}

/** Bar pengumuman statis (dulu ticker berjalan berhuruf mono kapital). */
function Ticker() {
    return (
        <div className="ch-ticker">
            <p>{TICKER}</p>
        </div>
    );
}

export function Header() {
    return (
        <header className="ch-head" data-head data-hero="" data-open="false">
            <Ticker />
            <div className="ch-nav">
                <div className="in">
                    <nav className="links" aria-label={STORE_UI.a11y.main}>
                        {NAV.map((n) => (
                            <a key={n.label} href={n.href}>
                                {n.label}
                            </a>
                        ))}
                    </nav>
                    <Logo />
                    <div className="tools">
                        <HeaderActions />
                    </div>
                </div>
            </div>
            <nav className="ch-menu" id="ch-menu" aria-label={STORE_UI.a11y.menu}>
                {NAV.map((n) => (
                    <a key={n.label} href={n.href} data-menu-link>
                        {n.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}

export function Hero() {
    return (
        <section className="ch-hero" data-hero-sec aria-labelledby="ch-hero-t">
            <div className="bg" data-parallax>
                <video data-video muted loop playsInline preload="auto" poster={HERO.poster} aria-hidden="true">
                    <source src={HERO.video} type="video/mp4" />
                </video>
            </div>
            <div className="contents">
                <div className="text">
                    <h1 id="ch-hero-t" {...fxProps({ fx: "word", y: 64 })}>
                        <Words text={HERO.title} />
                    </h1>
                    <div className="row">
                        <p className="lead" {...fxProps({ fx: "line", y: 20, start: 0.3 })}>
                            <Words text={HERO.lead} />
                        </p>
                        <a className="next" href={HERO.next.href} data-rise={30} data-delay={0.35}>
                            <span className="k">{HERO.next.label}</span>
                            <span className="v">{HERO.next.when}</span>
                            <span className="v">{HERO.next.where}</span>
                        </a>
                        <Btn href={HERO.cta.href} rise={{ y: 51, delay: 0.25 }}>
                            {HERO.cta.label}
                        </Btn>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Featured() {
    return (
        <section className="ch-sec wide ch-featured" id="featured" aria-labelledby="ch-featured-t">
            <div className="head">
                <h2 id="ch-featured-t">{FEATURED.title}</h2>
                <a className="more-link" href={FEATURED.link.href}>
                    {FEATURED.link.label}
                </a>
            </div>
            <div className="ch-grid">
                {FEATURED.products.map((p) => (
                    <ProductCard key={p.slug} p={p} sizes={CARD_SIZES} />
                ))}
            </div>
        </section>
    );
}

/** Sepatu + panduan ukuran: foto besar di kiri, tabel panjang kaki ke nomor di kanan. */
export function Fit() {
    return (
        <section className="ch-sec ch-fit" id="ukuran" aria-labelledby="ch-fit-t">
            <div className="pic">
                <Image src={FIT.image} alt={FIT.imageAlt} fill sizes="(max-width: 809.98px) 100vw, 560px" />
            </div>
            <div className="copy">
                <h2 id="ch-fit-t">{FIT.title}</h2>
                <p className="body">{FIT.body}</p>
                <table>
                    <caption className="sr">{FIT.table.caption}</caption>
                    <thead>
                        <tr>
                            {FIT.table.head.map((h) => (
                                <th key={h} scope="col">
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {FIT.table.rows.map((r) => (
                            <tr key={r[0]}>
                                {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="note">{FIT.note}</p>
                <ShopShoesBtn>{FIT.cta.label}</ShopShoesBtn>
            </div>
        </section>
    );
}

function Stars({ n }: { n: number }) {
    return (
        <span className="stars" role="img" aria-label={STORE_UI.a11y.stars(n)}>
            {Array.from({ length: 5 }, (_, i) => (i < n ? <I.Star key={i} /> : <I.StarOutline key={i} />))}
        </span>
    );
}

export function Testimonials() {
    const items = TESTIMONIALS.items;
    return (
        <section className="ch-sec ch-testi" id="testimonials" data-club-trigger aria-labelledby="ch-testi-t">
            <h2 id="ch-testi-t">{TESTIMONIALS.title}</h2>
            <div className="ch-reviews" data-reviews>
                <div className="track" data-reviews-track>
                    {items.map((r) => (
                        <article className="review" key={r.user} aria-label={STORE_UI.a11y.review(r.user)}>
                            <div className="pic">
                                <Image src={r.image} alt="" fill sizes="(max-width: 809.98px) 92vw, 356px" />
                            </div>
                            <div className="txt">
                                <div className="user">
                                    <p>{r.user}</p>
                                    <Stars n={r.rating} />
                                </div>
                                <h3>{r.text}</h3>
                            </div>
                        </article>
                    ))}
                </div>
                <button type="button" className="arrow prev" aria-label={STORE_UI.a11y.prev} data-reviews-prev>
                    <I.Chevron dir="left" />
                </button>
                <button type="button" className="arrow next" aria-label={STORE_UI.a11y.next} data-reviews-next>
                    <I.Chevron dir="right" />
                </button>
                <div className="dots">
                    {items.map((r, i) => (
                        <button type="button" key={r.user} aria-label={STORE_UI.a11y.dot(i + 1)} aria-current={i === 0 ? "true" : undefined} data-reviews-dot={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/** Jadwal lari bareng: pita hitam penuh, tabel jadwal di kiri, foto car free day di kanan. */
export function Runs() {
    return (
        <section className="ch-runs" id="lari-bareng" aria-labelledby="ch-runs-t">
            <div className="in">
                <div className="copy">
                    <h2 id="ch-runs-t">{RUNS.title}</h2>
                    <p className="body">{RUNS.body}</p>
                    <table>
                        <thead className="sr">
                            <tr>
                                {RUNS.head.map((h) => (
                                    <th key={h} scope="col">
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {RUNS.rows.map((r) => (
                                <tr key={r.day}>
                                    <th scope="row">
                                        <span className="day">{r.day}</span>
                                        <span className="time">{r.time}</span>
                                    </th>
                                    <td>
                                        <span className="place">{r.place}</span>
                                        <span className="plan">{r.plan}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className="note">{RUNS.note}</p>
                </div>
                <div className="pic">
                    <Image src={RUNS.image} alt={RUNS.imageAlt} fill sizes="(max-width: 809.98px) 100vw, 480px" />
                </div>
            </div>
        </section>
    );
}

function EmailForm({ className }: { className: string }) {
    return (
        <form className={className} action="#" data-club-form>
            <label>
                <span className="sr">Email</span>
                <input type="email" name="email" placeholder={CLUB.placeholder} required autoComplete="email" />
            </label>
            <button type="submit">{CLUB.submit}</button>
        </form>
    );
}

const SOCIAL_ICON = { instagram: I.Instagram, tiktok: I.Tiktok, youtube: I.Youtube } as const;

export function Footer() {
    return (
        <footer className="ch-foot" id="footer">
            <div className="content">
                <div className="brand">
                    <Logo />
                    <address>
                        {FOOTER.store.map((l) => (
                            <span key={l}>{l}</span>
                        ))}
                    </address>
                </div>
                <div className="groups">
                    {FOOTER.groups.map((g) => (
                        <div className="group" key={g.title}>
                            <h3>{g.title}</h3>
                            <nav aria-label={g.title}>
                                {g.links.map((l) => (
                                    <a key={l.label} href={l.href}>
                                        {l.label}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    ))}
                    <div className="group club">
                        <h3>{FOOTER.club}</h3>
                        <EmailForm className="ch-mail" />
                    </div>
                </div>
            </div>
            <div className="bottom">
                <p className="wordmark" aria-hidden="true">
                    {FOOTER.wordmark}
                </p>
                <div className="legal">
                    <p>{FOOTER.copyright}</p>
                    <div className="socials">
                        {FOOTER.socials.map((s) => {
                            const Icon = SOCIAL_ICON[s.id as keyof typeof SOCIAL_ICON];
                            return (
                                <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                                    <Icon />
                                </a>
                            );
                        })}
                    </div>
                    <p>{FOOTER.tagline}</p>
                </div>
            </div>
        </footer>
    );
}

/** Pop-up "Gabung klub": muncul sekali ketika bagian ulasan masuk layar. */
export function ClubModal() {
    return (
        <div className="ch-club" data-club hidden>
            <div className="box" role="dialog" aria-modal="true" aria-labelledby="ch-club-t" tabIndex={-1}>
                <div className="content">
                    <div className="head">
                        <h2 id="ch-club-t">{CLUB.title}</h2>
                        <p>{CLUB.offer}</p>
                    </div>
                    <EmailForm className="ch-mail stack" />
                </div>
                <div className="pic">
                    <Image src={CLUB.image} alt="" fill sizes="(max-width: 809.98px) 300px, 352px" />
                    <button type="button" className="x" aria-label={CLUB.close} data-club-close>
                        <I.Close />
                    </button>
                </div>
            </div>
        </div>
    );
}
