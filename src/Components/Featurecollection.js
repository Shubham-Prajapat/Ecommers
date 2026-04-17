import React from 'react'
import prod1 from '../assest/comunity1.png';
import prod2 from '../assest/comunity2.png';
import prod3 from '../assest/comunity3.png';
import prod4 from '../assest/comunity4.png';
import { NavLink } from 'react-router-dom';
import { useContext } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
const Featurecollection = () => {
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();
    const productlist = [
        { id: 1, title: "Laptop", productImage: prod1, price: 35000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 2, title: "Mobile", productImage: prod2, price: 70000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 3, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 4, title: "Desktop", productImage: prod4, price: 45000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." }
    ]
    return (
        <div className='feature-collection-section section-padding'>
            <div className='container'>
                <h2 className='heading'>Feature Collection</h2>
                <ul className='feature-collection'>
                    {productlist.map((item) => (
                        <li key={item.id}>
                            <NavLink to={`/product/${item.id}`}>
                                <div className='media'>
                                    <img src={item.productImage} alt='featureimage' width="100%" height="100%" />
                                </div>
                                <div className='content'>
                                    <h3 className='title'>{item.title}</h3>
                                    <p className='description'>{item.description}</p>
                                    <span className='price'>{item.price}₹</span>
                                </div>
                            </NavLink>
                            <div className='add-to-cart'>
                                <button onClick={() => {
                                    addToCart(item);
                                    navigate("/cart");
                                }} className='add-to-cart-btn btn'>Add To Cart</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Featurecollection