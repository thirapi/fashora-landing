"use client";

import Image from "next/image";
import { createContext, useContext, useState } from "react";
import { CLOTHS, NAV, SHOP, rupiah, type Technique } from "@/demo/klowong/content";

// Bagian interaktif toko: isi tas (hanya hitungan, demo), menu ponsel, dan filter kain.

type Bag = { ids: string[]; toggle: (id: string) => void };
const BagCtx = createContext<Bag>({ ids: [], toggle: () => {} });

export function BagProvider({ children }: { children: React.ReactNode }) {
    const [ids, setIds] = useState<string[]>([]);
    const toggle = (id: string) => setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
    return <BagCtx.Provider value={{ ids, toggle }}>{children}</BagCtx.Provider>;
}

export function Header() {
    const { ids } = useContext(BagCtx);
    const [open, setOpen] = useState(false);
    return (
        <header className="kw-head">
            <div className="kw-wrap kw-head-row">
                <a href="#top" className="kw-mark">
                    Klowong
                </a>
                <nav className="kw-nav" aria-label="Utama">
                    {NAV.map((n) => (
                        <a key={n.href} href={n.href}>
                            {n.label}
                        </a>
                    ))}
                </nav>
                <div className="kw-head-tools">
                    <a href="#kain" className="kw-bag">
                        Tas <span className="kw-num">{ids.length}</span>
                    </a>
                    <button type="button" className="kw-menu-btn" aria-expanded={open} aria-controls="kw-menu" onClick={() => setOpen((o) => !o)}>
                        {open ? "Tutup" : "Menu"}
                    </button>
                </div>
            </div>
            <nav id="kw-menu" className="kw-menu" data-open={open} aria-label="Menu ponsel">
                {NAV.map((n) => (
                    <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
                        {n.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}

type Filter = (typeof SHOP.filters)[number];

export function Shop() {
    const { ids, toggle } = useContext(BagCtx);
    const [filter, setFilter] = useState<Filter>("Semua");
    const count = (f: Filter) => (f === "Semua" ? CLOTHS.length : CLOTHS.filter((c) => c.technique === (f as Technique)).length);
    const list = filter === "Semua" ? CLOTHS : CLOTHS.filter((c) => c.technique === filter);

    return (
        <section className="kw-sec kw-shop" id="kain" aria-labelledby="kw-shop-h">
            <div className="kw-wrap">
                <div className="kw-shop-head">
                    <h2 id="kw-shop-h">{SHOP.title}</h2>
                    <p className="kw-lead">{SHOP.lead}</p>
                </div>
                <div className="kw-filters" role="group" aria-label="Saring menurut teknik">
                    {SHOP.filters.map((f) => (
                        <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                            {f} <span className="kw-num">{count(f)}</span>
                        </button>
                    ))}
                </div>
                <ul className="kw-grid">
                    {list.map((c) => {
                        const inBag = ids.includes(c.id);
                        return (
                            <li key={c.id} className="kw-card" data-sold={c.sold ? "" : undefined}>
                                <div className="kw-card-img">
                                    <Image src={c.image} alt={c.alt} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 290px" />
                                </div>
                                <div className="kw-card-body">
                                    <p className="kw-card-tech">{c.technique}</p>
                                    <h3>{c.name}</h3>
                                    <p className="kw-card-detail">{c.detail}</p>
                                    <p className="kw-card-size">{c.size}</p>
                                    {c.sold ? (
                                        <p className="kw-card-sold">{c.sold}</p>
                                    ) : (
                                        <div className="kw-card-buy">
                                            <span className="kw-price">{rupiah(c.price)}</span>
                                            <button type="button" aria-pressed={inBag} onClick={() => toggle(c.id)} aria-label={`${inBag ? SHOP.added : SHOP.add}: ${c.name}`}>
                                                {inBag ? SHOP.added : SHOP.add}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
