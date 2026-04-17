import React, { useState } from 'react'

const Counterapp = () => {
    const[count , setCount] = useState(0);
    const[isOn, setIsOn] = useState(false);
    
    const toggle = ()  =>{
        setIsOn(prevState => !prevState);
    }

    const increment = () =>{
       setCount(count+1);
    }
    const descrement = () =>{
        setCount(count-1);
    }
  return (
    <div>
          <button onClick={toggle} style={{ padding: '10px 20px' }}>
      {/* 3. Change text based on current state */}
      {isOn ? 'ON' : 'OFF'}
    </button>
        <button className='increment' onClick={() => increment()}>+</button>
             {count}
        <button className='decrement'  onClick={() => descrement()}>-</button>
    </div>
  )
}

export default Counterapp