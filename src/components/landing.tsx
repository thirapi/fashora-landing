import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { WaLink } from "@/components/wa-link";
import { rich } from "@/lib/rich";
import type { Qa, ShowStep, Template } from "@/content";

// Komponen landing. Semua kelas di bawah .ec (styles/landing.css).
// Statis; gerak ditambahkan oleh components/motion.tsx lewat data-attribute.

export function WaBtn({ message, cta, number, children, size }: { message: string; cta: string; number: string; children: ReactNode; size?: "sm" }) {
    return (
        <WaLink className={size ? `ec-btn ${size}` : "ec-btn"} message={message} cta={cta} number={number} icon>
            {children}
        </WaLink>
    );
}

/** Bingkai browser polos (tanpa perangkat palsu) berisi tangkapan layar asli. */
export function Window({ path, children, typing, className }: { path: string; children: ReactNode; typing?: boolean; className?: string }) {
    return (
        <div className={className ? `ec-win ${className}` : "ec-win"}>
            <div className="bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="url" translate="no">
                    <svg viewBox="0 0 16 16">
                        <path d="M5 7V5a3 3 0 0 1 6 0v2M4 7h8v6H4z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                    <span data-path data-typing={typing ? "" : undefined}>
                        {path}
                    </span>
                </span>
            </div>
            <div className="view">{children}</div>
        </div>
    );
}

export function Shot({ src, alt, priority, sizes = "(min-width: 960px) 720px, 100vw" }: { src: StaticImageData; alt: string; priority?: boolean; sizes?: string }) {
    return <Image src={src} alt={alt} priority={priority} sizes={sizes} placeholder="blur" />;
}

/** Akordeon berbingkai untuk HP. `name` membuat hanya satu item terbuka (browser yang belum mendukung: boleh beberapa). */
export function Acc({ items, name, className }: { items: { key: string; head: ReactNode; body: ReactNode }[]; name: string; className?: string }) {
    return (
        <div className={className ? `ec-acc ${className}` : "ec-acc"}>
            {items.map((it, i) => (
                <details key={it.key} open={i === 0} {...{ name }}>
                    <summary>{it.head}</summary>
                    <div className="body">{it.body}</div>
                </details>
            ))}
        </div>
    );
}

/**
 * Etalase Bekerja: langkah di kiri, gambar menempel di kanan dan berganti mengikuti scroll (desktop);
 * akordeon di HP. Gambar sudah berupa komposisi bingkai browser, jadi tidak dibungkus Window lagi.
 */
export function Showcase({ steps }: { steps: ShowStep[] }) {
    return (
        <div className="ec-show" data-showcase>
            <ol className="steps">
                {steps.map((s, i) => (
                    <li key={s.t} data-step={i} className={i === 0 ? "on" : undefined}>
                        <span className="num" aria-hidden="true">
                            {i + 1}
                        </span>
                        <h3>{s.t}</h3>
                        <p>{rich(s.d)}</p>
                        {s.note && <small className="note">{s.note}</small>}
                    </li>
                ))}
            </ol>
            {/* HP: akordeon (pola halaman produk Mekari), satu langkah terbuka dengan gambarnya. */}
            <Acc
                className="show-m"
                name="etalase"
                items={steps.map((s, i) => ({
                    key: s.t,
                    head: (
                        <>
                            <span className="num" aria-hidden="true">
                                {i + 1}
                            </span>
                            {s.t}
                        </>
                    ),
                    body: (
                        <>
                            <p>{rich(s.d)}</p>
                            {s.note && <small className="note">{s.note}</small>}
                            <div className="shot">
                                <Shot src={s.img} alt={s.alt} sizes="100vw" />
                            </div>
                        </>
                    ),
                }))}
            />
            <div className="stage">
                <div className="pin">
                    {steps.map((s, i) => (
                        <div key={s.t} className={i === 0 ? "frame on" : "frame"} data-frame={i}>
                            <Shot src={s.img} alt={i === 0 ? s.alt : ""} sizes="(min-width: 960px) 800px, 1px" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/** Isi paket: tiga kartu di desktop, akordeon bercentang di HP. */
export function Package({ groups, total }: { groups: { t: string; items: string[] }[]; total: string }) {
    const list = (items: string[]) => (
        <ul className="ec-checks">
            {items.map((i) => (
                <li key={i}>{i}</li>
            ))}
        </ul>
    );
    return (
        <>
            <div className="ec-pack">
                {groups.map((g) => (
                    <div key={g.t} className="group">
                        <h3>{g.t}</h3>
                        {list(g.items)}
                    </div>
                ))}
            </div>
            <Acc
                className="pack-m"
                name="paket"
                items={groups.map((g) => ({
                    key: g.t,
                    head: (
                        <>
                            {g.t}
                            <small>{g.items.length} termasuk</small>
                        </>
                    ),
                    body: list(g.items),
                }))}
            />
            <p className="ec-pack-total">{total}</p>
        </>
    );
}

/** <a> ke tab baru bila ada href; tanpa href jadi <div> dengan kelas yang sama. */
function MaybeLink({ href, children }: { href?: string; children: ReactNode }) {
    return href ? (
        <a href={href} target="_blank" rel="noopener">
            {children}
        </a>
    ) : (
        <div className="nolink">{children}</div>
    );
}

export function Templates({ items, note }: { items: Template[]; note: string }) {
    return (
        <>
            <ul className="ec-tpl">
                {items.map((t, i) => (
                    <li key={t.name} className={i === 0 ? "big" : undefined}>
                        <MaybeLink href={t.domain ? `https://${t.domain}` : undefined}>
                            <Image
                                src={t.img}
                                alt={`Contoh desain ${t.name}`}
                                sizes={i === 0 ? "(min-width: 960px) 720px, 100vw" : "(min-width: 960px) 360px, 50vw"}
                                placeholder="blur"
                            />
                            <span className="meta">
                                <b>{t.name}</b>
                                <span>{t.kind}</span>
                            </span>
                        </MaybeLink>
                    </li>
                ))}
            </ul>
            <p className="ec-fine">{note}</p>
        </>
    );
}

/** Tiga minggu: garis progres diisi oleh motion; tanpa JS garis tampil penuh. */
export function Weeks({ steps }: { steps: { when: string; t: string; d: string }[] }) {
    return (
        <ol className="ec-weeks" data-weeks>
            <span className="rail" aria-hidden="true">
                <span className="fill" data-weeks-fill />
            </span>
            {steps.map((s) => (
                <li key={s.t}>
                    <small>{s.when}</small>
                    <b>{s.t}</b>
                    <p>{s.d}</p>
                </li>
            ))}
        </ol>
    );
}

export function Faq({ items }: { items: Qa[] }) {
    return (
        <div className="ec-faq">
            {items.map((f, i) => (
                <details key={f.q} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{rich(f.a)}</p>
                </details>
            ))}
        </div>
    );
}

export function StickyBar({ price, label, message, number }: { price: string; label: string; message: string; number: string }) {
    return (
        <div className="ec-sticky" data-sticky>
            <b>{price}</b>
            <WaLink className="ec-btn sm" message={message} cta="sticky" number={number}>
                {label}
            </WaLink>
        </div>
    );
}
