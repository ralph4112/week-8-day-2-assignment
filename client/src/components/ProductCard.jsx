import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      <p className="product-price">KES {product.price.toLocaleString()}</p>
      <p className="product-category">{product.category}</p>
      {product.description ? (
        <p className="product-description">{product.description}</p>
      ) : null}
    </article>
  );
}
