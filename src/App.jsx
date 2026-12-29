import { useState } from 'react'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './pages/home/Home';
import './App.css'
import Shop from './pages/shop/Shop';
import Register from './pages/user/Register';
import Login from './pages/user/Login';
import Cart from './pages/cart/Cart';
import Order from './pages/order/order';
import TrackOrders from './pages/order/TrackOrders';
import Contact from './pages/more/contact';
import Offers from './pages/more/offers';
import AboutUs from './pages/more/aboutUs';
import Admin from './pages/admin/adminPage';
import AddProduct from './pages/admin/addProduct';
import { AllProduct } from './pages/admin/allProducts';
import { Product } from './pages/admin/product';
import { Toaster } from 'sonner';
import EditProduct from './pages/admin/editProduct';


const router = createBrowserRouter([
  {
    path: "/",
    element:<><Home></Home></>,
  },

  // search page
   {
    path: "/search",
    element:<><Shop></Shop></>,
  },

  // product items 
   {
    path: "/productDetails",
    element:<><Product></Product></>,
  },

  // add cart page 

  {
    path:"/cart",
    element:<><Cart></Cart></>,
  },
  // user 
  {
    path:"/login",
    element:<><Login></Login></>,
  },
  {
    path:"/register",
    element:<><Register></Register></>,
  },

  // order page
  {
    path:"/orders",
    element:<><Order></Order></>
  },
  {
    path:"/TrackOrder",
    element:<><TrackOrders></TrackOrders></>
  },

  // more

  {
    path:"/contact",
    element:<><Contact></Contact></>
  },
  {
    path:"/offers",
    element:<><Offers></Offers></>
  },
  {
    path:"/aboutUs",
    element:<><AboutUs></AboutUs></>
  },
  {
    path:"/admin",
    element:<><Admin></Admin></>
  },

  // admin all pages

  {
    path:"/addProduct",
    element:<><AddProduct></AddProduct></>
  },
  {
    path:"/allProducts",
    element:<><AllProduct></AllProduct></>
  },
  {
    path:"/editProduct",
    element:<><EditProduct></EditProduct></>
  }





]);

function App() {
  return (
 <>
 <Toaster position="top-center" richColors />
 <RouterProvider router={router} />
 </>
  )
}

export default App
