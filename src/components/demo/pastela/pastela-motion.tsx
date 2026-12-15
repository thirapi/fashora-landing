"use client";

import { useEffect } from "react";

// Gerak & interaksi demo Pastela (meniru perilaku Framer acuan).
// - HTML sudah lengkap tanpa JS; semua di sini hanya menambah.
// - Menu laci dan tombol favorit tetap jalan di reduced motion; animasi masuk hanya bila gerak diizinkan.
// - Gerak melayang kartu & hover memakai CSS (lihat demo-pastela.css).

const MOTION = "(prefers-reduced-motion: no-preference)";

export function PastelaMotion({ rootId }: { rootId: string }) {
    useEffect(() => {
        const root = document.getElementById(rootId);
        if (!root) return;
        const stops: (() => void)[] = [menu(root), favourites(root), newsletter(root)];
        let cancelled = false;

        (async () => {
            const { gsap } = await import("gsap");
            if (cancelled) return;
            const mm = gsap.matchMedia(root);
            mm.add(MOTION, () => {
                root.classList.add("js-motion");
                /* Satu-satunya animasi "appear" di situs acuan: judul hero, dari opacity 0 & y 24,
                   spring (bounce .15, durasi .6) ≈ back.out ringan. */
                gsap.from(root.querySelectorAll("[data-appear]"), { y: 24, opacity: 0, duration: 0.7, ease: "back.out(1.15)", clearProps: "transform,opacity" });
                return () => {
                    root.classList.remove("js-motion");
                };
            });
            stops.push(() => mm.revert());
        })();

        return () => {
            cancelled = true;
            stops.forEach((s) => s());
        };
    }, [rootId]);

    return null;
}

/** Tombol menu (tablet & ponsel): membuka laci tautan di bawah bar. */
function menu(root: HTMLElement) {
    const btn = root.querySelector<HTMLButtonElement>("[data-menu]");
    const top = root.querySelector<HTMLElement>("[data-top]");
    if (!btn || !top) return () => {};
    const set = (open: boolean) => {
        top.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
        btn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    };
    const onBtn = () => set(btn.getAttribute("aria-expanded") !== "true");
    const onLink = (e: Event) => {
        if ((e.target as HTMLElement).closest("[data-drawer] a")) set(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && set(false);
    btn.addEventListener("click", onBtn);
    top.addEventListener("click", onLink);
    document.addEventListener("keydown", onKey);
    return () => {
        btn.removeEventListener("click", onBtn);
        top.removeEventListener("click", onLink);
        document.removeEventListener("keydown", onKey);
        set(false);
    };
}

/** Tombol hati di kartu produk: berganti ke status aktif (latar pink, hati terisi). */
function favourites(root: HTMLElement) {
    const btns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-fav]"));
    const on = (e: Event) => {
        const b = e.currentTarget as HTMLButtonElement;
        b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    };
    btns.forEach((b) => b.addEventListener("click", on));
    return () => btns.forEach((b) => b.removeEventListener("click", on));
}

/** Formulir newsletter demo: tidak mengirim apa pun, hanya mengosongkan isian. */
function newsletter(root: HTMLElement) {
    const form = root.querySelector<HTMLFormElement>("[data-news]");
    if (!form) return () => {};
    const on = (e: SubmitEvent) => {
        e.preventDefault();
        form.reset();
    };
    form.addEventListener("submit", on);
    return () => form.removeEventListener("submit", on);
}
