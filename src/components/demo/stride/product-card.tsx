"use client";

import Image from "next/image";
import { useStrideStore } from "@/components/demo/stride/store-ui";
import { price, type Product } from "@/demo/stride/content";

// Kartu produk (dipakai Featured dan Shop All).

export function ProductCard({ p, sizes }: { p: Product; sizes: string }) {
    const { openProduct } = useStrideStore();
    return (
        <a
            className="ch-card"
            href={`#product-${p.slug}`}
            data-slug={p.slug}
            onClick={(e) => {
                e.preventDefault();
                openProduct(p.slug);
            }}
        >
            <div className="pic">
                <Image src={p.image} alt={p.title} fill sizes={sizes} />
            </div>
            <p className="tag">{p.tag}</p>
            <div className="meta">
                <p className="title">{p.title}</p>
                <p className="price">{price(p.price)}</p>
            </div>
        </a>
    );
}

export const CARD_SIZES = "(max-width: 809.98px) 50vw, (max-width: 1199.98px) 30vw, 356px";
