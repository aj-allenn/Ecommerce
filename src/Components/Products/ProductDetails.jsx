import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(
        `https://dummyjson.com/products/${id}`
      );
      setProduct(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!product) {
    return <h2 className="text-white text-center">Loading...</h2>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">{product.title}</h2>

      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-64 h-64 object-contain mb-4"
      />

      <div className="flex gap-2 mb-4">
        {product.images.map((img, index) => (
          <img
            key={index}
            src={img}
            className="w-20 h-20 object-contain border"
            alt={`img-${index}`}
          />
        ))}
      </div>

      <p>{product.description}</p>
    </div>
  );
};

export default ProductDetails;
