"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as I from "@/components/demo/stride/icons";
import { PRODUCTS, STORE_UI, price, type Product } from "@/demo/stride/content";

export type CartItem = {
    slug: string;
    size: string;
    qty: number;
};

type StrideStoreContextValue = {
    searchOpen: boolean;
    cartOpen: boolean;
    activeSlug: string | null;
    categoryFilter: string | null;
    cart: CartItem[];
    totalQty: number;
    subtotal: number;
    openSearch: () => void;
    openCart: () => void;
    openProduct: (slug: string) => void;
    closeAll: () => void;
    setCategoryFilter: (tag: string | null) => void;
    addToCart: (slug: string, size: string) => void;
    updateQty: (slug: string, size: string, delta: number) => void;
    removeItem: (slug: string, size: string) => void;
    clearCart: () => void;
};

const StrideStoreContext = createContext<StrideStoreContextValue | null>(null);

const PRODUCTS_BY_SLUG = new Map<string, Product>(PRODUCTS.map((p) => [p.slug, p]));

export function StrideStoreProvider({ children }: { children: ReactNode }) {
    const [searchOpen, setSearchOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [activeSlug, setActiveSlug] = useState<string | null>(null);
    const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
    const [cart, setCart] = useState<CartItem[]>([]);

    const closeAll = useCallback(() => {
        setSearchOpen(false);
        setCartOpen(false);
        setActiveSlug(null);
    }, []);

    const openSearch = useCallback(() => {
        setCartOpen(false);
        setActiveSlug(null);
        setSearchOpen(true);
    }, []);

    const openCart = useCallback(() => {
        setSearchOpen(false);
        setActiveSlug(null);
        setCartOpen(true);
    }, []);

    const openProduct = useCallback((slug: string) => {
        setSearchOpen(false);
        setCartOpen(false);
        setActiveSlug(slug);
    }, []);

    const addToCart = useCallback((slug: string, size: string) => {
        setCart((prev) => {
            const idx = prev.findIndex((item) => item.slug === slug && item.size === size);
            if (idx === -1) return [...prev, { slug, size, qty: 1 }];
            return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
        });
    }, []);

    const updateQty = useCallback((slug: string, size: string, delta: number) => {
        setCart((prev) =>
            prev.flatMap((item) => {
                if (item.slug !== slug || item.size !== size) return [item];
                const next = item.qty + delta;
                return next > 0 ? [{ ...item, qty: next }] : [];
            }),
        );
    }, []);

    const removeItem = useCallback((slug: string, size: string) => {
        setCart((prev) => prev.filter((item) => !(item.slug === slug && item.size === size)));
    }, []);

    const clearCart = useCallback(() => {
        setCart([]);
    }, []);

    const totalQty = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
    const subtotal = useMemo(
        () =>
            cart.reduce((sum, item) => {
                const prod = PRODUCTS_BY_SLUG.get(item.slug);
                return sum + (prod ? prod.price * item.qty : 0);
            }, 0),
        [cart],
    );

    const anyOpen = searchOpen || cartOpen || activeSlug !== null;

    useEffect(() => {
        if (!anyOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeAll();
        };
        document.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            document.removeEventListener("keydown", onKey);
        };
    }, [anyOpen, closeAll]);

    const value = useMemo<StrideStoreContextValue>(
        () => ({
            searchOpen,
            cartOpen,
            activeSlug,
            categoryFilter,
            cart,
            totalQty,
            subtotal,
            openSearch,
            openCart,
            openProduct,
            closeAll,
            setCategoryFilter,
            addToCart,
            updateQty,
            removeItem,
            clearCart,
        }),
        [searchOpen, cartOpen, activeSlug, categoryFilter, cart, totalQty, subtotal, openSearch, openCart, openProduct, closeAll, addToCart, updateQty, removeItem, clearCart],
    );

    return <StrideStoreContext.Provider value={value}>{children}</StrideStoreContext.Provider>;
}

export function useStrideStore() {
    const ctx = useContext(StrideStoreContext);
    if (!ctx) throw new Error("useStrideStore must be used inside StrideStoreProvider");
    return ctx;
}

