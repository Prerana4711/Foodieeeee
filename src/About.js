import {Outlet } from "react-router-dom";
import ProfileClassComp from './ProfileClass.js';
import ProfileFunComp from './Profile.js';
import { Component } from "react";
import userContext from "./utils/userContext.js";
import logo from "./foodvilla.png";

class About extends Component{
  constructor(props){
    super(props);
   // console.log("constructor-parent")

  }
  componentDidMount(){
  //console.log("compdidmount-parent")
  }
render(){
 // console.log(" render-parent")

  return (
    <div className=" w-screen">
   
    <div className=" text-orange-400  hover:border-4 my-3 mb-3 ml-2 p-2 rounded-lg  shadow-lg  hover:bg-yellow-100  hover:text-2xl  transition-all duration-1000">
    <h1 className="font-bold pb-2 underline">About Us</h1>
     
       Welcome to Foodie, where we bring delicious food right to your fingertips!

At Foodie, we’re passionate about connecting food lovers with their favorite meals. Whether you're craving a quick snack, a hearty meal, or exploring new cuisines, we’ve got you covered.
    
    </div>
    <br/>
    <div className=" text-orange-400  my-3 mb-3 ml-2 p-2 rounded-lg  shadow-lg hover:border-4 hover:bg-yellow-100  hover:text-2xl  transition-all duration-1000">
    <h1 className="font-bold pb-2 underline ">Our Mission </h1>
    
    We aim to make food ordering simple, fast, and enjoyable. With a vast network of restaurants, cafes, and home kitchens, we strive to ensure that your dining experience is always delightful and hassle-free.
    </div>
    <br/>
    <div  className=" text-orange-400 hover:border-4 my-3 mb-3 ml-2 p-2 rounded-lg  shadow-lg  hover:bg-yellow-100  hover:text-2xl  transition-all duration-1000">
<h1 className="font-bold pb-2 underline">Why Choose Us?</h1>
<strong>Variety</strong>: Access a wide range of cuisines and dishes to satisfy every craving.
<br/>
<strong>Convenience</strong>: Order your favorite meals anytime, anywhere, with just a few taps.
<br/>
<strong>Quality</strong>: Partnering with trusted restaurants ensures fresh, high-quality food.
<br/>
<strong>Speed</strong>: Fast and reliable delivery, so your food arrives just the way you like it.
</div>
<br/>
<div  className=" text-orange-400 hover:border-4 my-3 mb-3 ml-2 p-2 rounded-lg  shadow-lg  hover:bg-yellow-100  hover:text-2xl  transition-all duration-1000">
<h1 className="font-bold pb-2 underline">Join Us on a Culinary Journey</h1>

At Foodie, we’re more than just a food app. We’re your partner in discovering new flavors, supporting local eateries, and making every meal memorable.

Download the app today and taste the difference with Foodie!
</div>
<br/>
<div  className="  text-orange-400 hover:border-4 my-3 mb-3 ml-2 p-2 rounded-lg  shadow-lg  hover:bg-yellow-100  hover:text-2xl  transition-all duration-1000">
     <h1 className="font-bold pb-2 underline">Contact Us </h1>
       <strong>Phone No. -</strong> +91 9180989098
       <br/>
       <strong>Gmail -</strong> 210004008@hbtu.ac.in
       </div>
      
     
     
      
      
       
    
   
   
    </div>
  );
}
}
export default About;                                                                                          
                    


                                                 

                                              

                                                 


