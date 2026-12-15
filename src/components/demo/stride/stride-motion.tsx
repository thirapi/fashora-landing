"use client";

import { useEffect } from "react";
import { CLUB, STORE_UI } from "@/demo/stride/content";

// Gerak & interaksi demo Stride (meniru Framer).
// - HTML sudah lengkap tanpa JS; komponen ini hanya menambah.
// - Status UI (header terang/gelap, menu ponsel, carousel ulasan, pop-up Join the Club) jalan juga di reduced motion.
// - Animasi masuk, parallax video, dan pemutaran video hanya bila gerak diizinkan. GSAP dimuat dinamis.
//
// Angka animasi diambil dari bundle Framer situs aslinya:
//   semua "appear" memakai spring { stiffness: 400, damping: 55, mass: 1 } (overdamped, ±0,8 dtk), opacity 0 → 1;
//   efek teks per kata: jeda 0,02 dtk antar kata; per baris: jeda 0,08 dtk antar baris; data-start = startDelay.
//   Header turun dari y −108 (jeda 0,2 dtk). Video hero parallax "speed 85" (bergerak 15% dari jarak scroll).

const MOTION = "(prefers-reduced-motion: no-preference)";

/** Kurva spring Framer sebagai ease GSAP: posisi analitik pegas (tanpa kecepatan awal) dinormalkan ke durasi diam. */
function spring(stiffness: number, damping: number, mass = 1) {
    const w0 = Math.sqrt(stiffness / mass);
    const z = damping / (2 * Math.sqrt(stiffness * mass));
    let x: (t: number) => number;
    if (z < 1) {
        const wd = w0 * Math.sqrt(1 - z * z);
        x = (t) => 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
    } else if (z === 1) {
        x = (t) => 1 - Math.exp(-w0 * t) * (1 + w0 * t);
    } else {
        const s = w0 * Math.sqrt(z * z - 1);
        const r1 = -z * w0 + s;
        const r2 = -z * w0 - s;
        x = (t) => 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
    }
    let duration = 0;
    for (let t = 0; t < 6; t += 0.005) if (Math.abs(1 - x(t)) > 0.001) duration = t;
    duration += 0.005;
    return { duration, ease: (p: number) => (p >= 1 ? 1 : x(p * duration)) };
}

