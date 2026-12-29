import Image from "next/image";
import type { ReactNode } from "react";
import { WaLink } from "@/components/wa-link";
import { rich } from "@/lib/rich";
import { formatWhatsapp } from "@/lib/whatsapp";
import { APP_SCREEN, BRAND, PROCESS, DESK_SCREEN, CLOSE, DESIGNS, FAQ, FILM, FOOTER, HERO, HOW, img, NAV, NAV_CTA, PRICING, STICKY, WA, WANTED, WHY } from "@/velo/content";
import * as I from "@/components/velo/icons";

// Bagian halaman /v2. Semua statis (server component); gerak & interaksi ditambahkan oleh velo-motion.tsx lewat data-attribute.
// Tombol WhatsApp memakai WaLink (data-cta dibaca Tracker).

/** Logo horizontal Fashora: monogram F. (satu garis + titik) menggantikan huruf F, lalu ASHORA dalam Amarna.
 *  Konstruksi dari Brand Identity 2026: tebal garis = modul x (50 unit). `tone`: "grad" (latar terang, gradasi
 *  hitam ke crimson, titik hitam, kata crimson) atau "white" (latar Burgundy/hitam/foto). */
export function Logo({ big, tone = "grad" }: { big?: boolean; tone?: "grad" | "white" }) {
    const id = `fm-${tone}${big ? "-b" : ""}`;
    const stroke = tone === "white" ? "#fff" : `url(#${id})`;
    return (
        <a className={`vl-logo ${tone}${big ? " big" : ""}`} href="#top" translate="no" aria-label={`${BRAND}, ke atas`}>
            <svg viewBox="0 13 1290 435" aria-hidden="true">
                {tone === "grad" && (
                    <defs>
                        <linearGradient id={id} x1="0" y1="13" x2="0" y2="448" gradientUnits="userSpaceOnUse">
                            <stop offset=".12" stopColor="#000" />
                            <stop offset="1" stopColor="#B3264F" />
                        </linearGradient>
                    </defs>
                )}
                <path d="M25 423V83A45 45 0 0 1 70 38H302A45 45 0 0 1 302 128H151A51 51 0 0 0 151 230H257" fill="none" stroke={stroke} strokeWidth="50" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="330" cy="228" r="27" fill={tone === "white" ? "#fff" : "#000"} />
                <text x="402" y="299">ASHORA</text>
            </svg>
        </a>
    );
}

function Wa({ cta, message, number, children, className = "vl-btn" }: { cta: string; message: string; number: string; children: ReactNode; className?: string }) {
    return (
        <WaLink className={className} message={message} cta={cta} number={number} icon>
            {children}
        </WaLink>
    );
}

export function Header({ number }: { number: string }) {
    return (
        <header className="vl-top" data-top>
            <div className="bar">
                <Logo />
                <nav aria-label="Bagian halaman">
                    {NAV.map((n) => (
                        <a key={n.href} href={n.href}>
                            {n.label}
                        </a>
                    ))}
                </nav>
                <Wa cta="top" message={WA.hero} number={number} className="vl-btn sm">
                    {NAV_CTA}
                </Wa>
            </div>
        </header>
    );
}

/** Ponsel berisi contoh toko online klien, dibangun dengan HTML (bukan screenshot). */
export function Phone({ className = "", preload }: { className?: string; preload?: boolean }) {
    return (
        <div className={`vl-phone ${className}`}>
            <div className="screen">
                <div className="status" aria-hidden="true">
                    <span>9:41</span>
                    <i className="island" />
                    <span className="sys">
                        <I.Signal />
                        <I.Battery />
                    </span>
                </div>
                <div className="appbar" aria-hidden="true">
                    <I.Menu />
                    <span className="store">{APP_SCREEN.store}</span>
                    <span className="acts">
                        <I.HeartLine />
                        <I.Bag />
                    </span>
                </div>
                <ul className="tabs" aria-hidden="true">
                    {APP_SCREEN.tabs.map((t, i) => (
                        <li key={t} className={i === 0 ? "on" : undefined}>
                            {t}
                        </li>
                    ))}
                </ul>
                <figure className="edit">
                    <Image src={img(APP_SCREEN.edit.img)} alt={`Foto koleksi ${APP_SCREEN.edit.title}`} width={683} height={1024} sizes="320px" preload={preload} />
                    <figcaption>
                        <small>{APP_SCREEN.edit.kicker}</small>
                        {APP_SCREEN.edit.title}
                    </figcaption>
                </figure>
                <div className="newin">
                    <b>{APP_SCREEN.newIn}</b>
                    <small>{APP_SCREEN.viewAll}</small>
                </div>
                <ul className="items">
                    {APP_SCREEN.items.map((it) => (
                        <li key={it.name}>
                            <Image src={img(it.img)} alt={it.name} width={683} height={1024} sizes="160px" />
                            <small>{it.house}</small>
                            <span>{it.name}</span>
                            <b>{it.price}</b>
                        </li>
                    ))}
                </ul>
                <div className="dock" aria-hidden="true">
                    <I.Home />
                    <I.Search />
                    <I.HeartLine />
                    <I.Bag />
                    <I.User />
                </div>
            </div>
        </div>
    );
}

/** Tampilan desktop toko yang sama dengan ponsel. Ukuran di CSS memakai em yang mengikuti lebar bingkai (container query). */
export function Desktop({ preload }: { preload?: boolean }) {
    return (
        <div className="vl-desk" aria-hidden="true">
            <div className="win">
                <div className="chrome">
                    <i />
                    <i />
                    <i />
                    <span className="url">{DESK_SCREEN.url}</span>
                </div>
                <div className="site">
                    <div className="nav">
                        <b>{APP_SCREEN.store}</b>
                        <span className="links">
                            {DESK_SCREEN.nav.map((n, i) => (
                                <span key={n} className={i === 0 ? "on" : undefined}>
                                    {n}
                                </span>
                            ))}
                        </span>
                        <span className="acts">
                            <I.Search />
                            <I.HeartLine />
                            <I.Bag />
                        </span>
                    </div>
                    <div className="banner">
                        <div className="txt">
                            <small>{DESK_SCREEN.hero.kicker}</small>
                            <b>{DESK_SCREEN.hero.title}</b>
                            <span className="btn">{DESK_SCREEN.hero.cta}</span>
                        </div>
                        <Image src={img(DESK_SCREEN.hero.img)} alt="" width={683} height={1024} sizes="420px" preload={preload} />
                    </div>
                    <div className="row">
                        <b>{APP_SCREEN.newIn}</b>
                        <small>{APP_SCREEN.viewAll}</small>
                    </div>
                    <ul className="grid">
                        {DESK_SCREEN.items.map((it) => (
                            <li key={it.name}>
                                <Image src={img(it.img)} alt="" width={683} height={1024} sizes="180px" />
                                <span>{it.name}</span>
                                <b>{it.price}</b>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

/** Toko yang sama di desktop dan ponsel: desktop di belakang, ponsel menumpuk di kanan bawah. */
export function Devices({ hero }: { hero?: boolean }) {
    return (
        <div className={hero ? "vl-devices hero" : "vl-devices"}>
            <Desktop preload={hero} />
            <div className="tilt" data-tilt={hero ? "" : undefined}>
                <Phone preload={hero} />
            </div>
        </div>
    );
}

export function Hero({ number }: { number: string }) {
    return (
        <section className="vl-hero" data-hero>
            <div className="objects" aria-hidden="true">
                {/* Tiga lapis agar gerak tidak saling menimpa: luar = parallax scroll, tengah = animasi masuk, gambar = goyang pelan (CSS). */}
                {HERO.objects.map((o) => (
                    <span key={o.src} className="obj" data-float={o.depth} style={{ left: `${o.x}%`, top: `${o.y}%`, width: o.w }}>
                        <span className="in">
                            <Image src={img(o.src)} alt="" width={256} height={256} style={{ rotate: `${o.r}deg` }} loading="eager" />
                        </span>
                    </span>
                ))}
            </div>
            <div className="vl-wrap copy">
                <h1 data-split>
                    {HERO.title.split(" ").map((w, i) => (
                        <span key={i} className="wm">
                            <span className="w">{w}</span>
                        </span>
                    ))}
                </h1>
                <p className="lead">{HERO.lead}</p>
                <div className="acts">
                    <Wa cta="hero" message={WA.hero} number={number}>
                        {HERO.cta}
                    </Wa>
                    <a className="film-link" href="#film">
                        <span className="dot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg></span>
                        {FILM.heroLink}
                    </a>
                </div>
            </div>
            <div className="stage">
                <ul className="chats">
                    {HERO.cards.map((c) => (
                        <li key={c.from} className={c.side} style={{ ["--y" as string]: `${c.y}%` }} data-chat>
                            <small>{c.from}</small>
                            <p>{c.text}</p>
                            <Image className="av" src={img(c.avatar)} alt="" width={60} height={60} />
                        </li>
                    ))}
                </ul>
                <Devices hero />
            </div>
        </section>
    );
}

export function Wanted() {
    const card = (p: (typeof WANTED.items)[number], hidden: boolean) => (
        <li key={p.name} aria-hidden={hidden || undefined}>
            <span className="card">
                <span className="pic">
                    <Image src={img(p.img)} alt={hidden ? "" : p.name} width={775} height={1024} sizes="240px" />
                </span>
                <span className="meta">
                    <b>{p.name}</b>
                    <small>{p.house}</small>
                    <b className="price">{p.price}</b>
                </span>
            </span>
        </li>
    );
    return (
        <section className="vl-sec vl-wanted">
            <div className="vl-wrap head-split">
                <h2>{WANTED.title}</h2>
                <p>{WANTED.lead}</p>
            </div>
            <div className="rail">
                <ul className="track">
                    {WANTED.items.map((p) => card(p, false))}
                    {WANTED.items.map((p) => card(p, true))}
                </ul>
            </div>
            <p className="vl-wrap vl-fine">{WANTED.note}</p>
        </section>
    );
}

function Head({ title, lead }: { title: string; lead: string }) {
    return (
        <div className="vl-head">
            <h2>{title}</h2>
            <p>{lead}</p>
        </div>
    );
}

export function Why() {
    const { size, report } = WHY;
    const first = size.sizes.find((s) => s.stock > 0) ?? size.sizes[0];
    return (
        <section className="vl-sec">
            <div className="vl-wrap">
                <Head title={WHY.title} lead={WHY.lead} />
                <ul className="vl-why two">
                    <li>
                        <div className="art">
                            <div className="sizer" data-sizer>
                                <div className="top">
                                    <span className="thumb" aria-hidden="true">
                                        <I.Bag />
                                    </span>
                                    <span>
                                        <b>{size.product}</b>
                                        <small>{size.price}</small>
                                    </span>
                                </div>
                                <small className="lbl">{size.label}</small>
                                <div className="sizes" role="group" aria-label={size.label}>
                                    {size.sizes.map((s) => (
                                        <button
                                            key={s.s}
                                            type="button"
                                            data-size={size.stockLabel(s.stock)}
                                            aria-pressed={s.s === first.s}
                                            className={s.stock === 0 ? "out" : s.stock <= 2 ? "low" : undefined}
                                        >
                                            {s.s}
                                        </button>
                                    ))}
                                </div>
                                <p className="stock" data-size-stock aria-live="polite">
                                    {size.stockLabel(first.stock)}
                                </p>
                                <span className="vl-btn block" aria-hidden="true" data-size-cta>
                                    {size.cta}
                                </span>
                            </div>
                        </div>
                        <h3>{size.t}</h3>
                        <p>{size.d}</p>
                    </li>
                    <li>
                        <div className="art">
                            <div className="report">
                                <small>{report.head}</small>
                                <dl>
                                    {report.rows.map((r) => (
                                        <div key={r.k}>
                                            <dt>{r.k}</dt>
                                            <dd>{r.v}</dd>
                                        </div>
                                    ))}
                                    <div className="total">
                                        <dt>{report.total.k}</dt>
                                        <dd>{report.total.v}</dd>
                                    </div>
                                </dl>
                                <div className="bar" aria-hidden="true" data-bar>
                                    {report.bar.map((v, i) => (
                                        <i key={i} style={{ flexGrow: v }} />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <h3>{report.t}</h3>
                        <p>{report.d}</p>
                    </li>
                </ul>
            </div>
        </section>
    );
}

export function How() {
    return (
        <section className="vl-sec" id="cara-kerja">
            <div className="vl-wrap">
                <Head title={HOW.title} lead={HOW.lead} />
                <ol className="vl-how">
                    {HOW.steps.map((s, i) => (
                        <li key={s.t} className={i % 2 ? "flip" : undefined} data-stack>
                            <div className="text">
                                <h3>{s.t}</h3>
                                <p>{s.d}</p>
                                <ul>
                                    {s.points.map((p) => (
                                        <li key={p}>
                                            <I.CheckDot />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                                {s.note && <small className="note">{s.note}</small>}
                            </div>
                            <div className="shot">
                                <div className="screen-card" data-lift>
                                    <Image src={s.img} alt={s.alt} sizes="(min-width: 960px) 560px, 100vw" placeholder="blur" />
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export function Pricing({ number }: { number: string }) {
    return (
        <section className="vl-sec" id="harga">
            <div className="vl-wrap">
                <Head title={PRICING.title} lead={PRICING.lead} />
                <div className="vl-plans">
                    {PRICING.plans.map((p) => (
                        <div key={p.name} className={p.featured ? "plan hot" : "plan"}>
                            <p className="name">
                                {p.name}
                            </p>
                            <p className="price">
                                {p.price}
                                <small>{p.unit}</small>
                            </p>
                            <p className="d">{p.d}</p>
                            <ul>
                                {p.items.map((it) => (
                                    <li key={it}>
                                        <I.Check />
                                        {it}
                                    </li>
                                ))}
                            </ul>
                            <Wa cta={p.ctaId} message={p.message} number={number} className={p.featured ? "vl-btn block light" : "vl-btn block ghost"}>
                                {p.cta}
                            </Wa>
                        </div>
                    ))}
                </div>
                <div className="vl-team">
                    <h3>{PROCESS.teamTitle}</h3>
                    <ul>
                        {PROCESS.team.map((t) => (
                            <li key={t}>
                                <I.Check />
                                {t}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="vl-process">
                    <div>
                        <h3>{PROCESS.title}</h3>
                        <div className="track" data-weeks>
                            <i className="rail" aria-hidden="true">
                                <i data-rail />
                            </i>
                            <ol className="weeks">
                                {PROCESS.steps.map((s, i) => (
                                    <li key={s.t} data-step>
                                        <span className="n">{i + 1}</span>
                                        <small>{s.when}</small>
                                        <b>{s.t}</b>
                                        <p>{s.d}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                    <div className="needs">
                        <h3>{PROCESS.needsTitle}</h3>
                        <ul>
                            {PROCESS.needs.map((t) => (
                                <li key={t}>
                                    <I.CheckDot />
                                    {t}
                                </li>
                            ))}
                        </ul>
                        <p className="aside">{PROCESS.needsNote}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Designs({ number }: { number: string }) {
    return (
        <section className="vl-sec" id="desain">
            <div className="vl-wrap">
                <Head title={DESIGNS.title} lead={DESIGNS.lead} />
                <ul className={DESIGNS.items.length % 2 === 0 ? "vl-looks two demos" : "vl-looks demos"}>
                    {DESIGNS.items.map((d) => {
                        const body = (
                            <>
                                <figure>
                                    <Image src={d.img} alt={`Contoh desain ${d.name}`} sizes="(min-width: 960px) 560px, 100vw" placeholder="blur" />
                                </figure>
                                <p className="cap">
                                    <b>{d.name}</b>
                                    <span>{d.kind}</span>
                                    {d.demo && (
                                        <em>
                                            {DESIGNS.demoLabel}
                                            <I.Arrow />
                                        </em>
                                    )}
                                </p>
                                <p className="desc">{d.desc}</p>
                            </>
                        );
                        return (
                            <li key={d.name}>
                                {d.demo ? (
                                    <a href={d.demo} target="_blank" rel="noopener noreferrer" aria-label={`${DESIGNS.demoLabel} ${d.name} (tab baru)`}>
                                        {body}
                                    </a>
                                ) : (
                                    body
                                )}
                            </li>
                        );
                    })}
                </ul>
                <p className="vl-fine center">{DESIGNS.note}</p>
                <div className="vl-center">
                    <Wa cta="template" message={WA.template} number={number}>
                        {DESIGNS.cta}
                    </Wa>
                </div>
            </div>
        </section>
    );
}

export function Faq() {
    return (
        <section className="vl-sec" id="tanya">
            <div className="vl-wrap">
                <Head title={FAQ.title} lead={FAQ.lead} />
                <div className="vl-faq">
                    {FAQ.items.map((f, i) => (
                        <details key={f.q} name="faq" open={i === 0}>
                            <summary>
                                {f.q}
                                <I.Plus />
                            </summary>
                            <div className="a">
                                <p>{rich(f.a)}</p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Close({ number }: { number: string }) {
    return (
        <section className="vl-sec">
            <div className="vl-wrap">
                <div className="vl-close">
                    <div className="copy">
                        <h2>
                            {CLOSE.title.map((l) => (
                                <span key={l} className="line">
                                    {l}
                                </span>
                            ))}
                        </h2>
                        <p className="lead">{CLOSE.lead}</p>
                        <Wa cta="final" message={WA.final} number={number} className="vl-btn light">
                            {CLOSE.cta}
                        </Wa>
                        <div className="contact">
                            <span>
                                <small>{CLOSE.contactLabel}</small>
                                <b>{CLOSE.team}</b>
                                <a href={`https://wa.me/${number}`} target="_blank" rel="noopener" data-cta="final-number">
                                    WhatsApp {formatWhatsapp(number)}
                                </a>
                            </span>
                        </div>
                    </div>
                    <div className="peek">
                        <Devices />
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="vl-foot">
            <div className="vl-wrap">
                <div className="row">
                    <Logo big />
                    <nav aria-label="Footer">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href}>
                                {n.label}
                            </a>
                        ))}
                    </nav>
                </div>
                <div className="row fine">
                    <small>{FOOTER.copy}</small>
                </div>
            </div>
        </footer>
    );
}

/** Bar WhatsApp di bawah layar HP; disembunyikan selama hero terlihat (diatur velo-motion). */
export function Sticky({ number }: { number: string }) {
    return (
        <div className="vl-sticky" data-sticky>
            <b>{STICKY.title}</b>
            <Wa cta="sticky" message={WA.hero} number={number} className="vl-btn sm">
                {STICKY.label}
            </Wa>
        </div>
    );
}
