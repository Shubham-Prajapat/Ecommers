import React, { useState, useContext } from 'react';
import prod1 from '../assest/comunity1.png';
import prod2 from '../assest/comunity2.png';
import prod3 from '../assest/comunity3.png';
import prod4 from '../assest/comunity4.png';
import { NavLink } from 'react-router-dom';
import Slider from "react-slick";
import { CartContext } from "./CartContext";

const Bestseller = () => {
       const { addToCart, openCart } = useContext(CartContext);
    // const navigate = useNavigate();

    const productlist = [
        { id: 1, title: "Laptop", productImage: prod1, price: 35000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 2, title: "Mobile", productImage: prod2, price: 70000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 3, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 4, title: "Desktop", productImage: prod4, price: 45000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { id: 5, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    ];

    const ismobile = window.innerWidth <= 768;

    const settings = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 500,
        slidesToShow: ismobile ? 2 : 4,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 3 }
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 2 }
            }
        ],
    };

    // ✅ Quantity per product (SAFE)
    const [qtyMap, setQtyMap] = useState({});

    // ✔ SAFE INCREASE
    const increaseQty = (id) => {
        setQtyMap((prev) => {
            const current = Number(prev[id] || 1);
            return {
                ...prev,
                [id]: current + 1
            };
        });
    };

    // ✔ SAFE DECREASE
    const decreaseQty = (id) => {
        setQtyMap((prev) => {
            const current = Number(prev[id] || 1);
            return {
                ...prev,
                [id]: current > 1 ? current - 1 : 1
            };
        });
    };

    // ✔ ADD TO CART WITH QTY
    const handleAddToCart = (item) => {
        const qty = Number(qtyMap[item.id] || 1);

        addToCart({
            ...item,
            qty
        });
openCart();
        // navigate("/cart");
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
                                            alt="feature"
                                            width="100%"
                                            height="100%"
                                        />
                                    </div>

                                    <div className="content">
                                        <h3 className="title">{item.title}</h3>
                                        <p className="description">{item.description}</p>
                                        <span className="price">{item.price} ₹</span>
                                    </div>
                                </NavLink>

                                <div className="add-to-cart">

                                    {/* ✔ ADD TO CART */}
                                    <button
                                        onClick={() => handleAddToCart(item)}
                                        className="add-to-cart-btn btn"
                                    >
                                        Add To Cart
                                    </button>

                                    {/* ✔ QUANTITY CONTROL */}
                                    <div
                                        className="qunty_box"
                                        style={{ display: "flex", gap: "10px", alignItems: "center" }}
                                    >
                                        <button onClick={() => decreaseQty(item.id)}>-</button>

                                        <input
                                            value={Number(qtyMap[item.id] ?? 1)}
                                            readOnly
                                            style={{ width: "40px", textAlign: "center" }}
                                        />

                                        <button onClick={() => increaseQty(item.id)}>+</button>
                                    </div>

                                </div>

                            </div>
                        ))}

                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default Bestseller;