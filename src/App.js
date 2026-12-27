import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import Header from "./Header.js";
import Footer from "./footer.js";
import Body from "./Body.js";
import About from "./About.js";
import Error from "./Error.js";
import Contact from "./Contact.js";
import Help from "./Help.js";
import RestaurantMenu from "./RestaurantMenu.js";
import Shimmer from "./Shimmer.js";
import Cart from "./utils/cart.js";
import store from "./utils/store.js";

// Loaded only when someone opens the Mart page (code splitting).
const Mart = lazy(() => import("./utils/instamart.js"));

const Applayout = () => (
  <Provider store={store}>
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
    {/* New pages start at the top; Back returns to where you were. */}
    <ScrollRestoration />
  </Provider>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Applayout />,
    errorElement: <Error />,
    children: [
      { path: "/", element: <Body /> },
      { path: "/help", element: <Help /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/restaurant/:id", element: <RestaurantMenu /> },
      { path: "/mart", element: <Suspense fallback={<Shimmer />}><Mart /></Suspense> },
      { path: "/instamart", element: <Navigate to="/mart" replace /> },
      { path: "/cart", element: <Cart /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router} />);
