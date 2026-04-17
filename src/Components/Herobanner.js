import React from 'react'
import banner from '../assest/banner.png'
import mobilebanner from '../assest/mobilebanner.png'
import { NavLink } from 'react-router-dom';
const Herobanner = () => {
    return (
        <div className='hero-banner-section'>
            <div className='no-container'>
                <div className='medibox'>
                    <img src={banner} alt='herobanner' className='desktop' />
                    <img src={mobilebanner} alt='banner' className='mobile'/>
                </div>
                <div className='content'>
                    <h1 className='title'>Loream Ipsum</h1>
                    <NavLink to="" className='button btn'>Shop Now</NavLink>
                </div>
            </div>
        </div>
    )
}

export default Herobanner;