export function StrideMotion({ rootId }: { rootId: string }) {
    useEffect(() => {
        const root = document.getElementById(rootId);
        if (!root) return;
        const stops: (() => void)[] = [headerState(root), mobileMenu(root), reviews(root), club(root), forms(root), video(root)];
        let cancelled = false;

        (async () => {
            const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger);
            ScrollTrigger.config({ ignoreMobileResize: true });
            const mm = gsap.matchMedia(root);

            mm.add(MOTION, () => {
                const { duration, ease } = spring(400, 55);
                const $ = <T extends HTMLElement = HTMLElement>(sel: string, el: ParentNode = root) => Array.from(el.querySelectorAll<T>(sel));
                const num = (v: string | undefined, d = 0) => (v === undefined || v === "" ? d : Number(v));
                const plays = new Map<Element, () => void>();

                // 1) Siapkan keadaan awal (tersembunyi) untuk semua elemen appear, lalu lepas penyembunyi CSS.
                const head = root.querySelector<HTMLElement>("[data-head]");
                const fx = $("[data-fx]");
                const rise = $("[data-rise]");
                // Elemen yang belum dirender (display:none: pop-up, kartu di balik "Load More") ditandai data-pending dan baru
                // diberi keadaan awal saat tampil. GSAP membaca matriks elemen tersembunyi dengan memindahkannya sementara di DOM,
                // dan itu menggeser spasi antarkata.
                const hidden = (el: Element) => el.getClientRects().length === 0;
                const fromFx = (el: HTMLElement) => gsap.set($(".w", el), { opacity: 0, y: num(el.dataset.y) });
                const fromRise = (el: HTMLElement) => gsap.set(el, { opacity: 0, y: num(el.dataset.rise) });
                const prep = (el: HTMLElement, from: (el: HTMLElement) => void) => (hidden(el) ? el.setAttribute("data-pending", "") : from(el));
                const ready = (el: HTMLElement, from: (el: HTMLElement) => void) => {
                    if (!el.hasAttribute("data-pending")) return;
                    from(el);
                    el.removeAttribute("data-pending");
                };
                fx.forEach((el) => prep(el, fromFx));
                rise.forEach((el) => prep(el, fromRise));
                root.classList.add("js-motion");

                // 2) Header turun dari atas saat halaman dibuka.
                if (head) gsap.fromTo(head, { y: -108, opacity: 0 }, { y: 0, opacity: 1, duration, ease, delay: 0.2, clearProps: "transform,opacity" });

                // 3) Efek teks: per kata (stagger) atau per baris (kata dikelompokkan menurut offsetTop).
                fx.forEach((el) => {
                    plays.set(el, () => {
                        ready(el, fromFx);
                        const words = $(".w", el);
                        const start = num(el.dataset.start);
                        const stagger = num(el.dataset.stagger);
                        if (el.dataset.fx === "line") {
                            const lines: HTMLElement[][] = [];
                            let top = Number.NaN;
                            words.forEach((w) => {
                                if (w.offsetTop !== top) {
                                    top = w.offsetTop;
                                    lines.push([]);
                                }
                                lines[lines.length - 1].push(w);
                            });
                            lines.forEach((line, i) => gsap.to(line, { opacity: 1, y: 0, duration, ease, delay: start + i * stagger, clearProps: "transform,opacity" }));
                        } else {
                            gsap.to(words, { opacity: 1, y: 0, duration, ease, delay: start, stagger, clearProps: "transform,opacity" });
                        }
                    });
                });

                // 4) Elemen naik + muncul (kartu, tombol, form, logo footer, wordmark besar).
                rise.forEach((el) =>
                    plays.set(el, () => {
                        ready(el, fromRise);
                        gsap.to(el, { opacity: 1, y: 0, duration, ease, delay: num(el.dataset.delay), clearProps: "transform,opacity" });
                    }),
                );

                // Pemicu "onInView" Framer: begitu satu piksel terlihat (threshold 0), sekali saja.
                const io = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((e) => {
                            if (!e.isIntersecting) return;
                            io.unobserve(e.target);
                            plays.get(e.target)?.();
                        });
                    },
                    { threshold: 0 },
                );
                plays.forEach((_, el) => io.observe(el));

                // 5) Parallax video hero ("speed 85"): latar turun 15% dari jarak scroll.
                const hero = root.querySelector<HTMLElement>("[data-hero-sec]");
                const bg = root.querySelector<HTMLElement>("[data-parallax]");
                if (hero && bg)
                    gsap.to(bg, {
                        y: () => hero.offsetHeight * 0.15,
                        ease: "none",
                        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
                    });

                return () => {
                    io.disconnect();
                    $("[data-pending]").forEach((el) => el.removeAttribute("data-pending"));
                    root.classList.remove("js-motion");
                };
            });

            const refresh = () => ScrollTrigger.refresh();
            if (document.readyState === "complete") refresh();
            else window.addEventListener("load", refresh, { once: true });
            stops.push(() => {
                window.removeEventListener("load", refresh);
                mm.revert();
            });
        })();

        return () => {
            cancelled = true;
            stops.forEach((s) => s());
        };
    }, [rootId]);

    return null;
}

/** Header transparan (teks terang) selama video hero masih di bawah header; setelah itu latar krem + garis bawah. */
function headerState(root: HTMLElement) {
    const head = root.querySelector<HTMLElement>("[data-head]");
    const hero = root.querySelector<HTMLElement>("[data-hero-sec]");
    if (!head || !hero) return () => {};
    const on = () => head.toggleAttribute("data-hero", window.scrollY < Math.max(0, hero.offsetHeight - head.offsetHeight));
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
        window.removeEventListener("scroll", on);
        window.removeEventListener("resize", on);
    };
}

/** Menu ponsel: ikon garis ↔ silang, daftar tautan muncul di bawah bar. */
function mobileMenu(root: HTMLElement) {
    const head = root.querySelector<HTMLElement>("[data-head]");
    const btn = root.querySelector<HTMLButtonElement>("[data-menu]");
    if (!head || !btn) return () => {};
    const set = (open: boolean) => {
        head.dataset.open = String(open);
        btn.setAttribute("aria-expanded", String(open));
        btn.setAttribute("aria-label", open ? STORE_UI.a11y.closeMenu : STORE_UI.a11y.menu);
    };
    const toggle = () => set(head.dataset.open !== "true");
    const close = () => set(false);
    const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape" && head.dataset.open === "true") close();
    };
    const links = Array.from(root.querySelectorAll("[data-menu-link]"));
    btn.addEventListener("click", toggle);
    links.forEach((l) => l.addEventListener("click", close));
    document.addEventListener("keydown", onKey);
    return () => {
        btn.removeEventListener("click", toggle);
        links.forEach((l) => l.removeEventListener("click", close));
        document.removeEventListener("keydown", onKey);
    };
}

