import { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      {/* PLACEHOLDER: product image — replace this div with <img src={product.image} alt={product.name} className="w-full h-full object-cover" /> */}
      <div
        className="aspect-square bg-amber-50 flex items-center justify-center border-b border-amber-100"
        aria-label={`${product.name} product image - placeholder`}
      >
        <span className="font-heading text-5xl text-amber-200 select-none">
          {product.nameLocal.charAt(0)}
        </span>
      </div>

      <div className="p-4">
        <span className="inline-block text-xs font-medium text-gold bg-amber-50 border border-amber-100 px-2 py-0.5 rounded mb-2">
          {product.category}
        </span>
        <h3 className="font-heading text-base font-semibold text-body-text leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-amber-700 font-medium mb-2">
          {product.nameLocal}
        </p>
        <p className="text-sm text-gray-500 leading-relaxed">
          {product.description}
        </p>
      </div>
    </div>
  );
}
