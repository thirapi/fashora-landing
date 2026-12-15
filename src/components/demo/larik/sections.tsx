import Image from "next/image";
import { CollectionGrid } from "@/components/demo/larik/collection";
import { MenuClose } from "@/components/demo/larik/menu-close";
import {
    ANNOUNCE,
    BRAND,
    CARE,
    COLLECTION,
    FOOTER,
    HERO,
    MOTIFS,
    NAV,
    PRODUCTS,
    TAILOR,
    TECHNIQUES,
    VISIT,
    rupiah,
} from "@/demo/larik/content";

// Bagian beranda demo Larik. Semua server component kecuali grid koleksi (saring teknik).
// Menu ponsel memakai <details>, jadi tetap jalan tanpa JS.

export function Header() {
    return (
        <>
            <p className="lk-announce">{ANNOUNCE}</p>
            <header className="lk-top">
                <div className="lk-wrap bar">
                    <a className="lk-logo" href="#top" translate="no">
                        {BRAND}
                    </a>
                    <nav className="links" aria-label="Utama">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href}>
                                {n.label}
                            </a>
                        ))}
                    </nav>
                    <div className="tools">
                        <a href="#kain" className="bag">
                            Tas <span>(0)</span>
                        </a>
                        <details className="lk-menu">
                            <summary aria-label="Buka menu">
                                <span className="open">Menu</span>
                                <span className="close">Tutup</span>
                            </summary>
                            <nav aria-label="Menu ponsel">
                                {NAV.map((n) => (
                                    <a key={n.href} href={n.href}>
                                        {n.label}
                                    </a>
                                ))}
                            </nav>
                        </details>
                        <MenuClose />
                    </div>
                </div>
            </header>
        </>
    );
}

export function Hero() {
    const p = PRODUCTS.find((x) => x.slug === HERO.feature)!;
    return (
        <section className="lk-hero">
            <div className="lk-wrap grid">
                <div className="copy">
                    <h1>
                        {HERO.title[0]}
                        <br />
                        {HERO.title[1]}
                    </h1>
                    <p className="lead">{HERO.lead}</p>
                    <div className="ctas">
                        <a className="lk-btn" href={HERO.primary.href}>
                            {HERO.primary.label}
                        </a>
                        <a className="lk-link" href={HERO.secondary.href}>
                            {HERO.secondary.label}
                        </a>
                    </div>
                </div>
                <figure className="feature">
                    <div className="ph">
                        <Image src={p.img} alt={`Kain batik tulis motif ${p.name}, warna wedel biru gelap dan soga cokelat`} fill priority sizes="(min-width: 900px) 42vw, 100vw" />
                    </div>
                    <figcaption>
                        <span className="no">No. {p.no}</span>
                        <span className="name">{p.name}</span>
                        <span className="spec">
                            {p.technique}, {p.dye.toLowerCase()}, {p.days} hari kerja
                        </span>
                        <span className="price">{rupiah(p.price)}</span>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}

export function Collection() {
    return (
        <section className="lk-collection" id="kain">
            <div className="lk-wrap">
                <div className="lk-head">
                    <h2>
                        {COLLECTION.title}
                    </h2>
                    <p>{COLLECTION.note}</p>
                </div>
                <CollectionGrid />
            </div>
        </section>
    );
}

export function Techniques() {
    return (
        <section className="lk-tech" id="teknik">
            <div className="lk-wrap">
                <div className="lk-head">
                    <h2>{TECHNIQUES.title}</h2>
                    <p>{TECHNIQUES.lead}</p>
                </div>
                <div className="photos">
                    {TECHNIQUES.photos.map((ph) => (
                        <figure key={ph.src}>
                            <div className="ph">
                                <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 720px) 50vw, 100vw" />
                            </div>
                            <figcaption>{ph.caption}</figcaption>
                        </figure>
                    ))}
                </div>
                <div className="table" role="table" aria-label="Perbandingan teknik batik">
                    <div className="row th" role="row">
                        <span role="columnheader">Teknik</span>
                        <span role="columnheader">Alat</span>
                        <span role="columnheader">Lama</span>
                        <span role="columnheader">Kisaran harga</span>
                        <span role="columnheader">Cara mengenali</span>
                    </div>
                    {TECHNIQUES.rows.map((r) => (
                        <div className="row" role="row" key={r.name}>
                            <span role="cell" className="name">
                                {r.name}
                            </span>
                            <span role="cell" data-k="Alat">
                                {r.how}
                            </span>
                            <span role="cell" data-k="Lama">
                                {r.days}
                            </span>
                            <span role="cell" data-k="Harga">
                                {r.price}
                            </span>
                            <span role="cell" className="tell">
                                {r.tell}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Motifs() {
    return (
        <section className="lk-motif" id="motif">
            <div className="lk-wrap">
                <div className="lk-head">
                    <h2>{MOTIFS.title}</h2>
                    <p>{MOTIFS.lead}</p>
                </div>
                <ol className="list">
                    {MOTIFS.items.map((m) => (
                        <li key={m.name}>
                            <div className="sw">
                                <Image src={m.img} alt="" fill sizes="120px" />
                            </div>
                            <h3>{m.name}</h3>
                            <p>{m.text}</p>
                            <a href="#kain" className="count">
                                {m.count} kain tersedia
                            </a>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export function Tailor() {
    return (
        <section className="lk-tailor">
            <div className="ph">
                <Image src={TAILOR.img} alt={TAILOR.alt} fill sizes="100vw" />
            </div>
            <div className="lk-wrap">
                <div className="card">
                    <h2>{TAILOR.title}</h2>
                    <p>{TAILOR.text}</p>
                    <p className="price">{TAILOR.price}</p>
                    <a className="lk-btn light" href={TAILOR.cta.href}>
                        {TAILOR.cta.label}
                    </a>
                </div>
            </div>
        </section>
    );
}

export function Care() {
    return (
        <section className="lk-care" id="rawat">
            <div className="lk-wrap grid">
                <h2>{CARE.title}</h2>
                <ol>
                    {CARE.items.map((c, i) => (
                        <li key={c.t}>
                            <span className="i">{i + 1}</span>
                            <h3>{c.t}</h3>
                            <p>{c.d}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="lk-foot" id="kunjungi">
            <div className="lk-wrap">
                <div className="visit">
                    <h2>{VISIT.title}</h2>
                    <address>
                        {VISIT.address.map((a) => (
                            <span key={a}>{a}</span>
                        ))}
                    </address>
                    <dl className="hours">
                        {VISIT.hours.map((h) => (
                            <div key={h.d}>
                                <dt>{h.d}</dt>
                                <dd>{h.h}</dd>
                            </div>
                        ))}
                    </dl>
                    <ul className="contact">
                        {VISIT.contact.map((c) => (
                            <li key={c.label}>
                                <span>{c.label}</span>
                                <a href={c.href}>{c.value}</a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="cols">
                    {FOOTER.cols.map((c) => (
                        <div key={c.title}>
                            <h3>{c.title}</h3>
                            <ul>
                                {c.links.map((l) => (
                                    <li key={l}>
                                        <a href="#">{l}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="end">
                    <span className="lk-logo big" translate="no">
                        {BRAND}
                    </span>
                    <p>{FOOTER.small}</p>
                </div>
            </div>
        </footer>
    );
}
