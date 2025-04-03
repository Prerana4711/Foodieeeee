import { useState } from "react";
import logo from "./foodvilla.png";

import { Link } from "react-router-dom";
import { RxHome } from "react-icons/rx";
import { FaOpencart } from "react-icons/fa";
import { FcTouchscreenSmartphone } from "react-icons/fc";
import { FiHelpCircle } from "react-icons/fi";
import userContext from "./utils/userContext";
import { RiLogoutCircleLine } from "react-icons/ri";
import { IoMdLogIn } from "react-icons/io";
import { useSelector } from "react-redux";

import { SiAboutdotme } from "react-icons/si";

import { MdOutlineInstallMobile } from "react-icons/md";


const Title=()=>{
    return(
        <Link to="/">
        <img  className="h-24 w-24 hover:text-2xl image  transition-all  duration-100" src={logo} alt="foodvilla"/>
       
        </Link>
    )
}
const Header=()=>{
   

    const cartItem = useSelector(store=>store.cart.items)
    console.log(cartItem)
   
    return(
       <>
        <div className="flex justify-between  w-screen header h-28 shadow-2xl shadow-yellow-300 flex-wrap border-b-4 border-yellow-500">
        <Title/>
        
        <div className=" flex justify-self-center header mr-40 justify-evenly w-4/6 text-2xl text-white font-bold "> 
                
            <div className="p-6  header"><Link to="/" ><RxHome  className=" text-orange-700 hover:text-3xl transition-all duration-500"/></Link></div>
            <div className="  "><Link to="/about" ><SiAboutdotme className="text-7xl hover:text-8xl transition-all duration-500 text-orange-700  "/></Link></div>
           
            <div className="p-6 "><Link to="/instamart" ><MdOutlineInstallMobile className="text-orange-700 hover:text-3xl transition-all duration-500 "/></Link></div>
            <div className="p-6 "><Link to="/help" ><FiHelpCircle className="text-orange-700 hover:text-3xl transition-all duration-500"/></Link></div>
            
            <div className="flex p-6  "><Link to="/cart" ><FaOpencart className="text-orange-700  hover:text-3xl transition-all duration-500 "/>  </Link>  
            <span className="text-orange-700 "><sup className=" mb-1 p-1 flex justify-end ">{cartItem.length}</sup></span>
            </div>
              
          
                                     
       
        </div>
        </div>
        </>
        
    )
}
export default Header;                             
