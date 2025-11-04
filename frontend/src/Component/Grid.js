import React from 'react'
import {useContext} from "react"
import { ShopContext } from '../Context/ShopContext'
import { Link } from 'react-router-dom';



function Grid({title1,title2,limit}) {  

  const {products}=useContext(ShopContext);
  console.log(products)
  const displayedCollections=limit ? products.slice(0,limit) : products;

    


  return (
    <div>
<div className="min-h-screen bg-white">
      <div class="flex justify-center py-6">
        <h1 className="text-2xl font-light tracking-wide   flex items-center gap-3 mb-4">
          {title1}<span className="font-bold">{title2}</span>
          <span className="w-10 h-[2px] bg-gray-800"></span>
</h1>
</div>

    <p className="text-gray-600 max-w-1xl mx-auto text-center">
Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.
    </p>
    


  <div class="ml-8 mr-8">
<div class="mx-20">


   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
    {
      displayedCollections.map((i) =>(
<div className="flex flex-col items-center text-center py-6">
    <Link to={`/product/${i._id}`}>
        <img src={i.image} alt={i.name} className="w-full h-64 object-cover mb-4 rounded-lg" />
     </Link> <h3 className="text-gray-800 font-medium mb-1">{i.name}</h3>
      <p className="text-gray-600 font-semibold">{i.price}</p>
    </div>
      ))
}
</div>
</div>
</div>
</div>
</div>
  )
}
    
    







export default Grid;
