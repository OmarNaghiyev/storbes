"use client";

import { useState } from "react";
import { products, categories, type Category } from "@/data/products";
import ProductCard from "./ProductCard";

export default function CatalogClient() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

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
          A selection of authentic Ukrainian and Eastern European groceries.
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
              onClick={() => setActiveCategory(cat)}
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
          <ul className="index">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        ) : (
          <p className="index__empty">No products in this category yet.</p>
        )}
      </section>
    </main>
  );
}
