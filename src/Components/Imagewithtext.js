import React from 'react'
import aboutimg from '../assest/aboutimg.png'
import { NavLink } from 'react-router-dom';
const Imagewithtext = () => {
  return (
    <div className='img-with-text-section section-padding'>
        <div className='container'>
            <div className='img-with-text'>
                <div className='mediabox'>
                    <img src={aboutimg} alt='aboutimg'/>
                </div>
                <div className='contentbox'>
                    <h2 className='title ourtitle'>Our Story</h2>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                    <NavLink to="/about" className='button btn'>Learn More</NavLink>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Imagewithtext;