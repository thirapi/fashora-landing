"use client";

import { useEffect, useRef, useState } from "react";
import { FILM } from "@/velo/content";

/** Video brand Fashora. `preload="none"`: tidak ada byte video yang diunduh sampai pengunjung menekan putar,
 *  jadi halaman tetap seringan sebelumnya. Tautan "#film" (di hero) langsung memutar video sambil menggulir ke sini,
 *  agar pengunjung tidak perlu klik dua kali. Video berhenti sendiri bila digulir keluar layar. */
export function Film() {
    const ref = useRef<HTMLVideoElement>(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const v = ref.current;
        if (!v || !started) return;
        // Jeda hanya setelah video sempat terlihat: saat diputar dari tautan hero, video masih di luar layar selama digulir.
        let seen = false;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) seen = true;
            else if (seen && !v.paused) v.pause();
        }, { threshold: 0.25 });
        io.observe(v);
        return () => io.disconnect();
    }, [started]);

    const play = () => {
        setStarted(true);
        ref.current?.play().catch(() => {});
    };

    // play() harus dipanggil langsung di dalam klik agar browser mengizinkan suara.
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if ((e.target as Element | null)?.closest?.('a[href="#film"]')) play();
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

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
