import { Product } from "@/data/products";

/**
 * One product, read like the back of a jar: the photo, the name as the packet
 * prints it, the English name, and a line on what it is, so it can be read
 * aloud when someone asks "what is kvas?". The photo opens larger.
 */
export default function ProductCard({
  product,
  onOpen,
}: {
  product: Product;
  onOpen: (product: Product) => void;
}) {
  const { image } = product;
  return (
    <li className="product">
      <button
        type="button"
        className="product__photo"
        onClick={() => onOpen(product)}
        aria-label={`Enlarge the photo of ${product.name}`}
      >
        <img
          src={image.thumb}
          alt={product.name}
          width={image.tw}
          height={image.th}
          loading="lazy"
          decoding="async"
        />
      </button>
      <p className="product__local cyr" lang={product.nameLocal.match(/[іїєґ]/i) ? "uk" : "ru"}>
        {product.nameLocal}
      </p>
      <h3>{product.name}</h3>
      <p className="product__desc">{product.description}</p>
    </li>
  );
}
