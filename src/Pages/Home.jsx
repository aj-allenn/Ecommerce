import React from "react";
import ProductCard from "../Components/Products/ProductCard";

export default function Home({ products }) {
  console.log(products, "in home component");

  return (
    <div>
      {products.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
    </div>
  );
}
