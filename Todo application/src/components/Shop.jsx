import React from 'react'
import { useState } from 'react'
import Productitem from './Productitem'

const Shop = () => {
    let [product , setproduct] = useState( { Name : "iPhone" , price : 100000 , Discription : "8GB RAM 128GB"})
  return (
    <div>
        <h1>Welcome to my Shop </h1>
        <Productitem product = { product}/>
    </div>
  )
}

export default Shop