import React from 'react'
import { useParams } from 'react-router-dom'
import prod1 from '../assest/comunity1.png';
import prod2 from '../assest/comunity2.png';
import prod3 from '../assest/comunity3.png';
import prod4 from '../assest/comunity4.png';
import { useContext } from "react";
import { CartContext } from "./CartContext";
const Productpage = () => {
    const { addToCart } = useContext(CartContext);
    const { id } = useParams();

    const productlist = [
        { id: 1, title: "Laptop", productImage: prod1, price: 35000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 2, title: "Mobile", productImage: prod2, price: 70000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 3, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 4, title: "Desktop", productImage: prod4, price: 45000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." }
    ];

    const product = productlist.find((item) => item.id === parseInt(id));

    if (!product) {
        return <h2>Product not found</h2>;
    }

    return (
        <div className="product-page section-padding">
            <div className="container">
                <div className="product-details">

                    <div className="image">
                        <img src={product.productImage} alt={product.title} width="100%" height="100%" />
                    </div>

                    <div className="info">
                        <h2>{product.title}</h2>
                        <p>{product.description}</p>
                        <h3>{product.price} ₹</h3>

                        <div className='add-to-cart'>
                            <button
                                className='button add-to-cart-btn btn'
                                onClick={() => addToCart(product)}
                            >
                                Add To Cart
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Productpage;