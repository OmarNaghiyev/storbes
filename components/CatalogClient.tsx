"use client";

import { useEffect, useRef, useState } from "react";
import {
  products,
  categories,
  categorySlug,
  type Category,
  type Product,
} from "@/data/products";
import ProductCard from "./ProductCard";

export default function CatalogClient() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [open, setOpen] = useState<Product | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // A link such as /catalog#hot-dogs-and-coffee opens that category
  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.slice(1);
      const match = categories.find((c) => c !== "All" && categorySlug(c) === slug);
      if (match) setActiveCategory(match);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const show = (p: Product) => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(p);
  };
  const close = () => {
    setOpen(null);
    opener.current?.focus();
  };

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <main id="main">
      <section className="page-head" aria-labelledby="catalog-title">
        <div className="container">
          <h1 id="catalog-title">Our products</h1>
          <p className="lead">
            What the shelves hold, and what each thing is. Tap a photo to see it
            larger.
          </p>

          {/* Category filter tabs */}
          <div
            className="filters"
            role="tablist"
            aria-label="Filter products by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  history.replaceState(null, "", cat === "All" ? "/catalog" : `#${categorySlug(cat)}`);
                }}
                role="tab"
                aria-selected={activeCategory === cat}
                aria-controls="product-list"
                className="chip"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product list */}
      <section
        className="container catalog-list"
        id="product-list"
        role="tabpanel"
        aria-label={`${activeCategory} products`}
      >
        <h2 className="visually-hidden">Products</h2>
        {filtered.length > 0 ? (
          <ul className="gallery">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onOpen={show} />
            ))}
          </ul>
        ) : (
          <p className="index__empty">No products in this category yet.</p>
        )}
      </section>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={open ? `${open.name}, larger photo` : "Larger photo"}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {open && (
          <figure>
            <img src={open.image.src} alt={open.name} width={open.image.w} height={open.image.h} />
            <figcaption>
              <span className="cyr" lang="ru">{open.nameLocal}</span>
              <span>{open.name}</span>
              <span className="lightbox__desc">{open.description}</span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox__close" onClick={close}>
          Close
        </button>
      </dialog>
    </main>
  );
}
