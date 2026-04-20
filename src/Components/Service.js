import React from 'react'
import image from '../assest/portfolio.jpg'
import { NavLink } from 'react-router-dom'
import herobanner from '../assest/slide-01.jpg'

const Service = () => {
  return (
    <div className='about-section-main service-banner'>
      <div className='banner'>
      <img src={herobanner} alt='herobanner' className='abouthero' />
        <h1 className='about-heading'>Service</h1>
        </div>
    <div className='about-section section-padding'>
        <div className='container'>
          <h2 className='about-title'> The standard Lorem Ipsum passage, used since the 1500s </h2>
            <div className='img-with-text'>
                <div className='mediabox'>
                    <img src={image} alt='aboutimg' className='about-sec-img'/>
                </div>
                <div className='contentbox'>
                    <h2 className='title ourtitle'>Our Story</h2>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                    <NavLink to="" className='button btn'>Learn More</NavLink>
                </div>
            </div>
        </div>
    </div>
     </div>
  )
}

export default Service