import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import { NavLink } from "react-router-dom";

const Cartdrawer = () => {
    const {
        cartItems,
        isCartOpen,
        closeCart,
        updateQty,
        deleteItem
    } = useContext(CartContext);

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    return (
        <>
            {/* Overlay */}
            {isCartOpen && <div className="overlay" onClick={closeCart}></div>}

            {/* Drawer */}
            <div className={`cart-drawer ${isCartOpen ? "open" : ""}`}>

                <div className="drawer-content">

                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <h3>Your Cart</h3>
                        {/* <button onClick={closeCart}>X</button> */}
                        <div className='cross_cancel' onClick={closeCart}>
                            <span className='cross1'></span>
                            <span className='cross2'></span>
                        </div>
                    </div>

                    {cartItems.length === 0 ? (
                        <p>Cart is empty</p>
                    ) : (
                        <>
                            {cartItems.map((item) => (
                                <div key={item.id} className="drawer-item">

                                    <img src={item.productImage} width="60" alt="" />

                                    <div>
                                        <h4>{item.title}</h4>
                                        <p>{item.price} ₹</p>

                                        <div className="qunty_box" style={{ display: "flex", gap: "5px" }}>
                                            <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>

                                            <input value={item.qty} readOnly />

                                            <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                                        </div>

                                        <button className="cart_button" onClick={() => deleteItem(item.id)}>
                                            Remove
                                        </button>
                                    </div>

                                </div>
                            ))}
                            <div className="cart-drawer-checkout">

                                <h4>Total: {total} ₹</h4>
                                <NavLink to="/checkout" onClick={closeCart}>
                                     <button className="button btn">Checkout</button>
                                </NavLink>
                            </div>
                        </>
                    )}

                </div>
            </div>
        </>
    );
};

export default Cartdrawer;