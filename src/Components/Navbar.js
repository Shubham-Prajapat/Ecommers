import React, { useState, useEffect, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assest/logo_Murshmallow1.svg';
import cart from '../assest/cart.svg';
import search from '../assest/icons8-search.svg'
import account from '../assest/account.svg';
import { CartContext } from "./CartContext";
import Headerdrawermenu from './Headerdrawermenu';
import { useNavigate } from 'react-router-dom';

import prod1 from '../assest/comunity1.png';
import prod2 from '../assest/comunity2.png';
import prod3 from '../assest/comunity3.png';
import prod4 from '../assest/comunity4.png';


const Navbar = () => {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();


  const { cartItems } = useContext(CartContext);

  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  // 🔥 Dummy product list
  const productlist = [
    { id: 1, title: "Laptop", productImage: prod1, price: 35000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    { id: 2, title: "Mobile", productImage: prod2, price: 70000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    { id: 3, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    { id: 4, title: "Desktop", productImage: prod4, price: 45000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    { id: 5, title: "Speaker", productImage: prod3, price: 50000, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },

  ]

  // 🔥 Filter logic
  useEffect(() => {
    if (query.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = productlist.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered);
    }
  }, [query]);

  // 🔥 Search button click
  const handleSearch = () => {
    if (query.trim() !== "") {
      navigate(`/search?q=${query}`);
      setSuggestions([]);
    }
  };


  return (
    <div className={`header navbar ${sticky ? 'sticky' : ''}`}>
      <div className='container'>
        <div className='humberger-menu-drawer' onClick={toggleDrawer}>
          <span className='line'></span>
          <span className='line'></span>
          <span className='line'></span>
        </div>

        <div className='logo_div'>
          <h1>
            <NavLink to="/">
              <img src={logo} alt='logoimg' />
            </NavLink>
          </h1>
        </div>

        <nav className='navigation'>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/service">Service</NavLink></li>
            <li><NavLink to="/faq">Faq</NavLink></li>
          </ul>
        </nav>

        {/* <div className='header-icon'>
          <div className="search-box">

            <input
              type="text"
              className="input_field"
              placeholder="Search here"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <img src={search} className="search-icon" alt="icon" width={20} height={20}/>

            {suggestions.length > 0 && (
              <ul className="suggestion-box">
                {suggestions.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setQuery(item);
                      setSuggestions([]);
                      navigate(`/search?q=${item}`);
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}

          </div>

          <NavLink to="/cart" className="cart-wrapper">
            <img src={cart} className='cart-icon icon' alt='icon' width={20} height={20} />
            {cartItems.length > 0 && <span className="cart-count">{cartItems.length}</span>}
          </NavLink>

          <NavLink to="">
            <img src={account} className='account-icon icon' alt='icon' width={20} height={20} />
          </NavLink>
        </div> */}
        <div className='header-icon'>

          <div className="search-box">

            <input
              type="text"
              className="input_field"
              placeholder="Search here"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {/* 🔍 Click Search */}
            <img
              src={search}
              className="search-icon"
              alt="icon"
              width={20}
              height={20}
              onClick={handleSearch}
              style={{ cursor: "pointer" }}
            />

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <ul className="suggestion-box">
                {suggestions.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => {
                      navigate(`/product/${item.id}`);
                      setQuery(item.title);
                      setSuggestions([]);
                    }}
                  >
                    <NavLink to={`/product/${item.id}`}>
                    <div className="suggestion-item">

                      {/* image */}
                      <img src={item.productImage} width="60" />

                      {/* title */}
                      <span>{item.title}</span>

                      {/* price */}
                      <div className='price'>
                      <span>₹{item.price}</span>
                      </div>

                    </div>
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}

          </div>

          {/* Cart */}
          <NavLink to="/cart" className="cart-wrapper">
            <img src={cart} alt="cart" width={20} height={20}  className='cart-icon icon'/>
             {cartItems.length > 0 && <span className="cart-count">{cartItems.length}</span>}
          </NavLink>

          {/* Account */}
          <NavLink to="/account">
            <img src={account} alt="account" width={20} height={20} className='account-icon icon' />
          </NavLink>

        </div>
      </div>

      {/* Add drawer here */}
      <Headerdrawermenu isOpen={isOpen} toggleDrawer={toggleDrawer} />
    </div>
  );
};

export default Navbar;