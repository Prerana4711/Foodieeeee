import {useState, useEffect} from 'react'
import {Sapirestaurant} from '../config'

const useRestaurant = (id) => {
  
      const [restaurant, setrestaurant] = useState(null)
    useEffect(()=>{
   getRestaurantInfo();
    },[]);
    async function getRestaurantInfo(){
        const data= await fetch( Sapirestaurant +  id  )
        const json1= await data.json();
        //console.log("hello")
      // console.log(json1)
       //console.log()

        setrestaurant(json1);
       // setMenu(json1?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card)
    }
    return restaurant;
}

export default useRestaurant
