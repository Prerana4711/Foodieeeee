import { useState ,useEffect} from "react";
import {RestaurantCard} from "./RestaurentCard.js"
import {Sapi} from "./config.js";
import Shimmer from "./Shimmer.js";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { filterData } from "./utils/helper.js";
import useOnline from './utils/useOnline.js';
const Body=()=>{
    const [search,setsearch] = useState("")//to create state(react variable)
    const [filteredRestaurants,setfilteredRestaurants]= useState([]);
    const [allRestaurants,setAllRestaurants]= useState([]); 
    async function getRestaurant(){
        const data1=await fetch(Sapi);
        const json1= await data1.json();  
       // console.log(json1?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setAllRestaurants(json1?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);  
        setfilteredRestaurants(json1?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);                 
        return json1;//smjh ni ayaa why it is compulsory//
    }
    useEffect(()=>{
       getRestaurant();
    },[]) 
    const isOnline= useOnline();
    if(!isOnline){
        return  <h1>sorry yu are offline . check your internet connection</h1>
    }
    
    
    return(allRestaurants?.length===0)?<Shimmer/>:
    (<>   
        {/* seacrh input*/ }  
        <input className="search_input shadow-lg ml-12 my-5  rounded-lg pt-3 px-1 text-start" value={search} placeholder="Search here" onChange={(e)=>setsearch(e.target.value)}/>{ /* bina value diye v ho jaa rha // ye kaise hua pta nahi */}
            <button   className="text-2xl text-orange-500 px-3   mt-3  active:text-green-400 " onClick={()=>{
            const data=  filterData(search,allRestaurants);
            setfilteredRestaurants(data)
            }}> <FaSearch /> </button>
        <div className="flex justify-self-center justify-center flex-wrap">                        
             
   
        
        
        <div className="card flex flex-wrap h-full justify-center ">    
   {  
   (  (filteredRestaurants?.length===0)?<h1 className="text-2xl bg-red-300 p-2  font-bold text-white rounded-lg inline  shadow-2xl">Sorry! No Restaurant match your search </h1>:
   
   filteredRestaurants?.map((restaurant)=>{
    //we have to write logic here for filter data//
          return <Link className="" to={"/restaurant/"+ restaurant?.info?.id} key={restaurant?.info?.id}>
          <RestaurantCard   {...restaurant?.info}/>
          </Link>
     })
   )}
        </div>
        </div> 
        </>)}
export default Body;