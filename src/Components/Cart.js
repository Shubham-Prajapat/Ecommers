import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import { NavLink } from 'react-router-dom';
const CartPage = () => {

    const { cartItems, deleteItem, clearCart } = useContext(CartContext);

    const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

    return (
        <div className="cart-page section-padding">
            <div className="container">
                <h2>Your Cart</h2>

                {cartItems.length === 0 ? (
                    <h3>Your cart is empty</h3>
                ) : (
                    <>
                        <ul className="cart-items">
                            {cartItems.map((item, index) => (
                                <li key={index} className="cart-item">
                                    <NavLink to={`/product/${item.id}`}>
                                        <img src={item.productImage} alt={item.title} width="100" />
                                    </NavLink>
                                    <div>
                                        <h4>{item.title}</h4>
                                        <p>{item.price} ₹</p>

                                        {/* ❌ DELETE BUTTON */}
                                        <button
                                            className="cart_button"
                                            onClick={() => deleteItem(index)}
                                        >
                                            Delete
                                        </button>

                                    </div>
                                </li>
                            ))}
                        </ul>

                        <h3>Total: {totalPrice} ₹</h3>

                        {/* 🧹 CLEAR ALL BUTTON */}
                        <button className="button" onClick={clearCart}>
                            Clear Cart
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default CartPage;