export function HeaderActions() {
    const { openSearch, openCart, totalQty } = useStrideStore();
    return (
        <>
            <button type="button" aria-label={STORE_UI.a11y.search} onClick={openSearch}>
                <I.Search />
            </button>
            <button type="button" className="cart-btn" aria-label={totalQty > 0 ? STORE_UI.a11y.cartCount(totalQty) : STORE_UI.a11y.cart} onClick={openCart}>
                <I.Cart />
                {totalQty > 0 ? <span className="ch-cart-badge">{totalQty}</span> : null}
            </button>
            <button type="button" className="menu" aria-label={STORE_UI.a11y.menu} aria-expanded="false" aria-controls="ch-menu" data-menu>
                <I.Menu className="open" />
                <I.Close className="close" />
            </button>
        </>
    );
}

export function ShopShoesBtn({ children }: { children: string }) {
    const { setCategoryFilter } = useStrideStore();
    return (
        <a
            className="ch-btn"
            href="#shop-all"
            onClick={(e) => {
                e.preventDefault();
                setCategoryFilter("Sepatu");
                document.getElementById("shop-all")?.scrollIntoView({ behavior: "smooth" });
            }}
        >
            {children}
        </a>
    );
}

function SearchModalInner() {
    const { closeAll, openProduct } = useStrideStore();
    const [query, setQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const id = requestAnimationFrame(() => inputRef.current?.focus());
        return () => cancelAnimationFrame(id);
    }, []);

    const matches = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return PRODUCTS;
        return PRODUCTS.filter((p) => p.title.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q));
    }, [query]);

    return (
        <div
            className="ch-overlay"
            onClick={(e) => {
                if (e.target === e.currentTarget) closeAll();
            }}
        >
            <div className="ch-search" role="dialog" aria-modal="true" aria-labelledby="ch-search-title">
                <div className="top">
                    <h2 id="ch-search-title">{STORE_UI.search.title}</h2>
                    <button type="button" className="close-btn" aria-label={STORE_UI.a11y.close} onClick={closeAll}>
                        <I.Close />
                    </button>
                </div>
                <label className="field">
                    <I.Search />
                    <span className="sr">{STORE_UI.search.title}</span>
                    <input
                        ref={inputRef}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={STORE_UI.search.placeholder}
                    />
                </label>
                <p className="meta-count">{STORE_UI.search.results(matches.length)}</p>
                {matches.length === 0 ? (
                    <p className="empty">{STORE_UI.search.empty}</p>
                ) : (
                    <ul className="list">
                        {matches.map((p) => (
                            <li key={p.slug}>
                                <button type="button" className="row" onClick={() => openProduct(p.slug)}>
                                    <span className="thumb">
                                        <Image src={p.image} alt={p.title} fill sizes="64px" />
                                    </span>
                                    <span className="info">
                                        <span className="tag">{p.tag}</span>
                                        <span className="title">{p.title}</span>
                                    </span>
                                    <span className="price">{price(p.price)}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

function SearchModal() {
    const { searchOpen } = useStrideStore();
    if (!searchOpen) return null;
    return <SearchModalInner />;
}

function ProductQuickViewInner({ product }: { product: Product }) {
    const { closeAll, addToCart, openCart } = useStrideStore();
    const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
    const dialogRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const id = requestAnimationFrame(() => dialogRef.current?.focus({ preventScroll: true }));
        return () => cancelAnimationFrame(id);
    }, []);

    return (
        <div
            className="ch-overlay"
            onClick={(e) => {
                if (e.target === e.currentTarget) closeAll();
            }}
        >
            <div ref={dialogRef} className="ch-pdp" role="dialog" aria-modal="true" aria-labelledby="ch-pdp-title" tabIndex={-1}>
                <div className="pic">
                    <Image src={product.image} alt={product.title} fill sizes="(max-width: 809.98px) 92vw, 380px" />
                </div>
                <div className="body">
                    <button type="button" className="close-btn" aria-label={STORE_UI.a11y.close} onClick={closeAll}>
                        <I.Close />
                    </button>
                    <div className="head">
                        <p className="tag">{product.tag}</p>
                        <h2 id="ch-pdp-title">{product.title}</h2>
                        <p className="price">{price(product.price)}</p>
                    </div>
                    <p className="desc">{product.description}</p>
                    <dl className="specs">
                        {product.specs.map(([k, v]) => (
                            <div key={k}>
                                <dt>{k}</dt>
                                <dd>{v}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="sizes-wrap">
                        <p className="label">{STORE_UI.pdp.sizeLabel}</p>
                        <div className="sizes" role="group" aria-label={STORE_UI.pdp.sizeLabel}>
                            {product.sizes.map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    className={selectedSize === size ? "size-btn active" : "size-btn"}
                                    aria-pressed={selectedSize === size}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                    <button
                        type="button"
                        className="ch-btn dark add"
                        onClick={() => {
                            addToCart(product.slug, selectedSize);
                            openCart();
                        }}
                    >
                        {STORE_UI.pdp.addToCart}
                    </button>
                </div>
            </div>
        </div>
    );
}

function ProductQuickView() {
    const { activeSlug } = useStrideStore();
    const product = activeSlug ? PRODUCTS_BY_SLUG.get(activeSlug) ?? null : null;
    if (!product) return null;
    return <ProductQuickViewInner key={product.slug} product={product} />;
}

function CartDrawerInner() {
    const { cart, totalQty, subtotal, closeAll, updateQty, removeItem, clearCart } = useStrideStore();
    const [checkedOut, setCheckedOut] = useState(false);
    const drawerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const id = requestAnimationFrame(() => drawerRef.current?.focus({ preventScroll: true }));
        return () => cancelAnimationFrame(id);
    }, []);

    const goShopAll = () => {
        closeAll();
        document.getElementById("shop-all")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div
            className="ch-overlay right"
            onClick={(e) => {
                if (e.target === e.currentTarget) closeAll();
            }}
        >
            <div ref={drawerRef} className="ch-cart" role="dialog" aria-modal="true" aria-labelledby="ch-cart-title" tabIndex={-1}>
                <div className="top">
                    <h2 id="ch-cart-title">
                        {STORE_UI.cart.title} {totalQty > 0 ? `(${totalQty})` : ""}
                    </h2>
                    <button type="button" className="close-btn" aria-label={STORE_UI.a11y.close} onClick={closeAll}>
                        <I.Close />
                    </button>
                </div>

                {checkedOut ? (
                    <div className="empty-state">
                        <p className="tag">Stride</p>
                        <h3>{STORE_UI.cart.doneTitle}</h3>
                        <p>{STORE_UI.cart.doneBody}</p>
                        <button type="button" className="ch-btn dark" onClick={goShopAll}>
                            {STORE_UI.cart.continueShopping}
                        </button>
                    </div>
                ) : cart.length === 0 ? (
                    <div className="empty-state">
                        <h3>{STORE_UI.cart.emptyTitle}</h3>
                        <p>{STORE_UI.cart.emptyBody}</p>
                        <button type="button" className="ch-btn dark" onClick={goShopAll}>
                            {STORE_UI.cart.shopAll}
                        </button>
                    </div>
                ) : (
                    <>
                        <ul className="items">
                            {cart.map((item) => {
                                const prod = PRODUCTS_BY_SLUG.get(item.slug);
                                if (!prod) return null;
                                return (
                                    <li key={`${item.slug}-${item.size}`} className="item">
                                        <div className="thumb">
                                            <Image src={prod.image} alt={prod.title} fill sizes="80px" />
                                        </div>
                                        <div className="details">
                                            <div className="row-top">
                                                <div>
                                                    <p className="title">{prod.title}</p>
                                                    <p className="size">
                                                        {STORE_UI.pdp.sizeLabel}: {item.size}
                                                    </p>
                                                </div>
                                                <p className="price">{price(prod.price * item.qty)}</p>
                                            </div>
                                            <div className="row-actions">
                                                <div className="stepper">
                                                    <button type="button" aria-label={STORE_UI.a11y.decrease(prod.title)} onClick={() => updateQty(item.slug, item.size, -1)}>
                                                        −
                                                    </button>
                                                    <span>{item.qty}</span>
                                                    <button type="button" aria-label={STORE_UI.a11y.increase(prod.title)} onClick={() => updateQty(item.slug, item.size, 1)}>
                                                        +
                                                    </button>
                                                </div>
                                                <button type="button" className="remove" onClick={() => removeItem(item.slug, item.size)}>
                                                    {STORE_UI.cart.remove}
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="foot">
                            <p className="note">{STORE_UI.cart.shippingNote}</p>
                            <div className="sub">
                                <span>{STORE_UI.cart.subtotal}</span>
                                <strong>{price(subtotal)}</strong>
                            </div>
                            <button
                                type="button"
                                className="ch-btn dark checkout"
                                onClick={() => {
                                    clearCart();
                                    setCheckedOut(true);
                                }}
                            >
                                {STORE_UI.cart.checkout}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

function CartDrawer() {
    const { cartOpen } = useStrideStore();
    if (!cartOpen) return null;
    return <CartDrawerInner />;
}

export function StoreOverlays() {
    return (
        <>
            <SearchModal />
            <ProductQuickView />
            <CartDrawer />
        </>
    );
}
