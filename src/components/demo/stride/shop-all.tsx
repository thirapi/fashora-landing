"use client";

import { useMemo, useState } from "react";
import { PRODUCTS, SHOP_ALL, STORE_UI, type SortId } from "@/demo/stride/content";
import { CARD_SIZES, ProductCard } from "@/components/demo/stride/product-card";
import { useStrideStore } from "@/components/demo/stride/store-ui";

// "Semua produk": pil urutan (Pilihan kami / Termurah / Termahal) mengurutkan grid di klien (sort stabil, sama dengan Framer).
// Halaman pertama 9 kartu (ponsel 8, diatur CSS lewat :nth-child); "Tampilkan semua" menampilkan sisanya.

export function ShopAll() {
    const [sort, setSort] = useState<SortId>("featured");
    const [all, setAll] = useState(false);
    const { categoryFilter, setCategoryFilter } = useStrideStore();

    const list = useMemo(() => {
        const base = categoryFilter ? PRODUCTS.filter((p) => p.tag === categoryFilter) : PRODUCTS;
        if (sort === "featured") return base;
        const dir = sort === "asc" ? 1 : -1;
        return base
            .map((p, i) => ({ p, i }))
            .sort((a, b) => (a.p.price - b.p.price) * dir || a.i - b.i)
            .map((x) => x.p);
    }, [sort, categoryFilter]);

    return (
        <section className="ch-sec wide ch-shop" id="shop-all" aria-labelledby="ch-shop-t">
            <div className="head">
                <h2 id="ch-shop-t">{SHOP_ALL.title}</h2>
                <p className="lead">{SHOP_ALL.lead}</p>
            </div>
            <div className="body">
                <div className="bar">
                    <div className="sorts" role="group" aria-label={STORE_UI.a11y.sort}>
                        {SHOP_ALL.sorts.map((s) => (
                            <button
                                key={s.id}
                                type="button"
                                className={sort === s.id ? "ch-btn dark" : "ch-btn"}
                                aria-pressed={sort === s.id}
                                onClick={() => setSort(s.id)}
                            >
                                {s.label}
                            </button>
                        ))}
                        {categoryFilter ? (
                            <button
                                type="button"
                                className="ch-btn ch-filter-chip"
                                aria-label={SHOP_ALL.clearFilter(categoryFilter)}
                                onClick={() => setCategoryFilter(null)}
                            >
                                {categoryFilter} ×
                            </button>
                        ) : null}
                    </div>
                    <p className="count" aria-live="polite">
                        {SHOP_ALL.results(list.length)}
                    </p>
                </div>
                <div className={all ? "ch-grid paged all" : "ch-grid paged"} data-shop-grid>
                    {list.map((p) => (
                        <ProductCard key={p.slug} p={p} sizes={CARD_SIZES} />
                    ))}
                </div>
                {all || list.length <= SHOP_ALL.pageSize ? null : (
                    <button type="button" className="ch-more" onClick={() => setAll(true)}>
                        {SHOP_ALL.loadMore}
                    </button>
                )}
            </div>
        </section>
    );
}
