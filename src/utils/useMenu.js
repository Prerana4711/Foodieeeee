import {useState, useEffect} from 'react'

const useMenu = (id) => {
  
      const [Menu, setMenu] = useState(null)
    useEffect(()=>{
   getRestaurantInfo();
    },[]);
    async function getRestaurantInfo(){
        const data= await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=" +  id  )
        const json1= await data.json(); 
       // console.log("hi")
        //console.log(id+ "hii")
        //setRestaurant(json1?.data?.cards[2]?.card?.card?.info);
        setMenu(json1?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card)
    }
    return Menu;
}

export default useMenu