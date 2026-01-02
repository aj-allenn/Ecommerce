import React, { useState,useEffect } from "react";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Home from "./Pages/Home";
import axios from "axios";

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
        <>
        <Header/>
        <Home products={products}/>
        <Footer/>
        </>
    )
}