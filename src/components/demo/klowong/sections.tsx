import Image from "next/image";
import { CARE, FOOTER, HERO, TECHNIQUES, WORKSHOP, rupiah } from "@/demo/klowong/content";
import { ClothLoupe } from "./loupe";

function Specs({ rows, className = "" }: { rows: { k: string; v: string }[]; className?: string }) {
    return (
        <dl className={`kw-specs ${className}`}>
            {rows.map((r) => (
                <div key={r.k}>
                    <dt>{r.k}</dt>
                    <dd>{r.v}</dd>
                </div>
            ))}
        </dl>
    );
}

export function Hero() {
    const c = HERO.cloth;
    return (
        <section className="kw-hero" aria-labelledby="kw-hero-h">
            <div className="kw-wrap kw-hero-grid">
                <div className="kw-hero-text">
                    <h1 id="kw-hero-h" className="kw-rise">
                        {HERO.title}
                    </h1>
                    <p className="kw-hero-lead kw-rise" style={{ "--d": "120ms" } as React.CSSProperties}>
                        {HERO.lead}
                    </p>
                    <div className="kw-hero-actions kw-rise" style={{ "--d": "220ms" } as React.CSSProperties}>
                        <a className="kw-btn" href={HERO.cta.href}>
                            {HERO.cta.label}
                        </a>
                        <a className="kw-link" href={HERO.link.href}>
                            {HERO.link.label}
                        </a>
                    </div>
                </div>
                <div className="kw-hero-cloth">
                    <ClothLoupe src={c.image} alt={c.alt} start={c.loupeStart} zoom={c.zoom} hint={c.hint} hintTouch={c.hintTouch} />
                </div>
                <Specs rows={c.specs} className="kw-hero-specs" />
            </div>
        </section>
    );
}

export function Techniques() {
    return (
        <section className="kw-sec kw-tech" id="teknik" aria-labelledby="kw-tech-h">
            <div className="kw-wrap">
                <div className="kw-sec-head">
                    <h2 id="kw-tech-h">{TECHNIQUES.title}</h2>
                    <p className="kw-lead">{TECHNIQUES.lead}</p>
                </div>
                <div className="kw-tech-rows">
                    {TECHNIQUES.rows.map((r) => (
                        <article key={r.name} className="kw-tech-row">
                            <div className="kw-tech-img">
                                <Image src={r.image} alt={r.alt} fill sizes="(max-width: 800px) 100vw, 420px" />
                            </div>
                            <div className="kw-tech-body">
                                <h3>{r.name}</h3>
                                <p>{r.how}</p>
                                <Specs rows={r.specs} />
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Care() {
    return (
        <section className="kw-care" id="perawatan" aria-labelledby="kw-care-h">
            <div className="kw-wrap kw-care-grid">
                <div className="kw-care-head">
                    <h2 id="kw-care-h">{CARE.title}</h2>
                    <p>{CARE.lead}</p>
                    <div className="kw-care-product">
                        <p className="kw-care-pname">{CARE.product.name}</p>
                        <p className="kw-care-pnote">{CARE.product.note}</p>
                        <p className="kw-price">{rupiah(CARE.product.price)}</p>
                    </div>
                </div>
                <dl className="kw-care-list">
                    {CARE.items.map((i) => (
                        <div key={i.k}>
                            <dt>{i.k}</dt>
                            <dd>{i.v}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

export function Workshop() {
    return (
        <section className="kw-sec kw-shop-visit" id="bengkel" aria-labelledby="kw-visit-h">
            <div className="kw-wrap kw-visit-grid">
                <div className="kw-visit-img">
                    <Image src={WORKSHOP.image} alt={WORKSHOP.alt} fill sizes="(max-width: 900px) 100vw, 560px" />
                </div>
                <div className="kw-visit-body">
                    <h2 id="kw-visit-h">{WORKSHOP.title}</h2>
                    <p className="kw-lead">{WORKSHOP.lead}</p>
                    <Specs rows={WORKSHOP.rows} className="kw-visit-specs" />
                    <a className="kw-btn" href={WORKSHOP.cta.href}>
                        {WORKSHOP.cta.label}
                    </a>
                </div>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="kw-foot">
            <div className="kw-wrap kw-foot-grid">
                <div className="kw-foot-brand">
                    <p className="kw-mark">Klowong</p>
                    <p>{FOOTER.blurb}</p>
                </div>
                {FOOTER.cols.map((c) => (
                    <nav key={c.title} aria-label={c.title}>
                        <p className="kw-foot-title">{c.title}</p>
                        <ul>
                            {c.links.map((l) => (
                                <li key={l}>
                                    <a href="#top">{l}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>
            <p className="kw-wrap kw-foot-note">{FOOTER.note}</p>
        </footer>
    );
}
