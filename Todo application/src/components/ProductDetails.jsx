import React, { useContext } from 'react'
import { UserContext } from '../App'

const ProductDetails = ( {deepName = "SAMSUNG" ,deeprice =20000 ,deepDiscription =" 128GB RAM  with 240GB" }) => {

  let {user} = useContext( UserContext)

  console.log(user);
  

  return (
    <section>
      <article> User Name : { user.uName }</article>
      <article> User Mail : { user.email}</article>
         <h3>{deepName} </h3> 
         <h6>{deeprice} </h6> 
         <p>{deepDiscription} </p> 
     </section>
  )
    //////// this is called props drilling  // this is not good method //
}

export default ProductDetails

// ProductDetails.defaultProps = {
//     deepName : "SAMSUNG",
//     deeprice : 20000,
//     deepDiscription :" 128GB RAM  with 240GB"
// }

