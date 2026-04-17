import React from 'react'
import Featurecollection from './Featurecollection'
import Iconwithtext from './Iconwithtext'
import Imagewithtext from './Imagewithtext'
import Herobanner from './Herobanner'
import Bestseller from './Bestseller'
import Counter from './Counter'
// import Counterapp from './Counterapp'
// import Datafetch from './Datafetch'

const Home = () => {
  return (
    <div>
      <Herobanner/>
      {/* <Counterapp/> */}
      <Featurecollection/>
      <Bestseller/>
      <Counter/>
      {/* <Datafetch/> */}
      <Iconwithtext />
      <Imagewithtext/>
    </div>
  )
}

export default Home