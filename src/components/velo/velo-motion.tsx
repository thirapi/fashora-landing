"use client";

import { useEffect } from "react";

// Gerak & interaksi halaman /v2 (meniru perilaku Framer).
// - HTML sudah lengkap tanpa JS; semua di sini hanya menambah.
// - GSAP dimuat dinamis agar tidak masuk bundle awal.
// - Status (header pil, bar WhatsApp, pilih ukuran) tetap jalan di reduced motion;
//   animasi hero dan ponsel miring hanya bila gerak diizinkan.

const MOTION = "(prefers-reduced-motion: no-preference)";
const DESK = "(min-width: 960px)";
const ROW = "(min-width: 600px)";

export function VeloMotion({ rootId }: { rootId: string }) {
    useEffect(() => {
        const root = document.getElementById(rootId);
        if (!root) return;
        const stops: (() => void)[] = [headerPill(root), stickyBar(root), sizePicker(root)];
        let cancelled = false;

        (async () => {
            const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText")]);
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger, SplitText);
            ScrollTrigger.config({ ignoreMobileResize: true });
            const mm = gsap.matchMedia(root);
            const $ = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));

            mm.add({ motion: MOTION, desk: `${DESK} and ${MOTION}`, wide: `${ROW} and ${MOTION}` }, (ctx) => {
                const { motion, desk, wide } = ctx.conditions as { motion: boolean; desk: boolean; wide: boolean };
                if (!motion) return;
                root.classList.add("js-motion");

                /* Animasi masuk hero: angka diambil langsung dari animasi "appear" situs Framer acuan.
                   Posisi timeline dalam detik sejak halaman siap; ease Framer cubic-bezier(.16,1,.3,1) ≈ expo.out. */
                const ease = "expo.out";
                const tl = gsap.timeline();
                tl.from($(".vl-top"), { y: -16, opacity: 0, duration: 0.8, ease, clearProps: "transform,opacity" }, 0.1)
                    // Judul per kata: dari kabur 12px, turun 28px, transparan; jeda 0,05 dtk antar kata.
                    .from($("[data-split] .w"), { y: 28, opacity: 0, filter: "blur(12px)", duration: 1, stagger: 0.05, ease, clearProps: "filter" }, 0.25)
                    .from($(".vl-hero .lead"), { y: 16, opacity: 0, duration: 0.9, ease }, 0.75)
                    .from($(".vl-hero .copy > .vl-btn"), { y: 16, opacity: 0, duration: 0.9, ease }, 0.9)
                    // Perangkat naik dari bawah sambil membesar sedikit. Ponsel dianimasikan di dalam [data-tilt]
                    // supaya tidak bentrok dengan tween scroll yang memiringkan [data-tilt].
                    .from($(".vl-hero .vl-desk"), { y: 260, scale: 0.94, opacity: 0, duration: 1.5, ease }, 0.55)
                    .from($(".vl-hero [data-tilt] > .vl-phone"), { y: 260, scale: 0.94, opacity: 0, duration: 1.5, ease }, 0.65);

                // Benda 3D: empat teratas jatuh dari atas sambil berputar (spring memantul), tiga terbawah muncul membesar.
                const objs = $(".vl-hero .objects .in");
                const drop = [
                    { y: -330, rotate: -14 },
                    { y: -340, rotate: 10 },
                    { y: -520, rotate: -10 },
                    { y: -540, rotate: 16 },
                ];
                const pop = [-10, 8, -8];
                objs.forEach((el, i) => {
                    const d = drop[i];
                    if (d) tl.from(el, { y: d.y, rotate: d.rotate, opacity: 0, duration: 1.2, ease: "back.out(1.4)" }, 0.6 + i * 0.08);
                    else tl.from(el, { scale: 0.4, rotate: pop[(i - drop.length) % pop.length], opacity: 0, duration: 0.8, ease: "back.out(2)" }, 1.3 + (i - drop.length) * 0.12);
                });

                // Gelembung chat: dua teratas muncul saat halaman dimuat (1,5 dan 2 dtk),
                // dua terbawah baru muncul ketika di-scroll masuk layar, seperti Framer.
                const chats = $("[data-chat]").sort((a, b) => parseFloat(a.style.getPropertyValue("--y")) - parseFloat(b.style.getPropertyValue("--y")));
                const popChat = (el: HTMLElement, delay: number, scrollTrigger?: object) => {
                    const origin = el.classList.contains("r") ? "100% 100%" : "0% 100%";
                    gsap.from(el, { scale: 0.5, duration: 0.42, ease: "back.out(1.7)", transformOrigin: origin, delay, scrollTrigger });
                    gsap.from(el, { opacity: 0, duration: 0.16, ease: "power1.out", delay, scrollTrigger });
                };
                chats.forEach((el, i) => {
                    if (i < 2) popChat(el, [1.5, 2][i]);
                    else popChat(el, [0.15, 0.55][i - 2] ?? 0.15, { trigger: el, start: "top 92%" });
                });

                /* Benda 3D: parallax mengikuti scroll, makin besar depth makin cepat. */
                const hero = root.querySelector<HTMLElement>("[data-hero]");
                $("[data-float]").forEach((el) => {
                    const depth = Number(el.dataset.float) || 1;
                    gsap.to(el, { y: -140 * depth, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
                });

                /* Ciri halaman: ponsel miring 3D, perlahan tegak saat di-scroll (desktop). */
                const tilt = root.querySelector<HTMLElement>("[data-tilt]");
                if (tilt && desk)
                    gsap.fromTo(
                        tilt,
                        { rotateX: 14, rotateY: -6, rotateZ: -4, y: 0 },
                        { rotateX: 0, rotateY: 0, rotateZ: 0, y: -40, ease: "none", scrollTrigger: { trigger: tilt, start: "top 80%", end: "bottom 30%", scrub: true } },
                    );

                /* Judul section: tiap baris naik dari balik "masker" saat masuk layar, sekali saja.
                   Dipecah per baris (bukan per huruf) setelah font Cormorant siap, supaya pemenggalan barisnya benar.
                   Masker memotong ekor huruf (g, y), jadi setelah selesai pecahan dikembalikan ke teks asli. */
                const splits: { revert: () => void }[] = [];
                document.fonts.ready.then(() =>
                    ctx.add(() => {
                        $(".vl-head h2, .head-split h2, .vl-close h2").forEach((el) => {
                            splits.push(
                                SplitText.create(el, {
                                    type: "lines",
                                    mask: "lines",
                                    onSplit: (self) =>
                                        gsap.from(self.lines, {
                                            yPercent: 110,
                                            duration: 1.1,
                                            stagger: 0.09,
                                            ease,
                                            scrollTrigger: { trigger: el, start: "top 88%", once: true },
                                            onComplete: () => self.revert(),
                                        }),
                                }),
                            );
                        });
                        ScrollTrigger.refresh();
                    }),
                );

                /* Tayang tiga minggu: garis penghubung lingkaran langkah tergambar saat masuk layar dan langkah muncul
                   saat garis sampai (baris, ≥600px); di HP garis tegak memanjang mengikuti scroll. */
                const weeks = root.querySelector<HTMLElement>("[data-weeks]");
                const rail = weeks?.querySelector<HTMLElement>("[data-rail]");
                const steps = $("[data-step]");
                if (weeks && rail) {
                    if (wide) {
                        const wt = gsap.timeline({ scrollTrigger: { trigger: weeks, start: "top 78%", once: true } });
                        wt.fromTo(rail, { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0);
                        steps.forEach((s, i) => wt.from(s, { opacity: 0, y: 18, duration: 0.8, ease }, 0.2 + i * 0.38));
                    } else {
                        gsap.fromTo(rail, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: weeks, start: "top 72%", end: "bottom 72%", scrub: 0.5 } });
                        steps.forEach((s) => gsap.from(s, { opacity: 0, y: 16, duration: 0.8, ease, scrollTrigger: { trigger: s, start: "top 86%", once: true } }));
                    }
                }

                return () => {
                    splits.forEach((s) => s.revert());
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

/** Header lebar penuh di atas; jadi pil melayang di tengah setelah scroll. */
function headerPill(root: HTMLElement) {
    const top = root.querySelector<HTMLElement>("[data-top]");
    if (!top) return () => {};
    const on = () => top.classList.toggle("pill", window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
}

/** Bar WhatsApp bawah (HP): sembunyi selama bagian bawah hero masih terlihat. */
function stickyBar(root: HTMLElement) {
    const sticky = root.querySelector<HTMLElement>("[data-sticky]");
    const hero = root.querySelector<HTMLElement>("[data-hero] .copy");
    if (!sticky || !hero) return () => {};
    sticky.classList.add("hide");
    const io = new IntersectionObserver(([e]) => sticky.classList.toggle("hide", e.isIntersecting || e.boundingClientRect.top > 0));
    io.observe(hero);
    return () => {
        io.disconnect();
        sticky.classList.remove("hide");
    };
}

/** Kartu "kasir paham ukuran": pilih ukuran → label stok berganti; ukuran habis menonaktifkan tombol. */
function sizePicker(root: HTMLElement) {
    const box = root.querySelector<HTMLElement>("[data-sizer]");
    if (!box) return () => {};
    const btns = Array.from(box.querySelectorAll<HTMLButtonElement>("[data-size]"));
    const out = box.querySelector<HTMLElement>("[data-size-stock]");
    const cta = box.querySelector<HTMLElement>("[data-size-cta]");
    const on = (e: Event) => {
        const b = e.currentTarget as HTMLButtonElement;
        btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        if (out) {
            out.textContent = b.dataset.size ?? "";
            out.classList.toggle("bad", b.classList.contains("out"));
        }
        cta?.classList.toggle("off", b.classList.contains("out"));
    };
    btns.forEach((b) => b.addEventListener("click", on));
    return () => btns.forEach((b) => b.removeEventListener("click", on));
}
