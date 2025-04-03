import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import FoodItem from './foodItem'
import { useDispatch } from 'react-redux'
import { clearCart } from './cartSlice'

const cart = () => {
    const cartItem = useSelector(store=>store.cart.items)
    

    const dispatch=useDispatch();
   const ClearButton=()=>{
    dispatch(clearCart())
   }
  
  
  return (
    <div className='m-4 h-screen'>
      <h1 className='p-3 m-5 rounded-lg bg-yellow-200  text-2xl text-orange-400 font-bold shadow-2xl '>This is your Cart</h1>
      {(cartItem.length<=0)?<h1 className='text-2xl bg-red-300 p-2 m-5 mt-7 mb-3 font-bold text-white rounded-lg inline'>Opps!!!  Your Cart Is Empty</h1>:
      <button className='p-2 m-5 mt-3 bg-green-200 inline rounded-lg hover:bg-green-300'> Cart-Items  {cartItem.length} </button>}
      {(cartItem.length>0) && <button className='bg-red-300 p-2 m-2 rounded-lg hover:bg-red-400' onClick={()=>ClearButton()}>Clear</button>}
      
     
      <div className='flex flex-wrap'>

      {cartItem?.map((item)=><FoodItem  key={item.card.info.id} {...item}/>)}
      </div>

    </div>
  )
}

export default cart
