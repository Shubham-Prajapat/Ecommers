import React, { useState } from 'react';
import prod1 from '../assest/comunity1.png';
import prod2 from '../assest/comunity2.png';
import prod3 from '../assest/comunity3.png';
import prod4 from '../assest/comunity4.png';
import QuantitySelector from './Quantityselector';

const Productlist = () => {
    const [cart, setCart] = useState([]);

    const products = [
        { id: 1, name: "shirt", productimg: prod1, price: 400 },
        { id: 2, name: "T-shirt", productimg: prod2, price: 300 },
        { id: 3, name: "Jeans", productimg: prod3, price: 800 },
        { id: 4, name: "Hat", productimg: prod4, price: 200 }
    ];

    const addtocart = (product) => {
        const cartItem = {
            ...product,
            cartId: Date.now() + Math.random() // unique id for each cart item
        };

        setCart([...cart, cartItem]);
    };

    const deleteFromCart = (cartId) => {
        const updatedCart = cart.filter((item) => item.cartId !== cartId);
        setCart(updatedCart);
    };

    return (
        <div className='main_cart_section'>
            <h1>Product</h1>

            <div className='cart_section'>

                {/* PRODUCTS */}
                <div className='product-grid'>
                    {products.map((item) => (
                        <div key={item.id}>
                            <img src={item.productimg} alt='productimage' width={200} height={200} />
                            <h3>{item.name} - ₹{item.price}</h3>

                            <button onClick={() => addtocart(item)}>
                                Add to Cart
                            </button>

                            <QuantitySelector />
                        </div>
                    ))}
                </div>

                {/* CART */}
                <div className='cart_aria'>
                    <h1>🛒 Cart</h1>

                    <div className='cart_grid'>
                        {cart.map((item) => (
                            <div key={item.cartId} className='cart_item'>

                                <img src={item.productimg} alt='productimage' width={80} height={80} />

                                <div className='name_price'>
                                    {item.name} - ₹{item.price}
                                </div>

                                <QuantitySelector />

                                <button onClick={() => deleteFromCart(item.cartId)}>
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Productlist;