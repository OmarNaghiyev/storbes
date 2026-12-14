import { Product } from "@/data/products";

/**
 * One line of the shelf, read like the back of a jar: the name as the packet
 * prints it, the English name and what it is, then the category.
 * product.image is kept in the data for when real photographs arrive.
 */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <li className="product">
      <p className="product__local cyr" lang="ru">
        {product.nameLocal}
      </p>
      <div>
        <h3>{product.name}</h3>
        <p className="product__desc">{product.description}</p>
      </div>
      <p className="product__cat">{product.category}</p>
    </li>
  );
}
