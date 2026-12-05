import product from "../product";

function Price() {
  return <p className="product-price">KSh {product.price.toLocaleString()}</p>;
}

export default Price;
