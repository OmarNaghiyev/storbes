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
    <main className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl lg:text-5xl font-bold text-body-text mb-3">
          Our Products
        </h1>
        <p className="text-gray-500 mb-10 text-lg">
          A selection of authentic Ukrainian and Eastern European groceries.
        </p>

        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gold text-dark-bg shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-amber-50 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-16">
            No products in this category yet.
          </p>
        )}
      </div>
    </main>
  );
}
