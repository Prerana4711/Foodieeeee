    /*
HEADER
    - logo
    -nav items
    - cart
    //complete//
BODY
    -Searchbar
    -Restaurantlist
       ->Restaurantcard(many)
            *Image
            *name
            *rating
            *cuisins
           

FOOTER
   - links
   -copyrights
    <img className="restcard" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"+props.restaurant?.info?.cloudinaryImageId}/>
    <h1>{props.restaurant?.info?.name}</h1>
    {console.log(props.restaurant?.info)}
    <h3>{props.restaurant?.info?.avgRating} stars</h3>
    
    <h3>{props.restaurant?.info?.cuisines?.join(", ")} stars</h3>

 }
    /*
     const [mydata,setdata]=useState([]);
    async function getRestaurant(){
        const data1=await fetch(Sapi);
        const json1= await data1.json();
        setdata(json1);                            
        return json1;//smjh ni ayaa why it is compulsory//
    }
    useEffect(()=>{
        getRestaurant();
    },[])  
const vari = mydata?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
console.log(mydata);
// to insink our ui with data we need to insink our ui with state and that is why we use hook called useState
    if(filteredRestaurants.length===0) return <h1>No Restaurant match your search</h1> 
*/
/*
  console.log( Restaurant?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card)
  //console.log( "hi "+ Restaurant)
  /*
  .data?.cards[2]?.card?.card?.info
    const [Restaurant, setRestaurant] = useState(null)
    //const [Menu, setMenu] = useState(null)
  const {id}= useParams()
    useEffect(()=>{
   getRestaurantInfo();
    },[]);
    async function getRestaurantInfo(){
        const data= await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=" +  id  )
        const json1= await data.json();
        console.log("hello")
       console.log(json1?.data?.cards)
       // setRestaurant(json1?.data?.cards[2]?.card?.card?.info);
        setMenu(json1?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card)
    }
      
    */
