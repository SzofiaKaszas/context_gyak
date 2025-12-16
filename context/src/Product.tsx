import type Products from "./interfaces";

export function Product(product: Products) {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">{product.name} - {product.price}</h5>
        <p className="card-text">
          {product.bio}
        </p>
        <a href="#" className="btn btn-primary">
          Buy
        </a>
      </div>
    </div>
  );
}
