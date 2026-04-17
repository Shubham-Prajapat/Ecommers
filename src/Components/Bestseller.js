import React from 'react'
import prod1 from '../assest/comunity1.png';
import prod2 from '../assest/comunity2.png';
import prod3 from '../assest/comunity3.png';
import prod4 from '../assest/comunity4.png';
import { NavLink } from 'react-router-dom';
import Slider from "react-slick";

import { useContext } from "react";
import { CartContext } from "./CartContext"
const Bestseller = () => {
    const { addToCart } = useContext(CartContext);


    const productlist = [
        { id: 1, title: "Laptop", productImage: prod1, price: 35000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 2, title: "Mobile", productImage: prod2, price: 70000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 3, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 4, title: "Desktop", productImage: prod4, price: 45000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 5, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },

    ]
const ismobile = window.innerWidth <= 768;
    var settings = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 500,
        slidesToShow: ismobile ? 2: 4,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                },
            },
            
        ],
    };
    return (
        <div className='feature-collection-section section-padding'>
            <div className='container'>
                <h2 className='heading'>Bestseller Collection</h2>
                <div className="bestseller-collection">
                    <Slider {...settings}>
                        {productlist.map((item) => (
                            <div key={item.id} className="bestseller-item">

                                <NavLink to={`/product/${item.id}`}>
                                    <div className="media">
                                        <img
                                            src={item.productImage}
                                            alt="featureimage"
                                            width="100%"
                                            height="100%"
                                        />
                                    </div>

                                    <div className="content">
                                        <h3 className="title">{item.title}</h3>
                                        <p className="description">{item.description}</p>
                                        <span className="price">{item.price}₹</span>
                                    </div>
                                </NavLink>

                                <div className="add-to-cart">
                                    <button onClick={() => addToCart(item)} className="add-to-cart-btn btn">
                                        Add To Cart
                                    </button>
                                </div>

                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    )
}

export default Bestseller;