import type { ReactNode } from "react";
import "@/styles/marquee.css";

/**
 * Marquee tagline lebar penuh di akhir halaman. Isinya diulang dua grup agar putarannya mulus.
 * `mark` = logo pemisah, digambar putih oleh marquee.css.
 */
export function Marquee({ text, mark }: { text: string; mark: ReactNode }) {
    const group = (hidden: boolean) => (
        <div className="mq-group" aria-hidden={hidden || undefined}>
            {Array.from({ length: 4 }, (_, i) => (
                <span className="mq-item" key={i}>
                    <span>{text}</span>
                    {mark}
                </span>
            ))}
        </div>
    );
    return (
        <div className="marquee">
            <p className="sr-only">{text}</p>
            <div className="mq-track" aria-hidden="true">
                {group(false)}
                {group(true)}
            </div>
        </div>
    );
}
