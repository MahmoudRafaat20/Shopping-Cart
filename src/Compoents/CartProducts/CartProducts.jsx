import React from 'react';
import { useCart } from '../Context/CartContext';

const CartProducts = () => {
  const { cartProducts, removeFromCart } = useCart();

  return (
    <div className="container mt-5 row">
      <h2>Your Cart</h2>
      {cartProducts.length === 0 ? (
        <p>No products in cart.</p>
      ) : (
        cartProducts.map((product, index) => (
          <div key={index} className="d-flex align-items-center justify-content-between border p-3 mb-2 col-md-4 mx-2">
            <div>
                <img src={product.imageURL} alt={product} width={100} />
              <h4>{product.title}</h4>
              <p>{product.salePrice} EGP</p>
            </div>
            <button
              className="btn btn-danger"
              onClick={() => removeFromCart(product.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default CartProducts;
