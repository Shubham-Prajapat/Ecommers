import React, { useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CartContext } from "./CartContext";

import prod1 from '../assest/comunity1.png';
import prod2 from '../assest/comunity2.png';
import prod3 from '../assest/comunity3.png';
import prod4 from '../assest/comunity4.png';

const Productpage = () => {
    const { addToCart } = useContext(CartContext);
    const { id } = useParams();

    const [qty, setQty] = useState(1);

    const productlist = [
        { id: 1, title: "Laptop", productImage: prod1, price: 35000, description: "Lorem Ipsum is simply dummy text." },
        { id: 2, title: "Mobile", productImage: prod2, price: 70000, description: "Lorem Ipsum is simply dummy text." },
        { id: 3, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text." },
        { id: 4, title: "Desktop", productImage: prod4, price: 45000, description: "Lorem Ipsum is simply dummy text." }
    ];

    const product = productlist.find((item) => item.id === parseInt(id));

    if (!product) return <h2>Product not found</h2>;

    const increaseQty = () => setQty(qty + 1);

    const decreaseQty = () => {
        if (qty > 1) setQty(qty - 1);
    };

    const handleAddToCart = () => {
        addToCart({ ...product, qty });
    };

    return (
        <div className="product-page section-padding">
            <div className="container">

                <div className="product-details">

                    <div className="image">
                        <img src={product.productImage} alt={product.title} width="100%" />
                    </div>

                    <div className="info">
                        <h2>{product.title}</h2>
                        <p>{product.description}</p>
                        <h3>{product.price} ₹</h3>

                        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>

                            <button onClick={handleAddToCart} className="button btn">
                                Add To Cart
                            </button>

                            <div className='qunty_box' style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                                <button onClick={decreaseQty}>-</button>

                                <input
                                    value={qty}
                                    readOnly
                                    style={{ width: "40px", textAlign: "center" }}
                                />

                                <button onClick={increaseQty}>+</button>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Productpage;