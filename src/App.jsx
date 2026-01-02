import React, { useState,useEffect } from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Home from "./Pages/Home";
import axios from "axios";
import ProductDetails from "./Components/Products/ProductDetails";

export default function App(){
    const [products , setProducts]=useState([])

    useEffect(()=>{
        fetchProductData()
    },[])

    const fetchProductData=async()=>{
        try{
          const response = await axios.get("https://dummyjson.com/products");
          setProducts(response.data.products)

          console.log(response);
          

        }catch(error){
            console.log(error);
            
        }
    }

    return(
        <BrowserRouter>
        
         <div className=" min-h-screen bg-gray-500 flex flex-col">
         <Header/>

       <Routes>
        < Route path ='/' element={<Home products={products}/>}/>
        < Route path ='/products/:id' element={<ProductDetails products={products}/>}/>

       </Routes>

        <Footer/>
        </div>
        
        </BrowserRouter>
    )
}