"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

// Tanda tangan halaman: kaca pembesar di atas foto kain.
// Foto ditampilkan dengan next/image; isi lingkaran memakai file aslinya (1800 px) sebagai latar,
// diperbesar `zoom` kali. Ukuran latar dihitung dengan satuan cqi (bingkai = container), jadi tanpa ukur-ukur JS.
// Mouse: lingkaran mengikuti kursor. Sentuh: seret lingkarannya, atau ketuk titik di kain. Keyboard: panah.

type Props = {
    src: string;
    alt: string;
    start: { x: number; y: number };
    zoom: number;
    hint: string;
    hintTouch: string;
};

const clamp = (v: number) => Math.min(0.94, Math.max(0.06, v));

export function ClothLoupe({ src, alt, start, zoom, hint, hintTouch }: Props) {
    const frame = useRef<HTMLDivElement>(null);
    const dragging = useRef(false);
    const [pos, setPos] = useState(start);

    const moveTo = useCallback((clientX: number, clientY: number) => {
        const r = frame.current?.getBoundingClientRect();
        if (!r) return;
        setPos({ x: clamp((clientX - r.left) / r.width), y: clamp((clientY - r.top) / r.height) });
    }, []);

    return (
        <figure className="kw-loupe-fig">
            <div
                ref={frame}
                className="kw-loupe-frame"
                onPointerMove={(e) => {
                    if (e.pointerType === "mouse" || dragging.current) moveTo(e.clientX, e.clientY);
                }}
                onClick={(e) => moveTo(e.clientX, e.clientY)}
            >
                <Image src={src} alt={alt} fill sizes="(max-width: 900px) 100vw, 46vw" preload quality={75} />
                <div
                    className="kw-loupe"
                    role="slider"
                    tabIndex={0}
                    aria-label="Kaca pembesar, gunakan tombol panah untuk menggeser"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(pos.x * 100)}
                    aria-valuetext={`${Math.round(pos.x * 100)}% dari kiri, ${Math.round(pos.y * 100)}% dari atas`}
                    style={
                        {
                            "--x": pos.x,
                            "--y": pos.y,
                            "--zoom": zoom,
                            backgroundImage: `url(${src})`,
                        } as React.CSSProperties
                    }
                    onPointerDown={(e) => {
                        dragging.current = true;
                        e.currentTarget.setPointerCapture(e.pointerId);
                    }}
                    onPointerUp={() => (dragging.current = false)}
                    onPointerCancel={() => (dragging.current = false)}
                    onKeyDown={(e) => {
                        const step = 0.03;
                        const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
                        if (!d) return;
                        e.preventDefault();
                        setPos((p) => ({ x: clamp(p.x + d[0]), y: clamp(p.y + d[1]) }));
                    }}
                >
                    <span className="kw-loupe-zoom" aria-hidden="true">
                        {zoom}×
                    </span>
                </div>
            </div>
            <figcaption className="kw-loupe-hint">
                <span className="mouse">{hint}</span>
                <span className="touch">{hintTouch}</span>
            </figcaption>
        </figure>
    );
}