/** Ulasan di ponsel: carousel geser (scroll-snap) dengan panah dan titik, seperti Slideshow Framer. */
function reviews(root: HTMLElement) {
    const box = root.querySelector<HTMLElement>("[data-reviews]");
    const track = box?.querySelector<HTMLElement>("[data-reviews-track]");
    if (!box || !track) return () => {};
    const prev = box.querySelector<HTMLButtonElement>("[data-reviews-prev]");
    const next = box.querySelector<HTMLButtonElement>("[data-reviews-next]");
    const dots = Array.from(box.querySelectorAll<HTMLButtonElement>("[data-reviews-dot]"));
    const count = dots.length;
    const smooth = () => (window.matchMedia(MOTION).matches ? "smooth" : "auto");
    const step = () => (track.firstElementChild as HTMLElement | null)?.offsetWidth ?? track.clientWidth;
    const index = () => Math.round(track.scrollLeft / Math.max(1, step() + 12));
    const go = (i: number) => track.scrollTo({ left: Math.max(0, Math.min(count - 1, i)) * (step() + 12), behavior: smooth() });
    const sync = () => {
        const i = index();
        dots.forEach((d, j) => (j === i ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
        prev?.toggleAttribute("data-off", i <= 0);
        next?.toggleAttribute("data-off", i >= count - 1);
    };
    const onPrev = () => go(index() - 1);
    const onNext = () => go(index() + 1);
    const onDot = (e: Event) => go(Number((e.currentTarget as HTMLElement).dataset.reviewsDot));
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    prev?.addEventListener("click", onPrev);
    next?.addEventListener("click", onNext);
    dots.forEach((d) => d.addEventListener("click", onDot));
    return () => {
        track.removeEventListener("scroll", sync);
        window.removeEventListener("resize", sync);
        prev?.removeEventListener("click", onPrev);
        next?.removeEventListener("click", onNext);
        dots.forEach((d) => d.removeEventListener("click", onDot));
    };
}

/** Pop-up "Join the Club": tampil sekali begitu bagian ulasan masuk layar; ditutup dengan tombol silang atau Esc. */
function club(root: HTMLElement) {
    const modal = root.querySelector<HTMLElement>("[data-club]");
    const trigger = root.querySelector<HTMLElement>("[data-club-trigger]");
    if (!modal || !trigger) return () => {};
    const closeBtn = modal.querySelector<HTMLButtonElement>("[data-club-close]");
    let last: Element | null = null;
    const close = () => {
        if (modal.hidden) return;
        modal.hidden = true;
        if (last instanceof HTMLElement) last.focus({ preventScroll: true });
    };
    const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
    };
    const io = new IntersectionObserver(
        ([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            last = document.activeElement;
            modal.hidden = false;
            // Fokus ke kotak dialog (bukan tombol silang) agar tidak muncul cincin fokus yang tidak ada di aslinya.
            modal.querySelector<HTMLElement>("[role=dialog]")?.focus({ preventScroll: true });
        },
        { threshold: 0 },
    );
    const onBackdrop = (e: MouseEvent) => {
        if (e.target === modal) close();
    };
    io.observe(trigger);
    closeBtn?.addEventListener("click", close);
    modal.addEventListener("click", onBackdrop);
    modal.addEventListener("submit", close);
    document.addEventListener("keydown", onKey);
    return () => {
        io.disconnect();
        closeBtn?.removeEventListener("click", close);
        modal.removeEventListener("click", onBackdrop);
        modal.removeEventListener("submit", close);
        document.removeEventListener("keydown", onKey);
    };
}

/** Form email hanya contoh di demo: tidak mengirim ke mana pun. */
function forms(root: HTMLElement) {
    const list = Array.from(root.querySelectorAll<HTMLFormElement>("[data-club-form]"));
    const timers = new Map<HTMLButtonElement, number>();
    const defaults = new Map<HTMLButtonElement, string>();
    const on = (e: Event) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        form.reset();
        const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        if (!btn) return;
        if (!defaults.has(btn)) defaults.set(btn, btn.textContent ?? CLUB.submit);
        const prevTimer = timers.get(btn);
        if (prevTimer !== undefined) window.clearTimeout(prevTimer);
        btn.textContent = CLUB.done;
        const tid = window.setTimeout(() => {
            btn.textContent = defaults.get(btn) ?? CLUB.submit;
            timers.delete(btn);
        }, 2500);
        timers.set(btn, tid);
    };
    list.forEach((f) => f.addEventListener("submit", on));
    return () => {
        list.forEach((f) => f.removeEventListener("submit", on));
        timers.forEach((tid, btn) => {
            window.clearTimeout(tid);
            btn.textContent = defaults.get(btn) ?? CLUB.submit;
        });
        timers.clear();
    };
}

/** Video hero berputar hanya bila gerak diizinkan (reduced motion: poster diam). */
function video(root: HTMLElement) {
    const v = root.querySelector<HTMLVideoElement>("[data-video]");
    if (!v) return () => {};
    const mq = window.matchMedia(MOTION);
    const apply = () => {
        v.muted = true;
        if (mq.matches) v.play().catch(() => {});
        else v.pause();
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
}
