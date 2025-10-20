import React, { useEffect } from 'react'
import { store_product } from '../Store/stored.jsx'
import ProductCard from '../component/ProductCard.jsx';

const HomePage = () => {

  const { fetchProduct,product} =store_product();

  // getting the all data
  useEffect(()=>{
   fetchProduct()

  },[fetchProduct])
  console.log("products",product);
  
  return (
   <>
   <div className="container">
    <h1 className='text-center'>Current Products 🚀 </h1>
  {product.length==0?
     <p className='text-center'>
          No has products Found 😢
        </p> :
    <div className="container">
      <div className=" row  mb-4"> 
        {product.map((pro)=>(
          <ProductCard key={pro._id}  protect={pro} />
        ))}
       


     </div>
    </div>}
     
   </div>
   
   </>
  )
}

export default HomePage 