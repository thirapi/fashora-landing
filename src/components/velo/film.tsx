"use client";

import { useEffect, useRef, useState } from "react";
import { FILM } from "@/velo/content";

/** Video brand Fashora. `preload="none"`: tidak ada byte video yang diunduh sampai pengunjung menekan putar,
 *  jadi halaman tetap seringan sebelumnya. Video berhenti sendiri bila digulir keluar layar. */
export function Film() {
    const ref = useRef<HTMLVideoElement>(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const v = ref.current;
        if (!v || !started) return;
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting && !v.paused) v.pause();
        }, { threshold: 0.25 });
        io.observe(v);
        return () => io.disconnect();
    }, [started]);

    const play = () => {
        setStarted(true);
        ref.current?.play().catch(() => {});
    };

    return (
        <section className="vl-film" id="film" aria-label={FILM.label}>
            <div className="vl-wrap">
                <div className={`frame${started ? " on" : ""}`}>
                    <video ref={ref} src={FILM.src} poster={FILM.poster} preload="none" playsInline controls={started} width={1280} height={720} />
                    {!started && (
                        <button type="button" className="play" onClick={play}>
                            <span className="dot" aria-hidden="true">
                                <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
                            </span>
                            <span className="txt">
                                <b>{FILM.title}</b>
                                <small>{FILM.length}</small>
                            </span>
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}
