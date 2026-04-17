import React from 'react'
import Icon1 from '../assest/icon1.png';
import Icon2 from '../assest/icon2.png';
import Icon3 from '../assest/icon3.png';
import Icon4 from '../assest/icon4.png';
const Iconwithtext = () => {
    const Icons = [
        {id: 1 , Icon: Icon1, title: "Lorem Ipsum"},
        {id: 2 , Icon: Icon2, title: "Lorem Ipsum"},
        {id: 3 , Icon: Icon3, title: "Lorem Ipsum"},
        {id: 4 , Icon: Icon4, title: "Lorem Ipsum"}
    ]
  return (
    <div className='icon-with-text-section section-padding'>
        <div className='container'>
            <h2 className='heading'>Our Feature</h2>
            <ul>
                {Icons.map((item) => (
                    <li key={item.id}>
                        <img src={item.Icon} className='icon'  alt='icon' width={100} height={100}/>
                        <h3>{item.title}</h3>
                    </li>
                ))}
            </ul>
        </div>
    </div>
  )
}

export default Iconwithtext