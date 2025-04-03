import {Image_url} from '../config.js';
  const FoodItem=(props)=>{  
    const {imageId,name,ratings,price}= props?.card?.info
    return(
        <div className=' p-2 m-2 '>
    <div className= "RestaurantCard p-2 m-2  rounded-md h-80 w-56 shadow-2xl hover:text-xl hover:h-96 hover:w-64 transition-all duration-1000   bg-yellow-200  text-center" >
      <img className="restcard rounded-lg h-32 w-56 hover:h-36 hover:w-60 duration-1000  " src={Image_url+imageId}/>
      <h1 className="font-bold texrt-xl">{name.toUpperCase()}</h1>
      <div className="shadow-2xl m-2 p-2 rounded-md bg-yellow-300">
      <h3 className="text-2xl">{ratings?.aggregatedRating?.ratingCount + " "} Stars</h3>
      <h3>Rs-{price/100} </h3>
      </div>
      </div>
      </div>
    ) 
  }
  export default FoodItem;