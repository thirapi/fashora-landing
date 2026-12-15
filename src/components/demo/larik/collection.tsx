"use client";

import Image from "next/image";
import { useState } from "react";
import { FILTERS, PRODUCTS, rupiah, type Technique } from "@/demo/larik/content";

// Grid kain dengan saring teknik. Tanpa JS semua kain tetap tampil (state awal "Semua").

type Filter = "Semua" | Technique;

export function CollectionGrid() {
    const [filter, setFilter] = useState<Filter>("Semua");
    const shown = filter === "Semua" ? PRODUCTS : PRODUCTS.filter((p) => p.technique === filter);

    return (
        <>
            <div className="lk-filters" role="group" aria-label="Saring menurut teknik">
                {FILTERS.map((f) => {
                    const count = f === "Semua" ? PRODUCTS.length : PRODUCTS.filter((p) => p.technique === f).length;
                    return (
                        <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                            {f}
                            <span className="n">{count}</span>
                        </button>
                    );
                })}
            </div>

            <ul className="lk-grid" data-feature={filter === "Semua" ? "" : undefined}>
                {shown.map((p, i) => (
                    <li key={p.slug} className="lk-card">
                        <a href="#kain" aria-label={`${p.name}, batik ${p.technique.toLowerCase()}, ${rupiah(p.price)}`}>
                            <div className="ph">
                                <Image src={p.img} alt="" fill sizes={i === 0 && filter === "Semua" ? "(min-width: 1100px) 620px, (min-width: 720px) 33vw, 50vw" : "(min-width: 1100px) 300px, (min-width: 720px) 33vw, 50vw"} />
                                {p.note ? <span className="tag">{p.note}</span> : null}
                            </div>
                            <div className="meta">
                                <span className="no">No. {p.no}</span>
                                <h3>{p.name}</h3>
                                <p className="spec">
                                    {p.technique}, {p.dye.toLowerCase()}
                                </p>
                                <p className="spec dim">
                                    {p.form}, {p.size}
                                </p>
                                <p className="price">{rupiah(p.price)}</p>
                            </div>
                        </a>
                    </li>
                ))}
                {filter === "Semua" ? (
                    <li className="lk-order">
                        <p>Ingin motif yang tidak ada di sini?</p>
                        <span>Kain tulis bisa dipesan khusus mulai Rp 2.400.000, dikerjakan 6–8 minggu.</span>
                        <a className="lk-link" href="#kunjungi">
                            Pesan lewat WhatsApp
                        </a>
                    </li>
                ) : null}
            </ul>
        </>
    );
}
