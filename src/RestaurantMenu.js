import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {Sapirestaurant} from './config'
import { Image_url } from './config'
import Shimmer from './Shimmer'
import { useDispatch } from 'react-redux'
import {addItem} from '../src/utils/cartSlice'

const RestaurantMenu = () => {
    const {id} = useParams();
    const dispatch= useDispatch();

    console.log(id)
    const [restaurant,setreataurant] = useState({})
    const [restaurants,setreataurants] = useState([]);
 useEffect(()=>{
    getRestaurantInfo();
 },[])
 async function getRestaurantInfo(){
    const data =await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId="+ id);
    const json =await data.json();
    console.log(json?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card?.itemCards);
    setreataurant(json?.data?.cards[2]?.card?.card?.info)
    
    setreataurants(json?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card?.itemCards)
  
 } 
 const addFoodItem=(item)=>{
    dispatch(addItem(item));
 }

  return (<>
    <div className='flex Menu m-4 p-4'>
    <div className= "RestaurantCard p-2 m-2 rounded-md h-80 w-56  shadow-2xl hover:text-xl hover:h-96 hover:w-64 transition-all duration-1000   bg-yellow-200  text-center" >
      <img className="restcard rounded-lg h-32 w-56 hover:h-36 hover:w-60 duration-1000  " src={Image_url+restaurant?.cloudinaryImageId}/>
      <h1 className="font-bold text-xl">{restaurant?.name}</h1>
      <div className="shadow-2xl m-2 p-2 rounded-md bg-yellow-300">
      <h3 className="text-2xl">{restaurant?.avgRating} Stars</h3>
      <h3>{restaurant?.cuisines?.join(", ")} Stars</h3>
      </div>
     
 
      </div>
      <div className='ml-20'>
      
      <h1 id="titlemenu " className="font-bold text-2xl mb-2 underline text-orange-600">Recommanded</h1>
      <ul>
        {restaurants?.map((item)=>
        {return(<div className='flex justify-between'>
        <li className='font-bold mt-3 text-xl text-orange-400' key={item?.card?.info?.name}>{item?.card?.info?.name + " -"}</li>
        <button className='bg-green-400 rounded-xl text-white  p-2 m-2 active:bg-green-600'onClick={()=>addFoodItem(item)}>Add Item</button>
        </div>
        )
        })}
      </ul>
      </div>
      </div>

     
      
   
   </> )
}

export default RestaurantMenu
