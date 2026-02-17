import React, { useContext } from 'react';
import { create } from './component';
import cart_cross_icon from '../assets/cart_cross_icon.png';
import './Cart.css';

const Cart = () => {
  const { all_products,
    addcart,
    removecart,cart } = useContext(create);

  // Grand total calculation
  const totalAmount = all_products.reduce((acc, product) => {
    if (cart[product.id] > 0) {
      acc += cart[product.id] * product.new_price;
    }
    return acc;
  }, 0);

  return (
    <div className="cart">
      <div className="cartdetails">
        <h4>Product</h4>
        <h4>Title</h4>
       
        <h4>Quantity</h4>
        <h4>Total</h4>
        <h4>Remove</h4>
      </div>

      <div className="cartitems">
        {all_products.map((product) => {
          if (cart[product.id] > 0) {
            return (
              <div className="cartitem" key={product.id}>
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
               
                {/* Quantity buttons */}
                <div className="qty">
                  <button onClick={() => removecart(product.id)}>-</button>
                  <span>{cart[product.id]}</span>
                  <button onClick={() => addcart(product.id)}>+</button>
                </div>

                <h4>₹{cart[product.id] * product.new_price}</h4>

                <button className="remove" onClick={() => removecart(product.id)}>
                  <img src={cart_cross_icon} alt="cross" />
                </button>
              </div>
            );
          }
          return null;
        })}
      </div>

      {/* Grand Total */}
      <div className="carttotal">
        <h2>Grand Total : ₹{totalAmount}</h2>
        <button className="checkout">Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
