import React from 'react'
import logo from '../assest/logo_Murshmallow1.svg'
import { NavLink } from 'react-router-dom'
import insta from '../assest/insta.jpeg'
import whatsp from '../assest/footer-whatsp.png'
import payment from '../assest/payment.svg'
const Footer = () => {
    return (
        <footer className='footer-section section-padding'>
            <div className='container'>
                <div className='footer-container'>
                    <div className='logo-aria'>
                        <NavLink to="/">
                            <img src={logo} alt='logoimg' />
                        </NavLink>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
                    </div>
                    <div className='menu-link'>
                        <h3 className='footer-heading'>Quick Link</h3>
                        <ul>
                            <li>
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/about">About</NavLink>
                            </li>
                            <li>
                                <NavLink to="/service"> Service</NavLink>
                            </li>
                            <li>
                                <NavLink to="/faq">Faq</NavLink>
                            </li>
                        </ul>
                    </div>
                    <div className='menu-link'>
                        <h3 className='footer-heading'>Our Policy</h3>
                        <ul>
                            <li>
                                <NavLink to="/privacy-policy">Privacy Policy</NavLink>
                            </li>
                            <li>
                                <NavLink to="/refound-policy">Refound Policy</NavLink>
                            </li>
                            <li>
                                <NavLink to="/term-&-condition">Terms & Conditions</NavLink>
                            </li>
                        </ul>
                    </div>
                    <div className='social-icons'>
                        <div className='social-media'>
                            <ul>
                                <li>
                                    <NavLink to="">
                                        <img src={insta} alt='instaicon' width={40} height={35} />
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="">
                                        <img src={whatsp} alt='whatspicon' width={40} height={35} />
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className='bottom-footer'>
                    <div className='copyright'>
                       copyright@2026 <NavLink to="/">MyWeb</NavLink>
                    </div>
                    <div className='payment-icon'>
                        <img src={payment} alt='paymenticon' className='payment' />
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer