import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../Components/Products/ProductCard";

export default function Home({ products }) {
  console.log(products, "in home component");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mx-auto max-w-7xl">
      {products.map((product, index) => {
        return(
          <Link to={`/products/${product.id}`}>
        <ProductCard key={index} product={product} />
        </Link>
        )
      
      })
    }
    </div>
  
)
}
