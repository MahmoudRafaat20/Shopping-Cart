import React from "react";
import { Products } from "../Products/Products";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";

const ProductsPage = () => {
  const { addToCart } = useCart();

  return (
    <div className="products row mt-5 mx-5">
      {Products.map((Product, index) => (
        <div className="product col-md-4 mb-3 " key={index}>
          <img src={Product.imageURL} alt={Product.title} />
          <h3>Product: {Product.title}</h3>
          <h3>Category: {Product.category}</h3>
          <h3>Color: {Product.color}</h3>
          <h4>
            Price: <del>{Product.price} EGP</del> {Product.salePrice} EGP
          </h4>
          <div className="d-flex align-items-center justify-content-between">
            <button
              className="btn btn-primary mb-3"
              onClick={() => addToCart(Product)}
            >
              Add to Cart
            </button>
            <Link className="fa-regular fa-heart text-primary" to={"/cart"}></Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductsPage;
