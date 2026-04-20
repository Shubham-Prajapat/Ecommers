// import React, { useContext } from "react";
// import { CartContext } from "./CartContext";
// import { NavLink } from 'react-router-dom';
// const CartPage = () => {

//     const { cartItems, deleteItem, clearCart } = useContext(CartContext);

//     const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

//     return (
//         <div className="cart-page section-padding">
//             <div className="container">
//                 <h2>Your Cart</h2>

//                 {cartItems.length === 0 ? (
//                     <h3>Your cart is empty</h3>
//                 ) : (
//                     <>
//                         <ul className="cart-items">
//                             {cartItems.map((item, index) => (
//                                 <li key={index} className="cart-item">
//                                     <NavLink to={`/product/${item.id}`}>
//                                         <img src={item.productImage} alt={item.title} width="100" />
//                                     </NavLink>
//                                     <div>
//                                         <h4>{item.title}</h4>
//                                         <p>{item.price} ₹</p>

//                                         {/* ❌ DELETE BUTTON */}
//                                         <button
//                                             className="cart_button"
//                                             onClick={() => deleteItem(index)}
//                                         >
//                                             Delete
//                                         </button>

//                                     </div>
//                                 </li>
//                             ))}
//                         </ul>

//                         <h3>Total: {totalPrice} ₹</h3>

//                         {/* 🧹 CLEAR ALL BUTTON */}
//                         <button className="button" onClick={clearCart}>
//                             Clear Cart
//                         </button>
//                     </>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default CartPage;


import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import { NavLink } from "react-router-dom";
import payment from '../assest/payment.svg'
import { useNavigate } from "react-router-dom";
const CartPage = () => {
    const { cartItems, deleteItem, clearCart, updateQty } = useContext(CartContext);
const navigate = useNavigate();
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.qty,
        0
    );

    return (
        <div className="cart-page section-padding">
            <div className="container">

                <h2>Your Cart</h2>

                {cartItems.length === 0 ? (
                    <h3>Your cart is empty</h3>
                ) : (
                    <>
                        <ul className="cart-items">

                            {cartItems.map((item) => (
                                <li key={item.id} className="cart-item">

                                    <NavLink to={`/product/${item.id}`}>
                                        <img src={item.productImage} alt={item.title} width="200" />
                                    </NavLink>

                                    <div>
                                        <h4>{item.title}</h4>

                                        <p>Price: {item.price} ₹</p>

                                        {/* <p>Total: {item.price * item.qty} ₹</p> */}

                                        {/* ✅ QUANTITY CONTROL */}
                                        <div className="qunty_box" style={{ display: "flex", alignItems: "center" }}>

                                            <button
                                                onClick={() => updateQty(item.id, item.qty - 1)}
                                                disabled={item.qty <= 1}
                                            >
                                                -
                                            </button>

                                            <input
                                                value={item.qty}
                                                readOnly
                                                style={{ width: "40px", textAlign: "center" }}
                                            />

                                            <button
                                                onClick={() => updateQty(item.id, item.qty + 1)}
                                            >
                                                +
                                            </button>

                                        </div>

                                        {/* DELETE */}
                                        <button className="cart_button" onClick={() => deleteItem(item.id)}>
                                            Delete
                                        </button>
                                            
                                    </div>

                                </li>
                            ))}

                        </ul>

                        <h3>Total: {totalPrice} ₹</h3>

                        <button className="button" onClick={clearCart}>
                            Clear Cart
                        </button>
                        <div className="checkout-box">
                            <div className="checkout">
                                <button className="button btn-checkout" onClick={() => navigate("/checkout")}>
                                    Checkout
                                </button>
                            </div>
                            <div className='payment-icon'>
                                <img src={payment} alt='paymenticon' className='payment' />
                            </div>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
};

export default CartPage;