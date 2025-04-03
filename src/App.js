import React, {lazy, Suspense} from 'react';
import ReactDOM from "react-dom/client";
import Header from "./Header.js";
import Footer from "./footer.js";
import Body from "./Body.js";
import About from "./About.js";
import Error from "./Error.js";
import Contact from './Contact.js';
import { Provider } from 'react-redux';
import ProfileFunComp from './Profile.js'
import Section from './About.js'
import store from './utils/store.js'
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import RestaurantMenu from './RestaurantMenu.js';
import Shimmer from './Shimmer.js';
import userContext from './utils/userContext.js';
import Cart from './utils/cart.js'
import Help from './Help.js'


const Instamart = lazy(()=> import('./utils/instamart.js'))

const Applayout=()=>{
    return(<Provider store={store}>
    <userContext.Provider value={{name:"prerana",
        email:"pgbaliia97@gmail.com",
    }}>
        
      <Header/>
      <Outlet/>
      <Footer/>
        </userContext.Provider>

        </Provider>
    );
}


const router = createBrowserRouter([
    {
        path:"/",
        element:<Applayout/>,
        errorElement:<Error/>,
        children:[
            {
                path:"/",
                element:<Body/>,
            },
            {
                path:"/help",
                element:<Help/>,
            },
            {
                path:"/about",
                element:<About/>,
                children:[
                    {
                        path:"profile",
                        element:<ProfileFunComp/>,
                        
                    },
                   
                ]
            },
            {
                path:"/contact",
                element:<Contact/>,
            },
            {
                path:"/restaurant/:id",
                element:<RestaurantMenu/>,
            },
            {
                path:"/instamart",
                element:<Suspense fallback={<Shimmer/>}><Instamart/></Suspense>,
                children:[
                    {
                        path:"section",
                        element:<Section/>,
                        
                    },
                   
                ]

            },
            {
                path:"/cart",
                element:<Cart/>
            }

        ],
      
    },
    
    
])
  
    
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render( <  RouterProvider router={router}/>)
