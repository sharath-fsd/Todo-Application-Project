import React from 'react'
import ProductDetails from './ProductDetails';

const Productitem = ({product}) => {

    // console.log(props);
    
    // let {product} = props
    // console.log(product);
    
    
  return (
    <div>
        <h1> Product Item Display </h1>

        <ProductDetails
        
         deepName = {product.Name}
         deeprice = {product.price}
         deepDiscription = {product.Discription}

         
        />
    </div>
  )
}

export default Productitem 