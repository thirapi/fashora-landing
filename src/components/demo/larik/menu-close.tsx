"use client";

import { useEffect } from "react";

// Menutup menu ponsel (<details>) setelah tautan dipilih atau tombol Escape ditekan.
export function MenuClose() {
    useEffect(() => {
        const menu = document.querySelector<HTMLDetailsElement>(".lk-menu");
        if (!menu) return;
        const onClick = (e: MouseEvent) => {
            if ((e.target as HTMLElement).closest("nav a")) menu.open = false;
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape" && menu.open) {
                menu.open = false;
                menu.querySelector("summary")?.focus();
            }
        };
        menu.addEventListener("click", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            menu.removeEventListener("click", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, []);
    return null;
}
