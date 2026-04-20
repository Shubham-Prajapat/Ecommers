import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const { cartItems, clearCart } = useContext(CartContext);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.qty,
        0
    );

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // if (!form.name || !form.email || !form.address) {
        //     alert("Please fill all fields");
        //     return;
        // }

        // 🧾 Create order object
        const order = {
            user: form,
            items: cartItems,
            total: totalPrice,
            date: new Date().toISOString()
        };

        console.log("ORDER PLACED:", order);

        clearCart();

        navigate("/success");
    };

    return (
        <div className="checkout-page section-padding">
            <div className="container">

                <h2>Checkout</h2>

                <div className="checkout-wrapper">

                    {/* FORM */}
                    <form onSubmit={handleSubmit} className="checkout-form">
                        <div className="field">
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="field">

                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="field">
                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone"
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="field">
                            <textarea
                                name="address"
                                placeholder="Address"
                                onChange={handleChange}
                            ></textarea>
                        </div>
                        <button type="submit" className="button place-order btn">
                            Place Order
                        </button>

                    </form>

                    {/* ORDER SUMMARY */}
                    <div className="order-summary">

                        <h3>Order Summary</h3>

                        {cartItems.map((item) => (
                            <div key={item.id} className="summary-item">
                                <p>{item.title} x {item.qty}</p>
                                <p>{item.price * item.qty} ₹</p>
                            </div>
                        ))}

                        <hr />

                        <h3>Total: {totalPrice} ₹</h3>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Checkout;