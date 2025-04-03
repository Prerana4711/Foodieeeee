import {Image_url } from  "./config.js";
export  const RestaurantCard=({cloudinaryImageId,name,avgRating,cuisines})=>{  
    return(<div classname="">
    <div className= "RestaurantCard p-2 m-2 rounded-md h-80 w-56  shadow-2xl hover:text-xl hover:h-96 hover:w-64 transition-all duration-1000   bg-yellow-200  text-center" >
      <img className="restcard rounded-lg h-32 w-56 hover:h-36 hover:w-60 duration-1000  " src={Image_url+cloudinaryImageId}/>
      <h1 className="font-bold text-xl">{name}</h1>
      <div className="shadow-2xl m-2 p-2 rounded-md bg-yellow-300">
      <h3 className="text-2xl">{avgRating} Stars</h3>
      <h3>{cuisines?.join(", ")} Stars</h3>
      </div>
      </div>
      </div>
    ) 
  }
  /*
  <div class="Menu flex m-4 p-4">
  <div class="border-4 RestaurantCard p-2 m-2 rounded-md  w-56 shadow-2xl h-96 bg-yellow-200 items-center text-center hover:h-96 hover:w-64 transition-all duration-1000  ">
  <img class="images h-32 w-56  rounded-lg" src={}">
  <div class="text-center bg-yellow-300 shadow-2xl m-2 p-2 rounded-md"><h1 class="font-bold text-xl">CHAMUNDA CHAI </h1>
  <h1 class="text-2xl">4.6 Stars</h1><h1>25000</h1>
  <h1>Tea ,Snacks</h1></div></div><div class="mx-5 ">
  <h1 id="titlemenu " class="font-bold text-2xl mb-2 underline text-orange-600">Recommanded</h1>
  <ol class="flex justify-between">
  <li class="font-bold mt-3 text-xl text-orange-400">Milk Mawa -  </li>
   <button class="bg-green-400 p-2 m-2  active:bg-green-600 rounded-lg  text-white min-w-30">Add Item</button>
   </ol>
   </div>
   </div>
  */ 
  export default RestaurantCard
  