import { Fragment } from "react";

// Efek teks "appear" Framer: teks dipecah per kata (span .w) di server.
// stride-motion.tsx membaca data-fx/data-y/data-start/data-stagger lalu menganimasikan per kata ("word")
// atau per baris ("line", kata dikelompokkan menurut posisi barisnya saat runtime).

export type Fx = { fx: "word" | "line"; y: number; start?: number; stagger?: number };

export function fxProps({ fx, y, start = 0, stagger = fx === "word" ? 0.02 : 0.08 }: Fx) {
    return { "data-fx": fx, "data-y": y, "data-start": start, "data-stagger": stagger } as const;
}

export function Words({ text }: { text: string }) {
    const parts = text.split(" ");
    return (
        <>
            {parts.map((w, i) => (
                <Fragment key={i}>
                    <span className="w">{w}</span>
                    {i < parts.length - 1 ? " " : null}
                </Fragment>
            ))}
        </>
    );
}
