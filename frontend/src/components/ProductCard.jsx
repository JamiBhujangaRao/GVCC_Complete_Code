import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/products/${product.id}`}
      className="card-link"
      style={{ textDecoration: "none" }}
    >
      <div className="product-card">
        <img src={product.image_url} alt={product.name} />
        <div className="product-card-content">
          <h3>{product.name}</h3>
          <p>{product.short_desc}</p>
          <span>Rs. {product.price}</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
